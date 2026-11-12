import { env } from "./shared/config/env";
import { app } from "./app";
import { container } from "./shared/container";

const { logger } = container;

app.listen(env.PORT, () => {
  logger.info(`🚀 Service running on port ${env.PORT}`);
});
