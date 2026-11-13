import { z } from "zod";
import { ZodOpenApiPathsObject, ZodOpenApiResponseObject } from "zod-openapi";
import { bearerAuth } from "../../../shared/docs/security";
import { errorResponseSchema } from "../../../shared/error/docs/error.docs";
import { createUserSchema } from "../dto/create-user.dto";
import { userResponseSchema } from "../dto/return-user.dto";
import { updateUserSchema } from "../dto/update-user.dto";

const jsonContent = (schema: z.ZodType) => ({
  "application/json": { schema },
});

const errorResponse = (description: string): ZodOpenApiResponseObject => ({
  description,
  content: jsonContent(errorResponseSchema),
});

export const userPaths: ZodOpenApiPathsObject = {
  "/user/me": {
    get: {
      tags: ["Users"],
      summary: "Get the authenticated user",
      security: bearerAuth,
      responses: {
        200: {
          description: "User found",
          content: jsonContent(userResponseSchema),
        },
        401: errorResponse("Missing, invalid or expired access token"),
        404: errorResponse("User not found"),
      },
    },
    patch: {
      tags: ["Users"],
      summary: "Update the authenticated user",
      security: bearerAuth,
      requestBody: { content: jsonContent(updateUserSchema) },
      responses: {
        200: {
          description: "User updated",
          content: jsonContent(userResponseSchema),
        },
        400: errorResponse("Validation failed or invalid JSON body"),
        401: errorResponse("Missing, invalid or expired access token"),
        404: errorResponse("User not found"),
        409: errorResponse("Email already in use"),
      },
    },
    delete: {
      tags: ["Users"],
      summary: "Delete the authenticated user",
      security: bearerAuth,
      responses: {
        204: { description: "User deleted" },
        401: errorResponse("Missing, invalid or expired access token"),
        404: errorResponse("User not found"),
      },
    },
  },
};
