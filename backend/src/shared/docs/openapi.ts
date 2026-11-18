import { createDocument } from "zod-openapi";
import { authPaths } from "../../modules/auth/docs/auth.docs";
import { taskListPaths } from "../../modules/task-list/docs/task-list.docs";
import { taskPaths } from "../../modules/task/docs/task.docs";
import { userPaths } from "../../modules/user/docs/user.docs";
import { securitySchemes } from "./security";

export const openApiDocument = createDocument({
  openapi: "3.1.0",
  info: { title: "Todo List API", version: "1.0.0" },
  servers: [{ url: "/api/v1" }],
  paths: { ...authPaths, ...userPaths, ...taskListPaths, ...taskPaths },
  components: { securitySchemes },
});
