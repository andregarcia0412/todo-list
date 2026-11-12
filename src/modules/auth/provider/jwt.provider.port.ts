import { JwtPayload } from "jsonwebtoken";

export type RefreshTokenPayload = {
  sub: string;
  jti: string;
  exp: number;
  iat: number;
};

export interface JwtProviderPort {
  generateAccessToken(subject: string, payload?: object): string;
  generateRefreshToken(subject: string): string;
  verifyAccessToken(token: string): string | JwtPayload;
  verifyRefreshToken(token: string): RefreshTokenPayload;
}

export const JwtProviderPort = Symbol("JwtProviderPort");
