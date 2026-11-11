import type { RequestHandler } from "express";
import type { Logger } from "pino";
import { pinoHttp } from "pino-http";

const formatMessage = (method = "", status: number, url = "", ms: number) =>
  `[HTTP] ${method} - ${status} - ${url} - ${ms.toFixed(0)}ms`;

export function makePinoHttpMiddleware(logger: Logger): RequestHandler {
  return pinoHttp({
    logger,
    customLogLevel(_req, res, err) {
      if (err || res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
    customSuccessMessage: (req, res, responseTime) =>
      formatMessage(req.method, res.statusCode, req.url, responseTime),
    customErrorMessage: (req, res, err) =>
      `${formatMessage(req.method, res.statusCode, req.url, 0)} - ${err.message}`,
    customSuccessObject: () => ({}),
  });
}
