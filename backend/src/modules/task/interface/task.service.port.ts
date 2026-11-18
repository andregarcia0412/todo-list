import { Paginated } from "../../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../../shared/dto/pagination-query.dto";
import { CreateTaskDto } from "../dto/create-task.dto";
import { ReturnTaskDto } from "../dto/return-task.dto";
import { UpdateTaskDto } from "../dto/update-task.dto";

export interface TaskServicePort {
  create(
    userId: number,
    taskListId: number,
    createTaskDto: CreateTaskDto,
  ): Promise<ReturnTaskDto>;
  findByTaskListId(
    userId: number,
    taskListId: number,
    query: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskDto>>;
  update(
    userId: number,
    taskListId: number,
    id: number,
    updateTaskDto: UpdateTaskDto,
  ): Promise<ReturnTaskDto>;
  delete(userId: number, taskListId: number, id: number): Promise<void>;
  putImage(
    userId: number,
    taskListId: number,
    id: number,
    buffer: Buffer,
  ): Promise<ReturnTaskDto>;
  removeImage(
    userId: number,
    taskListId: number,
    id: number,
  ): Promise<ReturnTaskDto>;
}
