import { CreateTaskListDto } from "../dto/create-task-list.dto";
import { ReturnTaskListDto } from "../dto/return-task-list.dto";
import { UpdateTaskListDto } from "../dto/update-task-list.dto";

export interface TaskListServicePort {
  create(
    userId: number,
    createTaskListDto: CreateTaskListDto,
  ): Promise<ReturnTaskListDto>;
  findByUserId(userId: number): Promise<ReturnTaskListDto[]>;
  update(
    userId: number,
    id: number,
    updateTaskListDto: UpdateTaskListDto,
  ): Promise<ReturnTaskListDto>;
  delete(userId: number, id: number): Promise<void>;
}
