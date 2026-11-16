import { TaskPriority } from "../../../../generated/prisma/browser";
import {
  TaskPriorityCreateInput,
  TaskPriorityUpdateInput,
} from "../../../../generated/prisma/models";

export interface TaskPriorityRepositoryPort {
  save(data: TaskPriorityCreateInput): Promise<TaskPriority>;
  findById(id: number): Promise<TaskPriority | null>;
  findByPriority(priority: string): Promise<TaskPriority | null>;
  update(id: number, data: TaskPriorityUpdateInput): Promise<TaskPriority>;
  delete(id: number): Promise<void>;
}
