import { TaskList } from "../../../generated/prisma/browser";
import { Paginated } from "../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../shared/dto/pagination-query.dto";
import { NotFoundError } from "../../shared/error/not-found.error";
import { LoggerProviderPort } from "../../shared/provider/logger/logger.provider.port";
import { StorageProviderPort } from "../../shared/provider/storage/storage.provider.port";
import { assertImage } from "../../shared/utils/assert-image";
import { storageKeys } from "../../shared/utils/storage-keys";
import { CreateTaskListDto } from "./dto/create-task-list.dto";
import { ReturnTaskListDto } from "./dto/return-task-list.dto";
import { UpdateTaskListDto } from "./dto/update-task-list.dto";
import { TaskListRepositoryPort } from "./interface/task-list.repository.port";
import { TaskListServicePort } from "./interface/task-list.service.port";

export class TaskListService implements TaskListServicePort {
  constructor(
    private readonly taskListRepository: TaskListRepositoryPort,
    private readonly storageProvider: StorageProviderPort,
    private readonly logger: LoggerProviderPort,
  ) {}

  async create(
    userId: number,
    createTaskListDto: CreateTaskListDto,
  ): Promise<ReturnTaskListDto> {
    const taskList = await this.taskListRepository.save({
      title: createTaskListDto.title,
      description: createTaskListDto.description,
      userId,
    });

    return this.toDto(taskList);
  }

  async findByUserId(
    userId: number,
    { page, limit }: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskListDto>> {
    const [taskLists, total] = await this.taskListRepository.findByUserId(
      userId,
      (page - 1) * limit,
      limit,
    );

    return {
      data: await Promise.all(
        taskLists.map((taskList) => this.toDto(taskList)),
      ),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async findById(userId: number, id: number): Promise<ReturnTaskListDto> {
    return this.toDto(await this.findOwned(userId, id));
  }

  async update(
    userId: number,
    id: number,
    updateTaskListDto: UpdateTaskListDto,
  ): Promise<ReturnTaskListDto> {
    await this.assertOwnership(userId, id);

    return this.toDto(
      await this.taskListRepository.update(id, updateTaskListDto),
    );
  }

  async delete(userId: number, id: number): Promise<void> {
    await this.assertOwnership(userId, id);
    await this.taskListRepository.delete(id);

    const prefix = storageKeys.taskListPrefix(userId, id);
    try {
      await this.storageProvider.removeByPrefix(prefix);
    } catch (err) {
      this.logger.warn(
        "Failed to remove task list files from storage; objects orphaned",
        { taskListId: id, reason: "task list deleted", prefix, err },
      );
    }
  }

  async putImage(
    userId: number,
    id: number,
    buffer: Buffer,
  ): Promise<ReturnTaskListDto> {
    const taskList = await this.findOwned(userId, id);

    const { ext, mime } = await assertImage(buffer);
    const key = storageKeys.taskListImage(userId, id, ext);

    await this.storageProvider.uploadFile(key, buffer, mime);

    let updated: TaskList;
    try {
      updated = await this.taskListRepository.update(id, { storageKey: key });
    } catch (e) {
      await this.removeOrphanFile(key, {
        taskListId: id,
        reason: "rollback after failed image update",
      });
      throw e;
    }

    if (taskList.storageKey)
      await this.removeOrphanFile(taskList.storageKey, {
        taskListId: id,
        reason: "image replaced",
      });

    return this.toDto(updated);
  }

  async removeImage(userId: number, id: number): Promise<ReturnTaskListDto> {
    const taskList = await this.findOwned(userId, id);
    if (!taskList.storageKey) return this.toDto(taskList);

    const updated = await this.taskListRepository.update(id, {
      storageKey: null,
    });

    await this.removeOrphanFile(taskList.storageKey, {
      taskListId: id,
      reason: "image removed",
    });

    return this.toDto(updated);
  }

  async assertOwnership(userId: number, id: number): Promise<void> {
    await this.findOwned(userId, id);
  }

  private async findOwned(userId: number, id: number): Promise<TaskList> {
    const taskList = await this.taskListRepository.findById(id);
    if (!taskList || taskList.userId !== userId)
      throw new NotFoundError("Task list not found");

    return taskList;
  }

  private async removeOrphanFile(
    key: string,
    context: { taskListId: number; reason: string },
  ): Promise<void> {
    try {
      await this.storageProvider.removeFile(key);
    } catch (err) {
      this.logger.warn("Failed to remove file from storage; object orphaned", {
        ...context,
        key,
        err,
      });
    }
  }

  private async toDto(taskList: TaskList): Promise<ReturnTaskListDto> {
    const imageUrl = taskList.storageKey
      ? await this.storageProvider.getSignedUrl(taskList.storageKey)
      : undefined;

    return ReturnTaskListDto.fromEntity(taskList, imageUrl);
  }
}
