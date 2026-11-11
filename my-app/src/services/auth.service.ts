import { apiClient } from '../lib/api/client';
import type { LoginRequestBody, LoginResponse } from '../types/api';

export const AUTH_LOGIN_PATH = '/auth/login';

export async function postLogin(body: LoginRequestBody): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>(AUTH_LOGIN_PATH, body);
  return data;
}
