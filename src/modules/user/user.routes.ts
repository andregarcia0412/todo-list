import { Router } from "express";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { UserController } from "./user.controller";

export const makeUserRouter = (
  controller: UserController,
  auth: AuthMiddleware,
): Router => {
  const router = Router();

  router.post("/", controller.create);
  router.get("/:id", auth.handle, controller.findById);
  router.patch("/:id", auth.handle, controller.updateById);
  router.delete("/:id", auth.handle, controller.deleteById);

  return router;
};
