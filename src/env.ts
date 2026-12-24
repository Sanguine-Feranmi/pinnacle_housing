import { z } from "zod";

// Validated once at startup so a missing/malformed env var fails fast with a
// clear message instead of surfacing as an obscure runtime error later.
const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  // Session-pooler URL, used only for migrations and the seed script.
  DATABASE_MIGRATE_URL: z.string().optional(),
  // Base64-encoded Supabase CA certificate. Required in production.
  SUPABASE_DB_CA_CERT: z.string().optional(),
  PAYLOAD_SECRET: z.string().min(32, "PAYLOAD_SECRET must be at least 32 characters"),
  NEXT_PUBLIC_SITE_URL: z.string().url(),

  BLOB_READ_WRITE_TOKEN: z.string().optional(),

  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().optional().default("Pinnacle <hello@pinnacle.test>"),

  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional().default("1x00000000000000000000AA"),
  TURNSTILE_SECRET_KEY: z.string().optional().default("1x0000000000000000000000000000000AA"),

  UPSTASH_REDIS_REST_URL: z.string().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),

  INQUIRY_IP_SALT: z.string().min(1, "INQUIRY_IP_SALT is required"),
  INQUIRY_RETENTION_MONTHS: z.coerce.number().int().positive().optional().default(24),

  CRON_SECRET: z.string().min(1, "CRON_SECRET is required"),

  SEED_ADMIN_EMAIL: z.string().email().optional(),
  SEED_ADMIN_PASSWORD: z.string().min(8).optional(),
});

function loadEnv() {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const issues = result.error.issues.map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`).join("\n");
    throw new Error(`Invalid environment variables:\n${issues}\n\nCheck .env.example for the full list.`);
  }
  return result.data;
}

export const env = loadEnv();
