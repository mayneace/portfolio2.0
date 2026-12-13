import pino, { type Logger } from "pino";
import { env } from "./keys.js";

const isDev = env.NODE_ENV === "development";

const logger: Logger = pino({
  level: env.LOG_LEVEL ?? (isDev ? "debug" : "info"),
  base: {
    pid: process.pid,
    env: env.NODE_ENV,
  },
  transport: isDev
    ? {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard",
          ignore: "pid,hostname",
          messageFormat: "{msg}",
        },
      }
    : undefined,
});

// Log an error with context. Uses pino's `err` key so stack traces are serialized.
export const logError = (
  error: unknown,
  context?: string,
  metadata?: Record<string, unknown>,
): void => {
  const err = error instanceof Error ? error : new Error(String(error));
  logger.error({ err, ...metadata }, context ?? "An error occurred");
};

export default logger;
