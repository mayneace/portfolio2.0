import axios, { type AxiosInstance } from "axios";
import type { Project } from "../data/projects";

// ---------- Types (they match what the portfolio server sends) ----------

export type ContactPayload = {
  name: string;
  email: string;
  website?: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string[]>>;

export interface ApiSuccess<T = unknown> {
  success: true;
  message: string;
  body?: T;
}

export interface ApiErrorBody {
  success: false;
  message: string;
  // Only sent for validation errors: { name: ["..."], email: ["..."] }
  details?: Record<string, string[]>;
}

export interface ParsedApiError {
  status: number; // 0 if the server could not be reached
  message: string;
  fieldErrors: Record<string, string[]>;
}

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: FieldErrors };

// ---------- Axios instance ----------

const API_URL: string = (
  import.meta.env.VITE_API_URL ?? "http://localhost:3805"
).replace(/\/$/, "");

// A sleeping free-tier server can take about a minute to wake up
const WAKE_UP_TIMEOUT_MS = 75_000;

/**
 * The only axios instance. The portfolio has no logins, so there are no cookies
 * (no withCredentials) and no auth redirects like the 401 handling in the OjaHub client.
 */
export const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: WAKE_UP_TIMEOUT_MS,
});

// ---------- Error helper ----------

/**
 * Turns any error into something the UI can show.
 * fieldErrors maps a field name to its messages for 400 validation errors.
 */
export function parseApiError(error: unknown): ParsedApiError {
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return {
      status: 0,
      message: "Something went wrong. Please try again.",
      fieldErrors: {},
    };
  }

  const status = error.response?.status ?? 0;
  const data = error.response?.data;

  const details = data?.details;
  const fieldErrors: Record<string, string[]> =
    details && typeof details === "object" && !Array.isArray(details)
      ? details
      : {};

  const isTimeout =
    error.code === axios.AxiosError.ECONNABORTED ||
    error.code === axios.AxiosError.ETIMEDOUT;

  let message = data?.message;

  if (!message) {
    if (isTimeout) {
      message =
        "The server is taking too long to respond. Please wait a minute and try again.";
    } else if (status === 0) {
      message =
        "Could not reach the server. Please check your connection and try again.";
    } else if (status === 429) {
      message = "Too many attempts. Please try again later.";
    } else {
      message = "Something went wrong. Please try again.";
    }
  }

  return { status, message, fieldErrors };
}

// ---------- Requests ----------

// Wakes the server (free hosts sleep when idle) so the form is ready when needed
export const warmUpServer = (): void => {
  api.get("/health").catch(() => {});
};

export const fetchProjects = async (
  signal?: AbortSignal,
): Promise<Project[]> => {
  const { data } = await api.get<ApiSuccess<Project[]>>("/api/projects", {
    signal,
  });

  if (!Array.isArray(data.body)) {
    throw new Error("The projects response from the server was invalid.");
  }

  return data.body;
};

export const sendContact = async (
  payload: ContactPayload,
): Promise<ContactResult> => {
  try {
    const { data } = await api.post<ApiSuccess>("/api/contact", payload);
    return {
      ok: true,
      message: data?.message ?? "Thanks! Your message has been received.",
    };
  } catch (error) {
    const { message, fieldErrors } = parseApiError(error);
    return {
      ok: false,
      message,
      fieldErrors: Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined,
    };
  }
};