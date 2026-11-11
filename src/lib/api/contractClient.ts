import type { FigmaOperation } from '../../components/luna-figma/figmaFieldContract';
import { apiRequest } from '../apiRequest';
import { GET_VISITOR_HOME, POST_AUTH_LOGIN, POST_SIGNUP } from './contractPaths';
import { getVisitorHome } from './visitorHomeService';
import { postAuthLogin } from './authService';
import { postSignup } from './signupService';
import type { LoginRequestBody, SignupRequestBody } from '../../types/api';

type JsonBody = Record<string, string | boolean>;

export async function fetchContractRead(op: Pick<FigmaOperation, 'method' | 'path'>): Promise<unknown> {
  if (op.method === 'GET' && op.path === GET_VISITOR_HOME) {
    return getVisitorHome();
  }
  return apiRequest(op.method, op.path);
}

export async function submitContractWrite(
  op: Pick<FigmaOperation, 'method' | 'path'>,
  body: JsonBody,
): Promise<unknown> {
  if (op.method === 'POST' && op.path === POST_AUTH_LOGIN) {
    return postAuthLogin(body as unknown as LoginRequestBody);
  }
  if (op.method === 'POST' && op.path === POST_SIGNUP) {
    return postSignup(body as unknown as SignupRequestBody);
  }
  return apiRequest(op.method, op.path, body);
}
