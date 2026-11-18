import { z } from "zod";
import { TaskList } from "../../../../generated/prisma/browser";

export class ReturnTaskListDto {
  id: number;
  title: string;
  description: string | null;
  imageUrl: string | null;
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    imageUrl: string | null,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.imageUrl = imageUrl;
    this.createdAt = createdAt;
  }

  static fromEntity(taskList: TaskList, imageUrl?: string): ReturnTaskListDto {
    return new ReturnTaskListDto(
      taskList.id,
      taskList.title,
      taskList.description,
      imageUrl ?? null,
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
    imageUrl: z.url().nullable().meta({
      description:
        "Temporary signed URL to the task list image, or null when the list has none",
      example:
        "http://localhost:9000/todo-list/users/1/task-lists/1/image/4f5d9ff5-192c-434b-87b5-977646d68bc9.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=900&X-Amz-Signature=...",
    }),
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "TaskList" });
