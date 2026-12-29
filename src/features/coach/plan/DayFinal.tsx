import * as Haptics from 'expo-haptics';
import { Flame, Gift, Sparkles } from 'lucide-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
  BrandCard,
  Button,
  calmEnter,
  Mascot,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { useLearningSummary } from '@/features/learning/hooks';
import { canShareImages } from '@/features/share/ShareAchievement';
import { useStrings } from '@/i18n';
import { useLanguageName } from '@/i18n/languages';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { playCorrectRising, playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

import { BeforeNow } from './BeforeNow';
import { usePlanCopy, type PlanCopy } from './copy';
import { useSeen } from './events';
import { fromCoach } from './origin';
import { Piles } from './Piles';
import { PlusOffer } from './PlusOffer';
import { daysBetween, type DayPhrase, type DayResult } from './result';
import { Says } from './Says';
import { ShareDay } from './ShareDay';
import { finalLine } from './voice';

const missedLine = (t: PlanCopy, p: DayPhrase) =>
  p.item.origin === 'ranked'
    ? t.storyRanked(p.item.opponent ?? null)
    : fromCoach(p.item)
      ? t.storyCoach
      : t.storyLesson;

/** Con el servidor confirmado se muestra lo ganado; sin conexión, que se suma después. */
export type SaveState = 'saving' | 'saved' | 'later' | 'rejected';

/** Cuántos errores pasan a la vista. El número los cuenta a todos. */
const MAX_SHOWN = 4;
/** Lo que se ve cada uno, con su correcta al lado. */
const EACH_MS = 1100;
const REVEAL_MS = 380;
/** Después: el resultado y la barra, los premios, el Coach y mañana. */
const REVEALS = 3;

/**
 * El final del día, en una pantalla: sus errores pasan uno por uno con la correcta, el número sube, la barra se llena y
 * aparece el resto. Tocar salta al final. El día ya está guardado: nada de esto hace falta para no perderlo.
 */
export function DayFinal({
  result,
  today,
  language,
  planDay,
  practiced,
  tomorrow,
  usesFree,
  saved,
  offer = false,
  extra = false,
  xp,
  onPlus,
  onMore,
  moreLabel,
  onDone,
}: {
  result: DayResult;
  today: string;
  /** El idioma que aprende. */
  language: string;
  planDay: number;
  /** El tema del día, para decir qué practicó cuando no hay una mejora que mostrar. */
  practiced: string | null;
  tomorrow: string | null;
  /** Sin Plus: un día sin errores aclara que no gastó una gratis. */
  usesFree: boolean;
  saved: SaveState;
  /** Usó sus días gratis: después de lo que mejoró, seguir con Plus. Nunca con Plus. */
  offer?: boolean;
  /** La tarjeta de XP: sólo cuando el servidor confirmó el día. */
  xp?: ReactNode;
  /** «Seguir entrenando»: no es un día del plan. */
  extra?: boolean;
  onPlus: () => void;
  /** Con Plus y lo de hoy ya guardado: otra sesión. */
  onMore?: () => void;
  /** Cuando hoy no queda nada: a dónde sigue. */
  moreLabel?: string;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const { final: f, voice } = useStrings(coachGameStrings);
  const w = useStrings(coachWeekStrings);
  const languageName = useLanguageName();
  const reduced = useReducedMotion();
  const reader = useScreenReader();
  const calm = reduced || reader;
  const [sharing, setSharing] = useState(false);

  const beaten = result.mastered.length > 0;
  const clean = result.total === 0;
  // Si algo quedó Superado, ese es el centro. Si no, lo que hoy salió. Si nada salió, no se inventa.
  const own = beaten ? result.mastered : result.got;
  // El del centro pasa último y queda, con sus dos líneas.
  const pairs = own
    .filter((p) => p.given)
    .slice(0, MAX_SHOWN)
    .reverse();
  const hero = pairs.at(-1) ?? own[0] ?? null;
  const end = pairs.length + REVEALS;
  const [step, setStep] = useState(0);
  const at = calm ? end : step;
  const total = beaten ? result.masteredNow : own.length;
  const shown = total - Math.max(0, pairs.length - 1 - at);
  const pair = pairs[Math.min(at, pairs.length - 1)] ?? hero;
  const label = beaten ? t.total : f.got(total);

  useEffect(() => {
    if (at >= end) return;
    const passing = at < pairs.length;
    if (passing) {
      playCorrectRising(at + 1);
      if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    const timer = setTimeout(() => setStep(at + 1), passing ? EACH_MS : REVEAL_MS);
    return () => clearTimeout(timer);
  }, [at, end, pairs.length]);

  // El sonido de cierre, una vez, cuando ya está el resultado.
  const landed = at >= pairs.length;
  useEffect(() => {
    if (landed) playSound('complete');
  }, [landed]);

  const learned = result.learned > 0 ? f.learned(result.learned) : null;
  const title = clean ? t.clean : (learned ?? f.hard);
  const said = useRef(false);
  useEffect(() => {
    if (!reader || said.current) return;
    said.current = true;
    AccessibilityInfo.announceForAccessibility(
      hero
        ? `${total} ${label}. ${hero.text}${hero.meaning ? ` = ${hero.meaning}` : ''}${learned ? `. ${learned}` : ''}`
        : `${title}. ${practiced ?? ''}`,
    );
  }, [reader, hero, total, label, title, practiced]);

  useSeen('coach_final_seen', {
    day: planDay,
    ...(extra ? { extra: true } : {}),
    type: beaten
      ? 'mastered'
      : hero
        ? 'improved'
        : learned
          ? 'learned'
          : clean
            ? 'clean'
            : 'practiced',
  });

  const says = clean ? null : finalLine(voice, result, tomorrow !== null && !offer);
  const chest = 7 - planDay;
  const after = (n: number) => at >= pairs.length + n;

  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        offer ? (
          <PlusOffer onPlus={onPlus} onLater={onDone} />
        ) : (
          <>
            <Button label={t.finish} size="lg" onPress={onDone} />
            {onMore ? (
              <Button label={moreLabel ?? w.more} variant="secondary" onPress={onMore} />
            ) : null}
          </>
        )
      }
    >
      <Pressable
        style={styles.tap}
        accessible={false}
        disabled={at >= end}
        onPress={() => setStep(end)}
        testID="final-skip"
      >
        <BrandCard highlight glow contentStyle={styles.poster}>
          <Text variant="caption" color="gold" align="center">
            {extra ? w.extra : f.day(languageName(language), planDay)}
          </Text>
          {hero ? (
            <>
              <View style={styles.count} accessible accessibilityLabel={`${total} ${label}`}>
                <Animated.View key={shown} entering={calm || !step ? undefined : calmEnter()}>
                  <Text style={[styles.number, beaten && styles.isNew]} maxFontSizeMultiplier={1.3}>
                    {shown}
                  </Text>
                </Animated.View>
                <Text variant="bodyStrong" color="textStrong" align="center">
                  {label}
                </Text>
              </View>
              <BeforeNow key={pair!.item.key} phrase={pair!} />
              {beaten && landed ? (
                <Text variant="caption" color="text" align="center">
                  {[
                    missedLine(t, hero),
                    ...(hero.item.last_ok_on
                      ? [t.storyThen(daysBetween(hero.item.last_ok_on, today))]
                      : []),
                    t.storyToday,
                  ].join('. ')}
                  .
                </Text>
              ) : null}
            </>
          ) : (
            <View style={styles.now}>
              <View pointerEvents="none">
                <Mascot pose="wave" height={104} />
              </View>
              <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
                {title}
              </Text>
              {clean ? (
                <Text color="text" align="center">
                  {t.cleanBody(usesFree)}
                </Text>
              ) : practiced ? (
                <Text variant="bodyStrong" color="textStrong" align="center">
                  {practiced}
                </Text>
              ) : null}
            </View>
          )}
          {hero && learned ? (
            <Text variant="bodyStrong" color="gold" align="center">
              {learned}
            </Text>
          ) : null}
          {clean ? null : (
            <Text variant="caption" color="text" align="center">
              {t.firstTry(result.right, result.total)}
            </Text>
          )}
          <Piles counts={landed ? result.after : result.before} />
        </BrandCard>

        <Reveal on={after(1)} calm={calm}>
          {xp}
          <StreakRow saved={saved} />
        </Reveal>

        <Reveal on={after(2)} calm={calm}>
          {says ? <Says text={says} /> : null}
          {result.escaped && !says ? (
            <Text color="text" align="center">
              {`${result.escaped.text} ${t.escaped}`}
            </Text>
          ) : null}
        </Reveal>

        <Reveal on={after(3)} calm={calm}>
          {tomorrow ? (
            <View style={styles.next}>
              <Gift color={colors.gold} size={22} />
              <View style={styles.flex}>
                <Text variant="bodyStrong" color="textStrong">
                  {tomorrow}
                </Text>
                {chest > 0 ? <Text color="text">{f.chestIn(chest)}</Text> : null}
              </View>
            </View>
          ) : null}
          {hero && !extra && canShareImages ? (
            <Button label={f.share} variant="ghost" onPress={() => setSharing(true)} />
          ) : null}
        </Reveal>
      </Pressable>
      {sharing && hero ? (
        <ShareDay
          content={{
            kind: 'coach',
            language,
            day: planDay,
            count: beaten ? result.mastered.length : own.length,
            beaten,
          }}
          onClose={() => setSharing(false)}
        />
      ) : null}
    </Screen>
  );
}

/** Ocupa su lugar desde el principio: al aparecer, nada de lo de arriba se mueve. */
function Reveal({ on, calm, children }: { on: boolean; calm: boolean; children: ReactNode }) {
  const styles = useStyles();
  return (
    <Animated.View
      key={String(on)}
      entering={on && !calm ? calmEnter() : undefined}
      style={[styles.reveal, !on && styles.hidden]}
      pointerEvents={on ? 'auto' : 'none'}
    >
      {children}
    </Animated.View>
  );
}

/** La racha, con el número del servidor. Sin conexión no se promete ninguno (tampoco de XP). */
function StreakRow({ saved }: { saved: SaveState }) {
  const styles = useStyles();
  const { final: f } = useStrings(coachGameStrings);
  const summary = useLearningSummary().data;
  const days = saved === 'saved' && summary?.active_today ? summary.streak_days : null;
  return (
    <View style={styles.next}>
      <Flame color={colors.streak} fill={colors.streak} size={24} />
      {saved === 'later' ? <Sparkles color={colors.gold} size={20} /> : null}
      {days ? (
        <Text variant="bodyStrong" color="textStrong">
          {`${days} ${f.streak(days)}`}
        </Text>
      ) : (
        <Text color="text">{saved === 'later' ? f.later : ' '}</Text>
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, paddingTop: spacing.md },
    tap: { flexGrow: 1, gap: spacing.md, justifyContent: 'center' },
    flex: { flex: 1 },
    poster: { gap: spacing.md, paddingVertical: spacing.lg },
    count: { alignItems: 'center' },
    number: {
      fontSize: 60,
      lineHeight: 66,
      fontWeight: '900',
      color: colors.gold,
      fontVariant: ['tabular-nums'],
    },
    now: { alignItems: 'center', gap: spacing.xs },
    isNew: { color: colors.success },
    reveal: { gap: spacing.md },
    hidden: { opacity: 0 },
    next: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
    },
  }),
);
