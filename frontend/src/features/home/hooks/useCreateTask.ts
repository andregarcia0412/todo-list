import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { taskApi } from "../api/taskApi";
import type { CreateTaskInput } from "../schema/task.schema";

export const useCreateTask = (listId: number) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: CreateTaskInput) => taskApi.createTask(data, listId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["tasks", listId] }),
  });

  return {
    ...mutation,
    errorMessage: mutation.error
      ? getErrorMessage(mutation.error, {
          400: "Invalid data",
        })
      : null,
  };
};
