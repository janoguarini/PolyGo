import { useMemo, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { readingDictionary, type ReadingDictionary } from '@shared/readings';

import { BrandCard, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { practiceStrings } from '@/i18n/screens/practice';

import type { WordRow } from '../api';
import { useStudyLanguage, useWordPool } from '../hooks';
import { zhDisplaySegments } from '../zhFallbackReadings';
import { SpeakButton } from './SpeakButton';

/** Lo que muestra la tarjeta. */
export type CardWord = Pick<
  WordRow,
  'text' | 'translation_es' | 'ipa' | 'romanization' | 'example_en' | 'example_es'
>;

/** La palabra del día, grande y con su ejemplo. La misma tarjeta en Repaso y en el Coach. */
export function WordOfDayCard({
  word,
  label,
  translated = false,
  compact = false,
  onPlay,
  children,
}: {
  word: CardWord;
  /** Otra etiqueta en lugar de «Palabra del día» (el Coach: «Palabra nueva»). */
  label?: string;
  /** Con la traducción del ejemplo. */
  translated?: boolean;
  /** Más baja: en el Coach tiene que entrar debajo de la tarjeta de hoy. */
  compact?: boolean;
  onPlay?: () => void;
  /** Debajo del ejemplo (el Coach: por qué salió y cómo ponerla en la pantalla). */
  children?: ReactNode;
}) {
  const styles = useStyles();
  const t = useStrings(practiceStrings);
  const readings = useWordReadings(word);
  const tight = useWindowDimensions().height < SHORT_SCREEN && compact;
  return (
    <BrandCard
      glow
      contentStyle={[styles.wordCard, compact && styles.compactCard, tight && styles.tightCard]}
    >
      {/* Todo centrado: la etiqueta, la palabra en dorado (protagonista) y su ejemplo. */}
      <View style={[styles.wordTop, tight && styles.tightTop]}>
        <View style={styles.overlinePill}>
          <Text variant="overline" style={styles.goldText}>
            ⭐ {label ?? t.wordOfDay}
          </Text>
        </View>
        <View style={[styles.speak, tight && styles.tightSpeak]}>
          <SpeakButton text={word.text} onPlay={onPlay} />
        </View>
      </View>
      {/* Sólo la palabra, sin emoji: centrada y protagonista. */}
      <Text
        style={[styles.word, compact && styles.compactWord]}
        numberOfLines={2}
        adjustsFontSizeToFit
      >
        {capitalize(word.text)}
      </Text>
      {readings && word.romanization ? (
        <Text variant="heading" color="primarySoft" align="center">
          {word.romanization}
        </Text>
      ) : null}
      <Text color="text" align="center">
        {word.ipa ? `${word.ipa} · ` : ''}
        <Text variant="bodyStrong" color="textStrong">
          {word.translation_es}
        </Text>
      </Text>
      {word.example_en ? (
        <>
          <View style={[styles.divider, compact && styles.compactDivider]} />
          {readings ? (
            <ChineseExample sentence={word.example_en} word={word.text} readings={readings} />
          ) : (
            <HighlightedExample sentence={word.example_en} word={word.text} />
          )}
          {translated && word.example_es ? (
            <Text color="text" align="center">
              {word.example_es}
            </Text>
          ) : null}
        </>
      ) : null}
      {children}
    </BrandCard>
  );
}

/** Chino: pinyin siempre visible en la palabra del día y su ejemplo (diccionario del curso). */
function useWordReadings(word: CardWord): ReadingDictionary | null {
  const studyLanguage = useStudyLanguage();
  const pool = useWordPool();
  return useMemo(() => {
    if (studyLanguage.script !== 'han') return null;
    return readingDictionary([...(pool.data ?? []), word]);
  }, [studyLanguage.script, pool.data, word]);
}

/** Ejemplo con la palabra del día resaltada (sin distinguir mayúsculas). */
function HighlightedExample({ sentence, word }: { sentence: string; word: string }) {
  const styles = useStyles();
  const [at, end] = highlightRange(sentence, word) ?? [0, 0];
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
 * Dónde está la palabra en su ejemplo, entera: «good evening» completo, y «gets up» para «get up» o «running»
 * para «run».
 */
export function highlightRange(sentence: string, word: string): [number, number] | null {
  const tail = "[\\p{L}'’-]*";
  const parts = word.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return null;
  const pattern = parts
    .map((p) => p.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + (/\p{L}$/u.test(p) ? tail : ''))
    .join('\\s+');
  const found = new RegExp(`(^|[^\\p{L}])(${pattern})`, 'iu').exec(sentence);
  if (!found) return null;
  const at = found.index + found[1]!.length;
  return [at, at + found[2]!.length];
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
  const raw = zhDisplaySegments(sentence, readings);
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

/** Por debajo de este alto la etiqueta va más pegada a la palabra. */
const SHORT_SCREEN = 830;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wordCard: { gap: spacing.sm, padding: spacing.lg, alignItems: 'center' },
    compactCard: { gap: spacing.xs, padding: 14 },
    // Etiqueta centrada; el parlante va a la derecha sin correrla del centro.
    wordTop: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 40,
    },
    tightCard: { padding: 12 },
    tightTop: { minHeight: 28 },
    tightSpeak: { top: 0 },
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
    // El aire de abajo es para las letras que bajan («g»); no ocupa lugar.
    compactWord: { fontSize: 40, lineHeight: 46, paddingBottom: 4, marginBottom: -4 },
    divider: {
      height: 1,
      alignSelf: 'stretch',
      marginVertical: spacing.xs,
      backgroundColor: colors.brandBorder,
    },
    // Con la separación de la tarjeta, 6 a cada lado.
    compactDivider: { marginVertical: 6 - spacing.xs },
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
  }),
);
