import { useCallback, useEffect, useState } from 'react';
import { fetchVisitorHome } from '../services/visitor-home.service';
import type { VisitorHomeResponse } from '../types/api';
import { getApiErrorMessage } from '../lib/api/client';

export function useVisitorHome() {
  const [data, setData] = useState<VisitorHomeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const body = await fetchVisitorHome();
      setData(body);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err));
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { data, loading, error, refetch, empty: !loading && !error && data == null };
}
