import type { Server } from "node:http";
import app from "./app.js";
import { closeDB, connectToDB } from "./config/database.js";
import { env } from "./config/keys.js";
import logger, { logError } from "./config/logger.js";

import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const PORT = env.PORT;
const FORCE_EXIT_AFTER_MS = 10_000;

let httpServer: Server | undefined;
let shuttingDown = false;

// A short database outage rejects some promise in the background.
// The driver reconnects by itself, so these must not take the server down.
const TRANSIENT_DB_ERRORS = new Set([
  "MongoServerSelectionError",
  "MongoNetworkError",
  "MongoNetworkTimeoutError",
  "MongoNotConnectedError",
]);

const isTransientDbError = (reason: unknown): boolean =>
  reason instanceof Error && TRANSIENT_DB_ERRORS.has(reason.name);

// The only shutdown path: stop taking requests, close the database, then exit
const shutdown = async (reason: string, exitCode: number): Promise<void> => {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info(`Shutting down (${reason})...`);

  // Never hang forever if a connection refuses to close
  const forceExit = setTimeout(() => {
    logger.error("Shutdown took too long. Forcing exit.");
    process.exit(1);
  }, FORCE_EXIT_AFTER_MS);
  forceExit.unref();

  try {
    if (httpServer) {
      const server = httpServer;
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
    await closeDB();
    logger.info("Server shutdown complete");
    process.exit(exitCode);
  } catch (error) {
    logError(error, "Error during shutdown");
    process.exit(1);
  }
};

process.on("SIGTERM", () => void shutdown("SIGTERM", 0));
process.on("SIGINT", () => void shutdown("SIGINT", 0));

process.on("uncaughtException", (error) => {
  logError(error, "Uncaught exception");
  void shutdown("uncaughtException", 1);
});

process.on("unhandledRejection", (reason) => {
  if (isTransientDbError(reason)) {
    logger.warn({ err: reason }, "Database briefly unavailable. Still running.");
    return;
  }
  logError(reason, "Unhandled promise rejection");
  void shutdown("unhandledRejection", 1);
});

const startServer = async (): Promise<void> => {
  try {
    await connectToDB();

    httpServer = app.listen(PORT, "0.0.0.0", (error?: Error) => {
      // Express 5 also calls this when listening fails; the "error" handler below deals with that
      if (error) return;
      logger.info(`Server is running in ${env.NODE_ENV} mode on port ${PORT}`);
      logger.info(`http://localhost:${PORT}`);
    });

    // Avoids random 502s behind load balancers (their idle timeout is usually 60s)
    httpServer.keepAliveTimeout = 65_000;
    httpServer.headersTimeout = 66_000;

    httpServer.on("error", (error: NodeJS.ErrnoException) => {
      if (error.syscall !== "listen") throw error;
      if (error.code === "EACCES") {
        logger.error(`Port ${PORT} requires elevated privileges`);
        process.exit(1);
      }
      if (error.code === "EADDRINUSE") {
        logger.error(`Port ${PORT} is already in use`);
        process.exit(1);
      }
      throw error;
    });
  } catch (error: unknown) {
    logError(error, "Failed to start server");
    process.exit(1);
  }
};

void startServer();