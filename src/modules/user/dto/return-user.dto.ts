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
