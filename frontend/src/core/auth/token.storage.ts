import { z } from "zod";

export const authTokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type AuthTokens = z.infer<typeof authTokensSchema>;

type Listener = () => void;

const REFRESH_TOKEN_KEY = "refreshToken";

let accessToken: string | null = null;
const listeners = new Set<Listener>();

export const accessTokenStore = {
  get: (): string | null => accessToken,

  set: (token: string | null): void => {
    if (token === accessToken) return;
    accessToken = token;
    listeners.forEach((listener) => listener());
  },

  subscribe: (listener: Listener): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export const refreshTokenStorage = {
  get: (): string | null => localStorage.getItem(REFRESH_TOKEN_KEY),
  set: (token: string): void => localStorage.setItem(REFRESH_TOKEN_KEY, token),
  clear: (): void => localStorage.removeItem(REFRESH_TOKEN_KEY),
};

export const saveSession = (tokens: AuthTokens): void => {
  refreshTokenStorage.set(tokens.refreshToken);
  accessTokenStore.set(tokens.accessToken);
};

export const clearSession = (): void => {
  refreshTokenStorage.clear();
  accessTokenStore.set(null);
};
