import type { JSX } from 'react';
import { useState } from 'react';

import { Button } from '#/components/ui/Button';

interface TaskInputProps {
  onAdd: (title: string) => void;
  isLoading?: boolean;
}

/**
 * TaskInput — controlled input for creating a new task.
 *
 * Owns its own local `title` state (the typed text).
 * Calls `onAdd` with the trimmed title when submitted.
 * The parent (TodoPage via useTodo) handles the actual API call.
 */
const TaskInput = ({ onAdd, isLoading = false }: TaskInputProps): JSX.Element => {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className='flex gap-2 mb-4'>
      <input
        type='text'
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder='Add a new task...'
        disabled={isLoading}
        className='flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50'
      />
      <Button onClick={handleSubmit} disabled={isLoading || !title.trim()}>
        {isLoading ? 'Adding...' : 'Add'}
      </Button>
    </div>
  );
};

export default TaskInput;
