import type { JSX, ReactNode } from 'react';

import { Navigate } from 'react-router-dom';

import { ROUTES } from '#/constants';
import { useAuth } from '#/context';

interface PublicRouteProps {
  children: ReactNode;
}

const LoadingSpinner = (): JSX.Element => (
  <div className='flex items-center justify-center h-screen'>
    <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary' />
  </div>
);

/**
 * Route guard for pages that should ONLY be visible when logged OUT
 * (login, signup). Logged-in users hitting these routes are sent to /todo.
 *
 * Mirrors PrivateRoute — same isLoading handling to avoid flash bugs.
 */
export function PublicRoute({ children }: PublicRouteProps) {
  const { session, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner />;

  if (session) return <Navigate to={ROUTES.TODO} replace />;

  return children;
}
