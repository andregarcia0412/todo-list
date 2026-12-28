import axios, { type InternalAxiosRequestConfig } from "axios";
import {
  accessTokenStore,
  authTokensSchema,
  clearSession,
  refreshTokenStorage,
  saveSession,
} from "../auth/token.storage";

const config = {
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
};

export const publicApi = axios.create(config);

export const api = axios.create(config);

let refreshPromise: Promise<string> | null = null;

export const refreshAccessToken = (): Promise<string> => {
  refreshPromise ??= (async () => {
    const refreshToken = refreshTokenStorage.get();
    if (!refreshToken) {
      clearSession();
      throw new Error("No refresh token");
    }

    try {
      const { data } = await publicApi.post("/auth/refresh", { refreshToken });
      const tokens = authTokensSchema.parse(data);
      saveSession(tokens);
      return tokens.accessToken;
    } catch (error) {
      const status = axios.isAxiosError(error) ? error.response?.status : 0;
      if (status && status >= 400 && status < 500) clearSession();
      else accessTokenStore.set(null);
      throw error;
    }
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
};

api.interceptors.request.use((request) => {
  const token = accessTokenStore.get();
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

type RetriableRequest = InternalAxiosRequestConfig & { _retry?: boolean };

api.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError(error)) throw error;

  const request = error.config as RetriableRequest | undefined;
  if (error.response?.status !== 401 || !request || request._retry) {
    throw error;
  }
  request._retry = true;

  let token: string;
  try {
    token = await refreshAccessToken();
  } catch {
    throw error;
  }

  request.headers.Authorization = `Bearer ${token}`;
  return api(request);
});
