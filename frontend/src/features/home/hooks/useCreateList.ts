import { useMutation } from "@tanstack/react-query";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { listApi } from "../api/listApi";

export const useCreateList = () => {
  const mutation = useMutation({
    mutationFn: listApi.createList,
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
