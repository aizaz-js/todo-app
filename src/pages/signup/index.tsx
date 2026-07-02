import type { JSX } from 'react';

import SignupForm from '#/components/auth/signup-form';

/**
 * Signup page.
 * Thin wrapper — logic lives in SignupForm + useAuthActions.
 */
export default function SignupPage(): JSX.Element {
  return <SignupForm />;
}
