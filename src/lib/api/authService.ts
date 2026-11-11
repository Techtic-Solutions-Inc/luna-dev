import { apiRequest } from '../apiRequest';
import type { LoginRequestBody } from '../../types/api';

/** POST /auth/login */
export async function postAuthLogin(body: LoginRequestBody): Promise<unknown> {
  return apiRequest('POST', '/auth/login', {
    email: body.email,
    password: body.password,
  });
}
