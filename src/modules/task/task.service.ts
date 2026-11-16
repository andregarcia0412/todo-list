import { Paginated } from "../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../shared/dto/pagination-query.dto";
import { NotFoundError } from "../../shared/error/not-found.error";
import { TaskListServicePort } from "../task-list/interface/task-list.service.port";
import { CreateTaskDto } from "./dto/create-task.dto";
import { ReturnTaskDto } from "./dto/return-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { TaskRepositoryPort } from "./interface/task.repository.port";
import { TaskServicePort } from "./interface/task.service.port";

export class TaskService implements TaskServicePort {
  constructor(
    private readonly taskRepository: TaskRepositoryPort,
    private readonly taskListService: TaskListServicePort,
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

    return ReturnTaskDto.fromEntity(task);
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
      data: tasks.map((task) => ReturnTaskDto.fromEntity(task)),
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

    return ReturnTaskDto.fromEntity(
      await this.taskRepository.update(id, {
        ...fields,
        ...(status && { taskStatus: { connect: { status } } }),
        ...(priority && { taskPriority: { connect: { priority } } }),
      }),
    );
  }

  async delete(userId: number, taskListId: number, id: number): Promise<void> {
    await this.assertTaskInOwnedList(userId, taskListId, id);
    await this.taskRepository.delete(id);
  }

  private async assertTaskInOwnedList(
    userId: number,
    taskListId: number,
    id: number,
  ): Promise<void> {
    await this.taskListService.assertOwnership(userId, taskListId);

    const task = await this.taskRepository.findById(id);
    if (task?.taskListId !== taskListId)
      throw new NotFoundError("Task not found");
  }
}
