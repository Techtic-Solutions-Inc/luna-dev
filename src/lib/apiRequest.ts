/** Typed fetch helper — base URL is origin only; paths include their API prefix. */
export type ApiError = Error & { status?: number; body?: unknown };

const DEFAULT_API_BASE_URL = "http://127.0.0.1:3000";

export function apiBaseUrl(): string {
  const base = import.meta.env.VITE_API_BASE_URL;
  if (typeof base !== "string" || base.trim() === "") {
    return DEFAULT_API_BASE_URL;
  }
  return base.trim().replace(/\/$/, "");
}

export function joinApiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = apiBaseUrl();
  return base ? `${base}${normalized}` : normalized;
}

export async function apiRequest(
  method: string,
  path: string,
  body?: Record<string, string | boolean>,
): Promise<unknown> {
  const response = await fetch(joinApiUrl(path), {
    method: method.toUpperCase(),
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text) as unknown;
    } catch {
      parsed = text;
    }
  }
  if (!response.ok) {
    const err = new Error(`Request failed: ${method.toUpperCase()} ${path} (${response.status})`) as ApiError;
    err.status = response.status;
    err.body = parsed;
    throw err;
  }
  return parsed;
}
