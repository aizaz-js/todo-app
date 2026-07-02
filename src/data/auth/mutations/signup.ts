import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';
import type { AuthResponse, SignupPayload } from '#/types/auth';

/**
 * Custom hook to sign up a new user with email + password via Supabase.
 *
 * Note: If "Confirm email" is enabled in Supabase settings, `session` will be null
 * in the response — the user must confirm via email before they can log in.
 * We turned this OFF during dashboard setup for development.
 */
export const useSignup = (
  onSuccess?: (data: AuthResponse) => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<AuthResponse, Error, SignupPayload>
): UseMutationResult<AuthResponse, Error, SignupPayload> => {
  return useMutation<AuthResponse, Error, SignupPayload>({
    mutationFn: async ({ email, password }: SignupPayload) => {
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) throw new Error(error.message);

      return { user: data.user, session: data.session };
    },
    onSuccess,
    onError,
    ...options,
  });
};
