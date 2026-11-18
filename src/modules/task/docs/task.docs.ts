import { z } from "zod";
import { ZodOpenApiPathsObject, ZodOpenApiResponseObject } from "zod-openapi";
import { bearerAuth } from "../../../shared/docs/security";
import { paginatedResponseSchema } from "../../../shared/dto/paginated.dto";
import { paginationQuerySchema } from "../../../shared/dto/pagination-query.dto";
import { errorResponseSchema } from "../../../shared/error/docs/error.docs";
import { createTaskSchema } from "../dto/create-task.dto";
import { taskResponseSchema } from "../dto/return-task.dto";
import { updateTaskSchema } from "../dto/update-task.dto";

const jsonContent = (schema: z.ZodType) => ({
  "application/json": { schema },
});

const errorResponse = (description: string): ZodOpenApiResponseObject => ({
  description,
  content: jsonContent(errorResponseSchema),
});

const idSchema = z.number().int().positive().max(2_147_483_647);

const taskListParams = z.object({
  taskListId: idSchema.meta({ description: "Task list id", example: 1 }),
});

const taskParams = taskListParams.extend({
  id: idSchema.meta({ description: "Task id", example: 1 }),
});

const taskImageUploadSchema = z
  .object({
    image: z.file().meta({
      description: "JPEG, PNG or WEBP image, up to 2 MB",
    }),
  })
  .meta({ id: "TaskImageUpload" });

const unauthorized = errorResponse("Missing, invalid or expired access token");
const taskListNotFound = errorResponse(
  "Task list not found or does not belong to the authenticated user",
);
const taskNotFound = errorResponse(
  "Task list not found or not owned by the authenticated user, or task not found in that list",
);

export const taskPaths: ZodOpenApiPathsObject = {
  "/task-list/{taskListId}/tasks": {
    post: {
      tags: ["Tasks"],
      summary: "Create a task in one of the authenticated user's task lists",
      description:
        "New tasks start with status `TODO` and priority `MEDIUM`. `position` is optional; tasks without one are listed after the positioned ones. A list owned by another user returns 404, so the response does not reveal that it exists.",
      security: bearerAuth,
      requestParams: { path: taskListParams },
      requestBody: { content: jsonContent(createTaskSchema) },
      responses: {
        201: {
          description: "Task created",
          content: jsonContent(taskResponseSchema),
        },
        400: errorResponse(
          "Invalid task list id, validation failed or invalid JSON body",
        ),
        401: unauthorized,
        404: taskListNotFound,
      },
    },
    get: {
      tags: ["Tasks"],
      summary:
        "List the tasks of one of the authenticated user's task lists (paginated)",
      description:
        "Sorted by `position` ascending; tasks without a position come last. Ties are sorted from newest to oldest. Use `page` and `limit` to navigate; `meta` carries the totals.",
      security: bearerAuth,
      requestParams: { path: taskListParams, query: paginationQuerySchema },
      responses: {
        200: {
          description: "A page of tasks in the list",
          content: jsonContent(
            paginatedResponseSchema(taskResponseSchema).meta({
              id: "PaginatedTasks",
            }),
          ),
        },
        400: errorResponse("Invalid task list id or pagination parameters"),
        401: unauthorized,
        404: taskListNotFound,
      },
    },
  },
  "/task-list/{taskListId}/tasks/{id}": {
    patch: {
      tags: ["Tasks"],
      summary: "Update a task",
      description:
        "At least one field must be sent. `status` moves the task between `TODO`, `DOING` and `DONE`. `priority` sets it to `LOW`, `MEDIUM` or `HIGH`. `position` changes where the task appears in the list. Send `null` for `description`, `deadline` or `position` to clear it.",
      security: bearerAuth,
      requestParams: { path: taskParams },
      requestBody: { content: jsonContent(updateTaskSchema) },
      responses: {
        200: {
          description: "Task updated",
          content: jsonContent(taskResponseSchema),
        },
        400: errorResponse(
          "Invalid id, validation failed, or no field provided",
        ),
        401: unauthorized,
        404: taskNotFound,
      },
    },
    delete: {
      tags: ["Tasks"],
      summary: "Delete a task",
      security: bearerAuth,
      requestParams: { path: taskParams },
      responses: {
        204: { description: "Task deleted" },
        400: errorResponse("Invalid id"),
        401: unauthorized,
        404: taskNotFound,
      },
    },
  },
  "/task-list/{taskListId}/tasks/{id}/image": {
    put: {
      tags: ["Tasks"],
      summary: "Upload or replace a task's image",
      description:
        "Send the image as multipart/form-data in the `image` field. The file type is detected from its content, not from the filename or Content-Type. The previous image, if any, is removed. The image is also removed when the task is deleted.",
      security: bearerAuth,
      requestParams: { path: taskParams },
      requestBody: {
        required: true,
        content: { "multipart/form-data": { schema: taskImageUploadSchema } },
      },
      responses: {
        200: {
          description: "Image updated; `imageUrl` is a temporary signed URL",
          content: jsonContent(taskResponseSchema),
        },
        400: errorResponse(
          "Invalid id, missing `image` field, unexpected field or unsupported file type",
        ),
        401: unauthorized,
        404: taskNotFound,
        413: errorResponse("File larger than 2 MB"),
      },
    },
    delete: {
      tags: ["Tasks"],
      summary: "Remove a task's image",
      description:
        "Clears the image and deletes the file from storage. Idempotent: if the task has no image, it is returned unchanged.",
      security: bearerAuth,
      requestParams: { path: taskParams },
      responses: {
        200: {
          description: "Image removed; `imageUrl` is no longer present",
          content: jsonContent(taskResponseSchema),
        },
        400: errorResponse("Invalid id"),
        401: unauthorized,
        404: taskNotFound,
      },
    },
  },
};
