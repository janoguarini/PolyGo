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
import { playCorrectRising, playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

import { usePlanCopy, type PlanCopy } from './copy';
import { useSeen } from './events';
import { Piles } from './Piles';
import { PlusOffer } from './PlusOffer';
import { daysBetween, newParts, type DayPhrase, type DayResult } from './result';
import { Says } from './Says';
import { Shatter } from './Shatter';
import { ShareDay } from './ShareDay';
import { finalLine } from './voice';

/** La frase, con lo que antes faltaba en verde. */
export function NewPhrase({ phrase }: { phrase: Pick<DayPhrase, 'given' | 'text' | 'meaning'> }) {
  const styles = useStyles();
  // De una palabra, `given` es la traducción que eligió: no hay nada que comparar.
  const parts = newParts(phrase.meaning ? null : phrase.given, phrase.text);
  return (
    <Text style={styles.phrase} color="textStrong" align="center" accessibilityLabel={phrase.text}>
      {parts.map((p, i) => (
        <Text key={i} style={[styles.phrase, p.isNew && styles.isNew]} color="textStrong">
          {p.text}
        </Text>
      ))}
      {phrase.meaning ? (
        <Text style={styles.phrase} color="text">
          {' = '}
          <Text style={[styles.phrase, styles.isNew]}>{phrase.meaning}</Text>
        </Text>
      ) : null}
    </Text>
  );
}

const missedLine = (t: PlanCopy, p: DayPhrase) =>
  p.item.origin === 'ranked'
    ? t.storyRanked(p.item.opponent ?? null)
    : p.item.origin === 'coach'
      ? t.storyCoach
      : t.storyLesson;

/** Con el servidor confirmado se muestra lo ganado; sin conexión, que se suma después. */
export type SaveState = 'saving' | 'saved' | 'later' | 'rejected';

/** Cuántos errores se rompen a la vista. El número los cuenta a todos. */
const MAX_BREAKS = Platform.OS === 'android' ? 3 : 4;
/** Lo que tarda cada uno: se lee, se parte y cae. */
const BREAK_MS = 860;
const REVEAL_MS = 380;
/** Después de romperlos: el resultado y la barra, los premios, el Coach y mañana. */
const REVEALS = 3;

/**
 * El final del día, en una pantalla: sus errores se rompen uno por uno, el número sube, la barra se llena y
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
  xp,
  onPlus,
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
  onPlus: () => void;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const { final: f, voice } = useStrings(coachGameStrings);
  const languageName = useLanguageName();
  const reduced = useReducedMotion();
  const reader = useScreenReader();
  const calm = reduced || reader;
  const [sharing, setSharing] = useState(false);

  const beaten = result.mastered.length > 0;
  const clean = result.total === 0;
  // Si algo quedó Superado, ese es el centro. Si no, lo que hoy salió. Si nada salió, no se inventa.
  const own = beaten ? result.mastered : result.got;
  const hero = own[0] ?? null;
  // El del centro se rompe último y su frase queda.
  const breaks = own
    .filter((p) => p.given)
    .slice(0, MAX_BREAKS)
    .reverse();
  const end = breaks.length + REVEALS;
  const [step, setStep] = useState(0);
  const at = calm ? end : step;
  const total = beaten ? result.masteredNow : own.length;
  const shown = total - Math.max(0, breaks.length - at);
  const label = beaten ? t.total : f.got(total);

  useEffect(() => {
    if (at >= end) return;
    const breaking = at < breaks.length;
    const timer = setTimeout(
      () => {
        setStep(at + 1);
        if (!breaking) return;
        playCorrectRising(at + 1);
        if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      },
      breaking ? BREAK_MS : REVEAL_MS,
    );
    return () => clearTimeout(timer);
  }, [at, end, breaks.length]);

  // El sonido de cierre, una vez, cuando ya está el resultado.
  const landed = at >= breaks.length;
  useEffect(() => {
    if (landed) playSound('complete');
  }, [landed]);

  const title = clean ? t.clean : f.hard;
  const said = useRef(false);
  useEffect(() => {
    if (!reader || said.current) return;
    said.current = true;
    AccessibilityInfo.announceForAccessibility(
      hero ? `${total} ${label}. ${hero.text}` : `${title}. ${practiced ?? ''}`,
    );
  }, [reader, hero, total, label, title, practiced]);

  useSeen('coach_final_seen', {
    day: planDay,
    type: beaten ? 'mastered' : hero ? 'improved' : clean ? 'clean' : 'practiced',
  });

  const says = clean ? null : finalLine(voice, result, tomorrow !== null && !offer);
  const chest = 7 - planDay;
  const after = (n: number) => at >= breaks.length + n;

  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        offer ? (
          <PlusOffer onPlus={onPlus} onLater={onDone} />
        ) : (
          <Button label={t.finish} size="lg" onPress={onDone} />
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
            {f.day(languageName(language), planDay)}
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
              <View style={styles.zone}>
                {at < breaks.length ? (
                  <Shatter key={at} text={breaks[at]!.given!} />
                ) : (
                  <Animated.View entering={calm ? undefined : calmEnter()} style={styles.now}>
                    {hero.given ? (
                      <Text
                        style={styles.struck}
                        align="center"
                        accessibilityLabel={beforeOf(t, hero)}
                      >
                        {hero.given}
                      </Text>
                    ) : null}
                    <NewPhrase phrase={hero} />
                    {beaten ? (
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
                  </Animated.View>
                )}
              </View>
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
          {hero && canShareImages ? (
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

const beforeOf = (t: PlanCopy, p: DayPhrase) =>
  p.meaning ? t.beforeWord(p.given!) : t.before(p.given!);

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
    zone: { minHeight: 76, justifyContent: 'center' },
    now: { alignItems: 'center', gap: spacing.xs },
    phrase: { fontSize: 22, lineHeight: 30, fontWeight: '800' },
    isNew: { color: colors.success },
    struck: { color: colors.danger, textDecorationLine: 'line-through', fontWeight: '700' },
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
