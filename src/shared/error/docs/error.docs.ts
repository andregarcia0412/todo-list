import { z } from "zod";

export const errorResponseSchema = z
  .object({
    message: z.string(),
    statusMessage: z.string(),
    errors: z.record(z.string(), z.array(z.string())).optional(),
  })
  .meta({ id: "Error" });
