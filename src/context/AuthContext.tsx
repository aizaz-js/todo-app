import type { ReactNode } from 'react';
import { createContext, useContext, useState, useEffect } from 'react';

import { supabase } from '#/services/supabaseClient';
import type { Session, User } from '#/types/auth';

/**
 * Shape of the auth context value.
 * - session: full Supabase session (contains access token, refresh token, expiry)
 * - user: convenience shortcut to session.user
 * - isLoading: true while we're determining the initial session on page load
 * - logout: signs out and clears the session
 */
interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    /**
     * Step 1: On first mount, ask Supabase for the current session.
     * This reads the persisted session from localStorage (if any) and
     * validates it. If valid, we're logged in. If expired, Supabase
     * refreshes it automatically.
     */
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setIsLoading(false);
    });

    /**
     * Step 2: Subscribe to future auth changes.
     * Supabase fires this listener whenever:
     * - User signs in
     * - User signs out
     * - Session is refreshed (JWT close to expiry)
     * - Password recovery flow starts
     */
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    /**
     * Step 3: Cleanup — unsubscribe when the provider unmounts
     * (mostly relevant for tests / hot reload during dev).
     */
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    // onAuthStateChange listener above will set session to null automatically
  };

  const value: AuthContextType = {
    session,
    user: session?.user ?? null,
    isLoading,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
