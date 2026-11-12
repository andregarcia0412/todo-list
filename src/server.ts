import { app } from "./app";
import { env } from "./shared/config/env";
import { container } from "./shared/container";

const { logger } = container;

app.listen(env.PORT, () => {
  logger.info(`🚀 Service running on port ${env.PORT}`);
  logger.info(`📚 Swagger docs on http://localhost:${env.PORT}/docs`);
});
