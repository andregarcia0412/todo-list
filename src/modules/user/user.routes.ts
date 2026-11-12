import { Router } from "express";
import { UserController } from "./user.controller";

export const makeUserRouter = (controller: UserController): Router => {
  const router = Router();

  router.post("/", controller.create);
  router.get("/:id", controller.findById);
  router.patch("/:id", controller.updateById);
  router.delete("/:id", controller.deleteById);

  return router;
};
