import { router } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';

import { Button, Card, calmEnter, Text, spacing } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { useCoachHome } from './api';
import { trackCoach, useSeen } from './events';
import { loadNotice, noticeAllowed, noticeApplies, saveNotice, type NoticeSeen } from './moments';

/**
 * Resultados de una lección: «Ya tienes 3 errores para entrenar», con el número ya actualizado por esa
 * lección. Si no toca, muestra lo de siempre (`children`).
 */
export function LessonCoachNotice({ saved, children }: { saved: boolean; children: ReactNode }) {
  const t = useStrings(coachMomentsStrings);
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
    saved && !query.isFetching && seen && noticeAllowed(seen, today) && noticeApplies(home),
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

  if (shown === null) return children;
  return (
    <Animated.View entering={calmEnter()}>
      <Card style={styles.card}>
        <Text variant="heading" color="textStrong">
          {t.lessonTitle(shown)}
        </Text>
        <Text color="text">{t.lessonBody}</Text>
        <Button
          label={t.lessonCta}
          variant="secondary"
          onPress={() => {
            if (userId && seen) void saveNotice(userId, { day: today, ignored: seen.ignored });
            trackCoach('coach_card_tapped', { place: 'lesson_result' });
            router.dismissTo('/practice');
          }}
        />
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({ card: { gap: spacing.sm } });
