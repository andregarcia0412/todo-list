import { CreateUserDto } from "../dto/create-user.dto";
import { ReturnUserDto } from "../dto/return-user.dto";
import { UpdateUserDto } from "../dto/update-user.dto";
import { UserWithStatus } from "./user.repository.port";

export interface UserServicePort {
  create(createUserDto: CreateUserDto): Promise<ReturnUserDto>;
  findById(id: number): Promise<ReturnUserDto>;
  findByEmail(email: string): Promise<UserWithStatus | null>;
  updateById(id: number, updateUserDto: UpdateUserDto): Promise<ReturnUserDto>;
  deleteById(id: number): Promise<void>;
  putAvatar(id: number, buffer: Buffer): Promise<ReturnUserDto>;
  removeAvatar(id: number): Promise<ReturnUserDto>;
}
