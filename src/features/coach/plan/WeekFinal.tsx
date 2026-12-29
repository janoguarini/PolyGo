import type { ReactNode } from 'react';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { WeekReview } from '@shared/coachPlanService';

import {
  BrandCard,
  calmEnter,
  MIN_TOUCH,
  ProgressBar,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';

import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import { usePlanCopy } from './copy';
import { useSeen } from './events';
import { newParts } from './result';
import { Says } from './Says';

/**
 * El informe de la semana: cuántos errores superó, cada tema con los que eran y los que quedan, sus frases de
 * antes y de ahora, y qué sigue. Si algo no mejoró, se dice. Cierra la semana y avisa el fin de la prueba.
 */
export function WeekFinal({
  review,
  language,
  notice,
  xp,
  note,
  footer,
}: {
  review: WeekReview;
  /** El idioma que aprende («Inglés, semana 1»). */
  language?: string;
  /** Una línea arriba («Tu prueba termina el 4 de enero.»). */
  notice?: string;
  /** Lo que dio terminar el día, cuando el servidor lo confirmó. */
  xp?: ReactNode;
  /** Algo que todavía espera (el cofre, sin conexión). */
  note?: string;
  footer: ReactNode;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const w = useStrings(coachWeekStrings);
  const languageName = useLanguageName();
  const [now, setNow] = useState(true);
  const { phrases, topics, week, beaten, to_train: left } = review;
  // Nada que comparar (o no cargó): queda la fecha, sin prometer una semana que no se ve.
  const bare = Boolean(notice) && phrases.length === 0 && topics.length === 0;
  useSeen('coach_report_seen', {
    week: week ?? 0,
    beaten: beaten ?? 0,
    from: notice ? 'charge' : 'week',
  });
  return (
    <Screen edges={['top', 'bottom']} contentStyle={styles.content} footer={footer}>
      {notice && !bare ? (
        <Text variant="bodyStrong" color="gold" align="center">
          {notice}
        </Text>
      ) : null}
      {bare ? (
        <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
          {notice}
        </Text>
      ) : (
        <View style={styles.head}>
          {language && week ? (
            <Text variant="caption" color="gold" align="center">
              {w.tag(languageName(language), week)}
            </Text>
          ) : null}
          {beaten ? (
            <View
              style={styles.head}
              accessible
              accessibilityRole="header"
              accessibilityLabel={`${beaten} ${w.beaten(beaten)}`}
            >
              <Text style={styles.number} maxFontSizeMultiplier={1.3}>
                {beaten}
              </Text>
              <Text variant="heading" color="textStrong" align="center">
                {w.beaten(beaten)}
              </Text>
            </View>
          ) : (
            <>
              <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
                {beaten === 0 ? w.noneBeaten : t.weekNoPhrases}
              </Text>
              {beaten === 0 ? (
                <Text color="text" align="center">
                  {t.progressSub}
                </Text>
              ) : null}
            </>
          )}
        </View>
      )}
      <View style={styles.topics}>
        {topics.map((topic) => (topic.title ? <Topic key={topic.key} topic={topic} /> : null))}
      </View>
      {phrases.length > 0 ? (
        <>
          <Text variant="heading" color="textStrong" align="center" accessibilityRole="header">
            {t.weekTitle}
          </Text>
          <View style={styles.toggle} accessibilityRole="radiogroup">
            {[false, true].map((value) => (
              <Pressable
                key={String(value)}
                accessibilityRole="radio"
                accessibilityState={{ selected: now === value }}
                onPress={() => setNow(value)}
                style={[styles.option, now === value && styles.selected]}
              >
                <Text variant="bodyStrong" color={now === value ? 'textStrong' : 'textMuted'}>
                  {value ? t.toggleNow : t.toggleBefore}
                </Text>
              </Pressable>
            ))}
          </View>
          <BrandCard highlight glow contentStyle={styles.phrases}>
            {phrases.map((p) => (
              <Animated.View key={`${p.key}:${now}`} entering={calmEnter()} style={styles.phrase}>
                {now ? (
                  <Text variant="heading" color="textStrong" align="center">
                    {newParts(p.given, p.now).map((part, i) => (
                      <Text key={i} variant="heading" color={part.isNew ? 'success' : 'textStrong'}>
                        {part.text}
                      </Text>
                    ))}
                  </Text>
                ) : (
                  <Text variant="heading" color="textMuted" align="center">
                    {p.given}
                  </Text>
                )}
              </Animated.View>
            ))}
          </BrandCard>
        </>
      ) : null}
      {left === undefined || bare ? null : <Says text={w.next(left)} />}
      {note ? (
        <Text color="gold" align="center">
          {note}
        </Text>
      ) : null}
      {xp}
    </Screen>
  );
}

function Topic({ topic }: { topic: WeekReview['topics'][number] }) {
  const styles = useStyles();
  const t = usePlanCopy();
  const w = useStrings(coachWeekStrings);
  const { were = 0, left = 0 } = topic;
  const count = w.wereLeft(were, left);
  return (
    <View style={styles.topic}>
      <Text variant="bodyStrong" color="textStrong">
        {topic.title}
      </Text>
      {were > 0 ? (
        <>
          <ProgressBar value={(were - left) / were} height={10} accessibilityLabel={count} />
          <Text color={left < were ? 'success' : 'text'}>{count}</Text>
          {left < were ? null : <Text color="text">{w.same}</Text>}
        </>
      ) : (
        // Un tema sin errores suyos: sólo cómo le fue al practicarlo.
        <Text color={topic.state === 0 ? 'text' : 'success'}>
          {t.topicScore(topic.state, topic.correct, topic.total)}
        </Text>
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, justifyContent: 'center', gap: spacing.xl, paddingTop: spacing.xl },
    head: { gap: spacing.xs, alignItems: 'center' },
    number: {
      fontSize: 64,
      lineHeight: 70,
      fontWeight: '900',
      color: colors.success,
      fontVariant: ['tabular-nums'],
    },
    toggle: {
      flexDirection: 'row',
      alignSelf: 'center',
      padding: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surface,
    },
    option: {
      minHeight: MIN_TOUCH,
      minWidth: 112,
      paddingHorizontal: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.pill,
    },
    selected: { backgroundColor: colors.primaryPressed },
    phrases: { gap: spacing.xl, paddingVertical: spacing.xl },
    phrase: { minHeight: 28, justifyContent: 'center' },
    topics: { gap: spacing.sm },
    topic: {
      gap: spacing.xs,
      padding: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
    },
  }),
);
