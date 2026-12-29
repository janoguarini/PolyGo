import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { Button } from '@/design-system';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { DayFinal } from '@/features/coach/plan/DayFinal';
import type { DayPhrase, DayResult } from '@/features/coach/plan/result';
import { Round } from '@/features/coach/plan/Round';
import { sampleReview } from '@/features/coach/plan/simulate';
import { WeekEnd } from '@/features/coach/plan/WeekEnd';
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
const COUNTS = { to_train: 24, got_it: 2, mastered: 16, from_ranked: 7, from_lessons: 17 };
const BASE: DayResult = {
  right: 7,
  total: 10,
  mastered: [],
  got: [],
  improved: null,
  escaped: null,
  topic: { title: 'Te falta el artículo «a»', right: 3, total: 4 },
  learned: 0,
  missedOwn: 1,
  gotToday: 4,
  gotTotal: 6,
  before: COUNTS,
  after: { ...COUNTS, to_train: 20, got_it: 6 },
  masteredBefore: 16,
  masteredNow: 16,
};
const GOT: DayPhrase[] = [
  phrase(),
  { ...phrase({ key: 'b' }), text: 'I have a red car', given: 'I have a car red' },
  { ...phrase({ key: 'c' }), text: 'He is a doctor', given: 'He is doctor' },
];
const RESULTS: Record<string, DayResult> = {
  improved: { ...BASE, got: GOT, improved: GOT[0]! },
  none: { ...BASE, right: 3 },
  mastered: { ...BASE, got: GOT, mastered: [phrase()], masteredNow: 17 },
  escaped: { ...BASE, escaped: phrase() },
  clean: { ...BASE, right: 0, total: 0 },
};

const PAIRS = GOT.concat([
  { ...phrase({ key: 'd' }), text: 'I am happy', given: 'I is happy' },
  { ...phrase({ key: 'e' }), text: 'My name is Tom', given: 'My name Tom is' },
]).map((p) => ({ id: p.item.key, ask: `(${p.item.key})`, right: p.text, wrong: p.given! }));
const WORDS = [
  'bread/pan/🍞',
  'apple/manzana/🍎',
  'dog/perro/🐶',
  'house/casa/🏠',
  'cat/gato/🐱',
].map((row) => {
  const [text, translationEs, picture] = row.split('/') as [string, string, string];
  return { id: text, text, translationEs, picture };
});
const ROUND = {
  pairs: PAIRS,
  words: [...WORDS, { id: 'book', text: 'book', translationEs: 'libro' }],
  sentences: PAIRS.slice(1).map((p) => ({
    id: p.id,
    tokens: p.right.split(' '),
    answer: p.right,
    acceptedAnswers: [],
    translation: p.ask,
    unitId: null,
    own: true,
  })),
  language: 'en',
};

/** Finales con datos de ejemplo, desde el panel interno. En producción no existe. */
export default function CoachPreviewScreen() {
  const t = usePlanCopy();
  const { state = 'improved' } = useLocalSearchParams<{ state?: string }>();
  if (!forceAllowed()) return <Redirect href="/" />;
  const close = () => router.back();
  if (state === 'round') return <Round material={ROUND} owner="simulado" onDone={close} />;
  if (state.startsWith('chest')) {
    const two = state === 'chest_two';
    return (
      <WeekEnd
        plan="simulado"
        language="en"
        saved="saved"
        fallback={sampleReview(true)}
        open={async () => ({
          week: two ? 2 : 1,
          polys: 50,
          item: two ? null : 'frame_coach_week_1',
          duplicate: true,
        })}
        footer={<Button label={t.nextWeek} size="lg" onPress={close} />}
      />
    );
  }
  if (state.startsWith('week')) {
    return (
      <WeekFinal
        language="en"
        review={sampleReview(state === 'week')}
        footer={<Button label={t.nextWeek} size="lg" onPress={close} />}
      />
    );
  }
  return (
    <DayFinal
      result={RESULTS[state] ?? RESULTS.improved!}
      today={TODAY}
      language="en"
      saved="saved"
      planDay={2}
      practiced={'Te falta el artículo «a»'}
      tomorrow={t.tomorrow(t.check('«my» en lugar de «mi»'))}
      usesFree
      offer={state === 'offer'}
      onPlus={close}
      onDone={close}
    />
  );
}
