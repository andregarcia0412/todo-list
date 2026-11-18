import { z } from "zod";

export type Paginated<T> = {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
};

export const paginatedResponseSchema = <T extends z.ZodType>(item: T) =>
  z.object({
    data: z.array(item),
    meta: z.object({
      page: z.number().meta({ example: 1 }),
      limit: z.number().meta({ example: 20 }),
      total: z.number().meta({ example: 42 }),
      totalPages: z.number().meta({ example: 3 }),
    }),
  });
