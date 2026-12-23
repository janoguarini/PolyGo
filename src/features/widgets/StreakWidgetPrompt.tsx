import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text, radii, spacing } from '@/design-system';
import { widgetFlame, widgetStreakDone } from '@/design-system/imageData.generated';
import { useAuth } from '@/features/auth/AuthProvider';
import { useLearningSummary } from '@/features/learning/hooks';
import { useTourPending } from '@/features/onboarding/tour';
import { useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';
import { deviceStorage } from '@/lib/secureStorage';

import { widgetStrings } from './strings';
import { widgetsSupported } from './sync';
import { AppImage } from '@/design-system/components/AppImage';

/** Lecciones terminadas antes de ofrecer el widget: ya probó la app y tiene una racha que cuidar. */
export const PROMPT_AFTER_LESSONS = 3;
/** Espera con inicio a la vista: si en ese rato se abre otra pantalla (recompensa diaria), no se pisa. */
const DELAY_MS = 1500;
const PROMPT_ID = 'streak-widget';
const FLAME_ON = '#FF9600';

const storageKey = (userId: string) => `polygo.streakWidgetPrompt.shown.${userId}`;
const queryKey = (userId: string) => ['preferences', 'streak-widget-prompt', userId] as const;

/** En memoria: no repetir mientras se escribe la marca. */
let shownThisSession = false;

/** ¿Hay que mostrarlo? Exportada para las pruebas. */
export function shouldPromptStreakWidget(input: {
  supported: boolean;
  lessonsCompleted: number | undefined;
  alreadyShown: boolean | undefined;
  tourPending: boolean;
}): boolean {
  return (
    input.supported &&
    !input.tourPending &&
    input.alreadyShown === false &&
    (input.lessonsCompleted ?? 0) >= PROMPT_AFTER_LESSONS
  );
}

/**
 * Aviso de pantalla completa en Inicio, UNA sola vez por usuario y dispositivo, después de la 3.ª
 * lección: «¡Protege tu racha!» con el widget de verdad (zorro feliz, fuego naranja y su número) y la
 * guía de 2 pasos. Ni iOS ni Android dejan que la app agregue el widget sola ni saber si lo agregó,
 * así que no hay premio por agregarlo. Nunca sobre el tutorial; si otra pantalla se abre en el medio
 * (recompensa diaria), espera a volver a Inicio. Sin widgets (Expo Go, web) no aparece.
 */
export function StreakWidgetPrompt() {
  return widgetsSupported ? <PromptWhenEligible /> : null;
}

function PromptWhenEligible() {
  const userId = useAuth().session?.user.id;
  const summary = useLearningSummary().data;
  const tourPending = useTourPending(userId);
  const qc = useQueryClient();
  const shown = useQuery({
    queryKey: queryKey(userId ?? 'anonymous'),
    queryFn: async () => {
      try {
        return (await deviceStorage.getItem(storageKey(userId!))) === '1';
      } catch {
        return true; // si no se puede leer la marca, mejor no insistir
      }
    },
    enabled: Boolean(userId),
    staleTime: Infinity,
  });
  const [visible, setVisible] = useState(false);

  const eligible = shouldPromptStreakWidget({
    supported: widgetsSupported,
    lessonsCompleted: summary?.lessons_completed,
    alreadyShown: shown.data,
    tourPending,
  });

  useFocusEffect(
    useCallback(() => {
      if (!eligible || !userId || shownThisSession) return;
      const id = setTimeout(() => {
        // Con otro aviso abierto, espera a la próxima vez que se vea Inicio.
        if (!claimPrompt(PROMPT_ID)) return;
        shownThisSession = true;
        // La marca se escribe al mostrarlo: aunque cierre la app, no vuelve a aparecer.
        void deviceStorage.setItem(storageKey(userId), '1').catch(() => undefined);
        qc.setQueryData(queryKey(userId), true);
        setVisible(true);
        track('widget_prompt_shown', { streak_days: summary?.streak_days ?? 0 });
      }, DELAY_MS);
      return () => clearTimeout(id);
    }, [eligible, userId, qc, summary?.streak_days]),
  );

  useEffect(() => () => releasePrompt(PROMPT_ID), []);

  return (
    <StreakWidgetPromptView
      visible={visible}
      days={summary?.streak_days ?? 0}
      onClose={() => {
        setVisible(false);
        releasePrompt(PROMPT_ID);
      }}
    />
  );
}

/** La vista del aviso (separada para probarla sin depender de cuándo aparece). */
export function StreakWidgetPromptView({
  visible,
  days,
  onClose,
}: {
  visible: boolean;
  days: number;
  onClose: () => void;
}) {
  const t = useStrings(widgetStrings);
  const [steps, setSteps] = useState(false);
  const shownDays = Math.max(1, days);

  // Al cerrar vuelve al primer paso (si se mostrara otra vez, empieza por el pedido).
  const close = () => {
    setSteps(false);
    onClose();
  };
  const dismiss = () => {
    if (!steps) track('widget_prompt_dismissed');
    close();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={dismiss}>
      <View style={styles.backdrop}>
        <Animated.View entering={FadeIn.duration(220)} style={styles.sheetWrap}>
          <LinearGradient
            colors={['#7B4DFF', '#4A23C9', '#2A1280']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.4, y: 1 }}
            style={styles.sheet}
          >
            <WidgetHero days={shownDays} label={t.streakDays(shownDays)} />
            <Text style={styles.title} accessibilityRole="header">
              {t.prompt.title(days)}
            </Text>
            {steps ? (
              <View style={styles.steps}>
                <Text style={styles.stepsTitle}>{t.prompt.stepsTitle}</Text>
                {(Platform.OS === 'ios' ? t.guide.ios.streak : t.guide.android).map((step, i) => (
                  <View key={i} style={styles.step}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{i + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={styles.body}>{t.prompt.body}</Text>
            )}
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (steps) {
                  close();
                } else {
                  track('widget_prompt_add');
                  setSteps(true);
                }
              }}
              style={({ pressed }) => [styles.primary, pressed && styles.primaryPressed]}
            >
              <Text style={styles.primaryText}>{steps ? t.prompt.done : t.prompt.add}</Text>
            </Pressable>
            {steps ? null : (
              <Pressable accessibilityRole="button" onPress={dismiss} hitSlop={8}>
                <Text style={styles.later}>{t.prompt.later}</Text>
              </Pressable>
            )}
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
}

/** El widget de la racha, grande e inclinado, con el fuego latiendo suave. */
function WidgetHero({ days, label }: { days: number; label: string }) {
  const reduceMotion = useReducedMotion();
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (reduceMotion) return;
    pulse.value = withRepeat(
      withSequence(withTiming(1.06, { duration: 900 }), withTiming(1, { duration: 900 })),
      -1,
      false,
    );
  }, [pulse, reduceMotion]);
  const flameStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  return (
    <Animated.View
      entering={reduceMotion ? undefined : FadeIn.duration(280).delay(80)}
      style={styles.heroWrap}
      accessible
      accessibilityLabel={`${days} ${label}`}
    >
      <View style={styles.hero}>
        <AppImage source={widgetStreakDone} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <View style={styles.heroOverlay}>
          <View style={styles.heroRow}>
            <Animated.View style={flameStyle}>
              <AppImage source={widgetFlame} style={styles.heroFlame} />
            </Animated.View>
            <Text style={styles.heroNumber}>{days}</Text>
          </View>
          <Text style={styles.heroLabel} numberOfLines={1}>
            {label}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const glow = {
  textShadowColor: 'rgba(42,17,112,0.8)',
  textShadowOffset: { width: 0, height: 1 },
  textShadowRadius: 5,
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    backgroundColor: 'rgba(7,6,15,0.78)',
  },
  sheetWrap: { width: '100%', maxWidth: 420, alignSelf: 'center' },
  sheet: {
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  heroWrap: {
    transform: [{ rotate: '-4deg' }],
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },
  hero: {
    width: 190,
    height: 190,
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  heroOverlay: { padding: 14, alignItems: 'center' },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  heroFlame: { width: 34, height: 34 },
  heroNumber: { color: FLAME_ON, fontSize: 40, lineHeight: 44, fontWeight: '900', ...glow },
  heroLabel: { color: FLAME_ON, fontSize: 13, fontWeight: '900', ...glow },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  body: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  steps: { alignSelf: 'stretch', gap: spacing.sm },
  stepsTitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  step: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: FLAME_ON,
  },
  stepNumberText: { color: '#FFFFFF', fontWeight: '900', fontSize: 15 },
  stepText: { flex: 1, color: '#FFFFFF', fontSize: 15, lineHeight: 20, fontWeight: '700' },
  // Botón grueso estilo «juego»: blanco con sombra sólida abajo.
  primary: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: radii.lg,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 5,
    borderBottomColor: '#C9B8FF',
    marginTop: spacing.xs,
  },
  primaryPressed: { borderBottomWidth: 1, marginTop: spacing.xs + 4 },
  primaryText: { color: '#4A23C9', fontSize: 17, fontWeight: '900', letterSpacing: 0.3 },
  later: { color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: '800', paddingVertical: 6 },
});
