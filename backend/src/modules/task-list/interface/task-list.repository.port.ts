import { TaskList } from "../../../../generated/prisma/browser";
import {
  TaskListUncheckedCreateInput,
  TaskListUpdateInput,
} from "../../../../generated/prisma/models";

export interface TaskListRepositoryPort {
  save(data: TaskListUncheckedCreateInput): Promise<TaskList>;
  findById(id: number): Promise<TaskList | null>;
  findByUserId(
    userId: number,
    skip: number,
    take: number,
  ): Promise<[TaskList[], number]>;
  update(id: number, data: TaskListUpdateInput): Promise<TaskList>;
  delete(id: number): Promise<void>;
}
