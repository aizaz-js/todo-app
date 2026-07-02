import type { JSX } from 'react';

import { Navigate } from 'react-router-dom';

import { ROUTES } from '#/constants';
import { useAuth } from '#/context';
import type { PrivateRouteProps } from '#/types/routes.types';

/**
 * Route guard component.
 *
 * Behavior:
 * - While auth state is being determined on first load, shows a spinner
 *   (avoids the "flash of unauthorized page" bug).
 * - If the user has a valid Supabase session, renders the protected children.
 * - Otherwise, redirects to the login page.
 */

const LoadingSpinner = (): JSX.Element => (
  <div className='flex items-center justify-center h-screen'>
    <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary' />
  </div>
);

export function PrivateRoute({ children }: PrivateRouteProps) {
  const { session, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner />;

  if (session) return children;

  return <Navigate to={ROUTES.LOGIN} replace />;
}
