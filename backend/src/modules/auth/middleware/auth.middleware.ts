import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../../../shared/error/unauthorized.error";
import { JwtProviderPort } from "../provider/jwt.provider.port";

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export class AuthMiddleware {
  constructor(private readonly jwtProvider: JwtProviderPort) {}

  readonly handle = (req: Request, _res: Response, next: NextFunction) => {
    const [scheme, token] =
      req.headers.authorization?.trim().split(/\s+/) ?? [];

    if (scheme?.toLowerCase() !== "bearer" || !token)
      throw new UnauthorizedError("Missing or malformed Authorization header");

    const payload = this.jwtProvider.verifyAccessToken(token);
    const userId = typeof payload === "string" ? NaN : Number(payload.sub);

    if (!Number.isInteger(userId) || userId <= 0)
      throw new UnauthorizedError("Invalid or expired access token");

    req.userId = userId;
    next();
  };
}
