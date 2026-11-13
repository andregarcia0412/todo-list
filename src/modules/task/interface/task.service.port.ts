import { Paginated } from "../../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../../shared/dto/pagination-query.dto";
import { CreateTaskDto } from "../dto/create-task.dto";
import { ReturnTaskDto } from "../dto/return-task.dto";
import { UpdateTaskDto } from "../dto/update-task.dto";

export interface TaskServicePort {
  create(
    taskListId: number,
    createTaskDto: CreateTaskDto,
  ): Promise<ReturnTaskDto>;
  findByTaskListId(
    taskListId: number,
    query: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskDto>>;
  update(
    taskListId: number,
    id: number,
    updateTaskDto: UpdateTaskDto,
  ): Promise<ReturnTaskDto>;
  delete(taskListId: number, id: number): Promise<void>;
}
