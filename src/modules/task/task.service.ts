import { Paginated } from "../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../shared/dto/pagination-query.dto";
import { NotFoundError } from "../../shared/error/not-found.error";
import { LoggerProviderPort } from "../../shared/provider/logger/logger.provider.port";
import { StorageProviderPort } from "../../shared/provider/storage/storage.provider.port";
import { assertImage } from "../../shared/utils/assert-image";
import { storageKeys } from "../../shared/utils/storage-keys";
import { TaskListServicePort } from "../task-list/interface/task-list.service.port";
import { CreateTaskDto } from "./dto/create-task.dto";
import { ReturnTaskDto } from "./dto/return-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import {
  TaskRepositoryPort,
  TaskWithStatusAndPriority,
} from "./interface/task.repository.port";
import { TaskServicePort } from "./interface/task.service.port";

export class TaskService implements TaskServicePort {
  constructor(
    private readonly taskRepository: TaskRepositoryPort,
    private readonly taskListService: TaskListServicePort,
    private readonly storageProvider: StorageProviderPort,
    private readonly logger: LoggerProviderPort,
  ) {}

  async create(
    userId: number,
    taskListId: number,
    createTaskDto: CreateTaskDto,
  ): Promise<ReturnTaskDto> {
    await this.taskListService.assertOwnership(userId, taskListId);

    const task = await this.taskRepository.save({
      title: createTaskDto.title,
      description: createTaskDto.description,
      deadline: createTaskDto.deadline,
      position: createTaskDto.position,
      taskListId,
    });

    return this.toDto(task);
  }

  async findByTaskListId(
    userId: number,
    taskListId: number,
    { page, limit }: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskDto>> {
    await this.taskListService.assertOwnership(userId, taskListId);

    const [tasks, total] = await this.taskRepository.findByTaskListId(
      taskListId,
      (page - 1) * limit,
      limit,
    );

    return {
      data: await Promise.all(tasks.map((task) => this.toDto(task))),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async update(
    userId: number,
    taskListId: number,
    id: number,
    { status, priority, ...fields }: UpdateTaskDto,
  ): Promise<ReturnTaskDto> {
    await this.assertTaskInOwnedList(userId, taskListId, id);

    return this.toDto(
      await this.taskRepository.update(id, {
        ...fields,
        ...(status && { taskStatus: { connect: { status } } }),
        ...(priority && { taskPriority: { connect: { priority } } }),
      }),
    );
  }

  async delete(userId: number, taskListId: number, id: number): Promise<void> {
    const task = await this.assertTaskInOwnedList(userId, taskListId, id);
    await this.taskRepository.delete(id);

    if (task.storageKey)
      await this.removeOrphanFile(task.storageKey, {
        taskId: id,
        reason: "task deleted",
      });
  }

  async putImage(
    userId: number,
    taskListId: number,
    id: number,
    buffer: Buffer,
  ): Promise<ReturnTaskDto> {
    const task = await this.assertTaskInOwnedList(userId, taskListId, id);

    const { ext, mime } = await assertImage(buffer);
    const key = storageKeys.taskImage(userId, taskListId, id, ext);

    await this.storageProvider.uploadFile(key, buffer, mime);

    let updated: TaskWithStatusAndPriority;
    try {
      updated = await this.taskRepository.update(id, { storageKey: key });
    } catch (e) {
      await this.removeOrphanFile(key, {
        taskId: id,
        reason: "rollback after failed image update",
      });
      throw e;
    }

    if (task.storageKey)
      await this.removeOrphanFile(task.storageKey, {
        taskId: id,
        reason: "image replaced",
      });

    return this.toDto(updated);
  }

  async removeImage(
    userId: number,
    taskListId: number,
    id: number,
  ): Promise<ReturnTaskDto> {
    const task = await this.assertTaskInOwnedList(userId, taskListId, id);
    if (!task.storageKey) return this.toDto(task);

    const updated = await this.taskRepository.update(id, { storageKey: null });

    await this.removeOrphanFile(task.storageKey, {
      taskId: id,
      reason: "image removed",
    });

    return this.toDto(updated);
  }

  private async assertTaskInOwnedList(
    userId: number,
    taskListId: number,
    id: number,
  ): Promise<TaskWithStatusAndPriority> {
    await this.taskListService.assertOwnership(userId, taskListId);

    const task = await this.taskRepository.findById(id);
    if (task?.taskListId !== taskListId)
      throw new NotFoundError("Task not found");

    return task;
  }

  private async removeOrphanFile(
    key: string,
    context: { taskId: number; reason: string },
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

  private async toDto(task: TaskWithStatusAndPriority): Promise<ReturnTaskDto> {
    const imageUrl = task.storageKey
      ? await this.storageProvider.getSignedUrl(task.storageKey)
      : undefined;

    return ReturnTaskDto.fromEntity(task, imageUrl);
  }
}
