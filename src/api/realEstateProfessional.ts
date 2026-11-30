import { apiRequest } from "./client";
import { unwrapListFromResponse } from "./listUnwrap";
import { API_PATHS, pathWithId } from "./routes";

type ListQuery = Record<string, string | number | undefined>;

const contentListInvalidators = new Set<() => void | Promise<void>>();

export function registerContentListInvalidation(handler: () => void | Promise<void>): () => void {
  contentListInvalidators.add(handler);
  return () => contentListInvalidators.delete(handler);
}

async function invalidateContentList(): Promise<void> {
  await Promise.all([...contentListInvalidators].map((fn) => fn()));
}

/** GET /api/v1/real-estate-professional/content (list_unwrap_key: items) */
export function getRealEstateProfessionalContent(query?: ListQuery): Promise<unknown> {
  return apiRequest("GET", API_PATHS.REP_CONTENT, { query });
}

export function unwrapRealEstateProfessionalContentItems(payload: unknown): unknown[] {
  return unwrapListFromResponse(payload, "items");
}

/** GET /api/v1/real-estate-professional/content-library/search (list_unwrap_key: items) */
export function getRealEstateProfessionalContentLibrarySearch(query?: ListQuery): Promise<unknown> {
  return apiRequest("GET", API_PATHS.REP_CONTENT_LIBRARY_SEARCH, { query });
}

export function unwrapContentLibrarySearchItems(payload: unknown): unknown[] {
  return unwrapListFromResponse(payload, "items");
}

/** GET /api/v1/real-estate-professional/auth/logout */
export function getRealEstateProfessionalAuthLogout(): Promise<unknown> {
  return apiRequest("GET", API_PATHS.REP_AUTH_LOGOUT);
}

/** GET /api/v1/real-estate-professional/ultimate-mind/ai-credits */
export function getRealEstateProfessionalUltimateMindAiCredits(): Promise<unknown> {
  return apiRequest("GET", API_PATHS.REP_AI_CREDITS);
}

/** POST /api/v1/real-estate-professional/content */
export async function postRealEstateProfessionalContent(body: unknown): Promise<unknown> {
  const response = await apiRequest("POST", API_PATHS.REP_CONTENT, { body });
  await invalidateContentList();
  return response;
}

/** PUT /api/v1/real-estate-professional/content/{id} */
export async function putRealEstateProfessionalContentById(
  id: string,
  body: unknown,
): Promise<unknown> {
  const response = await apiRequest("PUT", pathWithId(API_PATHS.REP_CONTENT_ID, id), { body });
  await invalidateContentList();
  return response;
}

/** DELETE /api/v1/real-estate-professional/content/{id} */
export async function deleteRealEstateProfessionalContentById(id: string): Promise<unknown> {
  const response = await apiRequest("DELETE", pathWithId(API_PATHS.REP_CONTENT_ID, id));
  await invalidateContentList();
  return response;
}