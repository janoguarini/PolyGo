import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { Button } from '@/design-system';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { DayFinal } from '@/features/coach/plan/DayFinal';
import type { DayPhrase, DayResult } from '@/features/coach/plan/result';
import { sampleReview } from '@/features/coach/plan/simulate';
import { WeekFinal } from '@/features/coach/plan/WeekFinal';
import { forceAllowed } from '@/features/experiments/force';

const TODAY = '2026-12-29';
const phrase = (over: Partial<DayPhrase['item']> = {}): DayPhrase => ({
  text: 'Nice to meet you too',
  meaning: null,
  given: 'Nice to meet you',
  item: {
    key: 'x',
    origin: 'ranked',
    opponent: 'Lucas',
    failed_at: '2026-12-27',
    state: 1,
    last_ok_on: '2026-12-28',
    ...over,
  },
});
const BASE: DayResult = {
  right: 7,
  total: 10,
  mastered: [],
  improved: null,
  escaped: null,
  masteredBefore: 16,
  masteredNow: 16,
};
const RESULTS: Record<string, DayResult> = {
  improved: { ...BASE, improved: phrase() },
  none: { ...BASE, right: 3 },
  mastered: { ...BASE, mastered: [phrase()], masteredNow: 17 },
  escaped: { ...BASE, escaped: phrase() },
  clean: { ...BASE, right: 0, total: 0 },
};

/** Finales con datos de ejemplo, desde el panel interno. En producción no existe. */
export default function CoachPreviewScreen() {
  const t = usePlanCopy();
  const { state = 'improved' } = useLocalSearchParams<{ state?: string }>();
  if (!forceAllowed()) return <Redirect href="/" />;
  const close = () => router.back();
  if (state.startsWith('week')) {
    return (
      <WeekFinal
        review={sampleReview(state === 'week')}
        footer={<Button label={t.nextWeek} size="lg" onPress={close} />}
      />
    );
  }
  return (
    <DayFinal
      result={RESULTS[state] ?? RESULTS.improved!}
      today={TODAY}
      daysDone={2}
      planDay={2}
      practiced={'Te falta el artículo «a»'}
      tomorrow={t.tomorrow(t.check('«my» en lugar de «mi»'))}
      usesFree
      offer={state === 'offer'}
      onDone={close}
    />
  );
}
