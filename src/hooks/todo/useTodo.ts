// src/hooks/todo/useTodo.ts
import { useCallback } from 'react';

import { useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '#/constants';
import { useAuth } from '#/context';
import { useCreateTask, useDeleteTask, useUpdateTask } from '#/data/todo/mutations';
import { useGetTasks } from '#/data/todo/queries';
import type { CreateTaskPayload, Task, TaskFilter, UpdateTaskPayload } from '#/types/todo';

/**
 * useTodo — business logic hook for the todo feature.
 *
 * Follows the boilerplate's hook pattern (see useHome.ts):
 * - Composes data-layer queries and mutations
 * - Adds business rules (inject userId, invalidate cache, etc.)
 * - Returns clean data + handlers for the UI component
 *
 * The UI component (TodoPage/components) never calls Supabase directly —
 * it only calls functions returned from this hook.
 */

interface UseTodoProps {
  filter?: TaskFilter;
}

interface UseTodoResult {
  tasks: Task[];
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  handleCreateTask: (title: string, imageUrl?: string) => void;
  handleUpdateTask: (id: number, payload: UpdateTaskPayload) => void;
  handleDeleteTask: (id: number) => void;
  handleToggleStatus: (task: Task) => void;
}

export const useTodo = ({ filter = 'all' }: UseTodoProps = {}): UseTodoResult => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  /**
   * Helper to invalidate and refetch the tasks cache.
   * Called after any mutation so the list stays in sync.
   */
  const invalidateTasks = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: [queryKeys.TASKS] });
  }, [queryClient]);

  const { data: tasks = [], isLoading } = useGetTasks({ filter });

  const { mutate: createTask, isPending: isCreating } = useCreateTask(invalidateTasks, error =>
    console.error('Create task failed:', error.message)
  );

  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask(invalidateTasks, error =>
    console.error('Update task failed:', error.message)
  );

  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask(invalidateTasks, error =>
    console.error('Delete task failed:', error.message)
  );

  /**
   * Business logic before creating a task:
   * - Trim whitespace
   * - Guard against empty strings
   * - Inject userId from the current session (component doesn't need to know about this)
   */
  const handleCreateTask = useCallback(
    (title: string, imageUrl?: string) => {
      const trimmed = title.trim();
      if (!trimmed || !user?.id) return;

      const payload: CreateTaskPayload = {
        title: trimmed,
        userId: user.id,
        imageUrl: imageUrl ?? null,
      };

      createTask(payload);
    },
    [createTask, user?.id]
  );

  /**
   * Business logic before updating a task.
   * Clean entry point — component passes what changed, this hook sends it.
   */
  const handleUpdateTask = useCallback(
    (id: number, payload: UpdateTaskPayload) => {
      updateTask({ id, payload });
    },
    [updateTask]
  );

  /**
   * Business logic before deleting a task.
   * Future: could add optimistic update here (remove from UI instantly, rollback on error).
   */
  const handleDeleteTask = useCallback(
    (id: number) => {
      deleteTask(id);
    },
    [deleteTask]
  );

  /**
   * Toggle a task's status between in_progress and completed.
   * This is a computed business action — the component just says "toggle this task"
   * and the hook figures out what the new status should be.
   */
  const handleToggleStatus = useCallback(
    (task: Task) => {
      const newStatus = task.status === 'completed' ? 'in_progress' : 'completed';
      updateTask({ id: task.id, payload: { status: newStatus } });
    },
    [updateTask]
  );

  return {
    tasks,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
    handleToggleStatus,
  };
};
