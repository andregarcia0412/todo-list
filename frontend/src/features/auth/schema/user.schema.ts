import { z } from "zod";

export const userSchema = z.object({
  id: z.int(),
  name: z.string(),
  email: z.string(),
  avatarUrl: z.string().nullable(),
  status: z.string(),
  createdAt: z.string(),
});

export type User = z.infer<typeof userSchema>;
