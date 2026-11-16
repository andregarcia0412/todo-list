import { TaskPriority } from "../../../../generated/prisma/browser";
import {
  TaskPriorityCreateInput,
  TaskPriorityUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { TaskPriorityRepositoryPort } from "../interface/task-priority.repository.port";

export class TaskPriorityRepository implements TaskPriorityRepositoryPort {
  async save(data: TaskPriorityCreateInput): Promise<TaskPriority> {
    return await prisma.taskPriority.create({ data });
  }

  async findById(id: number): Promise<TaskPriority | null> {
    return await prisma.taskPriority.findUnique({ where: { id } });
  }

  async findByPriority(priority: string): Promise<TaskPriority | null> {
    return await prisma.taskPriority.findUnique({ where: { priority } });
  }

  async update(
    id: number,
    data: TaskPriorityUpdateInput,
  ): Promise<TaskPriority> {
    return await prisma.taskPriority.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.taskPriority.delete({ where: { id } });
  }
}
