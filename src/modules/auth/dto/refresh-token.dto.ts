import { z } from "zod";

export const refreshTokenSchema = z
  .object({
    refreshToken: z.jwt(),
  })
  .meta({ id: "RefreshToken" });

export type RefreshTokenDto = z.infer<typeof refreshTokenSchema>;
