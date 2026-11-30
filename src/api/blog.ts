import { apiRequest } from "./client";
import { API_PATHS, pathWithId } from "./routes";

/** GET /api/v1/real-estate-professional/blog/{id} */
export function getRealEstateProfessionalBlogById(id: string): Promise<unknown> {
  return apiRequest("GET", pathWithId(API_PATHS.REP_BLOG_ID, id));
}