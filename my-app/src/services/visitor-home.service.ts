import { apiClient } from '../lib/api/client';
import type { VisitorHomeResponse } from '../types/api';

export const VISITOR_HOME_PATH = '/api/visitor/home';

export async function fetchVisitorHome(): Promise<VisitorHomeResponse> {
  const { data } = await apiClient.get<VisitorHomeResponse>(VISITOR_HOME_PATH);
  return data;
}
