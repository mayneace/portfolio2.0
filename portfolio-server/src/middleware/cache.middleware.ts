import type { NextFunction, Request, Response } from "express";
import { generateCacheKey, getCache, setCache } from "../libs/cache.js";

/**
 * Caches successful GET responses for the given number of seconds.
 *
 * Usage:
 *   router.get("/projects", cacheMiddleware(300), controller)
 *
 * Adds an `x-cache` header: HIT or MISS.
 */
export const cacheMiddleware = (durationSeconds: number = 60) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (req.method !== "GET") {
      next();
      return;
    }

    const key = generateCacheKey(req);

    const cached = await getCache(key);
    if (cached !== null) {
      res.setHeader("x-cache", "HIT");
      res.status(200).json(JSON.parse(cached));
      return;
    }

    // Wrap res.json to capture the body on its way out
    const originalJson = res.json.bind(res);
    res.json = (body: unknown): Response => {
      // Don't cache error bodies
      if (res.statusCode < 400) {
        void setCache(key, JSON.stringify(body), durationSeconds);
      }
      res.setHeader("x-cache", "MISS");
      return originalJson(body);
    };

    next();
  };
};