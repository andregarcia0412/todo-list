import { CreateUserDto } from "../../user/dto/create-user.dto";
import { AuthRequestDto } from "../dto/auth-request.dto";
import { AuthResponseDto } from "../dto/auth-response.dto";
import { RefreshTokenDto } from "../dto/refresh-token.dto";

export interface AuthServicePort {
  register(createUserDto: CreateUserDto): Promise<AuthResponseDto>;
  login(authRequestDto: AuthRequestDto): Promise<AuthResponseDto>;
  refresh(refreshTokenDto: RefreshTokenDto): Promise<AuthResponseDto>;
  logout(refreshTokenDto: RefreshTokenDto): Promise<void>;
}
