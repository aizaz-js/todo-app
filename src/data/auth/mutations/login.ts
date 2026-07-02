import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';
import type { AuthResponse, LoginPayload } from '#/types/auth';

/**
 * Custom hook to log in with email + password via Supabase.
 *
 * Follows the boilerplate's data-layer pattern:
 * - Wraps a Supabase Auth call in TanStack Query's useMutation
 * - Provides loading/error/success states to the UI
 * - Consumer passes onSuccess/onError for post-login side effects
 */
export const useLogin = (
  onSuccess?: (data: AuthResponse) => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<AuthResponse, Error, LoginPayload>
): UseMutationResult<AuthResponse, Error, LoginPayload> => {
  return useMutation<AuthResponse, Error, LoginPayload>({
    mutationFn: async ({ email, password }: LoginPayload) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      // Supabase returns errors as data, not thrown — we must throw manually
      // so TanStack Query treats it as a failed mutation
      if (error) throw new Error(error.message);

      return { user: data.user, session: data.session };
    },
    onSuccess,
    onError,
    ...options,
  });
};
