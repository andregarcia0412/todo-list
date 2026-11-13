import { Router } from "express";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { UserController } from "./user.controller";

export const makeUserRouter = (
  controller: UserController,
  auth: AuthMiddleware,
): Router => {
  const router = Router();

  router.get("/me", auth.handle, controller.findMe);
  router.patch("/me", auth.handle, controller.updateMe);
  router.delete("/me", auth.handle, controller.deleteMe);

  return router;
};
