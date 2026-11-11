import express from "express";
import { router } from "./router";
import { container } from "./shared/provider/logger/container";

const app = express();

app.use(container.httpLogger);
app.use(express.json());

app.use("/api/v1", router);

export { app };
