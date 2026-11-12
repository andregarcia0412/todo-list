import { UserStatus } from "../../../../generated/prisma/browser";
import {
  UserStatusCreateInput,
  UserStatusUpdateInput,
} from "../../../../generated/prisma/models";

export interface UserStatusRepositoryPort {
  save(data: UserStatusCreateInput): Promise<UserStatus>;
  findById(id: number): Promise<UserStatus | null>;
  findByStatus(status: string): Promise<UserStatus | null>;
  update(id: number, data: UserStatusUpdateInput): Promise<UserStatus>;
  delete(id: number): Promise<void>;
}
