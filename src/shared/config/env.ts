import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  LOG_LEVEL: z
    .enum(["trace", "debug", "info", "warn", "error", "fatal"])
    .default("debug"),
  DATABASE_URL: z.string().min(1),

  BCRYPT_SALT: z.coerce.number().int().positive().default(10),
});

export type Env = z.infer<typeof envSchema>;

const raw = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value !== ""),
);

const parsed = envSchema.safeParse(raw);

if (!parsed.success) {
  console.error("Invalid ENV variables:\n" + z.prettifyError(parsed.error));
  process.exit(1);
}

export const env = parsed.data;
