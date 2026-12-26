import { useMutation } from "@tanstack/react-query";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { useAuth } from "../../../core/hooks/useAuth";

export const useRegister = () => {
  const { register } = useAuth();

  const mutation = useMutation({
    mutationFn: register,
    networkMode: "always",
  });

  return {
    ...mutation,
    errorMessage: mutation.error
      ? getErrorMessage(mutation.error, {
          409: "Email already in use",
        })
      : null,
  };
};
