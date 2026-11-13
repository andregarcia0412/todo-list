import { S3Client } from "@aws-sdk/client-s3";
import { LoggerProviderPort } from "../logger/logger.provider.port";
import { StorageProviderPort } from "./storage.provider.port";

export class S3Provider implements StorageProviderPort {
  private readonly s3Client: S3Client;

  constructor(private readonly logger: LoggerProviderPort) {}

  uploadFile(
    fileName: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<string> {
    throw new Error("Method not implemented.");
  }
  getSignedUrl(fileName: string, expiresInSeconds?: number): Promise<string> {
    throw new Error("Method not implemented.");
  }
  removeFile(key: string): Promise<void> {
    throw new Error("Method not implemented.");
  }
}
