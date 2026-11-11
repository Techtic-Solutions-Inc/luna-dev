import axios, { type AxiosError } from 'axios';

const baseURL = (import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:3000').replace(/\/+$/, '');

export const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type ApiClientError = AxiosError<{ message?: string; errors?: Record<string, string[]> }>;

export function getApiErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) {
    return 'Something went wrong. Please try again.';
  }
  const status = err.response?.status;
  const data = err.response?.data;
  const message = typeof data?.message === 'string' ? data.message.trim() : '';
  if (message) {
    return message;
  }
  if (!err.response) {
    return 'Unable to connect. Please check your connection.';
  }
  if (status === 401) {
    return 'Your session may have expired. Please sign in again.';
  }
  if (status && status >= 500) {
    return 'Something went wrong. Please try again.';
  }
  return 'Something went wrong. Please try again.';
}

export async function fetchData<T>(endpoint: string): Promise<T> {
  const response = await apiClient.get<T>(endpoint);
  return response.data;
}
