import { z } from "zod";
import { TaskWithStatusAndPriority } from "../interface/task.repository.port";
import { taskPrioritySchema, taskStatusSchema } from "./update-task.dto";

export class ReturnTaskDto {
  id: number;
  title: string;
  description: string | null;
  deadline: Date | null;
  position: number | null;
  status: string;
  priority: string;
  imageUrl: string | null;
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    deadline: Date | null,
    position: number | null,
    status: string,
    priority: string,
    imageUrl: string | null,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.deadline = deadline;
    this.position = position;
    this.status = status;
    this.priority = priority;
    this.imageUrl = imageUrl;
    this.createdAt = createdAt;
  }

  static fromEntity(
    task: TaskWithStatusAndPriority,
    imageUrl?: string,
  ): ReturnTaskDto {
    return new ReturnTaskDto(
      task.id,
      task.title,
      task.description,
      task.deadline,
      task.position,
      task.taskStatus.status,
      task.taskPriority.priority,
      imageUrl ?? null,
      task.createdAt,
    );
  }
}

export const taskResponseSchema = z
  .object({
    id: z.number().meta({ example: 1 }),
    title: z.string().meta({ example: "Buy milk" }),
    description: z
      .string()
      .nullable()
      .meta({ example: "Two bottles, skimmed" }),
    deadline: z.iso
      .datetime()
      .nullable()
      .meta({ example: "2026-12-01T18:00:00.000Z" }),
    position: z.number().int().nullable().meta({ example: 1 }),
    status: taskStatusSchema,
    priority: taskPrioritySchema,
    imageUrl: z.url().nullable().meta({
      description:
        "Temporary signed URL to the task image, or null when the task has none",
      example:
        "http://localhost:9000/todo-list/users/1/task-lists/1/task/1/image/4f5d9ff5-192c-434b-87b5-977646d68bc9.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=900&X-Amz-Signature=...",
    }),
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "Task" });
