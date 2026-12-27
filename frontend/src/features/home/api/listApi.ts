import { api } from "../../../core/api/api";
import type { CreateListInput, List } from "../schema/list.schema";

export const listApi = {
  createList: async (data: CreateListInput): Promise<List> => {
    const response = await api.post<List>("/task-list/me", data);
    return response.data;
  },
};
