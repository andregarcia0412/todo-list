import { useQueryClient } from "@tanstack/react-query";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  authApi,
  type LoginRequest,
  type RegisterRequest,
} from "../../features/auth/api/authApi";
import { userApi } from "../../features/auth/api/userApi";
import type { User } from "../../features/auth/schema/user.schema";
import { refreshAccessToken } from "../api/api";
import {
  accessTokenStore,
  clearSession,
  refreshTokenStorage,
  saveSession,
  type AuthTokens,
} from "../auth/token.storage";
import { AuthContext, type AuthStatus } from "./auth.context";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const queryClient = useQueryClient();
  const accessToken = useSyncExternalStore(
    accessTokenStore.subscribe,
    accessTokenStore.get,
  );

  const [isRestoring, setIsRestoring] = useState(
    () => !accessTokenStore.get() && refreshTokenStorage.get() !== null,
  );

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!isRestoring) return;

    refreshAccessToken()
      .then(() => userApi.getMe())
      .then(setUser)
      .catch(() => undefined)
      .finally(() => setIsRestoring(false));
  }, [isRestoring]);

  const currentUser = accessToken ? user : null;

  const status: AuthStatus = isRestoring
    ? "loading"
    : currentUser
      ? "authenticated"
      : "unauthenticated";

  const startSession = async (tokens: AuthTokens) => {
    queryClient.clear();
    saveSession(tokens);
    try {
      setUser(await userApi.getMe());
    } catch (error) {
      clearSession();
      throw error;
    }
  };

  const login = async (data: LoginRequest) => {
    await startSession(await authApi.login(data));
  };

  const register = async (data: RegisterRequest) => {
    await startSession(await authApi.register(data));
  };

  const logout = async () => {
    const refreshToken = refreshTokenStorage.get();
    clearSession();
    setUser(null);
    if (refreshToken) await authApi.logout(refreshToken).catch(() => undefined);
  };

  const refreshUser = async () => {
    setUser(await userApi.getMe());
  };

  return (
    <AuthContext
      value={{
        user: currentUser,
        status,
        isAuthenticated: status === "authenticated",
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext>
  );
};
