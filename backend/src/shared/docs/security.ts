import { ZodOpenApiComponentsObject } from "zod-openapi";

export const securitySchemes: ZodOpenApiComponentsObject["securitySchemes"] = {
  bearerAuth: {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
    description:
      "Paste the accessToken from POST /auth/login or /auth/register (without the 'Bearer ' prefix).",
  },
};

export const bearerAuth = [{ bearerAuth: [] }];
