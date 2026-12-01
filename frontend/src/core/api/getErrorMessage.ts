import axios from "axios";

const DEFAULT_MESSAGES: Record<number, string> = {
  400: "Invalid data",
  401: "Unauthorized",
  403: "You don't have permission to do this",
  429: "Too many attempts. Try again in a moment.",
};

export const getErrorMessage = (
  err: unknown,
  overrides: Partial<Record<number, string>> = {},
): string => {
  if (!axios.isAxiosError(err)) return "Something went wrong. Try again.";
  if (!err.response) return "Couldn't reach the server. Check your connection.";

  const { status } = err.response;
  return (
    overrides[status] ??
    DEFAULT_MESSAGES[status] ??
    (status >= 500 ? "Server error. Try again later." : "Unknown error")
  );
};
