import type { JSX } from 'react';
import { useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import TaskFilters from '#/components/todo/task-filters';
import TaskInput from '#/components/todo/task-input';
import TaskList from '#/components/todo/task-list';
import TaskModal from '#/components/todo/task-modal';
import type { ModalMode } from '#/components/todo/task-modal';
import { Button } from '#/components/ui/Button';
import { useAuth } from '#/context';
import { useAuthActions } from '#/hooks';
import { useTodo } from '#/hooks/todo';
import type { Task, TaskFilter } from '#/types/todo';

interface ModalState {
  isOpen: boolean;
  mode: ModalMode;
  task: Task | null;
}

const INITIAL_MODAL: ModalState = {
  isOpen: false,
  mode: 'create',
  task: null,
};

const VALID_FILTERS: TaskFilter[] = ['all', 'in_progress', 'completed'];

/**
 * Todo — main component for the todo page.
 *
 * Filter state lives in the URL (?filter=in_progress) so it:
 * - Survives page refresh
 * - Can be bookmarked and shared
 * - Works with browser back/forward
 */
const Todo = (): JSX.Element => {
  const { user } = useAuth();
  const { handleLogout, isLoggingOut } = useAuthActions();

  // ─── URL filter state ───
  const [searchParams, setSearchParams] = useSearchParams();
  const rawFilter = searchParams.get('filter') as TaskFilter | null;
  const activeFilter: TaskFilter = rawFilter && VALID_FILTERS.includes(rawFilter) ? rawFilter : 'all';

  const handleFilterChange = (filter: TaskFilter) => {
    if (filter === 'all') {
      searchParams.delete('filter');
    } else {
      searchParams.set('filter', filter);
    }
    setSearchParams(searchParams);
  };

  // ─── Task data ───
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
  } = useTodo({ filter: activeFilter });

  // ─── Modal state ───
  const [modal, setModal] = useState<ModalState>(INITIAL_MODAL);

  const openCreateModal = () => setModal({ isOpen: true, mode: 'create', task: null });
  const openViewModal = (task: Task) => setModal({ isOpen: true, mode: 'view', task });
  const openEditModal = (task: Task) => setModal({ isOpen: true, mode: 'edit', task });
  const closeModal = () => setModal(INITIAL_MODAL);

  const handleModalCreate = (title: string, imageUrl?: string) => {
    handleCreateTask(title, imageUrl);
    closeModal();
  };

  const handleModalUpdate = (id: number, title: string, imageUrl?: string | null) => {
    handleUpdateTask(id, { title, imageUrl });
    closeModal();
  };

  // ─── Counts for filter badges ───
  // We fetch ALL tasks just for counts (unfiltered)
  const { tasks: allTasks } = useTodo({ filter: 'all' });
  const counts = {
    all: allTasks.length,
    in_progress: allTasks.filter(t => t.status === 'in_progress').length,
    completed: allTasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className='min-h-screen bg-slate-50 py-10 px-4'>
      <div className='max-w-2xl mx-auto'>
        {/* Header */}
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h1 className='text-2xl font-semibold text-slate-800'>Todo List</h1>
            <p className='text-sm text-slate-500 mt-0.5'>{user?.email}</p>
          </div>
          <div className='flex gap-2'>
            <Button onClick={openCreateModal}>+ New Task</Button>
            <Button variant='outline' size='sm' onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? 'Signing out...' : 'Sign out'}
            </Button>
          </div>
        </div>

        {/* Main card */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200 p-6'>
          {/* Add task input */}
          <TaskInput onAdd={handleCreateTask} isLoading={isCreating} />

          {/* Filter tabs */}
          <TaskFilters activeFilter={activeFilter} onChange={handleFilterChange} counts={counts} />

          {/* Task count */}
          {!isLoading && (
            <p className='text-xs text-slate-400 mb-3'>
              {counts.in_progress} remaining · {counts.all} total
            </p>
          )}

          {/* Task list */}
          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            isUpdating={isUpdating}
            isDeleting={isDeleting}
            onToggle={handleToggleStatus}
            onEdit={openEditModal}
            onDelete={handleDeleteTask}
            onView={openViewModal}
          />
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={modal.isOpen}
        mode={modal.mode}
        task={modal.task}
        onClose={closeModal}
        onCreate={handleModalCreate}
        onUpdate={handleModalUpdate}
        isSubmitting={isCreating || isUpdating}
      />
    </div>
  );
};

export default Todo;
