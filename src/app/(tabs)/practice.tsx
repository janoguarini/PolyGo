import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  Brain,
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Layers,
  Play,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react-native';
import { useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type ScrollViewInstance } from 'react-native';

import {
  BrandCard,
  Button,
  ErrorState,
  LoadingState,
  Mascot,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { TourTarget } from '@/features/onboarding/tourTargets';
import { SpeakButton } from '@/features/learning/components/SpeakButton';
import { useCoachStatus } from '@/features/coach/api';
import { useMyWords, useWordOfTheDay } from '@/features/learning/hooks';
import { usePlus } from '@/features/plus/api';
import { PlusCrownPill } from '@/features/plus/components/PlusCrownPill';
import { WidgetsCard } from '@/features/widgets/WidgetsCard';
import { useStrings } from '@/i18n';
import { practiceStrings } from '@/i18n/screens/practice';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

/**
 * Repaso: palabra del día, los repasos que tocan hoy y el entrenamiento: Práctica libre (gratis, la
 * unidad que estudia), Repaso por tema (Plus) y el Coach (Plus, con sesiones de prueba), que es la
 * estrella. Menos es más: el repaso inteligente y los puntos débiles quedaron dentro del Coach.
 */
export default function PracticeScreen() {
  const styles = useStyles();
  const t = useStrings(practiceStrings);
  const words = useMyWords();
  const wordOfDay = useWordOfTheDay();
  const plus = usePlus();
  const coach = useCoachStatus();
  const scrollRef = useRef<ScrollViewInstance>(null);
  useTabPressScroll(scrollRef);
  // Referencia temporal fija por montaje de la pantalla (se actualiza al refrescar).
  const [now, setNow] = useState(() => Date.now());

  if (words.isPending) return <LoadingState />;
  if (words.isError || !words.data) return <ErrorState onRetry={() => void words.refetch()} />;

  const entries = words.data;
  const due = entries.filter((e) => e.nextReviewAt && new Date(e.nextReviewAt).getTime() <= now);
  const empty = entries.length === 0;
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
      onRefresh={() => {
        setNow(Date.now());
        void words.refetch();
      }}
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

      {wordOfDay.data ? (
        <BrandCard glow contentStyle={styles.wordCard}>
          {/* Todo centrado: la etiqueta, la palabra en dorado (protagonista) y su ejemplo. */}
          <View style={styles.wordTop}>
            <View style={styles.overlinePill}>
              <Text variant="overline" style={styles.goldText}>
                ⭐ {t.wordOfDay}
              </Text>
            </View>
            <View style={styles.speak}>
              <SpeakButton text={wordOfDay.data.text} />
            </View>
          </View>
          {/* El emoji va arriba, en su propia línea: así la palabra queda centrada de verdad. */}
          {wordOfDay.data.emoji ? (
            <Text style={styles.wordEmoji} accessible={false}>
              {wordOfDay.data.emoji}
            </Text>
          ) : null}
          <Text style={styles.word} numberOfLines={2} adjustsFontSizeToFit>
            {capitalize(wordOfDay.data.text)}
          </Text>
          <Text color="text" align="center">
            {wordOfDay.data.ipa ? `${wordOfDay.data.ipa} · ` : ''}
            <Text variant="bodyStrong" color="textStrong">
              {wordOfDay.data.translation_es}
            </Text>
          </Text>
          {wordOfDay.data.example_en ? (
            <>
              <View style={styles.divider} />
              <HighlightedExample sentence={wordOfDay.data.example_en} word={wordOfDay.data.text} />
            </>
          ) : null}
        </BrandCard>
      ) : null}

      <TourTarget id="practice-today">
        <BrandCard glow={due.length > 0} contentStyle={styles.todayCard}>
          <View style={styles.todayTop}>
            <View style={styles.chip}>
              <CalendarDays color={colors.textStrong} size={16} />
              <Text variant="bodyStrong" color="textStrong">
                {t.forToday}
              </Text>
            </View>
            {!empty ? (
              <View style={[styles.chip, styles.chipAccent]}>
                {due.length === 0 ? <CircleCheck color={colors.success} size={14} /> : null}
                <Text variant="caption" color="primarySoft" style={styles.bold}>
                  {t.pending(due.length)}
                </Text>
              </View>
            ) : null}
          </View>
          <View style={styles.todayBody}>
            <View style={styles.todayText}>
              <Text variant="heading" color="textStrong">
                {due.length > 0 ? t.haveReviews : empty ? t.nothingToReview : t.upToDate}
              </Text>
              <Text color="text">
                {empty ? t.emptyCaption : due.length > 0 ? t.reviewCaption : t.upToDateCaption}
              </Text>
            </View>
            <TargetArt />
          </View>
          {empty ? (
            <Button label={t.firstLesson} onPress={() => router.navigate('/')} />
          ) : (
            <Button
              label={t.reviewNow}
              size="lg"
              icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
              disabled={due.length === 0}
              onPress={() => router.push('/review')}
            />
          )}
        </BrandCard>
      </TourTarget>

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
          disabled={empty}
          onPress={() => router.push({ pathname: '/review', params: { mode: 'practice' } })}
        />
        <TrainingTile
          icon={<Layers color={colors.primarySoft} size={30} />}
          title={t.topicReview}
          subtitle={t.topicReviewSub}
          badge={plus === true ? undefined : <PlusCrownPill label={t.plus} a11y={t.plusA11y} />}
          disabled={empty}
          // Lo ven todos: sin Plus, la pantalla muestra sus temas con candado y lleva a Plus.
          onPress={() => router.push('/review-topics')}
        />
      </View>

      {/* Coach, la estrella: el diagnóstico es gratis; las sesiones, Plus o las de prueba. */}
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

      <WidgetsCard />
    </Screen>
  );
}

/** Ejemplo con la palabra del día resaltada (sin distinguir mayúsculas). */
function HighlightedExample({ sentence, word }: { sentence: string; word: string }) {
  const styles = useStyles();
  const at = sentence.toLowerCase().indexOf(word.toLowerCase());
  if (at < 0) {
    return (
      <Text variant="bodyStrong" color="textStrong" style={styles.example}>
        “{sentence}”
      </Text>
    );
  }
  // Resalta la palabra completa donde aparece («running» para «run»).
  const end = at + (/^[\p{L}'’-]+/u.exec(sentence.slice(at))?.[0].length ?? word.length);
  return (
    <Text variant="bodyStrong" color="textStrong" style={styles.example}>
      “{sentence.slice(0, at)}
      <Text variant="bodyStrong" style={styles.highlight}>
        {sentence.slice(at, end)}
      </Text>
      {sentence.slice(end)}”
    </Text>
  );
}

/** Primera letra en mayúscula (la palabra del día se destaca como título). */
function capitalize(text: string): string {
  return text ? text.charAt(0).toLocaleUpperCase() + text.slice(1) : text;
}

/** Diana con degradé violeta (el ícono del diseño, sin imagen). */
function TargetArt() {
  const styles = useStyles();
  return (
    <LinearGradient
      colors={[colors.primaryBright, colors.primaryPressed]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.target}
    >
      <Target color={colors.onPrimary} size={52} strokeWidth={2.2} />
    </LinearGradient>
  );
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
    wordCard: { gap: spacing.sm, padding: spacing.lg, alignItems: 'center' },
    // Etiqueta centrada; el parlante va a la derecha sin correrla del centro.
    wordTop: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 40,
    },
    speak: { position: 'absolute', right: 0 },
    goldText: { color: colors.gold },
    overlinePill: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xxs,
      borderRadius: radii.pill,
      backgroundColor: 'rgba(245,197,66,0.16)',
      borderWidth: 1,
      borderColor: 'rgba(245,197,66,0.5)',
    },
    wordEmoji: { fontSize: 40, lineHeight: 48, textAlign: 'center' },
    word: {
      alignSelf: 'stretch',
      color: colors.gold,
      fontSize: 42,
      lineHeight: 50,
      fontWeight: '900',
      textAlign: 'center',
      textShadowColor: 'rgba(245,197,66,0.45)',
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 14,
    },
    divider: {
      height: 1,
      alignSelf: 'stretch',
      marginVertical: spacing.xs,
      backgroundColor: colors.brandBorder,
    },
    example: { lineHeight: 24, textAlign: 'center' },
    highlight: { color: colors.gold, backgroundColor: 'rgba(245,197,66,0.18)' },
    todayCard: { gap: spacing.md, padding: spacing.lg },
    todayTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    chipAccent: {
      paddingVertical: spacing.xxs,
      backgroundColor: 'rgba(139,92,246,0.18)',
      borderColor: 'rgba(139,92,246,0.45)',
    },
    todayBody: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    todayText: { flex: 1, gap: spacing.xs },
    target: {
      width: 88,
      height: 88,
      borderRadius: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: 'rgba(255,255,255,0.18)',
    },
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
