import { useCallback, useState } from 'react';
import { postLogin } from '../services/auth.service';
import type { LoginRequestBody } from '../types/api';
import { getApiErrorMessage } from '../lib/api/client';
import { setToken } from './useAuth';

function accessTokenFromLoginBody(body: unknown): string | null {
  if (body === null || typeof body !== 'object') {
    return null;
  }
  const record = body as Record<string, unknown>;
  const data =
    record.data !== null && typeof record.data === 'object'
      ? (record.data as Record<string, unknown>)
      : record;
  const accessToken = data.accessToken;
  if (typeof accessToken === 'string' && accessToken.length > 0) {
    return accessToken;
  }
  const legacy = data.token;
  return typeof legacy === 'string' && legacy.length > 0 ? legacy : null;
}

export function useSignIn() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = useCallback(async (body: LoginRequestBody) => {
    setLoading(true);
    setError(null);
    try {
      const response = await postLogin(body);
      const token = accessTokenFromLoginBody(response);
      if (token) {
        setToken(token);
      }
      return response;
    } catch (err: unknown) {
      const message = getApiErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { signIn, loading, error };
}
