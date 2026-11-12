import { z } from "zod";

export const createUserSchema = z
  .object({
    name: z.string().trim().min(3).max(100).meta({ example: "John Doe" }),
    email: z.email().max(255).meta({ example: "john.doe@example.com" }),
    password: z.string().min(8).max(72).meta({ example: "P@ssw0rd123" }),
  })
  .meta({ id: "CreateUser" });

export type CreateUserDto = z.infer<typeof createUserSchema>;
