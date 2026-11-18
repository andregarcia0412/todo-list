export class ApiError extends Error {
  readonly statusCode: number;
  readonly statusMessage: string;

  constructor(message: string, statusCode: number, statusMessage: string) {
    super(message);
    this.statusCode = statusCode;
    this.statusMessage = statusMessage;
  }
}
