import * as Haptics from 'expo-haptics';
import { Check } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, { ReduceMotion, useReducedMotion, ZoomIn } from 'react-native-reanimated';

import {
  BrandCard,
  Button,
  calmEnter,
  Mascot,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { playSound } from '@/lib/sounds';

import { usePlanCopy, type PlanCopy } from './copy';
import { DayBars } from './DayBars';
import { Says } from './Says';
import { finalLine } from './voice';
import { PlusOffer } from './PlusOffer';
import { daysBetween, newParts, type DayPhrase, type DayResult } from './result';

/** Sonido corto y vibración suave, una sola vez por pantalla final. */
export function useOnceCheer(on = true) {
  useEffect(() => {
    if (!on) return;
    playSound('complete');
    if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [on]);
}

/** La frase, con lo que antes faltaba en verde. */
export function NewPhrase({ phrase }: { phrase: Pick<DayPhrase, 'given' | 'text' | 'meaning'> }) {
  const styles = useStyles();
  // De una palabra, `given` es la traducción que eligió: no hay nada que comparar.
  const parts = newParts(phrase.meaning ? null : phrase.given, phrase.text);
  return (
    <Text style={styles.phrase} color="textStrong" align="center" accessibilityLabel={phrase.text}>
      {parts.map((p, i) => (
        <Text key={i} style={[styles.phrase, p.isNew && styles.isNew]} color="textStrong">
          {p.text}
        </Text>
      ))}
      {phrase.meaning ? (
        <Text style={styles.phrase} color="text">
          {' = '}
          <Text style={[styles.phrase, styles.isNew]}>{phrase.meaning}</Text>
        </Text>
      ) : null}
    </Text>
  );
}

const missedLine = (t: PlanCopy, p: DayPhrase) =>
  p.item.origin === 'ranked'
    ? t.storyRanked(p.item.opponent ?? null)
    : p.item.origin === 'coach'
      ? t.storyCoach
      : t.storyLesson;

/** El final del día: una sola pantalla, y lo que mejoró de verdad en el centro. */
export function DayFinal({
  result,
  today,
  daysDone,
  planDay,
  practiced,
  tomorrow,
  usesFree,
  offer = false,
  onDone,
}: {
  result: DayResult;
  today: string;
  /** Días hechos, con el de hoy. */
  daysDone: number;
  planDay: number;
  /** El tema del día, para decir qué practicó cuando no hay una mejora que mostrar. */
  practiced: string | null;
  tomorrow: string | null;
  /** Sin Plus: un día sin errores aclara que no gastó una gratis. */
  usesFree: boolean;
  /** Usó sus días gratis: después de lo que mejoró, seguir con Plus. Nunca con Plus. */
  offer?: boolean;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const [mastered] = result.mastered;
  const clean = result.total === 0;
  const { voice } = useStrings(coachGameStrings);
  const says = clean ? null : finalLine(voice, result, tomorrow !== null && !offer);
  useOnceCheer();
  const escaped = result.escaped ? (
    <View style={styles.escaped}>
      <Text variant="bodyStrong" color="textStrong" align="center">
        {result.escaped.text}
      </Text>
      <Text color="text" align="center">
        {t.escaped}
      </Text>
    </View>
  ) : null;

  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        offer ? (
          <PlusOffer onLater={onDone} />
        ) : (
          <Button label={t.finish} size="lg" onPress={onDone} />
        )
      }
    >
      {mastered ? (
        <MasteredCenter phrase={mastered} result={result} today={today}>
          {escaped}
        </MasteredCenter>
      ) : (
        <View style={styles.center}>
          <View pointerEvents="none">
            <Mascot pose="wave" height={112} />
          </View>
          <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
            {clean ? t.clean : result.improved ? t.nowTitle : t.practiced}
          </Text>
          {result.improved ? (
            <Animated.View entering={calmEnter(150)} style={styles.stretch}>
              <BrandCard highlight glow contentStyle={styles.card}>
                {result.improved.given ? (
                  <Text color="textMuted" align="center">
                    {result.improved.meaning
                      ? t.beforeWord(result.improved.given)
                      : t.before(result.improved.given)}
                  </Text>
                ) : null}
                <NewPhrase phrase={result.improved} />
              </BrandCard>
            </Animated.View>
          ) : (
            <>
              {!clean && practiced ? (
                <Text variant="heading" color="textStrong" align="center">
                  {practiced}
                </Text>
              ) : null}
              {clean || (result.right < result.total && !result.escaped) ? (
                <Text color="text" align="center">
                  {clean ? t.cleanBody(usesFree) : t.practicedBody}
                </Text>
              ) : null}
            </>
          )}
          {escaped}
        </View>
      )}

      <View style={styles.bottom}>
        {clean ? null : (
          <Text variant="heading" color="textStrong" align="center">
            {t.firstTry(result.right, result.total)}
          </Text>
        )}
        {says ? <Says text={says} /> : null}
        <DayBars done={daysDone} current={null} justDone={planDay} label={`${daysDone} / 7`} />
        {tomorrow ? (
          <Text color="text" align="center">
            {tomorrow}
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

/** Un error que quedó Superado: el sello, su historia y el total que sube. */
export function MasteredCenter({
  phrase,
  result,
  today,
  children,
}: {
  phrase: DayPhrase;
  result: Pick<DayResult, 'masteredBefore' | 'masteredNow'>;
  today: string;
  children?: ReactNode;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const reduced = useReducedMotion();
  const [total, setTotal] = useState(reduced ? result.masteredNow : result.masteredBefore);
  useEffect(() => {
    if (reduced) return;
    const timer = setTimeout(() => setTotal(result.masteredNow), 900);
    return () => clearTimeout(timer);
  }, [reduced, result.masteredNow]);
  const then = phrase.item.last_ok_on;
  const story = [
    missedLine(t, phrase),
    ...(then ? [t.storyThen(daysBetween(then, today))] : []),
    t.storyToday,
  ];
  return (
    <View style={styles.center}>
      <Animated.View
        entering={ZoomIn.duration(350).reduceMotion(ReduceMotion.System)}
        style={styles.seal}
      >
        <Check color={colors.background} size={46} strokeWidth={4} />
      </Animated.View>
      <Text variant="title" color="success" align="center" accessibilityRole="header">
        {t.masteredTitle}
      </Text>
      <BrandCard highlight glow style={styles.stretch} contentStyle={styles.card}>
        <NewPhrase phrase={phrase} />
        <View style={styles.story}>
          {story.map((line, i) => (
            <View key={line} style={styles.storyLine}>
              <View style={[styles.storyDot, i > 0 && styles.storyDotOk]} />
              <Text color={i === story.length - 1 ? 'textStrong' : 'text'}>{line}</Text>
            </View>
          ))}
        </View>
      </BrandCard>
      <View style={styles.total} accessible accessibilityLabel={`${result.masteredNow} ${t.total}`}>
        <Animated.View key={total} entering={calmEnter()}>
          <Text variant="stat" color="gold">
            {total}
          </Text>
        </Animated.View>
        <Text color="text">{t.total}</Text>
      </View>
      {children}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: {
      flexGrow: 1,
      gap: spacing.xl,
      paddingTop: spacing.lg,
    },
    center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
    stretch: { alignSelf: 'stretch' },
    card: { gap: spacing.md, paddingVertical: spacing.xl },
    phrase: { fontSize: 26, lineHeight: 34, fontWeight: '800' },
    isNew: { color: colors.success },
    escaped: {
      alignSelf: 'stretch',
      gap: spacing.xs,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
    },
    bottom: { gap: spacing.md },
    seal: {
      width: 88,
      height: 88,
      borderRadius: 44,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.success,
    },
    story: { gap: spacing.sm, alignSelf: 'center' },
    storyLine: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    storyDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger },
    storyDotOk: { backgroundColor: colors.success },
    total: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
  }),
);
