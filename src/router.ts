import { Router } from "express";
import { makeUserRouter } from "./modules/user/user.routes";
import { container } from "./shared/container";

export const router = Router();

router.use("/user", makeUserRouter(container.userController));
