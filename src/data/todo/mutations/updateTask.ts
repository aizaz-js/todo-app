import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';
import type { RawTask, Task, UpdateTaskPayload } from '#/types/todo';

const mapTask = (raw: RawTask): Task => ({
  id: raw.id,
  title: raw.title,
  completed: raw.completed,
  status: raw.status,
  imageUrl: raw.image_url,
  userId: raw.user_id,
  createdAt: raw.created_at,
});

/**
 * Variables shape for the update mutation.
 * We need both the task ID and the fields to update.
 */
interface UpdateTaskVariables {
  id: number;
  payload: UpdateTaskPayload;
}

/**
 * Mutation hook to update an existing task in Supabase.
 */
export const useUpdateTask = (
  onSuccess?: (data: Task) => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<Task, Error, UpdateTaskVariables>
): UseMutationResult<Task, Error, UpdateTaskVariables> => {
  return useMutation<Task, Error, UpdateTaskVariables>({
    mutationFn: async ({ id, payload }: UpdateTaskVariables) => {
      const updateData: Record<string, unknown> = {};

      if (payload.title !== undefined) updateData.title = payload.title;
      if (payload.status !== undefined) {
        updateData.status = payload.status;
        updateData.completed = payload.status === 'completed';
      }
      if (payload.imageUrl !== undefined) updateData.image_url = payload.imageUrl;

      const { data, error } = await supabase.from('tasks').update(updateData).eq('id', id).select().single();

      if (error) throw new Error(error.message);

      return mapTask(data as RawTask);
    },
    onSuccess,
    onError,
    ...options,
  });
};
