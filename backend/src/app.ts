import express from "express";
import { env } from "node:process";
import swaggerUi from "swagger-ui-express";
import { router } from "./router";
import { container } from "./shared/container";
import { openApiDocument } from "./shared/docs/openapi";
import cors from "cors";

const app = express();

app.use(container.httpLogger);
app.use(express.json());
app.use(cors());

if (env.NODE_ENV !== "production") {
  app.get("/docs.json", (_req, res) => res.json(openApiDocument));
  app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(openApiDocument, {
      swaggerOptions: { persistAuthorization: true },
    }),
  );
}

app.use("/api/v1", router);
app.use(container.errorHandler.handle);
export { app };
