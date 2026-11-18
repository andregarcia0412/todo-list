type DatabaseUrlSource = {
  DATABASE_URL?: string;
  DB_HOST?: string;
  DB_PORT?: string | number;
  DB_USER?: string;
  DB_PASSWORD?: string;
  DB_NAME?: string;
};

export function resolveDatabaseUrl(
  source: DatabaseUrlSource,
): string | undefined {
  if (source.DATABASE_URL) return source.DATABASE_URL;

  const { DB_USER, DB_PASSWORD, DB_NAME } = source;
  if (!DB_USER || !DB_NAME) return undefined;

  const host = source.DB_HOST || "localhost";
  const port = source.DB_PORT || 5432;
  const user = encodeURIComponent(DB_USER);
  const auth = DB_PASSWORD
    ? `${user}:${encodeURIComponent(DB_PASSWORD)}`
    : user;

  return `postgresql://${auth}@${host}:${port}/${encodeURIComponent(DB_NAME)}`;
}
