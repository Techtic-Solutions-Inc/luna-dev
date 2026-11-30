/** Locked contract paths — use these literals in HTTP calls (no remapping). */
export const API_PATHS = {
  AUTH_LOGIN: "/auth/login",
  HEALTH: "/api/v1/health",
  METRICS: "/api/v1/metrics",
  REP_CONTENT: "/api/v1/real-estate-professional/content",
  REP_CONTENT_ID: "/api/v1/real-estate-professional/content/{id}",
  REP_CONTENT_LIBRARY_SEARCH: "/api/v1/real-estate-professional/content-library/search",
  REP_BLOG_ID: "/api/v1/real-estate-professional/blog/{id}",
  REP_AUTH_LOGIN: "/api/v1/real-estate-professional/auth/login",
  REP_AUTH_LOGOUT: "/api/v1/real-estate-professional/auth/logout",
  REP_AI_CREDITS: "/api/v1/real-estate-professional/ultimate-mind/ai-credits",
  REP_AI_CREDITS_ID: "/api/v1/real-estate-professional/ultimate-mind/ai-credits/{id}",
  VISITOR_SIGNUP: "/api/v1/visitor/signup",
} as const;

export function pathWithId(template: string, id: string): string {
  return template.replace("{id}", encodeURIComponent(id));
}