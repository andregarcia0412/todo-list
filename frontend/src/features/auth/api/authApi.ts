import { publicApi } from "../../../core/api/api";
import {
  authTokensSchema,
  type AuthTokens,
} from "../../../core/auth/token.storage";

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthTokens> => {
    const response = await publicApi.post("/auth/login", data);
    return authTokensSchema.parse(response.data);
  },

  register: async (data: RegisterRequest): Promise<AuthTokens> => {
    const response = await publicApi.post("/auth/register", data);
    return authTokensSchema.parse(response.data);
  },

  logout: async (refreshToken: string): Promise<void> => {
    await publicApi.post("/auth/logout", { refreshToken });
  },
};
