import { z } from "zod";

export type AuthUser = {
  name: string;
};

const accessTokenClaimsSchema = z.object({
  name: z.string(),
});

const decodeJwtPayload = (token: string): unknown => {
  const [, payload] = token.split(".");
  if (!payload) return null;

  const base64 = payload
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(payload.length / 4) * 4, "=");
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

  return JSON.parse(new TextDecoder().decode(bytes));
};

export const getUserFromToken = (token: string): AuthUser | null => {
  try {
    const claims = accessTokenClaimsSchema.safeParse(decodeJwtPayload(token));
    return claims.success ? { name: claims.data.name } : null;
  } catch {
    return null;
  }
};
