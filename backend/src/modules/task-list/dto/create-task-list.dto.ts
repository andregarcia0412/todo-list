import { z } from "zod";

export const createTaskListSchema = z.object({
  title: z.string().trim().min(1).max(100),
  description: z.string().max(512).optional(),
});

export type CreateTaskListDto = z.infer<typeof createTaskListSchema>;
