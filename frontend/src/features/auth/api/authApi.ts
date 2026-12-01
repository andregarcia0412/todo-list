import { publicApi } from "../../../core/api/api";
import type { AuthTokens } from "../../../core/auth/token.storage";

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
    const response = await publicApi.post<AuthTokens>("/auth/login", data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthTokens> => {
    const response = await publicApi.post<AuthTokens>("/auth/register", data);
    return response.data;
  },

  logout: async (refreshToken: string): Promise<void> => {
    await publicApi.post("/auth/logout", { refreshToken });
  },
};
