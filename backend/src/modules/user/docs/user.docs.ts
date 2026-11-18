import { z } from "zod";
import { ZodOpenApiPathsObject, ZodOpenApiResponseObject } from "zod-openapi";
import { bearerAuth } from "../../../shared/docs/security";
import { errorResponseSchema } from "../../../shared/error/docs/error.docs";
import { userResponseSchema } from "../dto/return-user.dto";
import { updateUserSchema } from "../dto/update-user.dto";

const jsonContent = (schema: z.ZodType) => ({
  "application/json": { schema },
});

const avatarUploadSchema = z
  .object({
    avatar: z.file().meta({
      description: "JPEG, PNG or WEBP image, up to 2 MB",
    }),
  })
  .meta({ id: "AvatarUpload" });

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
  "/user/me/avatar": {
    put: {
      tags: ["Users"],
      summary: "Upload or replace the authenticated user's avatar",
      description:
        "Send the image as multipart/form-data in the `avatar` field. The file type is detected from its content, not from the filename or Content-Type. The previous avatar, if any, is removed.",
      security: bearerAuth,
      requestBody: {
        required: true,
        content: { "multipart/form-data": { schema: avatarUploadSchema } },
      },
      responses: {
        200: {
          description: "Avatar updated; `avatarUrl` is a temporary signed URL",
          content: jsonContent(userResponseSchema),
        },
        400: errorResponse(
          "Missing `avatar` field, unexpected field or unsupported file type",
        ),
        401: errorResponse("Missing, invalid or expired access token"),
        404: errorResponse("User not found"),
        413: errorResponse("File larger than 2 MB"),
      },
    },
    delete: {
      tags: ["Users"],
      summary: "Remove the authenticated user's avatar",
      description:
        "Clears the avatar and deletes the file from storage. Idempotent: if the user has no avatar, the user is returned unchanged.",
      security: bearerAuth,
      responses: {
        200: {
          description: "Avatar removed; `avatarUrl` is no longer present",
          content: jsonContent(userResponseSchema),
        },
        401: errorResponse("Missing, invalid or expired access token"),
        404: errorResponse("User not found"),
      },
    },
  },
};
