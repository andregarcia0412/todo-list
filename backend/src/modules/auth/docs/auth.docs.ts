import { z } from "zod";
import { ZodOpenApiPathsObject, ZodOpenApiResponseObject } from "zod-openapi";
import { errorResponseSchema } from "../../../shared/error/docs/error.docs";
import { createUserSchema } from "../../user/dto/create-user.dto";
import { authRequestSchema } from "../dto/auth-request.dto";
import { authResponseSchema } from "../dto/auth-response.dto";
import { refreshTokenSchema } from "../dto/refresh-token.dto";

const jsonContent = (schema: z.ZodType) => ({
  "application/json": { schema },
});

const errorResponse = (description: string): ZodOpenApiResponseObject => ({
  description,
  content: jsonContent(errorResponseSchema),
});

const tokensIssued = (description: string): ZodOpenApiResponseObject => ({
  description,
  content: jsonContent(authResponseSchema),
});

export const authPaths: ZodOpenApiPathsObject = {
  "/auth/register": {
    post: {
      tags: ["Auth"],
      summary: "Register a user",
      description:
        "Creates a new user and returns an access/refresh token pair, so the client is logged in right after signing up.",
      requestBody: { content: jsonContent(createUserSchema) },
      responses: {
        201: tokensIssued("User created and tokens issued"),
        400: errorResponse("Validation failed or invalid JSON body"),
        409: errorResponse("Email already in use"),
      },
    },
  },
  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Log in with email and password",
      description:
        "Returns an access/refresh token pair. A wrong password and an unknown email return the same 401, so the response does not reveal whether an email is registered.",
      requestBody: { content: jsonContent(authRequestSchema) },
      responses: {
        200: tokensIssued("Credentials valid, tokens issued"),
        400: errorResponse("Validation failed or invalid JSON body"),
        401: errorResponse("Incorrect email or password"),
        403: errorResponse("User is inactive"),
      },
    },
  },
  "/auth/refresh": {
    post: {
      tags: ["Auth"],
      summary: "Exchange a refresh token for a new token pair",
      description:
        "Refresh tokens are single-use: the token sent is revoked and a new pair is returned. Sending the same refresh token twice returns 401.",
      requestBody: { content: jsonContent(refreshTokenSchema) },
      responses: {
        200: tokensIssued(
          "New tokens issued; the previous refresh token is revoked",
        ),
        400: errorResponse("Validation failed or malformed JWT"),
        401: errorResponse(
          "Refresh token invalid, expired, already used, or user no longer exists",
        ),
        403: errorResponse("User is inactive"),
      },
    },
  },
  "/auth/logout": {
    post: {
      tags: ["Auth"],
      summary: "Log out by revoking a refresh token",
      description:
        "Revokes the refresh token so it can no longer be used. Access tokens already issued stay valid until they expire.",
      requestBody: { content: jsonContent(refreshTokenSchema) },
      responses: {
        204: { description: "Refresh token revoked" },
        400: errorResponse("Validation failed or malformed JWT"),
        401: errorResponse("Refresh token invalid or expired"),
      },
    },
  },
};
