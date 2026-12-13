import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { pinoHttp } from "pino-http";
import { env } from "../config/keys.js";
import logger from "../config/logger.js";
import { sendErrorResponse } from "../libs/response-handler.js";

export class ErrorResponse extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Logs every request/response. Headers and cookies are never logged.
export const createExpressLogger = () =>
  pinoHttp({
    logger,
    genReqId: () => randomUUID(),
    serializers: {
      req: (req) => ({ id: req.id, method: req.method, url: req.url }),
      res: (res) => ({ statusCode: res.statusCode }),
    },
    customLogLevel: (_req, res, err) => {
      if (err || res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
    autoLogging: {
      ignore: (req) => req.url === "/health",
    },
  });

type ErrorLike = {
  name?: string;
  message?: string;
  code?: number | string;
  type?: string;
  status?: number;
  statusCode?: number;
  expose?: boolean;
  errors?: Record<string, { message: string }>;
};

const normalizeError = (err: unknown): { statusCode: number; message: string } => {
  if (err instanceof ErrorResponse) {
    return { statusCode: err.statusCode, message: err.message };
  }

  const e = (err ?? {}) as ErrorLike;

  if (e.type === "entity.parse.failed") {
    return { statusCode: 400, message: "Invalid JSON in request body" };
  }
  if (e.type === "entity.too.large") {
    return { statusCode: 413, message: "Request body is too large" };
  }
  if (e.name === "ValidationError" && e.errors) {
    const messages = Object.values(e.errors).map((item) => item.message);
    return { statusCode: 400, message: messages.join(", ") };
  }
  if (e.name === "CastError") {
    return { statusCode: 400, message: "Invalid value provided" };
  }
  if (e.code === 11000) {
    return { statusCode: 409, message: "Duplicate field value entered" };
  }

  // Safe client errors raised by Express/body-parser (4xx with expose = true)
  const status = e.statusCode ?? e.status;
  if (typeof status === "number" && status >= 400 && status < 500 && e.expose) {
    return { statusCode: status, message: e.message ?? "Bad request" };
  }

  // Unknown errors: never leak internals in production
  const message =
    env.NODE_ENV === "production"
      ? "Internal server error"
      : (e.message ?? "Internal server error");
  return { statusCode: 500, message };
};

// Express recognises error handlers by their 4 arguments. Keep `next`.
export const appErrorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const { statusCode, message } = normalizeError(err);

  if (statusCode >= 500) {
    logger.error({ err, url: req.originalUrl }, "Unhandled request error");
  } else {
    logger.warn({ statusCode, url: req.originalUrl }, message);
  }

  sendErrorResponse(res, statusCode, message);
};

export const notFoundRoutes = (req: Request, res: Response): void => {
  sendErrorResponse(res, 404, `Cannot find route - ${req.originalUrl}`);
};