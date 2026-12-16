import { apiUrl } from './urls';

export class ApiError extends Error {
  constructor(public readonly status: number) {
    super(`HTTP ${status}`);
    this.name = 'ApiError';
  }
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

async function post(path: string, body: unknown): Promise<void> {
  const res = await fetch(`${apiUrl()}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError(res.status);
}

/**
 * Creates the account. The API sends the confirmation email itself, and an
 * account cannot log in until that link is opened.
 */
export function registerAccount(input: RegisterInput): Promise<void> {
  return post('/auth/register', input);
}

/**
 * Sends the confirmation email again. The API answers the same 202 whether or
 * not the address exists, so callers must not branch on the outcome.
 */
export function resendVerification(email: string): Promise<void> {
  return post('/auth/resend-verification', { email });
}
