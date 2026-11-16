import { z } from "zod";
import { taskDeadlineSchema, taskPositionSchema } from "./create-task.dto";

export const taskStatusSchema = z
  .enum(["TODO", "DOING", "DONE"])
  .meta({ id: "TaskStatus", example: "DOING" });

export const taskPrioritySchema = z
  .enum(["LOW", "MEDIUM", "HIGH"])
  .meta({ id: "TaskPriority", example: "MEDIUM" });

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1).max(255).optional(),
    description: z.string().max(512).nullable().optional(),
    deadline: taskDeadlineSchema.nullable().optional(),
    position: taskPositionSchema.nullable().optional(),
    status: taskStatusSchema.optional(),
    priority: taskPrioritySchema.optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
  });

export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
