import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { listApi } from "../api/listApi";

export const useCreateList = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: listApi.createList,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["lists"] }),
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
