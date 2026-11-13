import { TaskList } from "../../../../generated/prisma/browser";
import {
  TaskListUncheckedCreateInput,
  TaskListUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { TaskListRepositoryPort } from "../interface/task-list.repository.port";

export class TaskListRepository implements TaskListRepositoryPort {
  async save(data: TaskListUncheckedCreateInput): Promise<TaskList> {
    return await prisma.taskList.create({ data });
  }

  async findById(id: number): Promise<TaskList | null> {
    return await prisma.taskList.findUnique({ where: { id } });
  }

  async findByUserId(userId: number): Promise<TaskList[]> {
    return await prisma.taskList.findMany({ where: { userId } });
  }

  async update(id: number, data: TaskListUpdateInput): Promise<TaskList> {
    return await prisma.taskList.update({ where: { id }, data });
  }

  async delete(id: number): Promise<void> {
    await prisma.taskList.delete({ where: { id } });
  }
}
