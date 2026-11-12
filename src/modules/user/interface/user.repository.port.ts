import { User } from "../../../../generated/prisma/browser";
import {
  UserCreateInput,
  UserUpdateInput,
} from "../../../../generated/prisma/models";

export interface UserRepositoryPort {
  save(data: UserCreateInput): Promise<User>;
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: number, data: UserUpdateInput): Promise<User>;
  delete(id: number): Promise<void>;
}
