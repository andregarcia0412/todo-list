import { Request, Response } from "express";
import { BadRequestError } from "../../shared/error/bad-request.error";
import { getAuthUserId } from "../auth/utils/get-auth-user-id";
import { updateUserSchema } from "./dto/update-user.dto";
import { UserServicePort } from "./interface/user.service.port";

export class UserController {
  constructor(private readonly userService: UserServicePort) {}

  readonly findMe = async (req: Request, res: Response) => {
    res.status(200).json(await this.userService.findById(getAuthUserId(req)));
  };

  readonly updateMe = async (req: Request, res: Response) => {
    const id = getAuthUserId(req);
    const data = updateUserSchema.parse(req.body);
    res.status(200).json(await this.userService.updateById(id, data));
  };

  readonly deleteMe = async (req: Request, res: Response) => {
    await this.userService.deleteById(getAuthUserId(req));
    res.status(204).send();
  };

  readonly putAvatar = async (req: Request, res: Response) => {
    if (!req.file) throw new BadRequestError("Field 'avatar' is required");
    res
      .status(200)
      .json(
        await this.userService.putAvatar(getAuthUserId(req), req.file.buffer),
      );
  };

  readonly removeAvatar = async (req: Request, res: Response) => {
    res
      .status(200)
      .json(await this.userService.removeAvatar(getAuthUserId(req)));
  };
}
