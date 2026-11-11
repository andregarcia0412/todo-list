import "dotenv/config";
import { app } from "./app";
import { container } from "./shared/provider/logger/container";

const port = process.env.PORT || 3000;
const { logger } = container;

app.listen(port, () => {
  logger.info(`🚀 Service running on port ${port}`);
});
