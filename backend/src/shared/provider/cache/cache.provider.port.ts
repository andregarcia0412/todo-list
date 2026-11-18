export interface CacheProviderPort {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: any, ttl?: number): Promise<void>;
  setIfNotExists(key: string, value: any, ttl: number): Promise<boolean>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
}
