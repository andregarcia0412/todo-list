import { Request, Response } from "express";
import { parseId } from "../../shared/utils/parse-id";
import { getAuthUserId } from "../auth/utils/get-auth-user-id";
import { createTaskListSchema } from "./dto/create-task-list.dto";
import { updateTaskListSchema } from "./dto/update-task-list.dto";
import { TaskListServicePort } from "./interface/task-list.service.port";

export class TaskListController {
  constructor(private readonly taskListService: TaskListServicePort) {}

  readonly create = async (req: Request, res: Response) => {
    const userId = getAuthUserId(req);
    const data = createTaskListSchema.parse(req.body);
    res.status(201).json(await this.taskListService.create(userId, data));
  };

  readonly findByUserId = async (req: Request, res: Response) => {
    res
      .status(200)
      .json(await this.taskListService.findByUserId(getAuthUserId(req)));
  };

  readonly update = async (req: Request<{ id: string }>, res: Response) => {
    const userId = getAuthUserId(req);
    const id = parseId(req.params.id);
    const data = updateTaskListSchema.parse(req.body);
    res.status(200).json(await this.taskListService.update(userId, id, data));
  };

  readonly delete = async (req: Request<{ id: string }>, res: Response) => {
    const userId = getAuthUserId(req);
    const id = parseId(req.params.id);
    await this.taskListService.delete(userId, id);
    res.status(204).send();
  };
}
