import {
  UserCreateInput,
  UserInclude,
  UserUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import {
  UserRepositoryPort,
  UserWithStatus,
} from "../interface/user.repository.port";

const include = { userStatus: true } as const satisfies UserInclude;

export class UserRepository implements UserRepositoryPort {
  async save(data: UserCreateInput): Promise<UserWithStatus> {
    return await prisma.user.create({ data, include });
  }
  async findById(id: number): Promise<UserWithStatus | null> {
    return await prisma.user.findUnique({ where: { id }, include });
  }
  async findByEmail(email: string): Promise<UserWithStatus | null> {
    return await prisma.user.findUnique({ where: { email }, include });
  }
  async update(id: number, data: UserUpdateInput): Promise<UserWithStatus> {
    return await prisma.user.update({ where: { id }, data, include });
  }
  async delete(id: number): Promise<void> {
    await prisma.user.delete({ where: { id } });
  }
}
