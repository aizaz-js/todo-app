import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';

/**
 * Mutation hook to delete a task from Supabase by ID.
 */
export const useDeleteTask = (
  onSuccess?: () => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<void, Error, number>
): UseMutationResult<void, Error, number> => {
  return useMutation<void, Error, number>({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('tasks').delete().eq('id', id);

      if (error) throw new Error(error.message);
    },
    onSuccess,
    onError,
    ...options,
  });
};
