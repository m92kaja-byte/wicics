import { apiFetch, type ApiError } from '@/lib/api';

export const AUTH_TOKEN_COOKIE = 'wici-auth-token';

export type LoginResponse = {
  token: string;
  expiresInSeconds: number;
  user: {
    id: string;
    email: string;
    displayName: string;
  };
};

export async function login(email: string, password: string): Promise<LoginResponse> {
  return apiFetch<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export type AuthError = ApiError;
