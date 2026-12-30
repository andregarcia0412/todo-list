import { Paginated } from "../../../shared/dto/paginated.dto";
import { PaginationQueryDto } from "../../../shared/dto/pagination-query.dto";
import { CreateTaskListDto } from "../dto/create-task-list.dto";
import { ReturnTaskListDto } from "../dto/return-task-list.dto";
import { UpdateTaskListDto } from "../dto/update-task-list.dto";

export interface TaskListServicePort {
  create(
    userId: number,
    createTaskListDto: CreateTaskListDto,
  ): Promise<ReturnTaskListDto>;
  findByUserId(
    userId: number,
    query: PaginationQueryDto,
  ): Promise<Paginated<ReturnTaskListDto>>;
  findById(userId: number, id: number): Promise<ReturnTaskListDto>;
  update(
    userId: number,
    id: number,
    updateTaskListDto: UpdateTaskListDto,
  ): Promise<ReturnTaskListDto>;
  delete(userId: number, id: number): Promise<void>;
  putImage(
    userId: number,
    id: number,
    buffer: Buffer,
  ): Promise<ReturnTaskListDto>;
  removeImage(userId: number, id: number): Promise<ReturnTaskListDto>;
  assertOwnership(userId: number, id: number): Promise<void>;
}
