import { Router } from "express";
import { makeAuthRouter } from "./modules/auth/auth.routes";
import { makeUserRouter } from "./modules/user/user.routes";
import { container } from "./shared/container";

export const router = Router();

router.use(
  "/user",
  makeUserRouter(container.userController, container.authMiddleware),
);
router.use("/auth", makeAuthRouter(container.authController));
