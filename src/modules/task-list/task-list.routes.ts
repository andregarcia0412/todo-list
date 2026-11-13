import { Router } from "express";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { TaskController } from "../task/task.controller";
import { TaskListController } from "./task-list.controller";

export const makeTaskListRouter = (
  controller: TaskListController,
  taskController: TaskController,
  auth: AuthMiddleware,
): Router => {
  const router = Router();
  router.use(auth.handle);

  router.post("/me", controller.create);
  router.get("/me", controller.findByUserId);
  router.patch("/:id/me", controller.update);
  router.delete("/:id/me", controller.delete);

  router.post("/:taskListId/tasks", taskController.create);
  router.get("/:taskListId/tasks", taskController.findByTaskListId);
  router.patch("/:taskListId/tasks/:id", taskController.update);
  router.delete("/:taskListId/tasks/:id", taskController.delete);

  return router;
};
