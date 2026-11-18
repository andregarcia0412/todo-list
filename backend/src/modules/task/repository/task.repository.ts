import {
  TaskInclude,
  TaskUncheckedCreateInput,
  TaskUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import {
  TaskRepositoryPort,
  TaskWithStatusAndPriority,
} from "../interface/task.repository.port";

const include = {
  taskStatus: true,
  taskPriority: true,
} as const satisfies TaskInclude;

export class TaskRepository implements TaskRepositoryPort {
  async save(
    data: TaskUncheckedCreateInput,
  ): Promise<TaskWithStatusAndPriority> {
    return await prisma.task.create({ data, include });
  }

  async findById(id: number): Promise<TaskWithStatusAndPriority | null> {
    return await prisma.task.findUnique({ where: { id }, include });
  }

  async findByTaskListId(
    taskListId: number,
    skip: number,
    take: number,
  ): Promise<[TaskWithStatusAndPriority[], number]> {
    const where = { taskListId };
    return await prisma.$transaction([
      prisma.task.findMany({
        where,
        orderBy: [
          { position: { sort: "asc", nulls: "last" } },
          { createdAt: "desc" },
          { id: "desc" },
        ],
        skip,
        take,
        include,
      }),
      prisma.task.count({ where }),
    ]);
  }

  async update(
    id: number,
    data: TaskUpdateInput,
  ): Promise<TaskWithStatusAndPriority> {
    return await prisma.task.update({ where: { id }, data, include });
  }

  async delete(id: number): Promise<void> {
    await prisma.task.delete({ where: { id } });
  }
}
