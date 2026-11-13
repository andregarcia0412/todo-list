import { z } from "zod";

export const updateTaskListSchema = z
  .object({
    title: z.string().trim().min(1).max(100).optional(),
    description: z.string().max(512).nullable().optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
  });

export type UpdateTaskListDto = z.infer<typeof updateTaskListSchema>;
