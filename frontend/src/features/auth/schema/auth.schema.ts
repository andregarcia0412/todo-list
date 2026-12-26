import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Enter your name")
      .min(3, "Name must be at least 3 characters long")
      .max(100),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, "Enter your email")
      .max(255)
      .pipe(z.email("Invalid email")),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(72),
    confirmPassword: z.string().min(1, "Confirm your password").max(72),
  })
  .superRefine((form, ctx) => {
    if (form.password !== form.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords don't match",
      });
    }
  });

export type RegisterFormInput = z.input<typeof registerSchema>;
export type RegisterForm = z.output<typeof registerSchema>;

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Enter your email")
    .max(255)
    .pipe(z.email("Invalid email")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(72),
});

export type LoginFormInput = z.input<typeof loginSchema>;
export type LoginForm = z.output<typeof loginSchema>;
