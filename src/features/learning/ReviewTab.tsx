import { useQueryClient } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import { Brain, ChevronRight, Layers, Sparkles, Zap } from 'lucide-react-native';
import { useCallback, useRef, type ReactNode } from 'react';
import { StyleSheet, View, type ScrollViewInstance } from 'react-native';

import {
  BrandCard,
  ErrorState,
  LoadingState,
  Mascot,
  Screen,
  Text,
  colors,
  spacing,
  themedStyles,
} from '@/design-system';
import { WordOfDayCard } from '@/features/learning/components/WordOfDayCard';
import { usePushedWord } from '@/features/learning/usePushedWord';
import { useAuth } from '@/features/auth/AuthProvider';
import { useCoachStatus } from '@/features/coach/api';
import { coachPatternsQuery } from '@/features/coach/patterns';
import { useMyWords, useWordOfTheDay } from '@/features/learning/hooks';
import { usePlus } from '@/features/plus/api';
import { PlusCrownPill } from '@/features/plus/components/PlusCrownPill';
import { WidgetsCard } from '@/features/widgets/WidgetsCard';
import { useStrings } from '@/i18n';
import { practiceStrings } from '@/i18n/screens/practice';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

/**
 * La pestaña Repaso de siempre (con el Coach nuevo apagado): palabra del día, el Coach (Plus, con sesiones de prueba), que es la estrella, y el
 * entrenamiento: Práctica libre (gratis, la unidad que estudia) y Repaso por tema (Plus). Menos es
 * más: la tarjeta de repasos pendientes, el repaso inteligente y los puntos débiles ya no están.
 */
export function ReviewTab() {
  const styles = useStyles();
  const t = useStrings(practiceStrings);
  const words = useMyWords();
  const plus = usePlus();
  const coach = useCoachStatus();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  // Al entrar a Repaso, los patrones del Coach se ponen al día (si terminaste una lección, ya tienen
  // tus errores nuevos cuando tocas el Coach). Sólo pide si lo guardado está viejo.
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  useFocusEffect(
    useCallback(() => {
      if (userId) void qc.prefetchQuery(coachPatternsQuery(userId));
    }, [qc, userId]),
  );
  if (words.isPending) return <LoadingState />;
  if (words.isError || !words.data) return <ErrorState onRetry={() => void words.refetch()} />;

  // Sin Plus: cuántas sesiones de prueba del Coach le quedan (lo dice el servidor).
  const coachTrial =
    plus === true || !coach.data || coach.data.plus
      ? null
      : coach.data.trialRemaining > 0
        ? t.coachTrial(coach.data.trialRemaining)
        : null;

  return (
    <Screen
      scrollRef={scrollRef}
      onRefresh={() => void words.refetch()}
      refreshing={words.isRefetching}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <View style={styles.titleRow}>
            <Brain color={colors.primarySoft} size={34} />
            <Text variant="title" accessibilityRole="header">
              {t.title}
            </Text>
          </View>
          <Text color="text">{t.subtitle}</Text>
        </View>
        <View style={styles.mascot} pointerEvents="none">
          <Mascot pose="thinking" height={84} />
        </View>
      </View>

      <TodayWord />

      {/* Coach, la estrella: justo debajo de la palabra del día, antes del entrenamiento. */}
      <BrandCard
        highlight
        glow
        onPress={() => router.push('/coach')}
        accessibilityLabel={`${t.coach}. ${t.coachSub}${coachTrial ? `. ${coachTrial}` : ''}`}
        contentStyle={styles.coachCard}
      >
        <View style={styles.coachIcon}>
          <Sparkles color={colors.gold} size={30} />
        </View>
        <View style={styles.flexOne}>
          <View style={styles.coachTitleRow}>
            <Text variant="heading" color="textStrong">
              {t.coach}
            </Text>
            {plus === true ? null : <PlusCrownPill label={t.plus} a11y={t.plusA11y} />}
          </View>
          <Text variant="caption" color="text">
            {t.coachSub}
          </Text>
          {coachTrial ? (
            <Text variant="caption" style={styles.coachTrial}>
              {coachTrial}
            </Text>
          ) : null}
        </View>
        <ChevronRight color={colors.textMuted} size={22} />
      </BrandCard>

      <View style={styles.sectionTitle}>
        <Zap color={colors.primarySoft} size={22} />
        <Text variant="heading" color="textStrong">
          {t.training}
        </Text>
      </View>
      <View style={styles.grid}>
        {/* Primero lo gratis, después lo de Plus. */}
        <TrainingTile
          icon={<Zap color={colors.primarySoft} size={30} />}
          title={t.freePractice}
          subtitle={t.freePracticeSub}
          // Siempre se puede: sin lecciones hechas, practica las palabras de la unidad en la que está.
          onPress={() => router.push({ pathname: '/review', params: { mode: 'practice' } })}
        />
        <TrainingTile
          icon={<Layers color={colors.primarySoft} size={30} />}
          title={t.topicReview}
          subtitle={t.topicReviewSub}
          badge={plus === true ? undefined : <PlusCrownPill label={t.plus} a11y={t.plusA11y} />}
          // Lo ven todos, aunque no hayan hecho nada: sin Plus, la pantalla muestra sus temas con candado y lleva a Plus.
          onPress={() => router.push('/review-topics')}
        />
      </View>

      <WidgetsCard />
    </Screen>
  );
}

/** La palabra del día de siempre. */
function TodayWord() {
  const today = useWordOfTheDay().data;
  const word = usePushedWord() ?? today;
  return word ? <WordOfDayCard word={word} /> : null;
}

function TrainingTile(props: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  badge?: ReactNode;
  highlight?: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <BrandCard
      highlight={props.highlight && !props.disabled}
      glow={props.highlight && !props.disabled}
      onPress={props.disabled ? undefined : props.onPress}
      accessibilityLabel={`${props.title}. ${props.subtitle}`}
      style={[styles.tile, props.disabled && styles.disabled]}
      contentStyle={styles.tileContent}
    >
      <View style={styles.tileTop}>
        {props.icon}
        {props.badge}
      </View>
      <View style={styles.tileTitleRow}>
        <Text variant="bodyStrong" color="textStrong" style={[styles.flex, styles.tileTitle]}>
          {props.title}
        </Text>
        {props.disabled ? null : <ChevronRight color={colors.textMuted} size={20} />}
      </View>
      <Text variant="caption" color="text" numberOfLines={2}>
        {props.subtitle}
      </Text>
    </BrandCard>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    bold: { fontWeight: '700' },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    header: { flexDirection: 'row', alignItems: 'center', minHeight: 88 },
    headerText: { flex: 1, gap: spacing.xs, zIndex: 1 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    // Al costado del texto, sin superponerse (sólo sobresale hacia el margen derecho).
    mascot: { marginLeft: spacing.sm, marginRight: -spacing.sm },
    sectionTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
    // Dos por fila: casi la mitad del ancho; flexGrow reparte el resto entre columnas.
    tile: { width: '45%', flexGrow: 1 },
    tileContent: { gap: spacing.xs, padding: spacing.md, minHeight: 132 },
    tileTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: spacing.xs,
    },
    tileTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
    tileTitle: { fontSize: 17, lineHeight: 21 },
    disabled: { opacity: 0.55 },
    coachCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
    coachIcon: {
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(245,197,66,0.14)',
    },
    coachTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      flexWrap: 'wrap',
    },
    coachTrial: { color: colors.gold, marginTop: 2 },
    flexOne: { flex: 1, gap: spacing.xxs },
  }),
);
