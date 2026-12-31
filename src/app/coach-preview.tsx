import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useLayoutEffect } from 'react';

import { Button } from '@/design-system';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { DayFinal } from '@/features/coach/plan/DayFinal';
import { CLOSE_MS, launch } from '@/features/coach/plan/flight';
import { PlanIntro } from '@/features/coach/plan/PlanIntro';
import type { DayPhrase, DayResult } from '@/features/coach/plan/result';
import { Round } from '@/features/coach/plan/Round';
import {
  sampleChest,
  sampleReview,
  sampleRows,
  setSimulation,
  startPreview,
  type Simulation,
} from '@/features/coach/plan/simulate';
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
  // Antes que los efectos de la vista: ninguna de estas pantallas manda eventos.
  useLayoutEffect(startPreview, []);
  if (!forceAllowed()) return <Redirect href="/" />;
  return <Preview />;
}

/** Después de las 6 preguntas: cuántos errores tiene ahora, cuántas acertó y cuántos temas salen. */
const FOUND: Record<string, { errors: number; right: number; rows: number }> = {
  found: { errors: 3, right: 4, rows: 3 },
  found_few: { errors: 2, right: 5, rows: 2 },
  found_win: { errors: 1, right: 6, rows: 1 },
  found_new: { errors: 0, right: 6, rows: 0 },
};
const AFTER: Simulation = { day: 1, doneToday: false, free: 1, plus: false };

function Preview() {
  const t = usePlanCopy();
  const { state = 'improved' } = useLocalSearchParams<{ state?: string }>();
  const close = () => router.back();
  const found = FOUND[state];
  if (found) {
    return (
      <PlanIntro
        kind="quiz"
        errors={found.errors}
        rows={sampleRows()
          .slice(0, found.rows)
          .map((r) => ({ ...r, times: 1 }))}
        win={found.right === 6 ? { right: 6, of: 6 } : null}
        freeLeft={1}
        plus={false}
        edges={['top', 'bottom']}
        onWeek={(tiles) => {
          setSimulation({ ...AFTER, errors: found.errors });
          launch(tiles, CLOSE_MS);
          router.dismissTo('/practice');
        }}
      />
    );
  }
  if (state === 'round') return <Round material={ROUND} owner="simulado" onDone={close} />;
  if (state.startsWith('chest')) {
    // «chest_8»: el cofre 8. «chest_unknown»: con un premio de una versión más nueva.
    const chest = sampleChest(Number(state.slice(6)) || 32, state === 'chest_unknown');
    return (
      <WeekEnd
        plan="simulado"
        language="en"
        saved="saved"
        fallback={sampleReview(true)}
        chest={chest}
        open={async () => ({ ...chest.next, week: 1, duplicate: true })}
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
