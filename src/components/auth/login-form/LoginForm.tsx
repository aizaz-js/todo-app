import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { Button } from '#/components/ui/Button';
import { ROUTES } from '#/constants';
import { useAuthActions } from '#/hooks';
import { loginSchema } from '#/schemas/authSchema';
import type { LoginFormData } from '#/schemas/authSchema';

/**
 * LoginForm — presentational form for email/password login.
 *
 * Uses:
 * - React Hook Form for input state and validation
 * - Zod for schema validation (via zodResolver)
 * - useAuthActions for the actual login call + navigation + toasts
 */
const LoginForm = (): JSX.Element => {
  const { handleLogin, isLoggingIn } = useAuthActions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = data => {
    handleLogin(data);
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-50 px-4'>
      <div className='w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8'>
        <h1 className='text-2xl font-semibold text-slate-800 mb-6 text-center'>Welcome back</h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className='space-y-5'>
          {/* Email */}
          <div>
            <label htmlFor='email' className='block text-sm font-medium mb-1 text-slate-700'>
              Email
            </label>
            <input
              id='email'
              type='email'
              {...register('email')}
              placeholder='you@example.com'
              className={`w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.email && <p className='mt-1 text-sm text-red-600'>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor='password' className='block text-sm font-medium mb-1 text-slate-700'>
              Password
            </label>
            <input
              id='password'
              type='password'
              {...register('password')}
              placeholder='••••••'
              className={`w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 ${
                errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.password && <p className='mt-1 text-sm text-red-600'>{errors.password.message}</p>}
          </div>

          <Button type='submit' disabled={isLoggingIn} className='w-full'>
            {isLoggingIn ? 'Signing in...' : 'Sign in'}
          </Button>
        </form>

        <p className='mt-6 text-sm text-slate-600 text-center'>
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.SIGNUP} className='text-indigo-600 hover:underline font-medium'>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
