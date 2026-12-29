import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { WeekReview } from '@shared/coachPlanService';

import {
  Button,
  calmEnter,
  LoadingState,
  Screen,
  Text,
  colors,
  spacing,
  themedStyles,
} from '@/design-system';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useMyProfile } from '@/features/profile/hooks';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

import { fetchWeekReview, openCoachChest, type OpenedChest } from './api';
import type { SaveState } from './DayFinal';
import { trackCoach } from './events';
import { WeekFinal } from './WeekFinal';

type Step = 'chest' | 'reward' | 'report';

/**
 * El cierre de la semana: el cofre, lo que trajo y el informe. El cofre lo entrega el servidor, una vez por
 * plan; si se cierra sin abrirlo queda esperando en la pestaña. Siempre hay un botón para seguir.
 */
export function WeekEnd({
  plan,
  language,
  saved,
  fallback,
  xp,
  footer,
  open = openCoachChest,
}: {
  plan: string;
  /** El idioma que aprende, para el encabezado del informe. */
  language?: string;
  /** Mientras se guarda el día 7 el cofre espera; sin conexión se pasa al informe. */
  saved: SaveState;
  /** Lo que ya se sabe en el teléfono, por si el informe no carga. */
  fallback: WeekReview;
  xp?: ReactNode;
  footer: ReactNode;
  /** El panel interno pasa uno de ejemplo. */
  open?: (plan: string) => Promise<OpenedChest>;
}) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  const qc = useQueryClient();
  const reader = useScreenReader();
  const me = useMyProfile().data?.profile;
  const [step, setStep] = useStep(saved);
  const real = open === openCoachChest;
  const review = useQuery({
    queryKey: ['learning', 'coach-week-review', plan],
    queryFn: () => fetchWeekReview(plan),
    enabled: real && saved === 'saved',
    retry: 1,
  });
  const chest = useMutation({
    mutationFn: () => open(plan),
    onSuccess: (got) => {
      setStep('reward');
      playSound('complete');
      if (Platform.OS !== 'web') {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      if (!got.duplicate) {
        trackCoach('coach_chest_opened', { week: got.week, frame: got.item !== null });
      }
      if (!real) return;
      void qc.invalidateQueries({ queryKey: ['cosmetics'] });
      void qc.invalidateQueries({ queryKey: ['learning', 'polys'] });
      void qc.invalidateQueries({ queryKey: ['learning', 'coach-home'] });
    },
  });
  const got = chest.data;

  const said = useRef(false);
  useEffect(() => {
    if (!reader || !got || said.current) return;
    said.current = true;
    AccessibilityInfo.announceForAccessibility(
      [got.item ? w.frame : null, w.polys(got.polys)].filter(Boolean).join('. '),
    );
  }, [reader, got, w]);

  if (step === 'report') {
    if (review.isLoading) return <LoadingState />;
    return (
      <WeekFinal
        review={review.data ?? fallback}
        language={language}
        xp={xp}
        note={saved === 'later' ? w.waits : undefined}
        footer={footer}
      />
    );
  }

  if (step === 'reward' && got) {
    return (
      <Screen
        edges={['top', 'bottom']}
        contentStyle={styles.content}
        footer={<Button label={w.report} size="lg" onPress={() => setStep('report')} />}
      >
        {got.item ? (
          <>
            <View style={styles.center} accessible={false}>
              <FramedAvatar
                avatarId={me?.avatar_id}
                photoUrl={avatarPhotoUrl(me?.avatar_path ?? null)}
                size={132}
                frameId={got.item}
                instant
              />
            </View>
            <Animated.View entering={calmEnter()} style={styles.text}>
              <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
                {w.frame}
              </Text>
              <Text color="text" align="center">
                {w.frameBody}
              </Text>
            </Animated.View>
          </>
        ) : (
          <View style={styles.center}>
            <LegendaryChest size={168} open celebrate />
          </View>
        )}
        <Animated.View entering={calmEnter()} style={styles.text}>
          <Text variant="title" style={styles.gold} align="center">
            {w.polys(got.polys)}
          </Text>
          {got.item ? null : (
            <Text color="text" align="center">
              {w.polysBody(got.week)}
            </Text>
          )}
        </Animated.View>
      </Screen>
    );
  }

  const waiting = saved === 'saving' || chest.isPending;
  const tap = () => {
    if (!waiting) chest.mutate();
  };
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        <>
          <Button label={w.open} variant="gold" size="lg" loading={waiting} onPress={tap} />
          {/* Sin abrirlo no se pierde: queda en la pestaña. */}
          <Button label={w.report} variant="ghost" onPress={() => setStep('report')} />
        </>
      }
    >
      <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
        {w.finished}
      </Text>
      {/* Con lector de pantalla alcanza con el botón de abajo. */}
      <Pressable accessible={false} disabled={waiting} onPress={tap} style={styles.center}>
        <LegendaryChest size={200} open={false} celebrate={false} />
      </Pressable>
      <Text color={chest.isError ? 'danger' : 'text'} align="center">
        {chest.isError ? w.error : saved === 'saving' ? w.saving : w.tap}
      </Text>
    </Screen>
  );
}

/** Sin conexión, o si el servidor no aceptó el día, no hay cofre que abrir ahora: directo al informe. */
function useStep(saved: SaveState): [Step, (s: Step) => void] {
  const [step, setStep] = useState<Step>('chest');
  const closed = saved === 'later' || saved === 'rejected';
  return [closed ? 'report' : step, setStep];
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, justifyContent: 'center', gap: spacing.xl },
    center: { alignItems: 'center' },
    text: { gap: spacing.sm },
    gold: { color: colors.gold },
  }),
);
