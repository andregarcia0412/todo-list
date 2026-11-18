import { Router } from "express";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { uploadSingle } from "../../shared/middleware/upload.middleware";
import { TaskController } from "./task.controller";

export const makeTaskRouter = (
  controller: TaskController,
  auth: AuthMiddleware,
): Router => {
  const router = Router({ mergeParams: true });
  router.use(auth.handle);

  router.post("/", controller.create);
  router.get("/", controller.findByTaskListId);
  router.patch("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.put(
    "/:id/image",
    uploadSingle("image", 2 * 1024 * 1024),
    controller.putImage,
  );

  return router;
};
