import { LinearGradient } from 'expo-linear-gradient';
import { Check, ChevronRight, Lock, Volume2, X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { ChallengeKind } from '@shared/arcade';

import { Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { TargetText } from '@/features/learning/readings';
import { speak } from '@/features/learning/speech';
import { useStrings } from '@/i18n';

import { arcadeStrings } from '../arcade/strings';
import { spokenTextOf, type AnalysisMistake } from './api';
import { analysisStrings } from './strings';
import { KIND_EMOJI } from './trainingStrings';

/** Degradado de PolyGo Plus (el mismo de la insignia y el marco Plus). */
export const PLUS_GRADIENT = ['#8B5CF6', '#6366F1', '#38BDF8'] as const;
/** Degradado de «Practicar mis errores» (dorado → naranja: la acción). */
export const PRACTICE_GRADIENT = ['#FBBF24', '#F59E0B', '#F97316'] as const;

export function useKindLabel() {
  const a = useStrings(arcadeStrings);
  const labels: Record<ChallengeKind, string> = {
    swipe: a.swipeTitle,
    audio: a.audioTitle,
    connect: a.connectTitle,
    sentence: a.sentenceTitle,
    picture: a.pictureTitle,
  };
  return (kind: ChallengeKind) => labels[kind];
}

/**
 * Qué campos están en el idioma que se aprende (llevan pinyin en chino): en Swipe, Audio y Connect
 * la consigna; en Frase e Imagen, la respuesta.
 */
export const targetSide = (kind: ChallengeKind): 'prompt' | 'answer' =>
  kind === 'sentence' || kind === 'picture' ? 'answer' : 'prompt';

/** Botón grande con degradado (el gancho de cada pantalla). */
export function GradientCta({
  title,
  sub,
  emoji,
  gradient,
  onPress,
  testID,
  dark = false,
}: {
  title: string;
  sub?: string;
  emoji: string;
  gradient: readonly [string, string, ...string[]];
  onPress: () => void;
  testID?: string;
  /** Texto oscuro (sobre el dorado). */
  dark?: boolean;
}) {
  const styles = useStyles();
  const ink = dark ? '#1F1300' : '#FFFFFF';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sub ? `${title}. ${sub}` : title}
      onPress={onPress}
      style={({ pressed }) => [styles.ctaShadow, pressed && styles.pressed]}
      testID={testID}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cta}
      >
        <View style={[styles.ctaIcon, dark && styles.ctaIconDark]}>
          <Text style={styles.ctaEmoji}>{emoji}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={[styles.ctaTitle, { color: ink }]}>{title}</Text>
          {sub ? (
            <Text style={[styles.ctaSub, { color: ink }]} numberOfLines={1}>
              {sub}
            </Text>
          ) : null}
        </View>
        <ChevronRight color={ink} size={24} strokeWidth={2.6} />
      </LinearGradient>
    </Pressable>
  );
}

/** Cuántos errores de cada formato: emoji + número, sin texto. */
export function KindChips({ kinds }: { kinds: readonly ChallengeKind[] }) {
  const styles = useStyles();
  const kindLabel = useKindLabel();
  const counts = new Map<ChallengeKind, number>();
  for (const k of kinds) counts.set(k, (counts.get(k) ?? 0) + 1);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return (
    <View style={styles.chips}>
      {sorted.map(([kind, n]) => (
        <View
          key={kind}
          style={styles.chip}
          accessible
          accessibilityLabel={`${kindLabel(kind)}: ${n}`}
        >
          <Text style={styles.chipEmoji}>{KIND_EMOJI[kind]}</Text>
          <Text variant="caption" color="textMuted" numberOfLines={1}>
            {kindLabel(kind)}
          </Text>
          <Text variant="bodyStrong" color="textStrong">
            {n}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Etiqueta del formato del error (emoji + nombre) y, si hay, el botón de escuchar. */
export function KindHeader({
  kind,
  spoken,
  right,
  index,
}: {
  kind: ChallengeKind;
  spoken?: string | null;
  right?: ReactNode;
  index?: number;
}) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const kindLabel = useKindLabel();
  return (
    <View style={styles.row}>
      {index !== undefined ? (
        <View style={styles.index}>
          <Text style={styles.indexText}>{index}</Text>
        </View>
      ) : null}
      <Text style={styles.kindEmoji}>{KIND_EMOJI[kind]}</Text>
      <Text variant="overline" style={styles.flex} numberOfLines={1}>
        {kindLabel(kind)}
      </Text>
      {right}
      {spoken ? (
        <Pressable
          onPress={() => speak(spoken, { slow: true })}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={`${t.listen}: ${spoken}`}
          style={styles.listen}
        >
          <Volume2 color={colors.primaryBright} size={20} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** Consigna, la correcta y la suya; lo que está en el idioma que se aprende, con pinyin en chino. */
export function MistakeBody({ mistake }: { mistake: AnalysisMistake }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const answerIsTarget = targetSide(mistake.kind) === 'answer';
  const Prompt = answerIsTarget ? Text : TargetText;
  const Answer = answerIsTarget ? TargetText : Text;
  return (
    <View style={styles.body}>
      <Prompt
        variant={mistake.kind === 'picture' ? 'display' : 'heading'}
        color="textStrong"
        selectable
      >
        {mistake.prompt}
      </Prompt>
      <View style={[styles.answer, styles.answerRight]}>
        <Check color={colors.success} size={18} strokeWidth={3} />
        <View style={styles.flex}>
          <Text variant="caption">{t.correct}</Text>
          <Answer variant="bodyStrong" color="success" selectable>
            {mistake.expected}
          </Answer>
        </View>
      </View>
      <View style={[styles.answer, styles.answerWrong]}>
        <X color={colors.danger} size={18} strokeWidth={3} />
        <View style={styles.flex}>
          <Text variant="caption">{t.yours}</Text>
          {mistake.given ? (
            <Answer variant="body" color="danger" style={styles.strike} selectable>
              {mistake.given}
            </Answer>
          ) : (
            <Text variant="body" color="danger">
              {t.rejected}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

export function MistakeCard({ mistake, index }: { mistake: AnalysisMistake; index?: number }) {
  const styles = useStyles();
  return (
    <Card style={styles.card}>
      <KindHeader kind={mistake.kind} spoken={spokenTextOf(mistake)} index={index} />
      <MistakeBody mistake={mistake} />
    </Card>
  );
}

/**
 * Error bloqueado: se ve como un error de verdad (consigna, «Correcta», «Tu respuesta») con el texto
 * tapado (no llega al teléfono), y encima la píldora de Plus. Que no parezca algo cargando: hay un
 * error ahí y se ve con Plus.
 */
export function LockedCard({
  kind,
  footer,
  onUnlock,
}: {
  kind: ChallengeKind;
  footer?: ReactNode;
  /** Con esto, la tarjeta entera y la píldora llevan a Plus. */
  onUnlock?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const body = (
    <>
      <View accessible accessibilityLabel={t.lockedA11y} style={styles.card}>
        <KindHeader kind={kind} right={<Lock color={colors.gold} size={18} />} />
        <View style={styles.body}>
          <View style={[styles.bar, styles.barPrompt]} />
          <View style={[styles.answer, styles.answerRight]}>
            <Check color={colors.success} size={18} strokeWidth={3} />
            <View style={[styles.flex, styles.hiddenCol]}>
              <Text variant="caption">{t.correct}</Text>
              <View style={[styles.bar, styles.barRight]} />
            </View>
          </View>
          <View style={[styles.answer, styles.answerWrong]}>
            <X color={colors.danger} size={18} strokeWidth={3} />
            <View style={[styles.flex, styles.hiddenCol]}>
              <Text variant="caption">{t.yours}</Text>
              <View style={[styles.bar, styles.barWrong]} />
            </View>
          </View>
        </View>
      </View>
      {onUnlock ? (
        <View pointerEvents="none" style={styles.lockOverlay}>
          <LinearGradient
            colors={PLUS_GRADIENT}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.lockPill}
          >
            <Lock color="#FFFFFF" size={16} strokeWidth={2.6} />
            <Text style={styles.lockPillText} numberOfLines={1}>
              {t.lockedCta}
            </Text>
          </LinearGradient>
        </View>
      ) : null}
      {footer}
    </>
  );
  if (!onUnlock) return <Card style={[styles.card, styles.locked]}>{body}</Card>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={t.lockedCta}
      onPress={onUnlock}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Card style={[styles.card, styles.lockedPlus]}>{body}</Card>
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    ctaShadow: {
      borderRadius: radii.lg,
      shadowColor: '#7C3AED',
      shadowOpacity: 0.5,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 4 },
      elevation: 8,
    },
    pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 72,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    ctaIcon: {
      width: 46,
      height: 46,
      borderRadius: 23,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.2)',
    },
    ctaIconDark: { backgroundColor: 'rgba(255,255,255,0.35)' },
    ctaEmoji: { fontSize: 24, lineHeight: 30 },
    ctaTitle: { fontSize: 18, lineHeight: 23, fontWeight: '900' },
    ctaSub: { fontSize: 13, lineHeight: 17, fontWeight: '700', opacity: 0.9, marginTop: 2 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    chipEmoji: { fontSize: 16, lineHeight: 20 },
    card: { gap: spacing.sm },
    index: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F43F5E',
    },
    indexText: { color: '#FFFFFF', fontSize: 12, lineHeight: 15, fontWeight: '900' },
    kindEmoji: { fontSize: 16, lineHeight: 20 },
    listen: {
      padding: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
    },
    body: { gap: spacing.sm },
    answer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: radii.md,
    },
    answerRight: { backgroundColor: 'rgba(16,185,129,0.12)' },
    answerWrong: { backgroundColor: 'rgba(244,63,94,0.10)' },
    strike: { textDecorationLine: 'line-through' },
    locked: { opacity: 0.8 },
    lockedPlus: { borderColor: 'rgba(139,92,246,0.55)', borderWidth: 1 },
    bar: { height: 14, borderRadius: radii.pill, backgroundColor: colors.surfaceHighlight },
    barPrompt: { width: '45%', height: 22 },
    barRight: { width: '50%', backgroundColor: 'rgba(16,185,129,0.35)' },
    barWrong: { width: '38%', backgroundColor: 'rgba(244,63,94,0.30)' },
    hiddenCol: { gap: 6 },
    lockOverlay: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: spacing.xl,
    },
    lockPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderRadius: radii.pill,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.35)',
      shadowColor: '#7C3AED',
      shadowOpacity: 0.6,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 8,
    },
    lockPillText: { color: '#FFFFFF', fontSize: 15, lineHeight: 19, fontWeight: '900' },
  }),
);
