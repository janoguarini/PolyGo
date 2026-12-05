import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { parseGameCode } from '@shared/gameLink';

import { LoadingState } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { partyApi } from '@/features/battle/partyApi';

/**
 * Enlace de partida (https://polygoidiomas.com/jugar/?c=CÓDIGO o polygo://jugar?c=CÓDIGO, ver
 * shared/gameLink.ts): averigua si el código es de una sala o de un desafío y entra directo. Sin
 * sesión, al inicio (registro); con un código roto, a «Desafiar».
 */
export default function GameLink() {
  const params = useLocalSearchParams<{ c?: string | string[] }>();
  const code = parseGameCode(params.c);
  const { session, initializing } = useAuth();
  const signedIn = Boolean(session);

  useEffect(() => {
    if (initializing) return;
    if (!code) {
      router.replace(signedIn ? '/challenge-friend' : '/');
      return;
    }
    if (!signedIn) {
      router.replace('/');
      return;
    }
    let cancelled = false;
    void partyApi
      .lookup(code)
      .catch(() => null)
      .then((kind) => {
        if (cancelled) return;
        router.replace({ pathname: kind === 'party' ? '/party' : '/battle', params: { code } });
      });
    return () => {
      cancelled = true;
    };
  }, [code, signedIn, initializing]);

  return <LoadingState />;
}
