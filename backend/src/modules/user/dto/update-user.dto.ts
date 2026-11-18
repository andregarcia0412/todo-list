import { z } from "zod";

export const updateUserSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .meta({ example: "John Doe" })
      .optional(),
    email: z
      .email()
      .max(255)
      .meta({ example: "john.doe@example.com" })
      .optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided",
  });

export type UpdateUserDto = z.infer<typeof updateUserSchema>;
