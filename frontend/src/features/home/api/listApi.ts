import { api } from "../../../core/api/api";
import {
  listSchema,
  paginatedListSchema,
  type CreateListInput,
  type List,
  type PaginatedLists,
} from "../schema/list.schema";

export const listApi = {
  createList: async (data: CreateListInput): Promise<List> => {
    const response = await api.post("/task-list/me", data);
    return listSchema.parse(response.data);
  },

  getLists: async (page = 1, limit = 20): Promise<PaginatedLists> => {
    const response = await api.get("/task-list/me", {
      params: { page, limit },
    });
    return paginatedListSchema.parse(response.data);
  },

  getListById: async (id: number): Promise<List> => {
    const response = await api.get(`/task-list/${id}/me`);
    return listSchema.parse(response.data);
  },
};
