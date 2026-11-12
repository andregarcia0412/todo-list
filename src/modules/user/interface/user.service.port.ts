import { CreateUserDto } from "../dto/create-user.dto";
import { ReturnUserDto } from "../dto/return-user.dto";
import { UpdateUserDto } from "../dto/update-user.dto";

export interface UserServicePort {
  create(createUserDto: CreateUserDto): Promise<ReturnUserDto>;
  findById(id: number): Promise<ReturnUserDto>;
  findByEmail(email: string): Promise<ReturnUserDto>;
  updateById(id: number, updateUserDto: UpdateUserDto): Promise<ReturnUserDto>;
  deleteById(id: number): Promise<void>;
}
