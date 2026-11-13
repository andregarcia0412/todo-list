import { Request } from "express";
import { UnauthorizedError } from "../../../shared/error/unauthorized.error";

export const getAuthUserId = (req: Request): number => {
  if (req.userId === undefined)
    throw new UnauthorizedError("Authentication required");

  return req.userId;
};
