import { z } from "zod";

export const taskDeadlineSchema = z.iso
  .datetime({ offset: true })
  .transform((value) => new Date(value))
  .meta({
    description: "ISO 8601 date-time",
    example: "2026-12-01T18:00:00.000Z",
  });

export const taskPositionSchema = z
  .number()
  .int()
  .min(0)
  .max(2_147_483_647)
  .meta({
    description: "Order of the task in its list (ascending)",
    example: 1,
  });

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(255).meta({ example: "Buy milk" }),
  description: z
    .string()
    .max(512)
    .optional()
    .meta({ example: "Two bottles, skimmed" }),
  deadline: taskDeadlineSchema.optional(),
  position: taskPositionSchema.nullable().optional(),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
