import type { JSX } from 'react';

import type { TaskFilter } from '#/types/todo';

interface TaskFiltersProps {
  activeFilter: TaskFilter;
  onChange: (filter: TaskFilter) => void;
  counts: {
    all: number;
    in_progress: number;
    completed: number;
  };
}

const FILTERS: { label: string; value: TaskFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'In Progress', value: 'in_progress' },
  { label: 'Completed', value: 'completed' },
];

/**
 * TaskFilters — filter buttons for the task list.
 *
 * Lives in components/todo/task-filters per folder conventions.
 * Purely presentational — receives active filter and onChange from parent.
 * Parent manages the URL query param via useSearchParams.
 */
const TaskFilters = ({ activeFilter, onChange, counts }: TaskFiltersProps): JSX.Element => {
  return (
    <div className='flex gap-1 mb-4 p-1 bg-slate-100 rounded-lg'>
      {FILTERS.map(({ label, value }) => {
        const isActive = activeFilter === value;
        const count = counts[value];

        return (
          <button
            key={value}
            onClick={() => onChange(value)}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              isActive ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {label}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200 text-slate-500'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default TaskFilters;
