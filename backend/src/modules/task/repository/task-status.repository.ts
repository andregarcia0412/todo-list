import { TaskStatus } from "../../../../generated/prisma/browser";
import {
  TaskStatusCreateInput,
  TaskStatusUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { TaskStatusRepositoryPort } from "../interface/task-status.repository.port";

export class TaskStatusRepository implements TaskStatusRepositoryPort {
  async save(data: TaskStatusCreateInput): Promise<TaskStatus> {
    return await prisma.taskStatus.create({ data });
  }

  async findById(id: number): Promise<TaskStatus | null> {
    return await prisma.taskStatus.findUnique({ where: { id } });
  }

  async findByStatus(status: string): Promise<TaskStatus | null> {
    return await prisma.taskStatus.findUnique({ where: { status } });
  }

  async update(id: number, data: TaskStatusUpdateInput): Promise<TaskStatus> {
    return await prisma.taskStatus.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.taskStatus.delete({ where: { id } });
  }
}
