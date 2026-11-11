export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface SignupRequestBody {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  terms_accepted: boolean;
}

export type VisitorHomeResponse = unknown;
