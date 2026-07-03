import type { JSX } from 'react';
import { useState } from 'react';

import TaskInput from '#/components/todo/task-input';
import TaskList from '#/components/todo/task-list';
import TaskModal from '#/components/todo/task-modal';
import type { ModalMode } from '#/components/todo/task-modal';
import { Button } from '#/components/ui/Button';
import { useAuth } from '#/context';
import { useAuthActions } from '#/hooks';
import { useTodo } from '#/hooks/todo';
import type { Task } from '#/types/todo';

/**
 * Modal state — tracks which modal is open and what task it's showing.
 */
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

/**
 * Todo — main component for the todo page.
 *
 * Manages modal state locally (open/close, mode, selected task).
 * Delegates all task business logic to useTodo.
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

  const [modal, setModal] = useState<ModalState>(INITIAL_MODAL);

  // ─── Modal helpers ───
  const openCreateModal = () => setModal({ isOpen: true, mode: 'create', task: null });

  const openViewModal = (task: Task) => setModal({ isOpen: true, mode: 'view', task });

  const openEditModal = (task: Task) => setModal({ isOpen: true, mode: 'edit', task });

  const closeModal = () => setModal(INITIAL_MODAL);

  // ─── Task action handlers ───
  const handleModalCreate = (title: string) => {
    handleCreateTask(title);
    closeModal();
  };

  const handleModalUpdate = (id: number, title: string) => {
    handleUpdateTask(id, { title });
    closeModal();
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
          {/* Quick-add input (still available inline) */}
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
