import type { ReactNode } from 'react';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { WeekReview } from '@shared/coachPlanService';

import {
  BrandCard,
  calmEnter,
  MIN_TOUCH,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';

import { usePlanCopy } from './copy';
import { newParts } from './result';

/**
 * «Mira cómo escribías hace una semana»: sus frases de antes y de ahora, y cada tema con sus aciertos.
 * Sólo prácticas del Coach, sin porcentajes ni promesas. Cierra la semana y avisa el fin de la prueba.
 */
export function WeekFinal({
  review,
  notice,
  xp,
  footer,
}: {
  review: WeekReview;
  /** Una línea arriba («Tu prueba termina el 4 de enero.»). */
  notice?: string;
  /** Lo que dio terminar el día, cuando el servidor lo confirmó. */
  xp?: ReactNode;
  footer: ReactNode;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const [now, setNow] = useState(true);
  const { phrases, topics } = review;
  // Nada que comparar (o no cargó): queda la fecha, sin prometer una semana que no se ve.
  const bare = Boolean(notice) && phrases.length === 0 && topics.length === 0;
  return (
    <Screen edges={['top', 'bottom']} contentStyle={styles.content} footer={footer}>
      {notice && !bare ? (
        <Text variant="bodyStrong" color="gold" align="center">
          {notice}
        </Text>
      ) : null}
      <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
        {bare ? notice : phrases.length > 0 ? t.weekTitle : t.weekNoPhrases}
      </Text>
      {phrases.length > 0 ? (
        <>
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
      <View style={styles.topics}>
        {topics.map((topic) =>
          topic.title ? (
            <View key={topic.key} style={styles.topic}>
              <Text variant="bodyStrong" color="textStrong">
                {topic.title}
              </Text>
              <Text color={topic.state === 0 ? 'text' : 'success'}>
                {t.topicScore(topic.state, topic.correct, topic.total)}
              </Text>
            </View>
          ) : null,
        )}
      </View>
      {xp}
    </Screen>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, justifyContent: 'center', gap: spacing.xl, paddingTop: spacing.xl },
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
      gap: spacing.xxs,
      padding: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
    },
  }),
);
