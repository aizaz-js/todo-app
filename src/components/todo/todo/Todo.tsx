import type { JSX } from 'react';

import TaskInput from '#/components/todo/task-input';
import TaskList from '#/components/todo/task-list';
import { Button } from '#/components/ui/Button';
import { useAuth } from '#/context';
import { useAuthActions } from '#/hooks';
import { useTodo } from '#/hooks/todo';

/**
 * Todo — main component for the todo page.
 *
 * Thin UI layer — calls useTodo for all task logic,
 * useAuth for the current user, useAuthActions for logout.
 * Composes TaskInput + TaskList.
 */
const Todo = (): JSX.Element => {
  const { user } = useAuth();
  const { handleLogout, isLoggingOut } = useAuthActions();
  const {
    tasks,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    handleCreateTask,
    handleUpdateTask,
    handleDeleteTask,
    handleToggleStatus,
  } = useTodo();

  return (
    <div className='min-h-screen bg-slate-50 py-10 px-4'>
      <div className='max-w-2xl mx-auto'>
        {/* Header */}
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h1 className='text-2xl font-semibold text-slate-800'>Todo List</h1>
            <p className='text-sm text-slate-500 mt-0.5'>{user?.email}</p>
          </div>
          <Button variant='outline' size='sm' onClick={handleLogout} disabled={isLoggingOut}>
            {isLoggingOut ? 'Signing out...' : 'Sign out'}
          </Button>
        </div>

        {/* Main card */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200 p-6'>
          {/* Add task input */}
          <TaskInput onAdd={handleCreateTask} isLoading={isCreating} />

          {/* Task count */}
          {!isLoading && (
            <p className='text-xs text-slate-400 mb-3'>
              {tasks.filter(t => t.status === 'in_progress').length} remaining
              {' · '}
              {tasks.length} total
            </p>
          )}

          {/* Task list */}
          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            isUpdating={isUpdating}
            isDeleting={isDeleting}
            onToggle={handleToggleStatus}
            onEdit={task => handleUpdateTask(task.id, { title: task.title })}
            onDelete={handleDeleteTask}
          />
        </div>
      </div>
    </div>
  );
};

export default Todo;
