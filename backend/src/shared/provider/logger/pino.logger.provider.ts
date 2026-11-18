import pino, { Level, Logger } from "pino";
import { LogContext, LoggerProviderPort } from "./logger.provider.port";

type PinoOptions = {
  level: Level;
  pretty: boolean;
};

export const createPinoInstance = ({ level, pretty }: PinoOptions): Logger => {
  return pino({
    level,
    transport: pretty ? { target: "pino-pretty" } : undefined,
  });
};

export class PinoLoggerProvider implements LoggerProviderPort {
  constructor(private readonly pino: Logger) {}

  debug(message: string, context?: LogContext): void {
    this.pino.debug(context, message);
  }
  info(message: string, context?: LogContext): void {
    this.pino.info(context, message);
  }
  warn(message: string, context?: LogContext): void {
    this.pino.warn(context, message);
  }
  error(message: string, context?: LogContext): void {
    this.pino.error(context, message);
  }
  child(bindings: LogContext): LoggerProviderPort {
    return new PinoLoggerProvider(this.pino.child(bindings));
  }
}
