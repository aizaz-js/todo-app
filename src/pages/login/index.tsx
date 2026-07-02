import type { JSX } from 'react';

import LoginForm from '#/components/auth/login-form';

/**
 * Login page.
 *
 * Per boilerplate conventions:
 * - Pages live in `pages/{page}/index.tsx`
 * - Pages are thin — just import the main component and render it
 * - All logic lives in the component + hooks
 */
export default function LoginPage(): JSX.Element {
  return <LoginForm />;
}
