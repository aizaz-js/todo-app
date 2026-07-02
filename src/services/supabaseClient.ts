// src/services/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

import env from '#env';

/*
 * Supabase client instance.
 *
 * Used for:
 * - Authentication (email/password + OAuth)
 * - Database queries (tasks, etc.)
 * - Storage (file uploads)
 *
 * Sits alongside the Axios `apiClient` — Supabase manages its own
 * session and auth headers, so it does not go through axiosInstance.
 */

const supabaseUrl = env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true, // stores session in localStorage automatically
    autoRefreshToken: true, // refreshes JWT before it expires
    detectSessionInUrl: true, // needed for OAuth redirect handling
  },
});
