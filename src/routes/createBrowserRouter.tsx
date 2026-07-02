import type { JSX } from 'react';
import React, { lazy, Suspense } from 'react';

import { Route, createBrowserRouter, createRoutesFromElements, Navigate } from 'react-router-dom';

import { ROUTES } from '#/constants';
import { useAuth } from '#/context';
import { PrivateRoute } from '#/routes/PrivateRoute';
import { PublicRoute } from '#/routes/PublicRoute';

const Home = lazy(() => import('#/pages/Home'));
const Unauthorized = lazy(() => import('#/pages/Unauthorized'));
const LoginPage = lazy(() => import('#/pages/login'));
const SignupPage = lazy(() => import('#/pages/signup'));
const TodoPage = lazy(() => import('#/pages/todo'));

// replace this with your own loading component
const LoadingFallback = (): JSX.Element => (
  <div className='flex items-center justify-center h-screen'>
    <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary' />
  </div>
);
const RedirectHandler = () => {
  const { session, isLoading } = useAuth();

  if (isLoading) return null;

  return session ? <Navigate to={ROUTES.TODO} replace /> : <Navigate to={ROUTES.LOGIN} replace />;
};

export const createPrivateRoute = (Component: React.ComponentType): JSX.Element => {
  return (
    <PrivateRoute>
      <Suspense fallback={<LoadingFallback />}>
        <Component />
      </Suspense>
    </PrivateRoute>
  );
};

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path={ROUTES.HOME} element={createPrivateRoute(Home)} />
      <Route path={ROUTES.TODO} element={createPrivateRoute(TodoPage)} />

      <Route
        path={ROUTES.LOGIN}
        element={
          <PublicRoute>
            <Suspense fallback={<LoadingFallback />}>
              <LoginPage />
            </Suspense>
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.SIGNUP}
        element={
          <PublicRoute>
            <Suspense fallback={<LoadingFallback />}>
              <SignupPage />
            </Suspense>
          </PublicRoute>
        }
      />

      <Route
        path={ROUTES.UN_AUTHORIZED}
        element={
          <Suspense fallback={<LoadingFallback />}>
            <Unauthorized />
          </Suspense>
        }
      />
      <Route path='*' element={<RedirectHandler />} />
    </>
  ),
  { basename: '/app' }
);
