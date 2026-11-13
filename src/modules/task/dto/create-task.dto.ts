import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(255),
  description: z.string().max(512).optional(),
  deadline: z.date().optional(),
  taskListId: z.coerce.number().int().positive(),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
