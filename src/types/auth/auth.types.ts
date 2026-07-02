import type { Session, User } from '@supabase/supabase-js';

/*
 * Re-export Supabase's User and Session types so the rest of the app
 * imports auth types from a single place (`#/types/auth/auth.types`).
 * This makes it easy to swap auth providers later without hunting through
 * imports across every file.
 */
export type { Session, User };

/* Payload for the login mutation — what the LoginForm sends up. */
export interface LoginPayload {
  email: string;
  password: string;
}

/* Payload for the signup mutation — what the SignupForm sends up. */
export interface SignupPayload {
  email: string;
  password: string;
}

/*
  Response shape when Supabase returns a session after login/signup.
  `session` can be null on signup if email confirmation is required.
 */
export interface AuthResponse {
  user: User | null;
  session: Session | null;
}
