export interface ApiSuccessEnvelope<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiMessageDataEnvelope<T> {
  message: string;
  data: T;
}

export interface ApiErrorEnvelope {
  success: false;
  message: string;
  error: {
    code: string;
    details: Record<string, unknown> | null;
  };
  path: string;
  timestamp: string;
}

export interface ValidationFailedBody {
  message: string;
  errors: Record<string, string[]>;
}

export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface LoginUserData {
  id: string;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  token: string;
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export type LoginResponse = ApiSuccessEnvelope<LoginUserData>;

export interface SignupRequestBody {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  terms_accepted: boolean;
}

export type SignupResponse = unknown;

export type VisitorHomeResponse = unknown;
