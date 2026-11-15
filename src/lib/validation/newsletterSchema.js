import { z } from "zod";

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .max(254, "Email is too long")
    .email("Enter a valid email address")
    .transform((value) => value.toLowerCase()),
  consent: z.boolean().refine((value) => value === true, {
    message: "You must agree to the Privacy Policy",
  }),
  source: z.string().max(100).optional().default("footer"),
  website: z.string().max(0, "Spam detected").optional().default(""),
  turnstileToken: z.string().optional(),
});
