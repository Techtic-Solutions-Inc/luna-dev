import { apiRequest } from "./client";
import { API_PATHS } from "./routes";

export type VisitorSignupRequestBody = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  terms_accepted: boolean;
};

export type VisitorSignupResponse = {
  success?: boolean;
  message?: string;
  data?: Record<string, unknown>;
};

/** POST /api/v1/visitor/signup */
export function postVisitorSignup(body: VisitorSignupRequestBody): Promise<VisitorSignupResponse> {
  return apiRequest<VisitorSignupResponse>("POST", API_PATHS.VISITOR_SIGNUP, { body, auth: false });
}