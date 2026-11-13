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
        "Also deletes every task in the list. A list owned by another user returns 404.",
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
};
