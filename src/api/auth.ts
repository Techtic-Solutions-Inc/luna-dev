import { apiRequest } from "./client";
import { API_PATHS } from "./routes";

export type LoginRequestBody = {
  email: string;
  password: string;
};

export type LoginResponse = {
  success?: boolean;
  message?: string;
  data?: {
    id?: string;
    name?: string;
    first_name?: string;
    last_name?: string;
    email?: string;
    token?: string;
    accessToken?: string;
    refreshToken?: string;
    tokenType?: string;
  };
};

/** POST /auth/login */
export function postAuthLogin(body: LoginRequestBody): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("POST", API_PATHS.AUTH_LOGIN, { body, auth: false });
}

/** POST /api/v1/real-estate-professional/auth/login */
export function postRealEstateProfessionalAuthLogin(
  body: LoginRequestBody,
): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("POST", API_PATHS.REP_AUTH_LOGIN, { body, auth: false });
}