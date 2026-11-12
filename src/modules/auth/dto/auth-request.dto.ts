import { z } from "zod";

export const authRequestSchema = z
  .object({
    email: z.email().max(255).meta({ example: "john.doe@example.com" }),
    password: z.string().min(8).max(72).meta({ example: "P@ssw0rd123" }),
  })
  .meta({ id: "AuthRequest" });

export type AuthRequestDto = z.infer<typeof authRequestSchema>;
