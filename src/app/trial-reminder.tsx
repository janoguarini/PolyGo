import { useQuery } from '@tanstack/react-query';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

import { Button, LoadingState } from '@/design-system';
import { fetchWeekReview, useCoachOn } from '@/features/coach/plan/api';
import { sampleReview } from '@/features/coach/plan/simulate';
import { WeekFinal } from '@/features/coach/plan/WeekFinal';
import { forceAllowed } from '@/features/experiments/force';
import { manageSubscription } from '@/features/plus/purchases';
import { TRIAL_NOTICE_DAYS, trialEnding } from '@/features/plus/trial';
import { markTrialNoticeSeen, useActiveTrial } from '@/features/plus/useTrial';
import { useLocale, useStrings } from '@/i18n';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';
import { track } from '@/lib/analytics';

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
  const trial = useActiveTrial();
  const coach = useCoachOn() !== null;
  const review = useQuery({
    queryKey: ['learning', 'coach-week-review'],
    queryFn: fetchWeekReview,
    enabled: !simulated && coach,
    retry: 1,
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

  if (!simulated && (trial.isPending || (coach && review.isPending))) return <LoadingState />;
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
