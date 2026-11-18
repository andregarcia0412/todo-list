import { fileTypeFromBuffer } from "file-type";
import { BadRequestError } from "../error/bad-request.error";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export const assertImage = async (buffer: Buffer) => {
  const type = await fileTypeFromBuffer(buffer);
  if (!type || !ALLOWED_TYPES.has(type.mime)) {
    throw new BadRequestError("File must be a JPEG, PNG or WEBP image");
  }

  return type;
};
