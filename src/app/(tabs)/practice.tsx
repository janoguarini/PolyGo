import { useQueryClient } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import { Brain, ChevronRight, Layers, Sparkles, Zap } from 'lucide-react-native';
import { useCallback, useMemo, useRef, type ReactNode } from 'react';
import { StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { readingDictionary, segmentReadings, type ReadingDictionary } from '@shared/readings';

import {
  BrandCard,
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
import { useAuth } from '@/features/auth/AuthProvider';
import { useCoachStatus } from '@/features/coach/api';
import { coachPatternsQuery } from '@/features/coach/patterns';
import {
  useMyWords,
  useStudyLanguage,
  useWordOfTheDay,
  useWordPool,
} from '@/features/learning/hooks';
import { usePlus } from '@/features/plus/api';
import { PlusCrownPill } from '@/features/plus/components/PlusCrownPill';
import { ZH_FALLBACK_DICTIONARY } from '@/features/learning/zhFallbackReadings';
import { WidgetsCard } from '@/features/widgets/WidgetsCard';
import { useStrings } from '@/i18n';
import { practiceStrings } from '@/i18n/screens/practice';
import { useTabPressScroll } from '@/lib/useTabPressScroll';

/**
 * Repaso: palabra del día, el Coach (Plus, con sesiones de prueba), que es la estrella, y el
 * entrenamiento: Práctica libre (gratis, la unidad que estudia) y Repaso por tema (Plus). Menos es
 * más: la tarjeta de repasos pendientes, el repaso inteligente y los puntos débiles ya no están.
 */
export default function PracticeScreen() {
  const styles = useStyles();
  const t = useStrings(practiceStrings);
  const words = useMyWords();
  const wordOfDay = useWordOfTheDay();
  // Chino: pinyin siempre visible en la palabra del día y su ejemplo (diccionario del curso).
  const studyLanguage = useStudyLanguage();
  const pool = useWordPool();
  const readings = useMemo(() => {
    if (studyLanguage.script !== 'han') return null;
    const w = wordOfDay.data;
    return readingDictionary([...(pool.data ?? []), ...(w ? [w] : [])]);
  }, [studyLanguage.script, pool.data, wordOfDay.data]);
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

  // Sin palabras estudiadas todavía, la práctica y los temas quedan apagados.
  const empty = words.data.length === 0;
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
          {/* Sólo la palabra, sin emoji: centrada y protagonista. */}
          <Text style={styles.word} numberOfLines={2} adjustsFontSizeToFit>
            {capitalize(wordOfDay.data.text)}
          </Text>
          {readings && wordOfDay.data.romanization ? (
            <Text variant="heading" color="primarySoft" align="center">
              {wordOfDay.data.romanization}
            </Text>
          ) : null}
          <Text color="text" align="center">
            {wordOfDay.data.ipa ? `${wordOfDay.data.ipa} · ` : ''}
            <Text variant="bodyStrong" color="textStrong">
              {wordOfDay.data.translation_es}
            </Text>
          </Text>
          {wordOfDay.data.example_en ? (
            <>
              <View style={styles.divider} />
              {readings ? (
                <ChineseExample
                  sentence={wordOfDay.data.example_en}
                  word={wordOfDay.data.text}
                  readings={readings}
                />
              ) : (
                <HighlightedExample
                  sentence={wordOfDay.data.example_en}
                  word={wordOfDay.data.text}
                />
              )}
            </>
          ) : null}
        </BrandCard>
      ) : null}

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
      {/* El tour de bienvenida señala acá el paso «repasar lo que aprendiste». */}
      <TourTarget id="practice-today">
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
      </TourTarget>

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

/**
 * Ejemplo en chino con el pinyin encima de cada palabra (siempre, aunque en las lecciones esté
 * oculto) y la palabra del día resaltada en cada aparición («我一边吃饭一边看电视»: los dos 一边).
 */
function ChineseExample({
  sentence,
  word,
  readings,
}: {
  sentence: string;
  word: string;
  readings: ReadingDictionary;
}) {
  const styles = useStyles();
  const ranges: [number, number][] = [];
  for (
    let at = sentence.indexOf(word);
    word && at >= 0;
    at = sentence.indexOf(word, at + word.length)
  )
    ranges.push([at, at + word.length]);
  const raw = segmentReadings(sentence, readings, ZH_FALLBACK_DICTIONARY);
  const starts = raw.map((_, i) => raw.slice(0, i).reduce((n, s) => n + s.text.length, 0));
  const segments = raw.map((s, i) => {
    const from = starts[i]!;
    const to = from + s.text.length;
    return { ...s, hit: ranges.some(([a, b]) => from < b && to > a) };
  });
  return (
    <View style={styles.zhExample} accessible accessibilityLabel={sentence}>
      {segments.map((s, i) => (
        <View key={i} style={[styles.zhSegment, s.hit && styles.zhHit]}>
          <Text variant="caption" color={s.hit ? 'gold' : 'primarySoft'} align="center">
            {s.reading ?? ' '}
          </Text>
          <Text variant="bodyStrong" color="textStrong" style={s.hit && styles.goldText}>
            {s.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Primera letra en mayúscula (la palabra del día se destaca como título). */
function capitalize(text: string): string {
  return text ? text.charAt(0).toLocaleUpperCase() + text.slice(1) : text;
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
    zhExample: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'flex-end',
      columnGap: spacing.xxs,
      rowGap: spacing.xs,
    },
    zhSegment: { alignItems: 'center', paddingHorizontal: 2, borderRadius: radii.sm },
    zhHit: { backgroundColor: 'rgba(245,197,66,0.18)' },
    highlight: { color: colors.gold, backgroundColor: 'rgba(245,197,66,0.18)' },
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
