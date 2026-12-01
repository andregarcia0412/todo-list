import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { refreshAccessToken } from "../api/api";

import {
  authApi,
  type LoginRequest,
  type RegisterRequest,
} from "../../features/auth/api/authApi";
import { getUserFromToken } from "../auth/jwt";
import {
  accessTokenStore,
  clearSession,
  refreshTokenStorage,
  saveSession,
} from "../auth/token.storage";
import { AuthContext, type AuthStatus } from "./auth.context";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const accessToken = useSyncExternalStore(
    accessTokenStore.subscribe,
    accessTokenStore.get,
  );

  const [isRestoring, setIsRestoring] = useState(
    () => !accessTokenStore.get() && refreshTokenStorage.get() !== null,
  );

  useEffect(() => {
    if (!isRestoring) return;

    refreshAccessToken()
      .catch(() => undefined)
      .finally(() => setIsRestoring(false));
  }, [isRestoring]);

  const user = accessToken ? getUserFromToken(accessToken) : null;

  const status: AuthStatus = isRestoring
    ? "loading"
    : user
      ? "authenticated"
      : "unauthenticated";

  const login = async (data: LoginRequest) => {
    saveSession(await authApi.login(data));
  };

  const register = async (data: RegisterRequest) => {
    saveSession(await authApi.register(data));
  };

  const logout = async () => {
    const refreshToken = refreshTokenStorage.get();
    clearSession();
    if (refreshToken) await authApi.logout(refreshToken).catch(() => undefined);
  };

  return (
    <AuthContext
      value={{
        user,
        status,
        isAuthenticated: status === "authenticated",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext>
  );
};
