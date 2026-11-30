import { apiRequest } from "./client";
import { API_PATHS } from "./routes";

/** GET /api/v1/health */
export function getHealth(): Promise<unknown> {
  return apiRequest("GET", API_PATHS.HEALTH, { auth: false });
}

/** GET /api/v1/metrics */
export function getMetrics(): Promise<string> {
  return apiRequest<string>("GET", API_PATHS.METRICS, { auth: false, expectJson: false });
}