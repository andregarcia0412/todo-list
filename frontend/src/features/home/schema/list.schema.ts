import { z } from "zod";

export const createListSchema = z.object({
  title: z.string().trim().min(1, "Enter the list's name").max(100),
  description: z.string().trim().max(512).optional(),
});

export const listSchema = z.object({
  id: z.int(),
  title: z.string(),
  description: z.string().nullable(),
  imageUrl: z.string().nullable(),
  createdAt: z.string().transform((date) => new Date(date)),
});

export type CreateListInput = z.infer<typeof createListSchema>;
export type List = z.infer<typeof listSchema>;
