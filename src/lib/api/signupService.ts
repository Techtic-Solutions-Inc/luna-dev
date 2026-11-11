import { apiRequest } from '../apiRequest';
import type { SignupRequestBody } from '../../types/api';

/** POST /api/signup */
export async function postSignup(body: SignupRequestBody): Promise<unknown> {
  return apiRequest('POST', '/api/signup', {
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    password: body.password,
    terms_accepted: body.terms_accepted,
  });
}
