import { z } from "zod";
import { User } from "../../../../generated/prisma/browser";

export class ReturnUserDto {
  id!: number;
  name!: string;
  email!: string;
  createdAt!: Date;

  constructor(id: number, name: string, email: string, createdAt: Date) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = createdAt;
  }

  static fromEntity(user: User) {
    return new ReturnUserDto(user.id, user.name, user.email, user.createdAt);
  }
}

export const userResponseSchema = z
  .object({
    id: z.number().meta({ example: 1 }),
    name: z.string().meta({ example: "John Doe" }),
    email: z.email().meta({ example: "john.doe@example.com" }),
    createdAt: z.iso.datetime().meta({ example: "2026-01-01T12:00:00.000Z" }),
  })
  .meta({ id: "User" });
