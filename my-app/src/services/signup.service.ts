import { apiClient } from '../lib/api/client';
import type { SignupRequestBody, SignupResponse } from '../types/api';

export const SIGNUP_PATH = '/api/signup';

export async function postSignup(body: SignupRequestBody): Promise<SignupResponse> {
  const { data } = await apiClient.post<SignupResponse>(SIGNUP_PATH, body);
  return data;
}
