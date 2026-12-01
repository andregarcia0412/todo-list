import { api } from "../../../core/api/api";
import type { User } from "../types/user";

export const userApi = {
  getMe: async () => (await api.get<User>("/user/me")).data,
};
