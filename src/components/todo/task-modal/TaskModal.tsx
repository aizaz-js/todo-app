import type { JSX } from 'react';
import { useEffect } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Modal from '#/components/common/modal';
import { Button } from '#/components/ui/Button';
import { taskSchema } from '#/schemas/taskSchema';
import type { TaskFormData } from '#/schemas/taskSchema';
import type { Task } from '#/types/todo';

/**
 * Modal modes:
 * - 'create' → empty form, submit creates a new task
 * - 'edit'   → pre-filled form, submit updates the task
 * - 'view'   → read-only, shows task details with an Edit button
 */
export type ModalMode = 'create' | 'edit' | 'view';

interface TaskModalProps {
  isOpen: boolean;
  mode: ModalMode;
  task?: Task | null;
  onClose: () => void;
  onCreate: (title: string) => void;
  onUpdate: (id: number, title: string) => void;
  isSubmitting?: boolean;
}

const TITLES: Record<ModalMode, string> = {
  create: 'New Task',
  edit: 'Edit Task',
  view: 'Task Details',
};

/**
 * TaskModal — handles create, edit, and view modes in one component.
 *
 * Lives in components/todo/task-modal per the lead's folder convention.
 * Uses React Hook Form + Zod for form validation.
 * Delegates API calls to parent via onCreate/onUpdate callbacks.
 */
const TaskModal = ({
  isOpen,
  mode,
  task,
  onClose,
  onCreate,
  onUpdate,
  isSubmitting = false,
}: TaskModalProps): JSX.Element => {
  const isView = mode === 'view';
  const isCreate = mode === 'create';

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: task?.title ?? '' },
  });

  // Reset form when modal opens or mode/task changes
  useEffect(() => {
    if (isOpen && mode !== 'edit') {
      reset({ title: task?.title ?? '' });
    }
    if (isOpen && mode === 'edit') {
      reset({ title: task?.title ?? '' });
    }
  }, [isOpen, mode, task?.title, reset]);

  const onSubmit: SubmitHandler<TaskFormData> = ({ title }) => {
    if (isCreate) {
      onCreate(title);
    } else if (mode === 'edit' && task) {
      onUpdate(task.id, title);
    }
    onClose();
  };

  const footer = isView ? (
    <>
      <Button variant='outline' onClick={onClose}>
        Close
      </Button>
    </>
  ) : (
    <>
      <Button variant='outline' onClick={onClose} disabled={isSubmitting}>
        Cancel
      </Button>
      <Button type='submit' form='task-form' disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : isCreate ? 'Create' : 'Save'}
      </Button>
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={TITLES[mode]} footer={footer}>
      {isView && task ? (
        // View mode — read only
        <div className='space-y-3'>
          <div>
            <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Title</p>
            <p className='text-slate-800'>{task.title}</p>
          </div>
          <div>
            <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Status</p>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                task.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {task.status === 'completed' ? 'Completed' : 'In Progress'}
            </span>
          </div>
          <div>
            <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Created</p>
            <p className='text-slate-600 text-sm'>{new Date(task.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      ) : (
        // Create / Edit mode — form
        <form id='task-form' onSubmit={handleSubmit(onSubmit)} noValidate>
          <div>
            <label htmlFor='title' className='block text-sm font-medium mb-1 text-slate-700'>
              Task title
            </label>
            <input
              id='title'
              type='text'
              {...register('title')}
              placeholder='What needs to be done?'
              autoFocus
              className={`w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 ${
                errors.title ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.title && <p className='mt-1 text-sm text-red-600'>{errors.title.message}</p>}
          </div>
        </form>
      )}
    </Modal>
  );
};

export default TaskModal;
