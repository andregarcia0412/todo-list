import { useMutation } from "@tanstack/react-query";
import { getErrorMessage } from "../../../core/api/getErrorMessage";
import { useAuth } from "../../../core/hooks/useAuth";

export const useLogin = () => {
  const { login } = useAuth();

  const mutation = useMutation({
    mutationFn: login,
    networkMode: "always",
  });

  return {
    ...mutation,
    errorMessage: mutation.error
      ? getErrorMessage(mutation.error, {
          401: "Invalid email or password",
          403: "You don't have permission to access this page or perform this action. If you think this is a mistake, please contact your administrator or support.",
        })
      : null,
  };
};
