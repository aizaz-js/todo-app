import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import { supabase } from '#/services/supabaseClient';
import type { CreateTaskPayload, RawTask, Task } from '#/types/todo';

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
 * Mutation hook to create a new task in Supabase.
 * Follows the boilerplate's data-layer mutation pattern (see createPost.ts).
 */
export const useCreateTask = (
  onSuccess?: (data: Task) => void,
  onError?: (error: Error) => void,
  options?: UseMutationOptions<Task, Error, CreateTaskPayload>
): UseMutationResult<Task, Error, CreateTaskPayload> => {
  return useMutation<Task, Error, CreateTaskPayload>({
    mutationFn: async (payload: CreateTaskPayload) => {
      const { data, error } = await supabase
        .from('tasks')
        .insert({
          title: payload.title,
          user_id: payload.userId,
          status: 'in_progress',
          completed: false,
          image_url: payload.imageUrl ?? null,
        })
        .select()
        .single();

      if (error) throw new Error(error.message);

      return mapTask(data as RawTask);
    },
    onSuccess,
    onError,
    ...options,
  });
};
