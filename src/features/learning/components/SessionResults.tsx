import * as Haptics from 'expo-haptics';
import { CheckCircle2, Clock, CloudOff, RotateCcw, Star } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';
import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import type { Exercise } from '@shared/exercises';

import {
  Button,
  Card,
  Screen,
  calmEnter,
  Text,
  colors,
  MIN_TOUCH,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { PolyCoin } from '@/design-system/components/PolyCoin';
import { mascotCelebrate } from '@/design-system/imageData.generated';
import { roadStrings } from '@/features/xp/roadStrings';
import { TierBadge } from '@/features/profile/components/AchievementBadge';
import { useStrings } from '@/i18n';
import { toUserMessage } from '@/lib/errors';
import { playSound } from '@/lib/sounds';

import type { WordRow } from '../api';
import { lessonStars } from '../path';
import type { SessionStats } from '../player';
import { resultsStrings } from '../strings';
import { useAchievementTitle } from '@/features/profile/strings';

interface Props {
  title: string;
  stats: SessionStats;
  durationSeconds: number;
  words: Record<string, WordRow>;
  saving: boolean;
  saveError: unknown;
  saved: boolean;
  /** Logros que desbloqueó esta sesión según el servidor. */
  achievements: { id: string; title: string; icon: string }[];
  onRetrySave: () => void;
  /** Por qué no se guardó, con su propio texto, en lugar del mensaje de siempre. */
  saveProblem?: { title: string; message: string; retryLabel?: string } | null;
  /** Cierre de la lección: qué aprendiste («Ahora podés…»). */
  takeaways?: string[];
  /** Texto bajo las palabras con errores (por defecto: volverán en los repasos). */
  mistakesHint?: string;
  /** Contenido adicional al final (p. ej. AL17: volver a la explicación de la lección). */
  extra?: ReactNode;
  /** Polys que dio la sesión (0 o sin valor: no se muestran). */
  polys?: number;
  /** XP que da lo que sigue: se ve en el botón principal («+20 XP»). */
  primaryXp?: number;
  /** Aviso debajo de la recompensa («¡Ya te alcanza!»). */
  notice?: ReactNode;
  /** El aviso ya habla de esos errores: sin «1 palabra para repasar». */
  hideMistakeWords?: boolean;
  /** Recompensa bajo las estadísticas (p. ej. la XP ganada: XpRewardCard). */
  reward?: ReactNode;
  /** Fila de las estrellas y su cofre, debajo de la XP. */
  stars?: ReactNode;
  /** El botón principal, en dorado (abrir el cofre). */
  primaryGold?: boolean;
  primaryLabel: string;
  onPrimary: () => void;
  onExit: () => void;
  /** Subiste de nivel: el único botón es «Siguiente» y lleva a las pantallas de nivel. */
  levelUp?: { onNext: () => void; waiting: boolean };
}

function headline(accuracy: number, t: (typeof resultsStrings)['es']) {
  if (accuracy === 1) return t.perfect;
  if (accuracy >= 0.8) return t.great;
  if (accuracy >= 0.5) return t.good;
  return t.keepGoing;
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m} min ${s} s` : `${s} s`;
}

/** Estrellas de la sesión: 3 perfecta, 2 desde 60 %, 1 por completarla. */
export function sessionStars(accuracy: number): 0 | 1 | 2 | 3 {
  // La misma regla que el mapa (lessonStars): completar ya vale 1, desde 60 % 2, desde 90 % 3.
  return lessonStars(accuracy) as 1 | 2 | 3;
}

/** «Leer entre líneas · 1/3» (lecciones en partes): el título y la parte, por separado. */
export function splitLessonPart(
  title: string,
): { name: string; part: number; total: number } | null {
  const m = /^(.*\S)\s*·\s*(\d)\/(\d)$/.exec(title);
  return m ? { name: m[1]!, part: Number(m[2]), total: Number(m[3]) } : null;
}

/** Ancho / alto del zorro que festeja (assets/mascot/celebrate.webp). */
const FOX_ASPECT = 480 / 510;
/** Por debajo de este alto (iPhone SE y mini, Android de 800) todo se compacta para que entre sin scroll. */
const SHORT_SCREEN = 820;
/** iPhone SE: además, zorro y estrellas más chicos. */
const TINY_SCREEN = 700;
/** Teléfonos más altos que esto tienen lugar de sobra para el zorro grande. */
const TALL_SCREEN = 880;

const STAR_STEP_MS = 280;
const STAR_START_MS = 350;

export function SessionResults(props: Props) {
  const styles = useStyles();
  const t = useStrings(resultsStrings);
  const road = useStrings(roadStrings);
  const achievementTitle = useAchievementTitle();
  const reduceMotion = useReducedMotion();
  const { stats, words } = props;
  const mistakeWords = props.hideMistakeWords ? [] : uniqueWords(stats.mistakes, words);
  const stars = sessionStars(stats.accuracy);
  const { height } = useWindowDimensions();
  const short = height < SHORT_SCREEN;
  const tiny = height < TINY_SCREEN;
  // Lo justo para que un título de dos líneas con el aviso del Coach entre sin desplazarse.
  const foxShare = tiny ? 0.125 : short ? 0.16 : height < TALL_SCREEN ? 0.175 : 0.21;
  const foxHeight = Math.round(Math.min(200, height * foxShare));
  // iPhone SE con la fila de las estrellas y algo más debajo: sin el zorro entra todo sin desplazarse.
  const crowded =
    tiny &&
    Boolean(props.stars) &&
    (props.achievements.length > 0 || Boolean(props.notice) || mistakeWords.length > 0);
  const starSize = tiny ? 28 : short ? 34 : 42;
  const lesson = splitLessonPart(props.title);
  const [showWords, setShowWords] = useState(false);
  // Una sola línea de cierre para que todo entre: aviso, logro, palabras a repasar o lo aprendido.
  const takeaway =
    !short && !props.stars && !props.notice && !props.achievements.length && !mistakeWords.length
      ? props.takeaways?.[0]
      : undefined;

  // Una vibración y un «ding» por estrella, al ritmo en que aparecen; la última, con acorde. Sin
  // estrellas, el arpegio de sesión terminada. Con movimiento reducido, un solo sonido al aparecer.
  useEffect(() => {
    if (stars === 0) {
      playSound('complete');
      return;
    }
    if (reduceMotion) {
      playSound('star3');
      return;
    }
    const timers = Array.from({ length: stars }, (_, i) =>
      setTimeout(
        () => {
          const last = i === stars - 1;
          playSound(last ? 'star3' : i === 0 ? 'star1' : 'star2');
          void Haptics.impactAsync(
            last ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Medium,
          );
        },
        STAR_START_MS + i * STAR_STEP_MS,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [stars, reduceMotion]);

  return (
    <Screen
      edges={['top', 'bottom']}
      bounceWhenFits={false}
      contentStyle={tiny ? styles.contentTiny : short ? styles.contentShort : styles.content}
      footer={
        props.levelUp ? (
          <Button
            label={road.next}
            size="lg"
            loading={props.levelUp.waiting}
            onPress={props.levelUp.onNext}
          />
        ) : (
          <>
            {/* No espera al guardado: se guarda en segundo plano (con reintentos, sin duplicar). */}
            <Button
              label={props.primaryLabel}
              variant={props.primaryGold ? 'gold' : 'primary'}
              size="lg"
              onPress={props.onPrimary}
              trailing={
                props.primaryXp ? (
                  <View style={styles.xpPill}>
                    <Text style={styles.xpPillText}>+{props.primaryXp} XP</Text>
                  </View>
                ) : undefined
              }
            />
            <Button label={t.back} variant="ghost" onPress={props.onExit} style={styles.back} />
          </>
        )
      }
    >
      <View style={styles.hero}>
        {crowded ? null : (
          <Animated.View entering={reduceMotion ? undefined : calmEnter()} style={styles.fox}>
            {/* Resplandor detrás del zorro. */}
            <Svg
              width={foxHeight * 1.6}
              height={foxHeight * 1.1}
              viewBox="0 0 160 110"
              style={styles.glow}
            >
              <Defs>
                <RadialGradient id="results-glow" cx="50%" cy="50%" r="50%">
                  <Stop offset="0" stopColor={colors.gold} stopOpacity={0.4} />
                  <Stop offset="0.55" stopColor={colors.primary} stopOpacity={0.24} />
                  <Stop offset="1" stopColor={colors.primary} stopOpacity={0} />
                </RadialGradient>
              </Defs>
              <Ellipse cx="80" cy="55" rx="80" ry="55" fill="url(#results-glow)" />
            </Svg>
            <AppImage
              source={mascotCelebrate}
              style={{ width: Math.round(foxHeight * FOX_ASPECT), height: foxHeight }}
              resizeMode="contain"
              fadeDuration={0}
              accessible={false}
            />
          </Animated.View>
        )}
        <View style={styles.stars} accessible accessibilityLabel={t.starsA11y(stars)}>
          {[0, 1, 2].map((i) => {
            const earned = i < stars;
            const size = i === 1 ? starSize + 12 : starSize;
            // El hueco es fijo: la estrella aparece adentro sin mover a las otras.
            return (
              <View key={i} style={[{ width: size, height: size }, i === 1 && styles.starMiddle]}>
                <Animated.View
                  entering={
                    reduceMotion || !earned
                      ? undefined
                      : ZoomIn.delay(STAR_START_MS + i * STAR_STEP_MS).duration(260)
                  }
                >
                  <Star
                    size={size}
                    color={earned ? colors.gold : colors.textSubtle}
                    fill={earned ? colors.gold : colors.surfaceRaised}
                    strokeWidth={2}
                  />
                </Animated.View>
              </View>
            );
          })}
        </View>
        <Text variant="display" align="center">
          {headline(stats.accuracy, t)}
        </Text>
        <Text color="textMuted" align="center">
          {lesson ? `${lesson.name} · ${t.part(lesson.part, lesson.total)}` : props.title}
        </Text>
        {lesson ? (
          <View style={styles.parts}>
            {Array.from({ length: lesson.total }, (_, i) => (
              <View key={i} style={[styles.partBar, i < lesson.part && styles.partDone]} />
            ))}
          </View>
        ) : null}
      </View>

      <View style={styles.chips}>
        <Chip
          icon={<CheckCircle2 color={colors.success} size={18} />}
          label={t.correctOf(stats.firstTryCorrect, stats.total)}
          a11y={`${t.correct}: ${t.correctOf(stats.firstTryCorrect, stats.total)}`}
        />
        <Chip
          icon={<Clock color={colors.primarySoft} size={18} />}
          label={formatDuration(props.durationSeconds)}
          a11y={`${t.time}: ${formatDuration(props.durationSeconds)}`}
        />
        {props.polys ? (
          <Chip
            icon={<PolyCoin size={18} />}
            label={`+${props.polys}`}
            a11y={`+${props.polys} Polys`}
          />
        ) : null}
      </View>

      {props.reward}
      {props.stars}
      {props.notice}

      {takeaway ? (
        <View
          style={styles.takeaway}
          accessible
          accessibilityLabel={`${t.learnedLabel}: ${takeaway}`}
        >
          <CheckCircle2 color={colors.success} size={18} />
          <Text variant="bodyStrong" color="text" numberOfLines={2} style={styles.takeawayText}>
            {takeaway}
          </Text>
        </View>
      ) : null}

      {props.saveProblem ? (
        <Card style={styles.error}>
          <View style={styles.row}>
            <CloudOff color={colors.danger} size={22} />
            <Text variant="bodyStrong" color="danger" style={styles.flex}>
              {props.saveProblem.title}
            </Text>
          </View>
          <Text color="textMuted">{props.saveProblem.message}</Text>
          {props.saveProblem.retryLabel ? (
            <Button
              label={props.saveProblem.retryLabel}
              variant="secondary"
              icon={<RotateCcw color={colors.text} size={18} />}
              onPress={props.onRetrySave}
            />
          ) : null}
        </Card>
      ) : props.saveError ? (
        <Card style={styles.error}>
          <View style={styles.row}>
            <CloudOff color={colors.danger} size={22} />
            <Text variant="bodyStrong" color="danger">
              {t.saveFailed}
            </Text>
          </View>
          <Text color="textMuted">
            {toUserMessage(props.saveError)} {t.notLost}
          </Text>
          <Button
            label={t.retry}
            variant="secondary"
            icon={<RotateCcw color={colors.text} size={18} />}
            onPress={props.onRetrySave}
          />
        </Card>
      ) : null}

      {props.achievements.length > 0 ? (
        // Aparece quieto (sólo se funde): sin rebote ni zoom.
        <Animated.View entering={reduceMotion ? undefined : calmEnter()}>
          <Card style={styles.achievements} accessibilityLabel={t.newAchievements}>
            {props.achievements.map((a) => (
              <View key={a.id} style={styles.row}>
                <TierBadge id={a.id} size={36} />
                <View style={styles.flex}>
                  <Text variant="overline" color="gold">
                    {t.unlocked(1)}
                  </Text>
                  <Text variant="bodyStrong" color="textStrong" numberOfLines={1}>
                    {achievementTitle(a.id, a.title)}
                  </Text>
                </View>
              </View>
            ))}
          </Card>
        </Animated.View>
      ) : null}

      {mistakeWords.length > 0 ? (
        <View style={styles.words}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showWords }}
            onPress={() => setShowWords((v) => !v)}
            style={styles.wordsRow}
          >
            <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
              {t.reviewWords(mistakeWords.length)}
            </Text>
            <Text variant="bodyStrong" color="primarySoft">
              {showWords ? t.hide : t.show}
            </Text>
          </Pressable>
          {showWords ? (
            <View style={styles.wordsList}>
              {mistakeWords.map((w) => (
                <Text key={w.id}>
                  <Text variant="bodyStrong" color="textStrong">
                    {w.text}
                  </Text>{' '}
                  · {w.translation_es}
                </Text>
              ))}
              <Text variant="caption">{props.mistakesHint ?? t.mistakesHint}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
      {props.extra}
    </Screen>
  );
}

/** Dato corto con ícono: «3 de 3», «36 s», «+10». */
function Chip({ icon, label, a11y }: { icon: ReactNode; label: string; a11y: string }) {
  const styles = useStyles();
  return (
    <View style={styles.chip} accessible accessibilityLabel={a11y}>
      {icon}
      <Text
        variant="bodyStrong"
        color="textStrong"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        style={styles.chipText}
      >
        {label}
      </Text>
    </View>
  );
}

function uniqueWords(exercises: Exercise[], words: Record<string, WordRow>): WordRow[] {
  const seen = new Map<string, WordRow>();
  for (const e of exercises) {
    for (const id of e.wordIds) {
      const w = words[id];
      if (w) seen.set(id, w);
    }
  }
  return [...seen.values()];
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { gap: spacing.md },
    contentShort: { gap: spacing.sm, paddingVertical: spacing.md },
    contentTiny: { gap: spacing.sm, paddingVertical: spacing.sm },
    // Ocupa lo que sobra: en teléfonos altos el festejo queda centrado y lo demás, abajo.
    hero: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
    },
    fox: { alignItems: 'center', justifyContent: 'center' },
    glow: { position: 'absolute' },
    stars: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: spacing.xs,
      marginTop: -spacing.xl,
    },
    starMiddle: { marginBottom: spacing.sm },
    parts: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },
    partBar: { width: 44, height: 6, borderRadius: 999, backgroundColor: colors.borderStrong },
    partDone: { backgroundColor: colors.gold },
    chips: { flexDirection: 'row', gap: spacing.sm },
    chip: {
      flex: 1,
      minHeight: MIN_TOUCH,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: radii.md,
      backgroundColor: colors.surfaceRaised,
    },
    chipText: { flexShrink: 1, fontWeight: '800', fontVariant: ['tabular-nums'] },
    xpPill: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: 999,
      backgroundColor: '#4C1D95',
    },
    xpPillText: { color: '#FFE38A', fontSize: 14, lineHeight: 18, fontWeight: '800' },
    back: { marginBottom: -spacing.sm },
    words: {
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surfaceRaised,
    },
    wordsRow: {
      minHeight: 48,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
    },
    wordsList: { gap: spacing.xs, paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
    error: { gap: spacing.sm, borderColor: colors.dangerStrong },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    takeaway: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    },
    takeawayText: { flexShrink: 1 },
    flex: { flex: 1 },
    achievements: { gap: spacing.sm, paddingVertical: spacing.sm, borderColor: colors.goldStrong },
  }),
);
