import { rateLimit } from "express-rate-limit";

const FIFTEEN_MINUTES = 15 * 60 * 1000;

const tooMany = (message: string) => ({ success: false, message });

// General safety net for every /api route
export const apiRateLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: tooMany("Too many requests. Please try again later."),
});

// Every request counts (no skipSuccessfulRequests): each one saves a message
// and sends an email, so even successful requests must be limited.
export const contactRateLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: tooMany("Too many messages sent. Please try again later."),
});