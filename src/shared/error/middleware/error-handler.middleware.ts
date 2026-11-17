import { NextFunction, Request, Response } from "express";
import { z, ZodError } from "zod";
import { Prisma } from "../../../../generated/prisma/client";
import { LoggerProviderPort } from "../../provider/logger/logger.provider.port";
import { ApiError } from "../api.error";
import multer from "multer";

export class GlobalErrorHandler {
  constructor(private readonly logger: LoggerProviderPort) {}

  readonly handle = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    if (res.headersSent) return next(err);

    if (err instanceof ApiError) {
      return this.send(res, err.message, err.statusCode, err.statusMessage);
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      return this.handlePrismaError(err, res);
    }

    if (err instanceof ZodError) {
      const { formErrors, fieldErrors } = z.flattenError(err);

      res.status(400).json({
        message: formErrors[0] ?? "Validation failed",
        statusMessage: "BAD_REQUEST",
        errors: fieldErrors,
      });
      return;
    }

    if (err instanceof multer.MulterError) {
      return err.code === "LIMIT_FILE_SIZE"
        ? this.send(res, "File too large", 413, "PAYLOAD_TOO_LARGE")
        : this.send(res, err.message, 400, "BAD_REQUEST");
    }

    if (this.isJsonParseError(err)) {
      return this.send(res, "Invalid JSON body", 400, "BAD_REQUEST");
    }

    this.logger.error("Unhandled error", {
      err,
      method: req.method,
      url: req.originalUrl,
    });

    return this.send(
      res,
      "Internal server error",
      500,
      "INTERNAL_SERVER_ERROR",
    );
  };

  private handlePrismaError(
    err: Prisma.PrismaClientKnownRequestError,
    res: Response,
  ) {
    switch (err.code) {
      case "P2002":
        return this.send(res, "Resource already exists", 409, "CONFLICT");
      case "P2025":
        return this.send(res, "Resource not found", 404, "NOT_FOUND");
      default:
        this.logger.error("Unhandled Prisma error", { err, code: err.code });
        return this.send(
          res,
          "Internal server error",
          500,
          "INTERNAL_SERVER_ERROR",
        );
    }
  }

  private isJsonParseError(err: unknown): boolean {
    return (
      typeof err === "object" &&
      err !== null &&
      "type" in err &&
      err.type === "entity.parse.failed"
    );
  }

  private send(
    res: Response,
    message: string,
    statusCode: number,
    statusMessage: string,
  ): void {
    res.status(statusCode).json({ message, statusMessage });
  }
}
