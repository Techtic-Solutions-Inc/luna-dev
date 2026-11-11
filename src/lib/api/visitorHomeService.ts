import { apiRequest } from '../apiRequest';
import type { VisitorHomeResponse } from '../../types/api';

/** GET /api/visitor/home */
export async function getVisitorHome(): Promise<VisitorHomeResponse> {
  return apiRequest('GET', '/api/visitor/home') as Promise<VisitorHomeResponse>;
}
