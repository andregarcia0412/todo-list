export interface StorageProviderPort {
  uploadFile(
    fileName: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<string>;
  getSignedUrl(fileName: string, expiresInSeconds?: number): Promise<string>;
  removeFile(key: string): Promise<void>;
  removeByPrefix(prefix: string): Promise<void>;
}
