import { UserStatus } from "../../../../generated/prisma/browser";
import {
  UserStatusCreateInput,
  UserStatusUpdateInput,
} from "../../../../generated/prisma/models";
import { prisma } from "../../../shared/database/prisma";
import { UserStatusRepositoryPort } from "../interface/user-status.repository.port";

export class UserStatusRepository implements UserStatusRepositoryPort {
  async save(data: UserStatusCreateInput): Promise<UserStatus> {
    return await prisma.userStatus.create({ data });
  }
  async findById(id: number): Promise<UserStatus | null> {
    return await prisma.userStatus.findUnique({ where: { id } });
  }
  async findByStatus(status: string): Promise<UserStatus | null> {
    return await prisma.userStatus.findUnique({ where: { status } });
  }
  async update(id: number, data: UserStatusUpdateInput): Promise<UserStatus> {
    return await prisma.userStatus.update({ where: { id }, data });
  }
  async delete(id: number): Promise<void> {
    await prisma.userStatus.delete({ where: { id } });
  }
}
