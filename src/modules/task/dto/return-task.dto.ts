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
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    deadline: Date | null,
    position: number | null,
    status: string,
    priority: string,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.deadline = deadline;
    this.position = position;
    this.status = status;
    this.priority = priority;
    this.createdAt = createdAt;
  }

  static fromEntity(task: TaskWithStatusAndPriority): ReturnTaskDto {
    return new ReturnTaskDto(
      task.id,
      task.title,
      task.description,
      task.deadline,
      task.position,
      task.taskStatus.status,
      task.taskPriority.priority,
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
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "Task" });
