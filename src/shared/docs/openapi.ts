import { createDocument } from "zod-openapi";
import { userPaths } from "../../modules/user/docs/user.docs";

export const openApiDocument = createDocument({
  openapi: "3.1.0",
  info: { title: "Todo List API", version: "1.0.0" },
  servers: [{ url: "/api/v1" }],
  paths: { ...userPaths },
});
