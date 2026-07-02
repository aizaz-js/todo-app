import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';

/**
 * Custom hook to sign out the current user via Supabase.
 *
 * On success, also clears the TanStack Query cache so no stale user data
 * (like tasks belonging to the previous user) leaks into the next session.
 */
export const useLogout = (
  onSuccess?: () => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<void, Error, void>
): UseMutationResult<void, Error, void> => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      // Clear all cached queries so the next user starts fresh
      queryClient.clear();
      onSuccess?.();
    },
    onError,
    ...options,
  });
};
