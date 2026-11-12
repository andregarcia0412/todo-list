import { randomUUID } from "node:crypto";
import { ForbiddenError } from "../../shared/error/forbidden.error";
import { NotFoundError } from "../../shared/error/not-found.error";
import { UnauthorizedError } from "../../shared/error/unauthorized.error";
import { CacheProviderPort } from "../../shared/provider/cache/cache.provider.port";
import { HashProviderPort } from "../../shared/provider/hash/hash.provider.port";
import { CreateUserDto } from "../user/dto/create-user.dto";
import { ReturnUserDto } from "../user/dto/return-user.dto";
import { UserWithStatus } from "../user/interface/user.repository.port";
import { UserServicePort } from "../user/interface/user.service.port";
import { AuthRequestDto } from "./dto/auth-request.dto";
import { AuthResponseDto } from "./dto/auth-response.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import { AuthServicePort } from "./interface/auth.service.port";
import { JwtProviderPort } from "./provider/jwt.provider.port";

export class AuthService implements AuthServicePort {
  private readonly REFRESH_BLACKLIST_PREFIX = "auth:refresh:blacklist:";
  private dummyHash?: Promise<string>;

  constructor(
    private readonly userService: UserServicePort,
    private readonly jwtProvider: JwtProviderPort,
    private readonly cacheProvider: CacheProviderPort,
    private readonly hashProvider: HashProviderPort,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<AuthResponseDto> {
    const user = await this.userService.create(createUserDto);
    return this.buildAuthResponse(user.id.toString(), this.buildClaims(user));
  }

  async login(authRequestDto: AuthRequestDto): Promise<AuthResponseDto> {
    const user = await this.userService.findByEmail(authRequestDto.email);

    // Always run bcrypt (against a dummy hash when the user doesn't exist) so
    // response time doesn't reveal whether the email is registered.
    const passwordMatches = await this.hashProvider.compare(
      authRequestDto.password,
      user?.passwordHash ?? (await this.getDummyHash()),
    );

    if (!user || !passwordMatches)
      throw new UnauthorizedError("Incorrect email or password");

    if (user.userStatus.status === "INACTIVE")
      throw new ForbiddenError("User is inactive");

    return this.buildAuthResponse(user.id.toString(), this.buildClaims(user));
  }

  async refresh(refreshTokenDto: RefreshTokenDto): Promise<AuthResponseDto> {
    const payload = this.jwtProvider.verifyRefreshToken(
      refreshTokenDto.refreshToken,
    );

    const { sub, jti, exp } = payload;
    const blacklistKey = `${this.REFRESH_BLACKLIST_PREFIX}${jti}`;

    const ttl = exp - Math.floor(Date.now() / 1000);
    const claimed = await this.cacheProvider.setIfNotExists(
      blacklistKey,
      true,
      ttl,
    );
    if (!claimed)
      throw new UnauthorizedError("Invalid or expired refresh token");

    let user: ReturnUserDto;
    try {
      user = await this.userService.findById(Number(sub));
      if (user.status === "INACTIVE")
        throw new ForbiddenError("User is inactive");
    } catch (e) {
      if (e instanceof NotFoundError)
        throw new UnauthorizedError("User no longer exists");
      throw e;
    }

    return this.buildAuthResponse(user.id.toString(), this.buildClaims(user));
  }

  async logout(refreshTokenDto: RefreshTokenDto): Promise<void> {
    const payload = this.jwtProvider.verifyRefreshToken(
      refreshTokenDto.refreshToken,
    );

    const { jti, exp } = payload;
    const ttl = exp - Math.floor(Date.now() / 1000);

    await this.cacheProvider.setIfNotExists(
      `${this.REFRESH_BLACKLIST_PREFIX}${jti}`,
      true,
      ttl,
    );
  }

  private getDummyHash(): Promise<string> {
    this.dummyHash ??= this.hashProvider
      .generateHash(randomUUID())
      .catch((e) => {
        this.dummyHash = undefined;
        throw e;
      });
    return this.dummyHash;
  }

  private buildClaims(
    user: UserWithStatus | ReturnUserDto,
  ): Record<string, unknown> {
    return {
      email: user.email,
      name: user.name,
    };
  }

  private buildAuthResponse(sub: string, payload: object): AuthResponseDto {
    return {
      accessToken: this.jwtProvider.generateAccessToken(sub, payload),
      refreshToken: this.jwtProvider.generateRefreshToken(sub),
    };
  }
}
