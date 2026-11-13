import { Task } from "../../../../generated/prisma/browser";
import {
  TaskCreateInput,
  TaskUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { TaskRepositoryPort } from "../interface/task.repository.port";

export class TaskRepository implements TaskRepositoryPort {
  async save(data: TaskCreateInput): Promise<Task> {
    return await prisma.task.create({ data });
  }

  async findById(id: number): Promise<Task | null> {
    return await prisma.task.findUnique({ where: { id } });
  }

  async findByTaskListId(
    taskListId: number,
    skip: number,
    take: number,
  ): Promise<[Task[], number]> {
    const where = { taskListId };
    return await prisma.$transaction([
      prisma.task.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip,
        take,
      }),
      prisma.task.count({ where }),
    ]);
  }

  async update(id: number, data: TaskUpdateInput): Promise<Task> {
    return await prisma.task.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }
}
