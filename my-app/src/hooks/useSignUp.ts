import { useCallback, useState } from 'react';
import { postSignup } from '../services/signup.service';
import type { SignupRequestBody } from '../types/api';
import { getApiErrorMessage } from '../lib/api/client';

export function useSignUp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signUp = useCallback(async (body: SignupRequestBody) => {
    setLoading(true);
    setError(null);
    try {
      return await postSignup(body);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { signUp, loading, error };
}
