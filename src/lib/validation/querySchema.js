import { z } from "zod";

const page = z.coerce.number().int().positive().optional().default(1);
const pageSize = z.coerce.number().int().min(1).max(24).optional().default(6);

export const projectsQuerySchema = z.object({
  q: z.string().max(200).optional().default(""),
  location: z.string().max(100).optional().default(""),
  type: z.enum(["residential", "commercial", "mixed-use", ""]).optional().default(""),
  cost: z.string().max(100).optional().default(""),
  page,
  pageSize,
});

export const postsQuerySchema = z.object({
  category: z.string().max(100).optional().default("ALL"),
  page,
  pageSize,
});
