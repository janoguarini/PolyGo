import { LinearGradient } from 'expo-linear-gradient';
import { Flame, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { calmEnter, MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { defineStrings, useStrings } from '@/i18n';
import { learnStrings } from '@/i18n/screens/learn';

import { daysLabel } from '../streak';
import { flameTier } from '../streakLevels';

/** Desde esta hora (local), si todavía no practicaste, la racha está «en peligro». */
export const RISK_FROM_HOUR = 18;
/** En la última hora el aviso se pone rojo y cuenta minutos. */
const URGENT_MINUTES = 60;
const DANGER = '#F43F5E';

/** Minutos (redondeando hacia arriba) hasta la medianoche local. */
export function minutesUntilMidnight(now: Date): number {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return Math.max(1, Math.ceil((midnight.getTime() - now.getTime()) / 60_000));
}

/** ¿Mostrar el aviso? Racha viva, hoy sin practicar y ya es de noche. */
export function streakAtRisk(streak: number, activeToday: boolean, now: Date): boolean {
  return streak > 0 && !activeToday && now.getHours() >= RISK_FROM_HOUR;
}

/** La hora actual, refrescada cada 30 s mientras el componente está montado. */
export function useNow(intervalMs = 30_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/**
 * «Racha en peligro»: de noche, si hoy no practicaste, un aviso con la llama apagándose, la cuenta
 * regresiva hasta la medianoche y un botón que abre la lección que toca.
 */
export function StreakRiskBanner({
  streak,
  freezes,
  now,
  onSave,
  onClose,
}: {
  streak: number;
  freezes: number;
  now: Date;
  onSave: () => void;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(streakRiskStrings);
  const { closeNotice } = useStrings(learnStrings);
  const minutes = minutesUntilMidnight(now);
  const urgent = minutes <= URGENT_MINUTES;
  // Espacio que no corta: «4 h» nunca queda partido en dos renglones.
  const left = urgent ? `${minutes}\u00A0min` : `${Math.ceil(minutes / 60)}\u00A0h`;
  const tint = urgent ? DANGER : flameTier(streak).color;

  return (
    <Animated.View entering={calmEnter()}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${t.title(daysLabel(streak), left)} ${t.cta}`}
        onPress={onSave}
        style={({ pressed }) => [
          styles.card,
          { borderColor: tint, backgroundColor: `${tint}1F` },
          pressed && styles.pressed,
        ]}
      >
        <DyingFlame color={tint} size={34} />
        <View style={styles.body}>
          <Text variant="bodyStrong" style={[styles.title, { color: tint }]}>
            {t.title(daysLabel(streak), left)}
          </Text>
          <Text variant="caption">{freezes > 0 ? t.subFreeze(freezes) : t.sub}</Text>
          <LinearGradient
            colors={urgent ? ['#FB7185', DANGER] : ['#FDBA74', '#F97316']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.cta}
          >
            <Flame color="#FFFFFF" fill="#FFFFFF" size={16} />
            <Text variant="bodyStrong" style={styles.ctaText}>
              {t.cta}
            </Text>
          </LinearGradient>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={closeNotice}
        onPress={onClose}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
      >
        <X color={colors.textMuted} size={20} />
      </Pressable>
    </Animated.View>
  );
}

/**
 * Llama que titila como si se estuviera apagando: una llama gris abajo y la de color arriba, que
 * parpadea y se achica. Con «reducir movimiento», quieta a media luz.
 */
export function DyingFlame({ color, size }: { color: string; size: number }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const flicker = useSharedValue(reduceMotion ? 0.6 : 1);
  useEffect(() => {
    if (reduceMotion) return;
    const step = (to: number, duration: number) =>
      withTiming(to, { duration, easing: Easing.inOut(Easing.quad) });
    flicker.value = withRepeat(
      withSequence(step(0.35, 260), step(0.9, 180), step(0.2, 320), step(0.75, 220), step(1, 420)),
      -1,
    );
    return () => cancelAnimation(flicker);
  }, [flicker, reduceMotion]);
  const lit = useAnimatedStyle(() => ({
    opacity: flicker.value,
    transform: [{ scale: 0.86 + 0.14 * flicker.value }],
  }));
  return (
    <View style={{ width: size, height: size }}>
      <View style={styles.layer}>
        <Flame color={colors.textSubtle} size={size} />
      </View>
      <Animated.View style={[styles.layer, lit]}>
        <Flame color={color} fill={color} size={size} />
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.md,
      borderWidth: 1.5,
    },
    pressed: { opacity: 0.85 },
    // Lugar para la X, que va encima.
    title: { paddingRight: MIN_TOUCH - spacing.md },
    close: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      alignItems: 'center',
      justifyContent: 'center',
    },
    body: { flex: 1, gap: spacing.xs },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      marginTop: spacing.xs,
      paddingVertical: spacing.sm,
      borderRadius: radii.pill,
    },
    ctaText: { color: '#FFFFFF' },
    layer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  }),
);

export const streakRiskStrings = defineStrings({
  es: {
    title: (days: string, left: string) => `¡Tu racha de ${days} se apaga en ${left}!`,
    sub: 'Una lección cortita alcanza para salvarla.',
    subFreeze: (n: number) =>
      n === 1
        ? 'Tienes 1 protector, pero mejor guardarlo para una emergencia.'
        : `Tienes ${n} protectores, pero mejor guardarlos para una emergencia.`,
    cta: 'Salvar mi racha',
  },
  en: {
    title: (days: string, left: string) => `Your ${days} streak burns out in ${left}!`,
    sub: 'One quick lesson is enough to save it.',
    subFreeze: (n: number) =>
      n === 1
        ? 'You have 1 freeze, but better keep it for an emergency.'
        : `You have ${n} freezes, but better keep them for an emergency.`,
    cta: 'Save my streak',
  },
  'pt-BR': {
    title: (days: string, left: string) => `Sua sequência de ${days} apaga em ${left}!`,
    sub: 'Uma lição rapidinha basta para salvá-la.',
    subFreeze: (n: number) =>
      n === 1
        ? 'Você tem 1 protetor, mas é melhor guardá-lo para uma emergência.'
        : `Você tem ${n} protetores, mas é melhor guardá-los para uma emergência.`,
    cta: 'Salvar minha sequência',
  },
  it: {
    title: (days: string, left: string) => `La tua serie di ${days} si spegne tra ${left}!`,
    sub: 'Basta una lezione veloce per salvarla.',
    subFreeze: (n: number) =>
      n === 1
        ? 'Hai 1 protezione, ma meglio tenerla per un’emergenza.'
        : `Hai ${n} protezioni, ma meglio tenerle per un’emergenza.`,
    cta: 'Salva la mia serie',
  },
  fr: {
    title: (days: string, left: string) => `Ta série de ${days} s’éteint dans ${left} !`,
    sub: 'Une petite leçon suffit pour la sauver.',
    subFreeze: (n: number) =>
      n === 1
        ? 'Tu as 1 protection, mais garde-la pour une urgence.'
        : `Tu as ${n} protections, mais garde-les pour une urgence.`,
    cta: 'Sauver ma série',
  },
});
