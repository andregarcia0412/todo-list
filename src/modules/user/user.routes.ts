import { Router } from "express";
import { AuthMiddleware } from "../auth/middleware/auth.middleware";
import { UserController } from "./user.controller";

export const makeUserRouter = (
  controller: UserController,
  auth: AuthMiddleware,
): Router => {
  const router = Router();
  router.use(auth.handle);

  router.get("/me", controller.findMe);
  router.patch("/me", controller.updateMe);
  router.delete("/me", controller.deleteMe);

  return router;
};
