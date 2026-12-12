'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { storage } from '@/lib/storage';
import type { UserProfile } from '@/lib/types';

// TODO: Replace with Supabase/Firebase Auth
// MOCK: Local demo authentication persisted in localStorage; no real verification or server session.

const DEMO_USER: UserProfile = {
  id: 'demo-curious-keeper',
  name: 'Curious Keeper',
  email: 'keeper@qurico.demo',
};

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  signInModalOpen: boolean;
  openSignInModal: () => void;
  closeSignInModal: () => void;
  signIn: (name: string, email: string) => void;
  quickDemoLogin: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const emptySubscribe = () => () => {};

function makeUserId(email: string): string {
  return `user-${email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [userOverride, setUserOverride] = useState<UserProfile | null | undefined>(
    undefined,
  );
  const [signInModalOpen, setSignInModalOpen] = useState(false);

  const user = !hydrated
    ? null
    : userOverride !== undefined
      ? userOverride
      : storage.getAuth();

  const signIn = useCallback((name: string, email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim() || 'Curious Keeper';
    const profile: UserProfile = {
      id: makeUserId(cleanEmail),
      name: cleanName,
      email: cleanEmail,
    };
    storage.setAuth(profile);
    setUserOverride(profile);
    setSignInModalOpen(false);
  }, []);

  const quickDemoLogin = useCallback(() => {
    storage.setAuth(DEMO_USER);
    setUserOverride(DEMO_USER);
    setSignInModalOpen(false);
  }, []);

  const signOut = useCallback(() => {
    storage.setAuth(null);
    setUserOverride(null);
  }, []);

  const openSignInModal = useCallback(() => setSignInModalOpen(true), []);
  const closeSignInModal = useCallback(() => setSignInModalOpen(false), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      hydrated,
      signInModalOpen,
      openSignInModal,
      closeSignInModal,
      signIn,
      quickDemoLogin,
      signOut,
    }),
    [
      user,
      hydrated,
      signInModalOpen,
      openSignInModal,
      closeSignInModal,
      signIn,
      quickDemoLogin,
      signOut,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
