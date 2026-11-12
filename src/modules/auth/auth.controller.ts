import { Request, Response } from "express";
import { createUserSchema } from "../user/dto/create-user.dto";
import { authRequestSchema } from "./dto/auth-request.dto";
import { refreshTokenSchema } from "./dto/refresh-token.dto";
import { AuthServicePort } from "./interface/auth.service.port";

export class AuthController {
  constructor(private readonly authService: AuthServicePort) {}

  readonly register = async (req: Request, res: Response) => {
    const data = createUserSchema.parse(req.body);
    res.status(201).json(await this.authService.register(data));
  };

  readonly login = async (req: Request, res: Response) => {
    const data = authRequestSchema.parse(req.body);
    res.status(200).json(await this.authService.login(data));
  };

  readonly refresh = async (req: Request, res: Response) => {
    const data = refreshTokenSchema.parse(req.body);
    res.status(200).json(await this.authService.refresh(data));
  };

  readonly logout = async (req: Request, res: Response) => {
    await this.authService.logout(refreshTokenSchema.parse(req.body));
    res.status(204).send();
  };
}
