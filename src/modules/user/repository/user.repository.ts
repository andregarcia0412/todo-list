import { User } from "../../../../generated/prisma/browser";
import {
  UserCreateInput,
  UserUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { UserRepositoryPort } from "../interface/user.repository.port";

export class UserRepository implements UserRepositoryPort {
  async save(data: UserCreateInput): Promise<User> {
    return await prisma.user.create({
      data,
    });
  }
  async findById(id: number): Promise<User | null> {
    return await prisma.user.findUnique({ where: { id } });
  }
  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({ where: { email } });
  }
  update(id: number, data: UserUpdateInput): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }
  async delete(id: number): Promise<void> {
    await prisma.user.delete({ where: { id } });
  }
}
