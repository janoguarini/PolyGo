import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';

import { Button } from '@/design-system';
import { useCoachEnabled } from '@/features/coach/plan/api';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { simulating } from '@/features/coach/plan/simulate';
import { WeekEnd } from '@/features/coach/plan/WeekEnd';
import { useMyProfile } from '@/features/profile/hooks';

/** El cofre de una semana terminada que quedó sin abrir, y su informe. */
export default function CoachWeekScreen() {
  const t = usePlanCopy();
  const { plan } = useLocalSearchParams<{ plan?: string }>();
  const on = useCoachEnabled();
  const language = useMyProfile().data?.profile.target_language;
  const close = useCallback(
    () => (router.canGoBack() ? router.back() : router.replace('/practice')),
    [],
  );
  // Un estado simulado no abre cofres de verdad.
  if (!plan || !on || simulating()) return <Redirect href="/practice" />;
  return (
    <WeekEnd
      plan={plan}
      language={language ?? undefined}
      saved="saved"
      fallback={{ phrases: [], topics: [] }}
      footer={<Button label={t.finish} size="lg" onPress={close} />}
    />
  );
}
