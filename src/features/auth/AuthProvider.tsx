import type { Session } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState, Platform } from 'react-native';

import { clearStreakAlert } from '@/features/widgets/streakAlertSync';
import { clearWidgets } from '@/features/widgets/sync';
import { accountChanged } from '@/lib/accountChange';
import { queryClient } from '@/lib/queryClient';
import { clearDiskCache } from '@/lib/queryDiskCache';
import { readStoredSession, supabase } from '@/lib/supabase';

interface AuthState {
  session: Session | null;
  /** true hasta leer la sesión persistida. */
  initializing: boolean;
  /** true mientras el usuario llegó con un enlace de recuperación y debe elegir una contraseña nueva. */
  recoveringPassword: boolean;
  setRecoveringPassword: (value: boolean) => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [initializing, setInitializing] = useState(Boolean(supabase));
  const [recoveringPassword, setRecoveringPassword] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    // Apertura instantánea: la sesión guardada en el teléfono entra ya, sin esperar a que la librería
    // renueve el token por red (src/lib/supabase.ts, readStoredSession). Si la cuenta de verdad dejó de
    // valer, la librería emite SIGNED_OUT y se vuelve al inicio de sesión como siempre.
    let optimistic = false;
    let settled = false;
    void readStoredSession().then((stored) => {
      if (!mounted || settled || !stored) return;
      optimistic = true;
      setSession(stored);
      setInitializing(false);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        settled = true;
        if (!mounted) return;
        // Sin red con el token vencido la librería devuelve null CON error: no es un cierre de sesión,
        // se sigue con la guardada (antes mandaba al inicio de sesión estando sin señal).
        if (data.session || !error || !optimistic) setSession(data.session);
      })
      .finally(() => {
        settled = true;
        if (mounted) setInitializing(false);
      });

    // Para saber de quién era la sesión al cerrarla (SIGNED_OUT llega con next = null).
    let lastUserId: string | null = null;
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      // Mismo caso que arriba: el aviso inicial sin sesión por falta de red no pisa la guardada.
      if (event === 'INITIAL_SESSION' && !next && optimistic) return;
      setSession(next);
      if (event === 'SIGNED_OUT' || (lastUserId && next && next.user.id !== lastUserId)) {
        accountChanged();
      }
      if (next?.user.id) lastUserId = next.user.id;
      if (event === 'PASSWORD_RECOVERY') setRecoveringPassword(true);
      if (event === 'SIGNED_OUT') {
        setRecoveringPassword(false);
        // No dejar datos del usuario anterior en caché.
        queryClient.clear();
        if (lastUserId) clearDiskCache(lastUserId);
        lastUserId = null;
        clearWidgets();
        clearStreakAlert();
      }
    });

    // iPhone: el sistema puede arrancar la app con el teléfono bloqueado (al llegar «Salva tu racha») y ahí el
    // llavero no se deja leer. Al abrirla se vuelve a leer la sesión: sin esto mostraría el inicio de sesión.
    const state =
      Platform.OS === 'ios'
        ? AppState.addEventListener('change', (next) => {
            if (next !== 'active') return;
            void readStoredSession().then((stored) => {
              if (mounted && stored) setSession((current) => current ?? stored);
            });
          })
        : null;

    return () => {
      mounted = false;
      state?.remove();
      data.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({ session, initializing, recoveringPassword, setRecoveringPassword }),
    [session, initializing, recoveringPassword],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>.');
  return ctx;
}
