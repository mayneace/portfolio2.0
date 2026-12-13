import mongoose, { type ConnectOptions } from "mongoose";
import { env } from "./keys.js";
import logger from "./logger.js";

const MAX_CONNECT_ATTEMPTS = 5;
const RETRY_DELAY_MS = 5000;

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const connectionOptions: ConnectOptions = {
  dbName: env.DB_NAME,
  // Fail fast instead of hanging during an outage
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 15000,
  retryWrites: true,
  retryReads: true,
  // A portfolio needs very few connections
  maxPoolSize: 10,
  minPoolSize: 1,
  autoIndex: env.NODE_ENV !== "production",
};

let listenersAttached = false;

const attachConnectionListeners = (): void => {
  if (listenersAttached) return;
  listenersAttached = true;

  mongoose.connection.on("error", (err) => {
    logger.error({ err }, "MongoDB connection error");
  });
  // The driver reconnects by itself, so we only log
  mongoose.connection.on("disconnected", () => {
    logger.warn("MongoDB disconnected. The driver will keep trying to reconnect.");
  });
  mongoose.connection.on("reconnected", () => {
    logger.info("MongoDB reconnected");
  });
};

// Tries a few times, then THROWS so the server never starts without a database
export const connectToDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    logger.info("Using existing MongoDB connection");
    return;
  }

  for (let attempt = 1; attempt <= MAX_CONNECT_ATTEMPTS; attempt++) {
    try {
      const conn = await mongoose.connect(env.MONGO_URI, connectionOptions);
      logger.info(`MongoDB connected: ${conn.connection.host}`);
      attachConnectionListeners();
      return;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error(
        { error: message },
        `MongoDB connection failed (${attempt}/${MAX_CONNECT_ATTEMPTS})`,
      );

      if (attempt === MAX_CONNECT_ATTEMPTS) {
        throw new Error("Could not connect to MongoDB after several attempts");
      }

      logger.info(`Retrying in ${RETRY_DELAY_MS / 1000} seconds...`);
      await sleep(RETRY_DELAY_MS);
    }
  }
};

export const closeDB = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    logger.info("MongoDB connection closed");
  }
};