// src/data/todo/queries/getTasks.ts
import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '#/constants';
import { supabase } from '#/services/supabaseClient';
import type { RawTask, Task, TaskFilter } from '#/types/todo';

/**
 * Maps a raw Supabase row (snake_case) to our app's Task type (camelCase).
 * The boilerplate's Axios interceptor does this automatically for REST calls,
 * but the Supabase JS client returns raw DB column names, so we map manually.
 */
const mapTask = (raw: RawTask): Task => ({
  id: raw.id,
  title: raw.title,
  completed: raw.completed,
  status: raw.status,
  imageUrl: raw.image_url,
  userId: raw.user_id,
  createdAt: raw.created_at,
});

interface GetTasksParams {
  filter?: TaskFilter;
}

/**
 * Custom hook to fetch the current user's tasks from Supabase.
 *
 * Follows the boilerplate's data-layer query pattern:
 * - Wraps useQuery from TanStack Query
 * - Returns typed data, loading, and error states
 * - RLS policies on the tasks table ensure users only see their own tasks
 *
 * @param params.filter - Optional filter: 'all' | 'in_progress' | 'completed'
 */
export const useGetTasks = (params: GetTasksParams = {}): UseQueryResult<Task[], Error> => {
  const { filter = 'all' } = params;

  return useQuery<Task[], Error>({
    queryKey: [queryKeys.TASKS, filter],
    queryFn: async () => {
      let query = supabase.from('tasks').select('*').order('created_at', { ascending: false });

      if (filter === 'in_progress') {
        query = query.eq('status', 'in_progress');
      } else if (filter === 'completed') {
        query = query.eq('status', 'completed');
      }

      const { data, error } = await query;

      if (error) throw new Error(error.message);

      return (data as RawTask[]).map(mapTask);
    },
  });
};
