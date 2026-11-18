import "dotenv/config";
import { z } from "zod";
import { resolveDatabaseUrl } from "./database-url";

const envSchema = z
  .object({
    PORT: z.coerce.number().int().positive().default(3000),
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    LOG_LEVEL: z
      .enum(["trace", "debug", "info", "warn", "error", "fatal"])
      .default("debug"),

    DATABASE_URL: z.string().min(1).optional(),
    DB_HOST: z.string().min(1).default("localhost"),
    DB_PORT: z.coerce.number().int().positive().default(5432),
    DB_USER: z.string().min(1).optional(),
    DB_PASSWORD: z.string().min(1).optional(),
    DB_NAME: z.string().min(1).optional(),

    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_ACCESS_EXPIRES_IN: z.string(),
    JWT_REFRESH_EXPIRES_IN: z.string(),
    JWT_REFRESH_SECRET: z.string().min(32),

    BCRYPT_SALT: z.coerce.number().int().positive().default(10),

    REDIS_HOST: z.string().min(1).default("localhost"),
    REDIS_PORT: z.coerce.number().int().positive().default(6379),
    REDIS_PASSWORD: z.string().min(1).optional(),
    REDIS_DB: z.coerce.number().int().min(0).default(0),

    AWS_REGION: z.string().min(1).default("us-east-1"),
    AWS_ACCESS_KEY_ID: z.string().min(1),
    AWS_SECRET_ACCESS_KEY: z.string().min(1),
    S3_BUCKET: z.string().min(1),
    S3_ENDPOINT: z.url().optional(),
    S3_PUBLIC_ENDPOINT: z.url().optional(),
  })
  .transform((vars, ctx) => {
    const databaseUrl = resolveDatabaseUrl(vars);

    if (!databaseUrl) {
      ctx.addIssue({
        code: "custom",
        path: ["DATABASE_URL"],
        message:
          "Set DATABASE_URL or DB_USER + DB_NAME (with DB_PASSWORD, DB_HOST, DB_PORT)",
      });
      return z.NEVER;
    }

    return { ...vars, DATABASE_URL: databaseUrl };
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
