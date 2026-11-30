import { useCallback, useState } from "react";
import {
  postAuthLogin,
  postRealEstateProfessionalAuthLogin,
  type LoginRequestBody,
} from "../api/auth";
import { postVisitorSignup, type VisitorSignupRequestBody } from "../api/visitor";
import { getRealEstateProfessionalBlogById } from "../api/blog";

/** POST /auth/login */
export function useAuthLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (body: LoginRequestBody) => {
    setLoading(true);
    setError(null);
    try {
      return await postAuthLogin(body);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { login, loading, error };
}

/** POST /api/v1/real-estate-professional/auth/login */
export function useRealEstateProfessionalAuthLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (body: LoginRequestBody) => {
    setLoading(true);
    setError(null);
    try {
      return await postRealEstateProfessionalAuthLogin(body);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { login, loading, error };
}

/** POST /api/v1/visitor/signup */
export function useVisitorSignup() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = useCallback(async (body: VisitorSignupRequestBody) => {
    setLoading(true);
    setError(null);
    try {
      return await postVisitorSignup(body);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { signup, loading, error };
}

/** GET /api/v1/real-estate-professional/blog/{id} */
export function useRealEstateProfessionalBlogDetail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<unknown>(null);

  const load = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const body = await getRealEstateProfessionalBlogById(id);
      setData(body);
      return body;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      setData(null);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { load, data, loading, error };
}