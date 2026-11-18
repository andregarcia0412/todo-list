import { TaskStatus } from "../../../../generated/prisma/browser";
import {
  TaskStatusCreateInput,
  TaskStatusUpdateInput,
} from "../../../../generated/prisma/models";

export interface TaskStatusRepositoryPort {
  save(data: TaskStatusCreateInput): Promise<TaskStatus>;
  findById(id: number): Promise<TaskStatus | null>;
  findByStatus(status: string): Promise<TaskStatus | null>;
  update(id: number, data: TaskStatusUpdateInput): Promise<TaskStatus>;
  delete(id: number): Promise<void>;
}
