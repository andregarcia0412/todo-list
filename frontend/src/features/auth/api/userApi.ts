import { api } from "../../../core/api/api";
import { userSchema, type User } from "../schema/user.schema";

export const userApi = {
  getMe: async (): Promise<User> => {
    const response = await api.get("/user/me");
    return userSchema.parse(response.data);
  },
};
