import { NotFoundError } from "../../shared/error/not-found.error";
import { CreateTaskListDto } from "./dto/create-task-list.dto";
import { ReturnTaskListDto } from "./dto/return-task-list.dto";
import { UpdateTaskListDto } from "./dto/update-task-list.dto";
import { TaskListRepositoryPort } from "./interface/task-list.repository.port";
import { TaskListServicePort } from "./interface/task-list.service.port";

export class TaskListService implements TaskListServicePort {
  constructor(private readonly taskListRepository: TaskListRepositoryPort) {}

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

  async findByUserId(userId: number): Promise<ReturnTaskListDto[]> {
    return (await this.taskListRepository.findByUserId(userId)).map(
      (taskList) => ReturnTaskListDto.fromEntity(taskList),
    );
  }

  async update(
    userId: number,
    id: number,
    updateTaskListDto: UpdateTaskListDto,
  ): Promise<ReturnTaskListDto> {
    const taskList = await this.taskListRepository.findById(id);
    if (userId !== taskList?.userId)
      throw new NotFoundError("Task list not found");

    return ReturnTaskListDto.fromEntity(
      await this.taskListRepository.update(id, updateTaskListDto),
    );
  }

  async delete(userId: number, id: number): Promise<void> {
    const taskList = await this.taskListRepository.findById(id);
    if (userId !== taskList?.userId)
      throw new NotFoundError("Task list not found");

    await this.taskListRepository.delete(id);
  }
}
