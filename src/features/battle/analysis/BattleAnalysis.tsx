import { useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Check, ChevronRight, Crown, Gem, Lock, Search, Volume2, X } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { ChallengeKind } from '@shared/arcade';

import { Button, Card, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { speak } from '@/features/learning/speech';
import { usePlus } from '@/features/plus/api';
import { useStrings } from '@/i18n';

import { arcadeStrings } from '../arcade/strings';
import { spokenTextOf, useBattleAnalysis, type AnalysisMistake } from './api';
import { analysisStrings } from './strings';

interface Props {
  battleId: string;
  /** Errores guardados de la partida (BattleFinish.mistakeCount). */
  count: number;
  /** El marcador (cuánto hizo cada uno), arriba del botón, en la misma tarjeta. */
  children?: ReactNode;
}

/** Degradado de PolyGo Plus (el mismo de la insignia y el marco Plus). */
const PLUS_GRADIENT = ['#8B5CF6', '#6366F1', '#38BDF8'] as const;

/**
 * Marcador + «Analiza tus N errores» en una sola tarjeta: el botón lleva el degradado de Plus porque
 * es la puerta a Plus (1 análisis completo gratis por día; ilimitado con Plus). Abre una hoja con los
 * errores de la partida. Qué se ve lo decide la base (get_battle_analysis): Plus, todo; gratis, el
 * primer análisis del día completo y los siguientes con el primer error a la vista y el resto bloqueado.
 */
export function BattleAnalysisCard({ battleId, count, children }: Props) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const plus = usePlus();
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();
  // Errores nuevos: el aviso de la pestaña Ranked («N errores sin entrenar») se vuelve a pedir.
  useEffect(() => {
    void qc.invalidateQueries({ queryKey: ['learning', 'ranked-pending'] });
  }, [qc, battleId]);
  return (
    <Card style={styles.analysisCard}>
      {children}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.seeMistakes(count)}
        accessibilityHint={t.seeMistakesHint}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [styles.ctaShadow, pressed && styles.pressed]}
        testID="battle-analysis-open"
      >
        <LinearGradient
          colors={PLUS_GRADIENT}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cta}
        >
          <View style={styles.ctaIcon}>
            <Search color="#FFFFFF" size={22} strokeWidth={2.6} />
            <View style={styles.countBubble}>
              <Text style={styles.countText}>{count}</Text>
            </View>
          </View>
          <View style={styles.flex}>
            <Text style={styles.ctaTitle}>{t.seeMistakes(count)}</Text>
            <View style={styles.ctaHintRow}>
              <Gem color="#FFFFFF" size={12} />
              <Text style={styles.ctaHint} numberOfLines={1}>
                {plus === true ? t.plusHint : t.freeHint}
              </Text>
            </View>
          </View>
          <ChevronRight color="#FFFFFF" size={24} strokeWidth={2.6} />
        </LinearGradient>
      </Pressable>
      {open ? <AnalysisSheet battleId={battleId} onClose={() => setOpen(false)} /> : null}
    </Card>
  );
}

function AnalysisSheet({ battleId, onClose }: { battleId: string; onClose: () => void }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const insets = useSafeAreaInsets();
  const query = useBattleAnalysis(battleId, true);
  const analysis = query.data;

  const goPlus = () => {
    onClose();
    router.push('/plus');
  };

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose}>
      <Animated.View entering={FadeIn.duration(150)} style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel={t.close} />
      </Animated.View>
      <Animated.View
        entering={SlideInDown.duration(260)}
        style={[styles.sheet, { paddingBottom: insets.bottom + spacing.lg }]}
      >
        <View style={styles.handle} />
        <View style={styles.header}>
          <View style={styles.flex}>
            <Text variant="heading" color="textStrong">
              {t.title}
            </Text>
            <Text variant="caption">{t.subtitle(analysis?.opponent ?? null)}</Text>
          </View>
          {analysis?.access === 'plus' ? (
            <View style={[styles.badge, styles.badgePlus]}>
              <Crown color={colors.gold} size={14} />
              <Text variant="caption" color="gold">
                {t.plusBadge}
              </Text>
            </View>
          ) : analysis?.access === 'free' ? (
            <View style={styles.badge}>
              <Text variant="caption" color="primarySoft">
                {t.freeToday}
              </Text>
            </View>
          ) : null}
          <Pressable
            onPress={onClose}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={t.close}
            style={styles.close}
          >
            <X color={colors.textMuted} size={22} />
          </Pressable>
        </View>

        {query.isPending ? (
          <View style={styles.center}>
            <ActivityIndicator color={colors.primaryBright} />
            <Text variant="caption">{t.loading}</Text>
          </View>
        ) : query.isError || !analysis ? (
          <View style={styles.center}>
            <Text color="textMuted">{t.error}</Text>
            <Button label={t.retry} variant="ghost" onPress={() => void query.refetch()} />
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
            {analysis.mistakes.length === 0 && analysis.locked.length === 0 ? (
              <Text color="textMuted" align="center">
                {t.empty}
              </Text>
            ) : null}
            {analysis.mistakes.map((m, i) => (
              <MistakeCard key={`${m.kind}-${i}`} mistake={m} />
            ))}
            {analysis.locked.map((kind, i) => (
              <LockedCard key={`locked-${i}`} kind={kind} />
            ))}
            {analysis.locked.length > 0 ? (
              <Card style={styles.upsell}>
                <View style={styles.row}>
                  <Lock color={colors.gold} size={18} />
                  <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
                    {t.lockedTitle(analysis.locked.length)}
                  </Text>
                </View>
                <Text variant="caption">{t.lockedBody}</Text>
                <Button
                  label={t.unlock}
                  icon={<Crown color={colors.onPrimary} size={18} />}
                  onPress={goPlus}
                  testID="battle-analysis-plus"
                />
              </Card>
            ) : null}
          </ScrollView>
        )}
      </Animated.View>
    </Modal>
  );
}

function useKindLabel() {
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

function MistakeCard({ mistake }: { mistake: AnalysisMistake }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const kindLabel = useKindLabel();
  const spoken = spokenTextOf(mistake);
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <Text variant="overline" style={styles.flex}>
          {kindLabel(mistake.kind)}
        </Text>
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
      <Text
        variant={mistake.kind === 'picture' ? 'display' : 'heading'}
        color="textStrong"
        selectable
      >
        {mistake.prompt}
      </Text>
      <View style={styles.answer}>
        <Check color={colors.success} size={18} />
        <View style={styles.flex}>
          <Text variant="caption">{t.correct}</Text>
          <Text variant="bodyStrong" color="success" selectable>
            {mistake.expected}
          </Text>
        </View>
      </View>
      <View style={styles.answer}>
        <X color={colors.danger} size={18} />
        <View style={styles.flex}>
          <Text variant="caption">{t.yours}</Text>
          {mistake.given ? (
            <Text variant="body" color="danger" style={styles.strike} selectable>
              {mistake.given}
            </Text>
          ) : (
            <Text variant="body" color="danger">
              {t.rejected}
            </Text>
          )}
        </View>
      </View>
    </Card>
  );
}

/** Error bloqueado: la forma de una tarjeta, con el texto tapado (no llega al teléfono). */
function LockedCard({ kind }: { kind: ChallengeKind }) {
  const styles = useStyles();
  const t = useStrings(analysisStrings);
  const kindLabel = useKindLabel();
  return (
    <Card style={[styles.card, styles.locked]}>
      <View accessible accessibilityLabel={t.lockedA11y} style={styles.card}>
        <View style={styles.row}>
          <Text variant="overline" style={styles.flex}>
            {kindLabel(kind)}
          </Text>
          <Lock color={colors.textSubtle} size={18} />
        </View>
        <View style={[styles.bar, styles.barWide]} />
        <View style={[styles.bar, styles.barMid]} />
        <View style={[styles.bar, styles.barShort]} />
      </View>
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    analysisCard: { gap: spacing.md },
    ctaShadow: {
      borderRadius: radii.lg,
      shadowColor: '#7C3AED',
      shadowOpacity: 0.55,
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
      borderColor: 'rgba(255,255,255,0.28)',
    },
    ctaIcon: {
      width: 46,
      height: 46,
      borderRadius: 23,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.18)',
    },
    countBubble: {
      position: 'absolute',
      top: -4,
      right: -6,
      minWidth: 22,
      height: 22,
      paddingHorizontal: 5,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F43F5E',
      borderWidth: 2,
      borderColor: '#FFFFFF',
    },
    countText: { color: '#FFFFFF', fontSize: 12, lineHeight: 15, fontWeight: '900' },
    ctaTitle: { color: '#FFFFFF', fontSize: 18, lineHeight: 23, fontWeight: '900' },
    ctaHintRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
    ctaHint: {
      flexShrink: 1,
      color: 'rgba(255,255,255,0.9)',
      fontSize: 13,
      lineHeight: 17,
      fontWeight: '700',
    },
    backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.overlay },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: '88%',
      paddingTop: spacing.sm,
      paddingHorizontal: spacing.lg,
      borderTopLeftRadius: radii.xl,
      borderTopRightRadius: radii.xl,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor: colors.borderStrong,
      gap: spacing.md,
    },
    handle: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: radii.pill,
      backgroundColor: colors.borderStrong,
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    close: { padding: spacing.xs },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceRaised,
    },
    badgePlus: { borderWidth: 1, borderColor: colors.goldStrong },
    center: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xl },
    list: { gap: spacing.md, paddingBottom: spacing.md },
    card: { gap: spacing.sm },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1 },
    listen: { padding: spacing.xs },
    answer: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
    strike: { textDecorationLine: 'line-through' },
    locked: { opacity: 0.75 },
    bar: { height: 14, borderRadius: radii.pill, backgroundColor: colors.surfaceHighlight },
    barWide: { width: '70%', height: 20 },
    barMid: { width: '55%' },
    barShort: { width: '40%' },
    upsell: { gap: spacing.sm, borderColor: colors.goldStrong },
  }),
);
