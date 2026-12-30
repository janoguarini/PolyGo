import { useQuery } from '@tanstack/react-query';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import { Button, ErrorState, LoadingState, Screen } from '@/design-system';
import { fetchWeekReview, useCoachHome } from '@/features/coach/plan/api';
import { sampleReview } from '@/features/coach/plan/simulate';
import { WeekFinal } from '@/features/coach/plan/WeekFinal';
import { forceAllowed } from '@/features/experiments/force';
import { useEnergy } from '@/features/plus/api';
import { manageSubscription } from '@/features/plus/purchases';
import { TRIAL_NOTICE_DAYS, trialEnding } from '@/features/plus/trial';
import { markTrialNoticeSeen, useActiveTrial } from '@/features/plus/useTrial';
import { useLocale, useStrings } from '@/i18n';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';
import { track } from '@/lib/analytics';

const leave = () => (router.canGoBack() ? router.back() : router.replace('/practice'));

/**
 * Dos días antes del primer cobro: su Antes y ahora, con la fecha arriba. Se abre sola una vez y desde el
 * aviso. Si canceló la prueba no aparece: no se habla de un cobro que no va a haber.
 */
export default function TrialReminderScreen() {
  const t = useStrings(plusTrialStrings);
  const locale = useLocale();
  const { sim } = useLocalSearchParams<{ sim?: string }>();
  const simulated = sim === '1' && forceAllowed();
  const [openedAt] = useState(() => Date.now());
  const energy = useEnergy();
  const plus = energy.view?.plus;
  const trial = useActiveTrial();
  const home = useCoachHome();
  const coach = home.known?.enabled === true;
  const review = useQuery({
    queryKey: ['learning', 'coach-week-review'],
    queryFn: () => fetchWeekReview(),
    enabled: !simulated && coach,
    // Es un agregado: lo que importa acá es la fecha del cobro, y no espera a los reintentos.
    retry: false,
  });
  const endsAt = simulated
    ? new Date(openedAt + TRIAL_NOTICE_DAYS * 86_400_000).toISOString()
    : trial.data && trialEnding(trial.data, openedAt)
      ? trial.data.endsAt
      : null;

  const counted = useRef(false);
  useEffect(() => {
    if (!endsAt || simulated || counted.current) return;
    counted.current = true;
    void markTrialNoticeSeen(endsAt);
    track('trial_reminder_shown');
  }, [endsAt, simulated]);

  if (!simulated) {
    if (plus === false) return <Redirect href="/practice" />;
    if (trial.data === undefined) {
      // Una consulta apagada o en pausa también está «pendiente»: sólo se espera a la que está trabajando.
      const waiting = plus ? trial.isLoading : energy.isPending && !energy.isPaused;
      if (waiting) return <LoadingState />;
      return (
        <Screen edges={['top', 'bottom']} scroll={false}>
          <ErrorState
            message={t.trialError}
            offline={plus ? trial.isPaused : energy.isPaused}
            onRetry={() => (plus ? void trial.refetch() : energy.refetch())}
          />
          <Button label={t.back} variant="secondary" onPress={leave} />
        </Screen>
      );
    }
    if (endsAt && (home.isLoading || review.isLoading)) return <LoadingState />;
  }
  if (!endsAt) return <Redirect href="/practice" />;
  const date = new Date(endsAt).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  return (
    <WeekFinal
      review={simulated ? sampleReview(true) : (review.data ?? { phrases: [], topics: [] })}
      notice={t.ends(date)}
      footer={
        <>
          <Button label={t.keep} size="lg" onPress={() => router.replace('/practice')} />
          <Button label={t.manage} variant="ghost" onPress={() => void manageSubscription()} />
        </>
      }
    />
  );
}
