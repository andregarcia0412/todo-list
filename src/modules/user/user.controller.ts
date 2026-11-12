import { Request, Response } from "express";
import { ForbiddenError } from "../../shared/error/forbidden.error";
import { parseId } from "../../shared/utils/parse-id";
import { createUserSchema } from "./dto/create-user.dto";
import { updateUserSchema } from "./dto/update-user.dto";
import { UserServicePort } from "./interface/user.service.port";

type IdParams = { id: string };

export class UserController {
  constructor(private readonly userService: UserServicePort) {}

  readonly create = async (req: Request, res: Response) => {
    const data = createUserSchema.parse(req.body);
    res.status(201).json(await this.userService.create(data));
  };

  readonly findById = async (req: Request<IdParams>, res: Response) => {
    res.status(200).json(await this.userService.findById(this.ownId(req)));
  };

  readonly updateById = async (req: Request<IdParams>, res: Response) => {
    const id = this.ownId(req);
    const data = updateUserSchema.parse(req.body);
    res.status(200).json(await this.userService.updateById(id, data));
  };

  readonly deleteById = async (req: Request<IdParams>, res: Response) => {
    await this.userService.deleteById(this.ownId(req));
    res.status(204).send();
  };

  private ownId(req: Request<IdParams>): number {
    const id = parseId(req.params.id);
    if (id !== req.userId)
      throw new ForbiddenError("You can only access your own user");
    return id;
  }
}
