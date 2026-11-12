import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.email().max(255),
  password: z.string().min(8).max(72),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
