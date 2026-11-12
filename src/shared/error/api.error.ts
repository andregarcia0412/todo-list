export class ApiError extends Error {
  readonly statusCode: number;
  readonly codeError: string;

  constructor(message: string, statusCode: number, codeError: string) {
    super(message);
    this.statusCode = statusCode;
    this.codeError = codeError;
  }
}
