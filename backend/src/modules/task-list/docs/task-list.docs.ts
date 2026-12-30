import { z } from "zod";
import { ZodOpenApiPathsObject, ZodOpenApiResponseObject } from "zod-openapi";
import { bearerAuth } from "../../../shared/docs/security";
import { paginatedResponseSchema } from "../../../shared/dto/paginated.dto";
import { paginationQuerySchema } from "../../../shared/dto/pagination-query.dto";
import { errorResponseSchema } from "../../../shared/error/docs/error.docs";
import { createTaskListSchema } from "../dto/create-task-list.dto";
import { taskListResponseSchema } from "../dto/return-task-list.dto";
import { updateTaskListSchema } from "../dto/update-task-list.dto";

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
    .meta({ description: "Task list id", example: 1 }),
});

const taskListImageUploadSchema = z
  .object({
    image: z.file().meta({
      description: "JPEG, PNG or WEBP image, up to 2 MB",
    }),
  })
  .meta({ id: "TaskListImageUpload" });

const unauthorized = errorResponse("Missing, invalid or expired access token");
const notFound = errorResponse(
  "Task list not found or does not belong to the authenticated user",
);

export const taskListPaths: ZodOpenApiPathsObject = {
  "/task-list/me": {
    post: {
      tags: ["Task Lists"],
      summary: "Create a task list for the authenticated user",
      description:
        "The owner is taken from the access token; the request body cannot set it.",
      security: bearerAuth,
      requestBody: { content: jsonContent(createTaskListSchema) },
      responses: {
        201: {
          description: "Task list created",
          content: jsonContent(taskListResponseSchema),
        },
        400: errorResponse("Validation failed or invalid JSON body"),
        401: unauthorized,
      },
    },
    get: {
      tags: ["Task Lists"],
      summary: "List the authenticated user's task lists (paginated)",
      description:
        "Sorted from newest to oldest. Use `page` and `limit` to navigate; `meta` carries the totals.",
      security: bearerAuth,
      requestParams: { query: paginationQuerySchema },
      responses: {
        200: {
          description: "A page of task lists owned by the authenticated user",
          content: jsonContent(
            paginatedResponseSchema(taskListResponseSchema).meta({
              id: "PaginatedTaskLists",
            }),
          ),
        },
        400: errorResponse("Invalid pagination parameters"),
        401: unauthorized,
      },
    },
  },
  "/task-list/{id}/me": {
    get: {
      tags: ["Task Lists"],
      summary: "Get one of the authenticated user's task lists",
      description:
        "A list owned by another user returns 404, so the response does not reveal that it exists.",
      security: bearerAuth,
      requestParams: { path: idParams },
      responses: {
        200: {
          description: "The requested task list",
          content: jsonContent(taskListResponseSchema),
        },
        400: errorResponse("Invalid id"),
        401: unauthorized,
        404: notFound,
      },
    },
    patch: {
      tags: ["Task Lists"],
      summary: "Update one of the authenticated user's task lists",
      description:
        "At least one field must be sent; send `null` for `description` to clear it. A list owned by another user returns 404, so the response does not reveal that it exists.",
      security: bearerAuth,
      requestParams: { path: idParams },
      requestBody: { content: jsonContent(updateTaskListSchema) },
      responses: {
        200: {
          description: "Task list updated",
          content: jsonContent(taskListResponseSchema),
        },
        400: errorResponse(
          "Invalid id, validation failed, or no field provided",
        ),
        401: unauthorized,
        404: notFound,
      },
    },
    delete: {
      tags: ["Task Lists"],
      summary: "Delete one of the authenticated user's task lists",
      description:
        "Also deletes every task in the list, along with the list's image and its tasks' images. A list owned by another user returns 404.",
      security: bearerAuth,
      requestParams: { path: idParams },
      responses: {
        204: { description: "Task list deleted" },
        400: errorResponse("Invalid id"),
        401: unauthorized,
        404: notFound,
      },
    },
  },
  "/task-list/{id}/me/image": {
    put: {
      tags: ["Task Lists"],
      summary:
        "Upload or replace the image of one of the authenticated user's task lists",
      description:
        "Send the image as multipart/form-data in the `image` field. The file type is detected from its content, not from the filename or Content-Type. The previous image, if any, is removed. A list owned by another user returns 404.",
      security: bearerAuth,
      requestParams: { path: idParams },
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": { schema: taskListImageUploadSchema },
        },
      },
      responses: {
        200: {
          description: "Image updated; `imageUrl` is a temporary signed URL",
          content: jsonContent(taskListResponseSchema),
        },
        400: errorResponse(
          "Invalid id, missing `image` field, unexpected field or unsupported file type",
        ),
        401: unauthorized,
        404: notFound,
        413: errorResponse("File larger than 2 MB"),
      },
    },
    delete: {
      tags: ["Task Lists"],
      summary: "Remove the image of one of the authenticated user's task lists",
      description:
        "Clears the image and deletes the file from storage. Idempotent: if the list has no image, it is returned unchanged. A list owned by another user returns 404.",
      security: bearerAuth,
      requestParams: { path: idParams },
      responses: {
        200: {
          description: "Image removed; `imageUrl` is no longer present",
          content: jsonContent(taskListResponseSchema),
        },
        400: errorResponse("Invalid id"),
        401: unauthorized,
        404: notFound,
      },
    },
  },
};
