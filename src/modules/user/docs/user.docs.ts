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

const idParams = z.object({
  id: z
    .number()
    .int()
    .positive()
    .max(2_147_483_647)
    .meta({ description: "User id", example: 1 }),
});

export const userPaths: ZodOpenApiPathsObject = {
  "/user": {
    post: {
      tags: ["Users"],
      summary: "Create a user",
      requestBody: { content: jsonContent(createUserSchema) },
      responses: {
        201: {
          description: "User created",
          content: jsonContent(userResponseSchema),
        },
        400: errorResponse("Validation failed or invalid JSON body"),
        409: errorResponse("Email already in use"),
      },
    },
  },
  "/user/{id}": {
    get: {
      tags: ["Users"],
      summary: "Find a user by id",
      security: bearerAuth,
      requestParams: { path: idParams },
      responses: {
        200: {
          description: "User found",
          content: jsonContent(userResponseSchema),
        },
        400: errorResponse("Invalid id"),
        401: errorResponse("Missing, invalid or expired access token"),
        403: errorResponse("The id does not belong to the authenticated user"),
        404: errorResponse("User not found"),
      },
    },
    patch: {
      tags: ["Users"],
      summary: "Update a user",
      security: bearerAuth,
      requestParams: { path: idParams },
      requestBody: { content: jsonContent(updateUserSchema) },
      responses: {
        200: {
          description: "User updated",
          content: jsonContent(userResponseSchema),
        },
        400: errorResponse("Invalid id or validation failed"),
        401: errorResponse("Missing, invalid or expired access token"),
        403: errorResponse("The id does not belong to the authenticated user"),
        404: errorResponse("User not found"),
        409: errorResponse("Email already in use"),
      },
    },
    delete: {
      tags: ["Users"],
      summary: "Delete a user",
      security: bearerAuth,
      requestParams: { path: idParams },
      responses: {
        204: { description: "User deleted" },
        400: errorResponse("Invalid id"),
        401: errorResponse("Missing, invalid or expired access token"),
        403: errorResponse("The id does not belong to the authenticated user"),
        404: errorResponse("User not found"),
      },
    },
  },
};
