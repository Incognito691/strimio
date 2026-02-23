import { notFound } from "next/navigation";

interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
  requiresAuth?: boolean;
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
}

const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

if (!BASE_URL) {
  throw new Error("NEXT_PUBLIC_TMDB_BASE_URL is not configured");
}

if (!API_KEY) {
  throw new Error("NEXT_PUBLIC_TMDB_API_KEY is not configured");
}

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public payload?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const DEFAULT_TIMEOUT = 10_000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_DELAY = 400;

export async function fetcher<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const {
    params,
    requiresAuth = true,
    timeoutMs = DEFAULT_TIMEOUT,
    retries = DEFAULT_RETRIES,
    retryDelayMs = DEFAULT_RETRY_DELAY,
    ...init
  } = options;

  const url = new URL(`${BASE_URL}${endpoint}`);

  if (requiresAuth && API_KEY) {
    url.searchParams.append("api_key", API_KEY);
  }

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  let attempt = 0;
  let lastError: unknown;

  while (attempt <= retries) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...init,
        cache: init.cache ?? "no-store",
        headers: {
          "Content-Type": "application/json",
          ...init.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 404) {
          return notFound();
        }

        const payload = await safeParseJson(response);
        throw new ApiError(response.status, response.statusText, payload);
      }

      const payload = await safeParseJson(response);
      return payload as T;
    } catch (error) {
      lastError = error;

      const shouldRetry =
        attempt < retries &&
        (error instanceof ApiError
          ? error.status >= 500 || error.status === 429
          : error instanceof DOMException && error.name === "AbortError");

      if (!shouldRetry) {
        if (error instanceof ApiError) {
          throw error;
        }

        if (error instanceof DOMException && error.name === "AbortError") {
          throw new ApiError(408, "Request timeout");
        }

        throw new ApiError(500, "Network error", error);
      }

      attempt += 1;
      await delay(retryDelayMs * attempt);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new ApiError(500, "Unknown API client error");
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function safeParseJson(response: Response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export const apiClient = {
  get: <T>(endpoint: string, options?: FetchOptions) =>
    fetcher<T>(endpoint, { method: "GET", ...options }),
  post: <T>(endpoint: string, body: unknown, options?: FetchOptions) =>
    fetcher<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
      ...options,
    }),
};

export type { ApiError };
