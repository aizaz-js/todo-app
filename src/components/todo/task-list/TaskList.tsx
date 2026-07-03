import type { JSX } from 'react';

import TaskItem from '#/components/todo/task-item';
import type { Task } from '#/types/todo';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onView: (task: Task) => void;
}

/**
 * TaskList — renders the list of tasks or appropriate empty/loading states.
 *
 * Purely presentational — maps over tasks array and renders a TaskItem for each.
 * Passes callbacks down to TaskItem unchanged.
 */
const TaskList = ({
  tasks,
  isLoading,
  isUpdating,
  isDeleting,
  onToggle,
  onEdit,
  onDelete,
  onView,
}: TaskListProps): JSX.Element => {
  if (isLoading) {
    return (
      <div className='space-y-2'>
        {[1, 2, 3].map(n => (
          <div key={n} className='h-12 rounded-lg bg-slate-100 animate-pulse' />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className='text-center py-12'>
        <p className='text-slate-400 text-sm'>No tasks found.</p>
        <p className='text-slate-300 text-xs mt-1'>Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className='space-y-2'>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
          isUpdating={isUpdating}
          isDeleting={isDeleting}
        />
      ))}
    </ul>
  );
};

export default TaskList;
