import type { JSX } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { Button } from '#/components/ui/Button';
import { ROUTES } from '#/constants';
import { useAuthActions } from '#/hooks';
import { signupSchema } from '#/schemas/authSchema';
import type { SignupFormData } from '#/schemas/authSchema';

/**
 * SignupForm — presentational form for account creation.
 *
 * Same pattern as LoginForm — RHF + Zod validation, useAuthActions for the API call.
 * We strip `confirmPassword` before sending to Supabase (it's a form-only field).
 */
const SignupForm = (): JSX.Element => {
  const { handleSignup, isSigningUp } = useAuthActions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit: SubmitHandler<SignupFormData> = ({ email, password }) => {
    // Strip confirmPassword — it's a form-only field, not part of the API payload
    handleSignup({ email, password });
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-50 px-4'>
      <div className='w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8'>
        <h1 className='text-2xl font-semibold text-slate-800 mb-6 text-center'>Create account</h1>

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
              placeholder='At least 6 characters'
              className={`w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 ${
                errors.password ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.password && <p className='mt-1 text-sm text-red-600'>{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor='confirmPassword' className='block text-sm font-medium mb-1 text-slate-700'>
              Confirm password
            </label>
            <input
              id='confirmPassword'
              type='password'
              {...register('confirmPassword')}
              placeholder='Retype your password'
              className={`w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 ${
                errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'
              }`}
            />
            {errors.confirmPassword && <p className='mt-1 text-sm text-red-600'>{errors.confirmPassword.message}</p>}
          </div>

          <Button type='submit' disabled={isSigningUp} className='w-full'>
            {isSigningUp ? 'Creating account...' : 'Sign up'}
          </Button>
        </form>

        <p className='mt-6 text-sm text-slate-600 text-center'>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className='text-indigo-600 hover:underline font-medium'>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;
