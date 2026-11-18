import { randomUUID } from "node:crypto";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { env } from "../../../shared/config/env";
import { UnauthorizedError } from "../../../shared/error/unauthorized.error";
import { JwtProviderPort, RefreshTokenPayload } from "./jwt.provider.port";

export class JwtProvider implements JwtProviderPort {
  private readonly accessSecret = env.JWT_ACCESS_SECRET;
  private readonly refreshSecret = env.JWT_REFRESH_SECRET;
  private readonly accessExpiresIn = env.JWT_ACCESS_EXPIRES_IN;
  private readonly refreshExpiresIn = env.JWT_REFRESH_EXPIRES_IN;

  generateAccessToken(subject: string, payload: Record<string, any>): string {
    return jwt.sign({ ...payload }, this.accessSecret, {
      subject,
      expiresIn: this.accessExpiresIn as SignOptions["expiresIn"],
    });
  }

  generateRefreshToken(subject: string): string {
    return jwt.sign({}, this.refreshSecret, {
      subject,
      jwtid: randomUUID(),
      expiresIn: this.refreshExpiresIn as SignOptions["expiresIn"],
    });
  }

  verifyAccessToken(token: string): string | JwtPayload {
    try {
      return jwt.verify(token, this.accessSecret);
    } catch {
      throw new UnauthorizedError("Invalid or expired access token");
    }
  }

  verifyRefreshToken(token: string): RefreshTokenPayload {
    let decoded: string | JwtPayload;
    try {
      decoded = jwt.verify(token, this.refreshSecret);
    } catch {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }

    if (
      typeof decoded === "string" ||
      typeof decoded.sub !== "string" ||
      typeof decoded.jti !== "string" ||
      typeof decoded.exp !== "number" ||
      typeof decoded.iat !== "number"
    ) {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }

    return decoded as RefreshTokenPayload;
  }
}
