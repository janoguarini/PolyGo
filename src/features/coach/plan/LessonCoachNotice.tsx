import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Sparkles } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { calmEnter, colors, radii, spacing, Text, themedStyles } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';
import { useCountUp } from '@/features/learning/useCountUp';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { useCoachHome } from './api';
import { trackCoach, useSeen } from './events';
import { loadNotice, noticeAllowed, noticeApplies, saveNotice, type NoticeSeen } from './moments';

/**
 * Si hoy le toca la fila del Coach en los resultados de una lección: cuántos errores tiene, con el número
 * ya actualizado por esa lección. Nulo si no. Una vez por día, y nunca más después de dejarla pasar 3 veces.
 */
export function useLessonCoachNotice(
  /** Los resultados están a la vista y la lección ya se guardó. */
  ready: boolean,
): { errors: number; open: () => void } | null {
  const userId = useAuth().session?.user.id;
  const query = useCoachHome();
  const home = query.data?.enabled ? query.data : null;
  const [seen, setSeen] = useState<NoticeSeen | null>(null);
  // Una vez que se mostró, queda: refrescar los datos no la saca de abajo del dedo.
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    if (userId) void loadNotice(userId).then(setSeen);
  }, [userId]);

  const today = localDateString();
  const show = Boolean(
    ready && !query.isFetching && seen && noticeAllowed(seen, today) && noticeApplies(home),
  );
  if (show && shown === null) setShown(home!.counts.to_train);
  useEffect(() => {
    if (shown !== null && userId && seen) {
      void saveNotice(userId, { day: today, ignored: seen.ignored + 1 });
    }
    // Se cuenta al aparecer; tocarla la descuenta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown === null]);

  useSeen('coach_card_shown', shown === null ? null : { place: 'lesson_result' });

  if (shown === null) return null;
  return {
    errors: shown,
    open: () => {
      if (userId && seen) void saveNotice(userId, { day: today, ignored: seen.ignored });
      trackCoach('coach_card_tapped', { place: 'lesson_result' });
      router.dismissTo('/practice');
    },
  };
}

const COUNT_MS = 700;

/** Una sola fila, toda tocable: cuántos errores tiene para entrenar. */
export function LessonCoachNotice({ errors, onPress }: { errors: number; onPress: () => void }) {
  const styles = useStyles();
  const t = useStrings(coachMomentsStrings);
  const reduced = useReducedMotion();
  const count = useCountUp(errors, { duration: COUNT_MS });
  const beat = useSharedValue(1);
  useEffect(() => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);
  useEffect(() => {
    // Cuando el número llegó, la pastilla late una sola vez.
    if (reduced) beat.set(1);
    else
      beat.set(
        withDelay(
          COUNT_MS + 150,
          withSequence(withTiming(1.1, { duration: 180 }), withTiming(1, { duration: 260 })),
        ),
      );
  }, [reduced, beat]);
  const pulse = useAnimatedStyle(() => ({ transform: [{ scale: beat.get() }] }));
  return (
    <Animated.View entering={reduced ? undefined : calmEnter()}>
      <Pressable
        testID="lesson-coach-notice"
        accessibilityRole="button"
        accessibilityLabel={`${errors} ${t.lessonErrors}. ${t.lessonCta}`}
        onPress={onPress}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      >
        <Sparkles color={colors.gold} size={22} />
        <Text
          style={styles.label}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
          maxFontSizeMultiplier={1.1}
        >
          <Text style={styles.number} maxFontSizeMultiplier={1.1}>
            {count}
          </Text>{' '}
          {t.lessonErrors}
        </Text>
        <Animated.View style={[styles.pill, pulse]}>
          <Text style={styles.pillText} numberOfLines={1} maxFontSizeMultiplier={1.1}>
            {t.lessonCta}
          </Text>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // La misma tarjeta que «¡Ya te alcanza!» (AffordableNotice): violeta fijo, el texto es claro siempre.
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: 56,
      paddingHorizontal: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: colors.gold,
      backgroundColor: '#2A1866',
    },
    pressed: { opacity: 0.85 },
    label: {
      flex: 1,
      minWidth: 0,
      fontSize: 15,
      lineHeight: 32,
      fontWeight: '700',
      color: '#FFFFFF',
    },
    number: {
      fontSize: 26,
      lineHeight: 32,
      fontWeight: '900',
      color: '#F5C542',
      fontVariant: ['tabular-nums'],
    },
    pill: {
      paddingHorizontal: spacing.md,
      paddingVertical: 6,
      borderRadius: radii.pill,
      backgroundColor: '#7C3AED',
    },
    pillText: { fontSize: 14, lineHeight: 20, fontWeight: '800', color: '#FFFFFF' },
  }),
);
