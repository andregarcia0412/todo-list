import { LoggerProviderPort } from "./logger.provider.port";
import { makePinoHttpMiddleware } from "./middleware/pino.http.middleware";
import { createPinoInstance, PinoLoggerProvider } from "./pino.logger.provider";

const pinoInstance = createPinoInstance();

export const container = {
  logger: new PinoLoggerProvider(pinoInstance) as LoggerProviderPort,
  httpLogger: makePinoHttpMiddleware(pinoInstance),
};
