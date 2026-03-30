import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

type AuthState = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([
    promise,
    new Promise<null>((resolve) => {
      setTimeout(() => {
        console.warn('[AUTH] withTimeout: timed out after', ms, 'ms');
        resolve(null);
      }, ms);
    }),
  ]);
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  loading: false,
  initialized: false,

  initialize: async () => {
    try {
      const result = await withTimeout(supabase.auth.getSession(), 5000);
      const session = result?.data?.session ?? null;
      set({ session, user: session?.user ?? null, initialized: true });
    } catch {
      set({ initialized: true });
    }

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, user: session?.user ?? null });
    });
  },

  signUp: async (email, password) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      set({ loading: false });
      if (error) return { error: error.message };
      if (data?.user?.identities?.length === 0) {
        return { error: 'An account with this email already exists' };
      }
      return { error: null };
    } catch (e: any) {
      set({ loading: false });
      return { error: e?.message ?? 'Network error. Check your connection.' };
    }
  },

  signIn: async (email, password) => {
    set({ loading: true });
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      set({ loading: false });
      if (error) return { error: error.message };
      return { error: null };
    } catch (e: any) {
      set({ loading: false });
      return { error: e?.message ?? 'Network error. Check your connection.' };
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ session: null, user: null });
  },
}));
