import { AuthController } from "../modules/auth/auth.controller";
import { AuthService } from "../modules/auth/auth.service";
import { AuthMiddleware } from "../modules/auth/middleware/auth.middleware";
import { JwtProvider } from "../modules/auth/provider/jwt.provider";
import { TaskListRepository } from "../modules/task-list/repository/task-list.repository";
import { TaskListController } from "../modules/task-list/task-list.controller";
import { TaskListService } from "../modules/task-list/task-list.service";
import { TaskRepository } from "../modules/task/repository/task.repository";
import { TaskController } from "../modules/task/task.controller";
import { TaskService } from "../modules/task/task.service";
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
import { S3Provider } from "./provider/storage/s3.provider";

const pinoInstance = createPinoInstance({
  level: env.LOG_LEVEL,
  pretty: env.NODE_ENV !== "production",
});

const logger = new PinoLoggerProvider(pinoInstance) as LoggerProviderPort;
const hashProvider = new BcryptProvider();
const storageProvider = new S3Provider(logger);

const userRepository = new UserRepository();
const userService = new UserService(
  userRepository,
  hashProvider,
  storageProvider,
  logger.child({ module: "UserService" }),
);
redis.on("connect", () => logger.info("Redis connected"));
redis.on("error", (err) => logger.error(`Redis error: ${err.message}`));

const cacheProvider = new RedisProvider(redis);
const jwtProvider = new JwtProvider();
const authService = new AuthService(
  userService,
  jwtProvider,
  cacheProvider,
  hashProvider,
);

const taskListRepository = new TaskListRepository();
const taskListService = new TaskListService(
  taskListRepository,
  storageProvider,
  logger.child({ module: "TaskListService" }),
);

const taskRepository = new TaskRepository();
const taskService = new TaskService(
  taskRepository,
  taskListService,
  storageProvider,
  logger.child({ module: "TaskService" }),
);

export const container = {
  logger,
  httpLogger: makePinoHttpMiddleware(pinoInstance),
  errorHandler: new GlobalErrorHandler(logger),
  userController: new UserController(userService),
  authController: new AuthController(authService),
  authMiddleware: new AuthMiddleware(jwtProvider),
  taskListController: new TaskListController(taskListService),
  taskController: new TaskController(taskService),
};
