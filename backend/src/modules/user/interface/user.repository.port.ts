import {
  UserCreateInput,
  UserGetPayload,
  UserUpdateInput,
} from "../../../../generated/prisma/models";

export type UserWithStatus = UserGetPayload<{ include: { userStatus: true } }>;

export interface UserRepositoryPort {
  save(data: UserCreateInput): Promise<UserWithStatus>;
  findById(id: number): Promise<UserWithStatus | null>;
  findByEmail(email: string): Promise<UserWithStatus | null>;
  update(id: number, data: UserUpdateInput): Promise<UserWithStatus>;
  delete(id: number): Promise<void>;
}
