// src/components/todo/task-modal/TaskModal.tsx
import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import FileUpload from '#/components/common/file-upload';
import Modal from '#/components/common/modal';
import { Button } from '#/components/ui/Button';
import { taskSchema } from '#/schemas/taskSchema';
import type { TaskFormData } from '#/schemas/taskSchema';
import type { Task } from '#/types/todo';

export type ModalMode = 'create' | 'edit' | 'view';

interface TaskModalProps {
  isOpen: boolean;
  mode: ModalMode;
  task?: Task | null;
  onClose: () => void;
  onCreate: (title: string, imageUrl?: string) => void;
  onUpdate: (id: number, title: string, imageUrl?: string | null) => void;
  isSubmitting?: boolean;
}

const TITLES: Record<ModalMode, string> = {
  create: 'New Task',
  edit: 'Edit Task',
  view: 'Task Details',
};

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

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: task?.title ?? '' },
  });

  // Reset form + image when modal opens
  useEffect(() => {
    if (isOpen) {
      reset({ title: task?.title ?? '' });
      setImageUrl(task?.imageUrl ?? null);
    }
  }, [isOpen, task, reset]);

  const onSubmit: SubmitHandler<TaskFormData> = ({ title }) => {
    if (isCreate) {
      onCreate(title, imageUrl ?? undefined);
    } else if (mode === 'edit' && task) {
      onUpdate(task.id, title, imageUrl);
    }
    onClose();
  };

  const footer = isView ? (
    <Button variant='outline' onClick={onClose}>
      Close
    </Button>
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
        <div className='space-y-4'>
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
          {task.imageUrl && (
            <div>
              <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Attachment</p>
              <img
                src={task.imageUrl}
                alt='Task attachment'
                className='w-full max-h-64 object-cover rounded-lg border border-slate-200 cursor-pointer'
                onClick={() => window.open(task.imageUrl!, '_blank')}
              />
              <p className='text-xs text-slate-400 mt-1'>Click to open full size</p>
            </div>
          )}
          <div>
            <p className='text-xs font-medium text-slate-500 uppercase tracking-wide mb-1'>Created</p>
            <p className='text-slate-600 text-sm'>{new Date(task.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      ) : (
        <form id='task-form' onSubmit={handleSubmit(onSubmit)} noValidate className='space-y-4'>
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

          <FileUpload
            currentImageUrl={imageUrl}
            onUpload={url => setImageUrl(url)}
            onRemove={() => setImageUrl(null)}
          />
        </form>
      )}
    </Modal>
  );
};

export default TaskModal;
