import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { normalizeReferralCode } from '@shared/smartLinks';

import { EmptyState, LoadingState, Screen } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { searchPlayers } from '@/features/friends/api';
import { useMyProfile } from '@/features/profile/hooks';
import { refreshAfterClaim } from '@/features/referrals/api';
import { processPendingReferral } from '@/features/referrals/smartLinks';
import { useStrings } from '@/i18n';
import { smartLinkStrings } from '@/i18n/screens/smartLink';

/**
 * Destino de los enlaces compartidos (lo arma src/app/+native-intent.tsx, que ya guardó el código de
 * invitación). Sin cuenta o sin terminar el registro: al inicio (el código se canjea al terminar).
 * Con cuenta: canjea el código (el servidor rechaza cuentas viejas, ya atribuidas o autorreferidos)
 * y muestra el contenido: un logro o una victoria abren el perfil de quien lo compartió; una
 * invitación, el inicio. Si el perfil no existe, un aviso amable en lugar de un error.
 */
export default function SmartLinkScreen() {
  const t = useStrings(smartLinkStrings);
  const qc = useQueryClient();
  const params = useLocalSearchParams<{ kind?: string; ref?: string }>();
  const kind = typeof params.kind === 'string' ? params.kind : 'invite';
  const ref = normalizeReferralCode(typeof params.ref === 'string' ? params.ref : null);
  const { session, initializing } = useAuth();
  const profile = useMyProfile();
  const onboarded = Boolean(profile.data?.profile.onboarding_completed_at);
  const ready = !initializing && (!session || !profile.isPending);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!session || !onboarded) {
      router.replace('/');
      return;
    }
    void processPendingReferral().then((claimed) => {
      if (claimed) void refreshAfterClaim(qc);
    });
    const showsProfile = (kind === 'achievement' || kind === 'victory') && ref;
    if (!showsProfile) {
      router.replace('/');
      return;
    }
    if (ref === profile.data?.profile.public_code) {
      router.replace('/(tabs)/profile');
      return;
    }
    let cancelled = false;
    void searchPlayers(ref)
      .then((rows) => rows[0] ?? null)
      .catch(() => null)
      .then((player) => {
        if (cancelled) return;
        if (player) router.replace({ pathname: '/player/[id]', params: { id: player.userId } });
        else setNotFound(true);
      });
    return () => {
      cancelled = true;
    };
  }, [qc, ready, session, onboarded, kind, ref, profile.data?.profile.public_code]);

  if (!notFound) return <LoadingState />;
  return (
    <Screen edges={['top', 'bottom']}>
      <EmptyState
        title={t.notFoundTitle}
        message={t.notFoundBody}
        actionLabel={t.goHome}
        onAction={() => router.replace('/')}
      />
    </Screen>
  );
}
