import { api } from "../../../core/api/api";
import {
  paginatedTasksSchema,
  type PaginatedTasks,
} from "../schema/task.schema";

export const taskApi = {
  findListTasks: async (
    page = 1,
    limit = 20,
    taskListId: number,
  ): Promise<PaginatedTasks> => {
    const response = await api.get(`/task-list/${taskListId}/tasks`, {
      params: { page, limit },
    });
    return paginatedTasksSchema.parse(response.data);
  },
};
