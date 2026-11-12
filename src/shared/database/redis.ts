import { Redis } from "ioredis";
import { env } from "../config/env";

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  db: env.REDIS_DB,

  connectTimeout: 2_000,
  commandTimeout: 5_000,
  maxRetriesPerRequest: 3,
  retryStrategy: (times) => Math.min(times * 200, 5_000),
});

export { redis };
