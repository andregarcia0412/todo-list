import { ConflictError } from "../../shared/error/conflict.error";
import { NotFoundError } from "../../shared/error/not-found.error";
import { HashProviderPort } from "../../shared/provider/hash/hash.provider.port";
import { LoggerProviderPort } from "../../shared/provider/logger/logger.provider.port";
import { StorageProviderPort } from "../../shared/provider/storage/storage.provider.port";
import { assertImage } from "../../shared/utils/assert-image";
import { storageKeys } from "../../shared/utils/storage-keys";
import { CreateUserDto } from "./dto/create-user.dto";
import { ReturnUserDto } from "./dto/return-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import {
  UserRepositoryPort,
  UserWithStatus,
} from "./interface/user.repository.port";
import { UserServicePort } from "./interface/user.service.port";

export class UserService implements UserServicePort {
  constructor(
    private readonly userRepository: UserRepositoryPort,
    private readonly hashProvider: HashProviderPort,
    private readonly storageProvider: StorageProviderPort,
    private readonly logger: LoggerProviderPort,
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

    return this.toDto(user);
  }

  async findByEmail(email: string): Promise<UserWithStatus | null> {
    return await this.userRepository.findByEmail(email);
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

    return this.toDto(user);
  }

  async deleteById(id: number): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError("User not found");

    await this.userRepository.delete(id);

    const prefix = storageKeys.userPrefix(id);
    try {
      await this.storageProvider.removeByPrefix(prefix);
    } catch (err) {
      this.logger.warn(
        "Failed to remove user files from storage; objects orphaned",
        {
          userId: id,
          reason: "user deleted",
          prefix,
          err,
        },
      );
    }
  }

  async putAvatar(id: number, buffer: Buffer): Promise<ReturnUserDto> {
    const user = await this.userRepository.findById(id);

    if (!user) throw new NotFoundError("User not found");

    const { ext, mime } = await assertImage(buffer);
    const key = storageKeys.avatar(id, ext);

    await this.storageProvider.uploadFile(key, buffer, mime);

    let updated: UserWithStatus;
    try {
      updated = await this.userRepository.update(id, { storageKey: key });
    } catch (e) {
      await this.removeOrphanFile(key, {
        userId: id,
        reason: "rollback after failed avatar update",
      });
      throw e;
    }

    if (user.storageKey)
      await this.removeOrphanFile(user.storageKey, {
        userId: id,
        reason: "avatar replaced",
      });

    return this.toDto(updated);
  }

  async removeAvatar(id: number): Promise<ReturnUserDto> {
    const user = await this.userRepository.findById(id);

    if (!user) throw new NotFoundError("User not found");
    if (!user.storageKey) return this.toDto(user);

    const updated = await this.userRepository.update(id, { storageKey: null });

    await this.removeOrphanFile(user.storageKey, {
      userId: id,
      reason: "avatar removed",
    });

    return this.toDto(updated);
  }

  private async toDto(user: UserWithStatus): Promise<ReturnUserDto> {
    const avatarUrl = user.storageKey
      ? await this.storageProvider.getSignedUrl(user.storageKey)
      : undefined;

    return ReturnUserDto.fromEntity(user, avatarUrl);
  }

  private async removeOrphanFile(
    key: string,
    context: { userId: number; reason: string },
  ): Promise<void> {
    try {
      await this.storageProvider.removeFile(key);
    } catch (err) {
      this.logger.warn("Failed to remove file from storage; object orphaned", {
        ...context,
        key,
        err,
      });
    }
  }
}
