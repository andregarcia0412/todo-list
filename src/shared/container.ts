import { UserRepository } from "../modules/user/repository/user.repository";
import { UserController } from "../modules/user/user.controller";
import { UserService } from "../modules/user/user.service";
import { env } from "./config/env";
import { redis } from "./database/redis";
import { GlobalErrorHandler } from "./error/middleware/error-handler.middleware";
import { RedisProvider } from "./provider/cache/redis.provider";
import { BcryptProvider } from "./provider/hash/bcrypt.provider";
import { LoggerProviderPort } from "./provider/logger/logger.provider.port";
import { makePinoHttpMiddleware } from "./provider/logger/middleware/pino.http.middleware";
import {
  createPinoInstance,
  PinoLoggerProvider,
} from "./provider/logger/pino.logger.provider";

const pinoInstance = createPinoInstance({
  level: env.LOG_LEVEL,
  pretty: env.NODE_ENV !== "production",
});

const logger = new PinoLoggerProvider(pinoInstance) as LoggerProviderPort;
const hashProvider = new BcryptProvider();
const userRepository = new UserRepository();
const userService = new UserService(userRepository, hashProvider);
redis.on("connect", () => logger.info("Redis connected"));
redis.on("error", (err) => logger.error(`Redis error: ${err.message}`));

const cacheProvider = new RedisProvider(redis);

export const container = {
  logger,
  httpLogger: makePinoHttpMiddleware(pinoInstance),
  errorHandler: new GlobalErrorHandler(logger),
  userController: new UserController(userService),
};
