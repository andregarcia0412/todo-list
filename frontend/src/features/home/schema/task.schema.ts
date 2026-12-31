import { z } from "zod";
import { paginationMetaSchema } from "../../../shared/schema/pagination.schema";

export const taskSchema = z.object({
  id: z.int(),
  title: z.string(),
  description: z.string().nullable(),
  deadline: z
    .string()
    .nullable()
    .transform((date) => (date ? new Date(date) : null)),
  position: z.int().nullable(),
  status: z.enum(["TODO", "DOING", "DONE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  imageUrl: z.string().nullable(),
  createdAt: z.string().transform((date) => new Date(date)),
});

export const paginatedTasksSchema = z.object({
  data: z.array(taskSchema),
  meta: paginationMetaSchema,
});

export const createTaskSchema = z.object({
  title: z.string().min(1, "Enter the task's title").max(255),
  description: z.string().max(512).nullable(),
  deadline: z.date(),
  position: z.int(),
});

export type Task = z.infer<typeof taskSchema>;
export type PaginatedTasks = z.infer<typeof paginatedTasksSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
