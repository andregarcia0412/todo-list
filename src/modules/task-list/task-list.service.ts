import { Paginated } from "../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../shared/dto/pagination-query.dto";
import { NotFoundError } from "../../shared/error/not-found.error";
import { LoggerProviderPort } from "../../shared/provider/logger/logger.provider.port";
import { StorageProviderPort } from "../../shared/provider/storage/storage.provider.port";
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

    return ReturnTaskListDto.fromEntity(taskList);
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
      data: taskLists.map((taskList) => ReturnTaskListDto.fromEntity(taskList)),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async update(
    userId: number,
    id: number,
    updateTaskListDto: UpdateTaskListDto,
  ): Promise<ReturnTaskListDto> {
    await this.assertOwnership(userId, id);

    return ReturnTaskListDto.fromEntity(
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

  async assertOwnership(userId: number, id: number): Promise<void> {
    const taskList = await this.taskListRepository.findById(id);
    if (userId !== taskList?.userId)
      throw new NotFoundError("Task list not found");
  }
}
