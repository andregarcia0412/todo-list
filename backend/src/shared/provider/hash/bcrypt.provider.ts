import { env } from "../../config/env";
import { HashProviderPort } from "./hash.provider.port";
import * as bcrypt from "bcrypt";

export class BcryptProvider implements HashProviderPort {
  private readonly salt: number;

  constructor() {
    this.salt = env.BCRYPT_SALT;
  }

  async generateHash(password: string): Promise<string> {
    return await bcrypt.hash(password, this.salt);
  }
  async compare(passwordType: string, passwordHash: string): Promise<boolean> {
    return await bcrypt.compare(passwordType, passwordHash);
  }
}
