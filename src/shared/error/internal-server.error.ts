import { ApiError } from "./api.error";

export class InternalServerError extends ApiError {
  constructor(message: string) {
    super(message, 500, "INTERNAL_SERVER_ERROR");
  }
}
