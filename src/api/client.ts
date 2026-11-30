export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function getApiBaseUrl(): string {
  const raw = import.meta.env.VITE_API_BASE_URL;
  const base =
    typeof raw === "string" && raw.trim() !== "" ? raw.trim() : "http://127.0.0.1:3000";
  return base.replace(/\/+$/, "");
}

export function buildApiUrl(
  path: string,
  query?: Record<string, string | number | undefined>,
): string {
  const base = getApiBaseUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(normalized, `${base}/`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

export function getBearerToken(): string | null {
  if (typeof localStorage === "undefined") {
    return null;
  }
  return (
    localStorage.getItem("luna_access_token") ??
    localStorage.getItem("accessToken") ??
    localStorage.getItem("token")
  );
}

export function persistAccessToken(token: string): void {
  if (typeof localStorage === "undefined") {
    return;
  }
  localStorage.setItem("luna_access_token", token);
  localStorage.setItem("accessToken", token);
}

export function clearAccessToken(): void {
  if (typeof localStorage === "undefined") {
    return;
  }
  localStorage.removeItem("luna_access_token");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("token");
}

function tokenFromLoginBody(body: unknown): string | null {
  const root = body as { data?: { accessToken?: string; token?: string } };
  const data = root?.data;
  if (!data) {
    return null;
  }
  return data.accessToken ?? data.token ?? null;
}

export async function apiRequest<T = unknown>(
  method: HttpMethod,
  path: string,
  options?: {
    query?: Record<string, string | number | undefined>;
    body?: unknown;
    expectJson?: boolean;
    auth?: boolean;
  },
): Promise<T> {
  const expectJson =
    options?.expectJson ?? (method !== "GET" || !path.includes("/metrics"));
  const headers: HeadersInit = { Accept: expectJson ? "application/json" : "*/*" };
  const useAuth = options?.auth !== false;
  const token = useAuth ? getBearerToken() : null;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options?.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(buildApiUrl(path, options?.query), {
    method,
    headers,
    body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (res.status === 401 && useAuth) {
    clearAccessToken();
  }

  if (!res.ok) {
    throw new ApiError(res.status, `${method} ${path} failed: ${res.status}`);
  }

  const contentType = res.headers.get("content-type") ?? "";
  if (!expectJson || !contentType.includes("json")) {
    return (await res.text()) as T;
  }

  const json = (await res.json()) as T;

  if (
    method === "POST" &&
    (path === "/auth/login" || path === "/api/v1/real-estate-professional/auth/login")
  ) {
    const access = tokenFromLoginBody(json);
    if (access) {
      persistAccessToken(access);
    }
  }

  return json;
}