import { z } from "zod";
import { TaskList } from "../../../../generated/prisma/browser";

export class ReturnTaskListDto {
  id: number;
  title: string;
  description: string | null;
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.createdAt = createdAt;
  }

  static fromEntity(taskList: TaskList): ReturnTaskListDto {
    return new ReturnTaskListDto(
      taskList.id,
      taskList.title,
      taskList.description,
      taskList.createdAt,
    );
  }
}

export const taskListResponseSchema = z
  .object({
    id: z.number().meta({ example: 1 }),
    title: z.string().meta({ example: "Groceries" }),
    description: z
      .string()
      .nullable()
      .meta({ example: "Things to buy this week" }),
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "TaskList" });
