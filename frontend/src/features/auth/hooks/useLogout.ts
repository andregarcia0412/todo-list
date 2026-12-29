import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../../../core/hooks/useAuth";

export const useLogout = () => {
  const { logout } = useAuth();
  const mutation = useMutation({
    mutationFn: logout,
    networkMode: "always",
  });

  return {
    ...mutation,
  };
};
