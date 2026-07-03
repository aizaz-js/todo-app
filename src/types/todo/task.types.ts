/**
 * Matches the exact shape of a row in the Supabase `tasks` table.
 * Column names are camelCase here because the boilerplate's Axios interceptor
 * auto-converts snake_case from the DB — but we're using Supabase JS client
 * directly, so Supabase returns snake_case. We map manually in the query layer.
 */
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  status: 'in_progress' | 'completed';
  imageUrl: string | null;
  userId: string;
  createdAt: string;
}

/**
 * What we send when creating a new task.
 * `userId` is added in the mutation (from the auth session) — not from the form.
 */
export interface CreateTaskPayload {
  title: string;
  userId: string;
  imageUrl?: string | null;
}

/**
 * What we send when updating a task.
 * All fields are optional — patch only what changed.
 */
export interface UpdateTaskPayload {
  title?: string;
  status?: 'in_progress' | 'completed';
  completed?: boolean;
  imageUrl?: string | null;
}

/**
 * Raw shape returned by Supabase (snake_case column names).
 * We map this to `Task` (camelCase) in the query layer.
 */
export interface RawTask {
  id: number;
  title: string;
  completed: boolean;
  status: 'in_progress' | 'completed';
  image_url: string | null;
  user_id: string;
  created_at: string;
}

/**
 * Filter options for the task list.
 * Managed via URL query params (?filter=completed).
 */
export type TaskFilter = 'all' | 'in_progress' | 'completed';
