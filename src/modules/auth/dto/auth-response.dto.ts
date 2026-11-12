import { z } from "zod";

export const authResponseSchema = z
  .object({
    accessToken: z.jwt(),
    refreshToken: z.jwt(),
  })
  .meta({ id: "AuthResponse" });

export type AuthResponseDto = z.infer<typeof authResponseSchema>;
