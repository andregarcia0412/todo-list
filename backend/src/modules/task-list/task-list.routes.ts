import { Router } from "express";
import { uploadSingle } from "../../shared/middleware/upload.middleware";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { TaskListController } from "./task-list.controller";

export const makeTaskListRouter = (
  controller: TaskListController,
  auth: AuthMiddleware,
): Router => {
  const router = Router();
  router.use(auth.handle);

  router.post("/me", controller.create);
  router.get("/me", controller.findByUserId);
  router.get("/:id/me", controller.findById);
  router.patch("/:id/me", controller.update);
  router.delete("/:id/me", controller.delete);
  router.put(
    "/:id/me/image",
    uploadSingle("image", 2 * 1024 * 1024),
    controller.putImage,
  );
  router.delete("/:id/me/image", controller.removeImage);

  return router;
};
