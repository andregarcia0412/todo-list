import {
  TaskCreateInput,
  TaskGetPayload,
  TaskUncheckedCreateInput,
  TaskUpdateInput,
} from "../../../../generated/prisma/models";

export type TaskWithStatus = TaskGetPayload<{ include: { taskStatus: true } }>;

export interface TaskRepositoryPort {
  save(data: TaskUncheckedCreateInput): Promise<TaskWithStatus>;
  findById(id: number): Promise<TaskWithStatus | null>;
  findByTaskListId(
    taskListId: number,
    skip: number,
    take: number,
  ): Promise<[TaskWithStatus[], number]>;
  update(id: number, data: TaskUpdateInput): Promise<TaskWithStatus>;
  delete(id: number): Promise<void>;
}
