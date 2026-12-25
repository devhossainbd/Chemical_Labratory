// ============================================================
// Zustand store: login obosthar ekta jaygay rakha.
// Je kono screen theke jana jabe user login ache kina.
// ============================================================
import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';
import { supabase } from './supabase';

type AuthState = {
  session: Session | null;
  loading: boolean;   // app khulle prothome saved session check hoy, tokhon true
  init: () => () => void;
};

export const useAuth = create<AuthState>((set) => ({
  session: null,
  loading: true,
  init: () => {
    // 1) App khulle saved session ache kina dekho
    supabase.auth.getSession().then(({ data }) => {
      set({ session: data.session, loading: false });
    });
    // 2) Login / logout / token refresh hole auto update hobe
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      set({ session });
    });
    return () => sub.subscription.unsubscribe();
  },
}));