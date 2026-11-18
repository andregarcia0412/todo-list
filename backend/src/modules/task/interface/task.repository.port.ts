import {
  TaskGetPayload,
  TaskUncheckedCreateInput,
  TaskUpdateInput,
} from "../../../../generated/prisma/models";

export type TaskWithStatusAndPriority = TaskGetPayload<{
  include: { taskStatus: true; taskPriority: true };
}>;

export interface TaskRepositoryPort {
  save(data: TaskUncheckedCreateInput): Promise<TaskWithStatusAndPriority>;
  findById(id: number): Promise<TaskWithStatusAndPriority | null>;
  findByTaskListId(
    taskListId: number,
    skip: number,
    take: number,
  ): Promise<[TaskWithStatusAndPriority[], number]>;
  update(id: number, data: TaskUpdateInput): Promise<TaskWithStatusAndPriority>;
  delete(id: number): Promise<void>;
}
