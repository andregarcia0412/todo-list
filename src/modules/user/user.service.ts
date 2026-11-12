import { ConflictError } from "../../shared/error/conflict.error";
import { NotFoundError } from "../../shared/error/not-found.error";
import { HashProviderPort } from "../../shared/provider/hash/hash.provider.port";
import { CreateUserDto } from "./dto/create-user.dto";
import { ReturnUserDto } from "./dto/return-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { UserRepositoryPort } from "./interface/user.repository.port";
import { UserServicePort } from "./interface/user.service.port";

export class UserService implements UserServicePort {
  constructor(
    private readonly userRepository: UserRepositoryPort,
    private readonly hashProvider: HashProviderPort,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<ReturnUserDto> {
    const existing = await this.userRepository.findByEmail(createUserDto.email);
    if (existing) throw new ConflictError("Email already in use");

    return ReturnUserDto.fromEntity(
      await this.userRepository.save({
        name: createUserDto.name,
        email: createUserDto.email,
        passwordHash: await this.hashProvider.generateHash(
          createUserDto.password,
        ),
      }),
    );
  }

  async findById(id: number): Promise<ReturnUserDto> {
    const user = await this.userRepository.findById(id);

    if (!user) throw new NotFoundError("User not found");
    return ReturnUserDto.fromEntity(user);
  }

  async findByEmail(email: string): Promise<ReturnUserDto> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) throw new NotFoundError("User not found");
    return ReturnUserDto.fromEntity(user);
  }

  async updateById(
    id: number,
    updateUserDto: UpdateUserDto,
  ): Promise<ReturnUserDto> {
    if (updateUserDto.email) {
      const existing = await this.userRepository.findByEmail(
        updateUserDto.email,
      );

      if (existing && existing.id !== id)
        throw new ConflictError("Email already in use");
    }

    const user = await this.userRepository.update(id, {
      name: updateUserDto.name,
      email: updateUserDto.email,
    });

    return ReturnUserDto.fromEntity(user);
  }

  async deleteById(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }
}
