import {
  DeleteObjectCommand,
  DeleteObjectsCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../../config/env";
import { LoggerProviderPort } from "../logger/logger.provider.port";
import {
  StorageError,
  StorageObjectNotFoundError,
  StorageOperationError,
} from "./error/storage.errors";
import { StorageProviderPort } from "./storage.provider.port";

const createS3Client = (endpoint?: string): S3Client => {
  return new S3Client({
    region: env.AWS_REGION,
    endpoint,
    forcePathStyle: Boolean(endpoint),
    credentials: {
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
};

export class S3Provider implements StorageProviderPort {
  private readonly s3Client: S3Client;
  private readonly presignClient: S3Client;
  private readonly bucketName = env.S3_BUCKET;

  constructor(private readonly logger: LoggerProviderPort) {
    this.s3Client = createS3Client(env.S3_ENDPOINT);
    this.presignClient = env.S3_PUBLIC_ENDPOINT
      ? createS3Client(env.S3_PUBLIC_ENDPOINT)
      : this.s3Client;
  }

  async uploadFile(
    fileName: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<string> {
    try {
      await this.s3Client.send(
        new PutObjectCommand({
          Bucket: this.bucketName,
          Key: fileName,
          Body: buffer,
          ContentType: mimeType,
        }),
      );
      return fileName;
    } catch (e) {
      throw this.translateError(e, "upload", fileName);
    }
  }

  async getSignedUrl(
    fileName: string,
    expiresInSeconds?: number,
  ): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: fileName,
    });

    try {
      return await getSignedUrl(this.presignClient, command, {
        expiresIn: expiresInSeconds,
      });
    } catch (e) {
      throw this.translateError(e, "presign", fileName);
    }
  }

  async removeFile(key: string): Promise<void> {
    try {
      await this.s3Client.send(
        new DeleteObjectCommand({
          Bucket: this.bucketName,
          Key: key,
        }),
      );
    } catch (e) {
      throw this.translateError(e, "delete", key);
    }
  }

  async removeByPrefix(prefix: string): Promise<void> {
    if (!prefix.endsWith("/") || prefix === "/")
      throw new Error(
        `Storage prefix must be non-empty and end with "/": '${prefix}'`,
      );

    try {
      let continuationToken: string | undefined;
      do {
        const page = await this.s3Client.send(
          new ListObjectsV2Command({
            Bucket: this.bucketName,
            Prefix: prefix,
            ContinuationToken: continuationToken,
          }),
        );

        const objects = (page.Contents ?? []).flatMap((o) =>
          o.Key ? [{ Key: o.Key }] : [],
        );

        if (objects.length > 0) {
          const result = await this.s3Client.send(
            new DeleteObjectsCommand({
              Bucket: this.bucketName,
              Delete: { Objects: objects, Quiet: true },
            }),
          );

          if (result.Errors?.length)
            throw new StorageOperationError(
              "delete-prefix",
              `${prefix} (${result.Errors.length} of ${objects.length} objects failed)`,
              { cause: result.Errors },
            );
        }

        continuationToken = page.IsTruncated
          ? page.NextContinuationToken
          : undefined;
      } while (continuationToken);
    } catch (e) {
      throw this.translateError(e, "delete-prefix", prefix);
    }
  }

  private translateError(
    error: unknown,
    operation: string,
    key: string,
  ): Error {
    if (error instanceof StorageError) return error;

    if (error instanceof S3ServiceException && error.name === "NoSuchKey") {
      return new StorageObjectNotFoundError(key);
    }

    const reason = error instanceof Error ? error.name : String(error);
    this.logger.error(`S3 ${operation} failed at '${key}': ${reason}`);

    return new StorageOperationError(operation, key, { cause: error });
  }
}
