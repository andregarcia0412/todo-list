import { env } from "../../config/env";
import { LoggerProviderPort } from "./logger.provider.port";
import { makePinoHttpMiddleware } from "./middleware/pino.http.middleware";
import { createPinoInstance, PinoLoggerProvider } from "./pino.logger.provider";

const pinoInstance = createPinoInstance({
  level: env.LOG_LEVEL,
  pretty: env.NODE_ENV !== "production",
});

export const container = {
  logger: new PinoLoggerProvider(pinoInstance) as LoggerProviderPort,
  httpLogger: makePinoHttpMiddleware(pinoInstance),
};
