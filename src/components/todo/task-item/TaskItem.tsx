import type { JSX } from 'react';

import { Button } from '#/components/ui/Button';
import type { Task } from '#/types/todo';

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onView: (task: Task) => void;
  isUpdating?: boolean;
  isDeleting?: boolean;
}

/**
 * TaskItem — renders a single task row.
 *
 * Purely presentational — receives data and callbacks from TaskList.
 * No direct hook calls, no API calls. Just renders and reports user actions.
 */
const TaskItem = ({
  task,
  onToggle,
  onEdit,
  onDelete,
  onView,
  isUpdating = false,
  isDeleting = false,
}: TaskItemProps): JSX.Element => {
  const isCompleted = task.status === 'completed';

  return (
    <li className='flex items-center gap-3 px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-colors'>
      {/* Checkbox — toggles status */}
      <input
        type='checkbox'
        checked={isCompleted}
        onChange={() => onToggle(task)}
        disabled={isUpdating}
        className='w-4 h-4 cursor-pointer accent-indigo-600'
      />

      {/* Task title */}
      <span className={`flex-1 text-sm truncate ${isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
        {task.title}
      </span>

      {/* Status badge */}
      <span
        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
          isCompleted ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
        }`}
      >
        {isCompleted ? 'Completed' : 'In Progress'}
      </span>

      <Button variant='ghost' size='sm' onClick={() => onView(task)} disabled={isUpdating || isDeleting}>
        View
      </Button>
      <Button variant='outline' size='sm' onClick={() => onEdit(task)} disabled={isUpdating || isDeleting}>
        Edit
      </Button>

      {/* Delete button */}
      <Button variant='destructive' size='sm' onClick={() => onDelete(task.id)} disabled={isDeleting || isUpdating}>
        {isDeleting ? '...' : 'Delete'}
      </Button>
    </li>
  );
};

export default TaskItem;
