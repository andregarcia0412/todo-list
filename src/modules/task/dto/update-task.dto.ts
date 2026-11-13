import { z } from "zod";

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1).max(255).optional(),
  description: z.string().max(512).optional(),
  deadline: z.date().optional(),
  status: z.enum(["TODO", "DOING", "DONE"]).optional(),
});

export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
