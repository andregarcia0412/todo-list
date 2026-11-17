import { z } from "zod";
import { UserWithStatus } from "../interface/user.repository.port";

export class ReturnUserDto {
  id: number;
  name: string;
  email: string;
  avatarUrl: string | null;
  status: string;
  createdAt: Date;

  constructor(
    id: number,
    name: string,
    email: string,
    avatarUrl: string | null,
    status: string,
    createdAt: Date,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.avatarUrl = avatarUrl;
    this.status = status;
    this.createdAt = createdAt;
  }

  static fromEntity(user: UserWithStatus, avatarUrl?: string) {
    return new ReturnUserDto(
      user.id,
      user.name,
      user.email,
      avatarUrl ?? null,
      user.userStatus.status,
      user.createdAt,
    );
  }
}

export const userResponseSchema = z
  .object({
    id: z.number().meta({ example: 1 }),
    name: z.string().meta({ example: "John Doe" }),
    email: z.email().meta({ example: "john.doe@example.com" }),
    avatarUrl: z.url().nullable().meta({
      description:
        "Temporary signed URL to the avatar image, or null when the user has none",
      example:
        "http://localhost:9000/todo-list/users/1/avatar/4f5d9ff5-192c-434b-87b5-977646d68bc9.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=900&X-Amz-Signature=...",
    }),
    status: z.string().meta({ example: "ACTIVE" }),
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "User" });
