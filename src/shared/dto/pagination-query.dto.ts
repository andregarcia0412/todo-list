import { z } from "zod";

export const paginationQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1)
    .meta({ description: "Page number (1-based)", example: 1 }),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(20)
    .meta({ description: "Items per page (max 100)", example: 20 }),
});

export type PaginationQueryDto = z.infer<typeof paginationQuerySchema>;
