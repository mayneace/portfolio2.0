import { config } from "dotenv";
import { z } from "zod";

// Load .env only outside production (hosts inject real env vars)
if (process.env.NODE_ENV !== "production") {
  config({ quiet: true });
}

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.coerce.number().int().positive().default(3805),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .optional(),
  // Comma-separated list of browser origins allowed to call the API
  CLIENT_URL: z
    .string()
    .min(1)
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim().replace(/\/$/, ""))
        .filter(Boolean),
    ),

  MONGO_URI: z.string().min(1),
  DB_NAME: z.string().min(1).default("portfolio"),

  BREVO_API_KEY: z.string().min(1),
  BREVO_SENDER_EMAIL: z.email(),
  CONTACT_RECEIVER_EMAIL: z.email(),

  // Optional: caching is skipped when MEMCACHIER_SERVERS is not set
  MEMCACHIER_SERVERS: z.string().optional(),
  MEMCACHIER_USERNAME: z.string().optional(),
  MEMCACHIER_PASSWORD: z.string().optional(),
});

// Treat empty values in .env (KEY=) as "not set"
const raw = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value !== undefined && value !== ""),
);

const parsed = envSchema.safeParse(raw);

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid environment variables -> ${problems}`);
}

export const env = parsed.data;