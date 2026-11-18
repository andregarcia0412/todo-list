import { Router } from "express";
import { makeAuthRouter } from "./modules/auth/auth.routes";
import { makeTaskListRouter } from "./modules/task-list/task-list.routes";
import { makeTaskRouter } from "./modules/task/task.routes";
import { makeUserRouter } from "./modules/user/user.routes";
import { container } from "./shared/container";

export const router = Router();

router.use(
  "/user",
  makeUserRouter(container.userController, container.authMiddleware),
);
router.use("/auth", makeAuthRouter(container.authController));
router.use(
  "/task-list/:taskListId/tasks",
  makeTaskRouter(container.taskController, container.authMiddleware),
);
router.use(
  "/task-list",
  makeTaskListRouter(container.taskListController, container.authMiddleware),
);
