import { Paginated } from "../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../shared/dto/pagination-query.dto";
import { NotFoundError } from "../../shared/error/not-found.error";
import { CreateTaskDto } from "./dto/create-task.dto";
import { ReturnTaskDto } from "./dto/return-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { TaskRepositoryPort } from "./interface/task.repository.port";
import { TaskServicePort } from "./interface/task.service.port";

export class TaskService implements TaskServicePort {
  constructor(private readonly taskRepository: TaskRepositoryPort) {}

  async create(
    taskListId: number,
    createTaskDto: CreateTaskDto,
  ): Promise<ReturnTaskDto> {
    const task = await this.taskRepository.save({
      title: createTaskDto.title,
      description: createTaskDto.description,
      deadline: createTaskDto.deadline,
      taskListId,
    });

    return ReturnTaskDto.fromEntity(task);
  }

  async findByTaskListId(
    taskListId: number,
    { page, limit }: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskDto>> {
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
    taskListId: number,
    id: number,
    updateTaskDto: UpdateTaskDto,
  ): Promise<ReturnTaskDto> {
    const task = await this.taskRepository.findById(id);
    if (task?.taskListId !== taskListId)
      throw new NotFoundError("Task not found");

    return ReturnTaskDto.fromEntity(
      await this.taskRepository.update(id, updateTaskDto),
    );
  }

  async delete(taskListId: number, id: number): Promise<void> {
    const task = await this.taskRepository.findById(id);
    if (task?.taskListId !== taskListId)
      throw new NotFoundError("Task not found");

    await this.taskRepository.delete(id);
  }
}
