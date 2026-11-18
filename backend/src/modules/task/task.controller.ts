import { Request, Response } from "express";
import { paginationQuerySchema } from "../../shared/dto/pagination-query.dto";
import { BadRequestError } from "../../shared/error/bad-request.error";
import { parseId } from "../../shared/utils/parse-id";
import { getAuthUserId } from "../auth/utils/get-auth-user-id";
import { createTaskSchema } from "./dto/create-task.dto";
import { updateTaskSchema } from "./dto/update-task.dto";
import { TaskServicePort } from "./interface/task.service.port";

export class TaskController {
  constructor(private readonly taskService: TaskServicePort) {}

  readonly create = async (
    req: Request<{ taskListId: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const data = createTaskSchema.parse(req.body);
    res
      .status(201)
      .json(await this.taskService.create(userId, taskListId, data));
  };

  readonly findByTaskListId = async (
    req: Request<{ taskListId: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const query = paginationQuerySchema.parse(req.query);
    res
      .status(200)
      .json(await this.taskService.findByTaskListId(userId, taskListId, query));
  };

  readonly update = async (
    req: Request<{ taskListId: string; id: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const taskId = parseId(req.params.id);
    const data = updateTaskSchema.parse(req.body);
    res
      .status(200)
      .json(await this.taskService.update(userId, taskListId, taskId, data));
  };

  readonly delete = async (
    req: Request<{ taskListId: string; id: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const taskId = parseId(req.params.id);
    await this.taskService.delete(userId, taskListId, taskId);
    res.status(204).send();
  };

  readonly putImage = async (
    req: Request<{ taskListId: string; id: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const taskId = parseId(req.params.id);
    if (!req.file) throw new BadRequestError("Field 'image' is required");
    res
      .status(200)
      .json(
        await this.taskService.putImage(
          userId,
          taskListId,
          taskId,
          req.file.buffer,
        ),
      );
  };

  readonly removeImage = async (
    req: Request<{ taskListId: string; id: string }>,
    res: Response,
  ) => {
    const userId = getAuthUserId(req);
    const taskListId = parseId(req.params.taskListId);
    const taskId = parseId(req.params.id);
    res
      .status(200)
      .json(await this.taskService.removeImage(userId, taskListId, taskId));
  };
}
