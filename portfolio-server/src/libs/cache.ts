import type { Request } from "express";
import { Client as Memcached } from "memjs";
import { env } from "../config/keys.js";
import logger from "../config/logger.js";

const CACHE_PREFIX = "portfolio:v1";
const DEFAULT_TTL = 3600; // 1 hour

let client: Memcached | null = null;
let loggedDisabled = false;

// Returns null when MEMCACHIER_SERVERS is not set, so every cache call
// becomes a harmless no-op (no waiting on a missing local memcached).
const getClient = (): Memcached | null => {
  if (!env.MEMCACHIER_SERVERS) {
    if (!loggedDisabled) {
      loggedDisabled = true;
      logger.info("MEMCACHIER_SERVERS not set. Caching is disabled.");
    }
    return null;
  }

  if (!client) {
    client = Memcached.create(env.MEMCACHIER_SERVERS, {
      timeout: 1,
      retries: 1,
      failover: false,
      ...(env.MEMCACHIER_USERNAME && env.MEMCACHIER_PASSWORD
        ? {
            username: env.MEMCACHIER_USERNAME,
            password: env.MEMCACHIER_PASSWORD,
          }
        : {}),
    });
    logger.info("Memcached client initialised");
  }
  return client;
};

const sortedQueryString = (query: Request["query"]): string => {
  const entries = Object.entries(query);
  if (entries.length === 0) return "";
  return new URLSearchParams(
    entries
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => [key, String(value)]),
  ).toString();
};

// Same URL + same query (in any order) = same key
export const generateCacheKey = (req: Request): string => {
  const base = `${CACHE_PREFIX}:${req.baseUrl}${req.path}`;
  const query = sortedQueryString(req.query);
  return query ? `${base}:${query}` : base;
};

// Never throws: returns null on a miss or any error
export const getCache = async (key: string): Promise<string | null> => {
  const memcached = getClient();
  if (!memcached) return null;

  try {
    const result = await memcached.get(key);
    if (result.value) {
      logger.debug({ cacheKey: key }, "Cache HIT");
      return result.value.toString();
    }
    logger.debug({ cacheKey: key }, "Cache MISS");
    return null;
  } catch (error) {
    logger.warn({ err: error, cacheKey: key }, "Cache GET error. Continuing without cache.");
    return null;
  }
};

export const setCache = async (
  key: string,
  value: string,
  ttl: number = DEFAULT_TTL,
): Promise<boolean> => {
  const memcached = getClient();
  if (!memcached) return false;

  try {
    await memcached.set(key, value, { expires: ttl });
    logger.debug({ cacheKey: key, ttl }, "Cache SET");
    return true;
  } catch (error) {
    logger.warn({ err: error, cacheKey: key }, "Cache SET error");
    return false;
  }
};

export const deleteCache = async (key: string): Promise<boolean> => {
  const memcached = getClient();
  if (!memcached) return false;

  try {
    await memcached.delete(key);
    logger.debug({ cacheKey: key }, "Cache DELETED");
    return true;
  } catch (error) {
    logger.warn({ err: error, cacheKey: key }, "Cache DELETE error");
    return false;
  }
};

// Clears everything. Use after you change projects/content in the database.
export const flushCache = async (): Promise<boolean> => {
  const memcached = getClient();
  if (!memcached) return false;

  try {
    await memcached.flush();
    logger.info("Cache flushed");
    return true;
  } catch (error) {
    logger.warn({ err: error }, "Cache FLUSH error");
    return false;
  }
};