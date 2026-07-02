import { createClient } from '@supabase/supabase-js';

import env from '#env';

export const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true, // stores session in localStorage automatically
    autoRefreshToken: true, // refreshes JWT before it expires
    detectSessionInUrl: true, // needed for OAuth redirect handling
  },
});
