import type { JSX } from 'react';

import { Button } from '#/components/ui/Button';
import { useAuth } from '#/context';
import { useAuthActions } from '#/hooks';

/**
 * Todo page (placeholder).
 *
 * This is intentionally minimal for Phase 2 — just proves auth works end-to-end.
 * Phase 3 will replace this with the real todo list.
 */
export default function TodoPage(): JSX.Element {
  const { user } = useAuth();
  const { handleLogout, isLoggingOut } = useAuthActions();

  return (
    <div className='min-h-screen bg-slate-50 py-10 px-4'>
      <div className='max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6'>
        <div className='flex items-center justify-between mb-6'>
          <div>
            <h1 className='text-2xl font-semibold text-slate-800'>Todo List</h1>
            <p className='text-sm text-slate-500 mt-1'>Signed in as {user?.email}</p>
          </div>
          <Button variant='outline' onClick={handleLogout} disabled={isLoggingOut}>
            {isLoggingOut ? 'Signing out...' : 'Sign out'}
          </Button>
        </div>

        <p className='text-slate-600'>🎉 Auth is working! Phase 3 will build the actual todo list here.</p>
      </div>
    </div>
  );
}
