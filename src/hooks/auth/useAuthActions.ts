import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { ROUTES } from '#/constants';
import { useLogin, useLogout, useSignup } from '#/data/auth/mutations';
import type { LoginPayload, SignupPayload } from '#/types/auth';

/**
 * useAuthActions — business logic hook for auth actions.
 *
 * Composes the login/signup/logout mutations with app-specific side effects:
 * - Navigation on success (login/signup → /todo, logout → /login)
 * - Toast notifications on success and error
 *
 * The component just calls `handleLogin(payload)` and doesn't worry about
 * navigation or notifications — that's this hook's job.
 *
 * State hook: `useAuth` from `#/context` (session, user, isLoading)
 * Actions hook: this file (handleLogin, handleSignup, handleLogout)
 */
export const useAuthActions = () => {
  const navigate = useNavigate();

  const { mutate: login, isPending: isLoggingIn } = useLogin(
    () => {
      toast.success('Welcome back!');
      navigate(ROUTES.TODO);
    },
    error => toast.error(error.message || 'Login failed')
  );

  const { mutate: signup, isPending: isSigningUp } = useSignup(
    ({ session }) => {
      if (session) {
        toast.success('Account created!');
        navigate(ROUTES.TODO);
      } else {
        // Confirm-email flow (should not happen since we disabled it,
        // but this is the correct fallback if the setting is ever enabled)
        toast.info('Check your email to confirm your account.');
        navigate(ROUTES.LOGIN);
      }
    },
    error => toast.error(error.message || 'Signup failed')
  );

  const { mutate: logout, isPending: isLoggingOut } = useLogout(
    () => {
      toast.success('Signed out');
      navigate(ROUTES.LOGIN);
    },
    error => toast.error(error.message || 'Logout failed')
  );

  const handleLogin = (payload: LoginPayload) => login(payload);
  const handleSignup = (payload: SignupPayload) => signup(payload);
  const handleLogout = () => logout();

  return {
    handleLogin,
    handleSignup,
    handleLogout,
    isLoggingIn,
    isSigningUp,
    isLoggingOut,
  };
};
