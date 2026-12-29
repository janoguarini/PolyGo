import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { countsAfter, masters, revengeOf, type NewWord } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';
import { norm } from '@shared/coachSession';

import { calmEnter, Text, colors, themedStyles } from '@/design-system';
import type { PlayerStage, StageAnswer } from '@/features/learning/components/SessionPlayer';
import type { Attempt } from '@/features/learning/player';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { useScreenReader } from '@/lib/useScreenReader';

import { BeforeNow } from './BeforeNow';
import { NewWordIntro } from './NewWordIntro';
import { phraseOf } from './result';
import { RevengeIntro } from './RevengeIntro';
import { useRivalAvatars } from './rivals';
import { useGloss } from './useGloss';
import { WhyNote } from './Why';

/** Cómo salió cada ejercicio la primera vez. */
export function firstTries(attempts: readonly Attempt[]): Map<string, boolean> {
  return new Map(attempts.filter((a) => a.firstTry).map((a) => [a.exerciseId, a.correct]));
}

/**
 * El número de la sesión. Un día con frases para superar muestra los superados, que suben; los demás, los
 * que quedan por entrenar, que bajan. Fallar algo nuevo no lo mueve: se ve al final, con el del servidor.
 */
export function sessionCounter(
  session: Pick<PlanSession, 'items' | 'counts'>,
  attempts: readonly Attempt[],
  today: string,
): { up: boolean; value: number } {
  const up = Object.values(session.items).some((i) => masters(i, today));
  const good = new Map([...firstTries(attempts)].filter(([, ok]) => ok));
  const after = countsAfter(session.counts, session.items, good, today);
  return { up, value: up ? after.mastered : after.to_train };
}

/** Los ejercicios de la misma partida que éste (la revancha), en orden. */
function revengeGroup(session: PlanSession, id: string): string[] {
  const battle = revengeOf(session.items[id]);
  if (!battle) return [];
  return session.exercises
    .filter((e) => revengeOf(session.items[e.id]) === battle)
    .map((e) => e.id);
}

/** Recién respondió el último de la partida y le salieron todos a la primera. */
export function revengeWon(session: PlanSession, id: string, attempts: readonly Attempt[]) {
  const group = revengeGroup(session, id);
  const first = firstTries(attempts);
  return group.length > 0 && group.at(-1) === id && group.every((e) => first.get(e) === true);
}

/** La palabra que este ejercicio pregunta por primera vez. */
export function newWordOf(session: PlanSession, id: string): NewWord | null {
  const unit = session.items[id]?.new ? session.items[id]!.unit : undefined;
  if (!unit || session.exercises.find((e) => session.items[e.id]?.unit === unit)?.id !== id) {
    return null;
  }
  return session.newWords?.find((w) => `word:${w.id}` === unit) ?? null;
}

/** Lo que había puesto, si está guardado y era distinto. */
export function brokenText(session: PlanSession, id: string): string | null {
  const item = session.items[id];
  const given = item?.given?.trim();
  if (!given || norm(given) === norm(item?.expected ?? '')) return null;
  return given;
}

export function useCoachStage(
  session: PlanSession | null,
  badges: Record<string, { label: string; color: string }> | undefined,
  today: string,
): PlayerStage | undefined {
  const t = useStrings(coachGameStrings);
  const avatars = useRivalAvatars(session);
  const reduced = useReducedMotion();
  const reader = useScreenReader();
  const gloss = useGloss(session);
  return useMemo(() => {
    if (!session) return undefined;
    return {
      calm: reduced || reader,
      cheerTitle: t.cheer,
      counter: (attempts) => {
        const { up, value } = sessionCounter(session, attempts, today);
        return <PileCounter value={value} label={up ? t.mastered(value) : t.toTrain} up={up} />;
      },
      intro: (id, onDone) => {
        const word = newWordOf(session, id);
        if (word) return <NewWordIntro key={id} word={word} onDone={onDone} />;
        const group = revengeGroup(session, id);
        if (group[0] !== id) return null;
        const item = session.items[id]!;
        return (
          <RevengeIntro
            key={id}
            rival={item.opponent ?? null}
            avatarId={avatars[item.battle_id ?? '']}
            count={group.length}
            color={badges?.[id]?.color ?? colors.primarySoft}
            onDone={onDone}
          />
        );
      },
      praise: ({ exercise, verdict, firstTry, attempts }) => {
        if (!verdict.correct || !firstTry) return undefined;
        const item = session.items[exercise.id];
        if (masters(item, today)) return t.beaten;
        if (revengeWon(session, exercise.id, attempts)) return t.revengeWon;
        return item?.failed_at ? t.yes : undefined;
      },
      recap: (a, recap) => <Recap a={a} session={session} recap={recap} />,
      note: (a) => <WhyNote a={a} session={session} gloss={gloss} />,
    };
  }, [session, badges, today, t, avatars, reduced, reader, gloss]);
}

/** Lo que va en el centro: el error de antes con la correcta de ahora, o lo que puso con la que era. */
function Recap({
  a: { exercise, verdict, answer, firstTry },
  session,
  recap,
}: {
  a: StageAnswer;
  session: PlanSession;
  recap: React.ReactNode;
}) {
  if (exercise.payload.type === 'match_pairs') return recap;
  const { correct, expected } = verdict;
  const before = correct && firstTry ? brokenText(session, exercise.id) : null;
  if (correct && !before) return recap;
  const item = session.items[exercise.id] ?? { key: exercise.id, origin: 'coach' };
  const phrase = phraseOf(exercise, correct ? item : { ...item, expected });
  // En «elige la traducción» y en comprensión la respuesta está en su idioma: se escucha la palabra.
  const speak = exercise.type === 'context_choice' ? undefined : phrase.text;
  return (
    <BeforeNow
      phrase={{ ...phrase, given: correct ? before : answer?.trim() || null }}
      missed={!correct}
      speak={speak}
    />
  );
}

function PileCounter({ value, label, up }: { value: number; label: string; up: boolean }) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  return (
    <View style={styles.counter} accessible accessibilityLabel={`${value} ${label}`}>
      <Animated.View key={value} entering={reduced ? undefined : calmEnter()}>
        <Text style={[styles.value, up && styles.valueUp]} maxFontSizeMultiplier={1.4}>
          {value}
        </Text>
      </Animated.View>
      <Text style={styles.label} color="textMuted" maxFontSizeMultiplier={1.3} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    counter: { alignItems: 'flex-end', minWidth: 72 },
    value: {
      color: colors.gold,
      fontSize: 22,
      lineHeight: 26,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    valueUp: { color: colors.success },
    label: { fontSize: 11, lineHeight: 14, fontWeight: '700' },
  }),
);
