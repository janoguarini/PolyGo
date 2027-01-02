import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import {
  BottomSheet,
  Button,
  ProgressBar,
  TIER_COLORS,
  Text,
  colors,
  gradients,
  spacing,
  themedStyles,
} from '@/design-system';
import { openLesson, useNextLessonId, useStarLessonId } from '@/features/learning/nextLesson';
import { PolyAmount } from '@/features/polys/PolyAmount';
import { starChestStrings } from '@/features/starChests/strings';
import { useLocale, useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { isRankFamily, myMedals, nearness, ringOf, type Medal } from '../families';
import { useMyAchievements } from '../hooks';
import { useMedalText } from '../medalText';
import { medalStrings } from '../medalStrings';
import { FamilyBadge } from './AchievementBadge';

const BIG = 150;
const SHORT_DATE: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'numeric',
  year: '2-digit',
};
const FULL_DATE: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };

/**
 * Una medalla en grande: qué logró, los niveles con sus metas y su fecha, y lo que sigue. En la mía, un
 * botón que lleva a hacerlo; en la de otro (`theirs`), cómo voy yo.
 */
export function MedalSheet({
  medal,
  onClose,
  theirs = false,
}: {
  medal: Medal | null;
  onClose: () => void;
  theirs?: boolean;
}) {
  const t = useStrings(medalStrings);
  // Mientras se cierra sigue mostrando la que estaba: no se vacía a la vista.
  const [last, setLast] = useState(medal);
  if (medal && medal !== last) setLast(medal);
  const metric = medal?.family.metric;
  const level = medal?.level;
  useEffect(() => {
    if (!metric) return;
    track('achievement_opened', {
      achievement: metric,
      level: level ?? 0,
      owner: theirs ? 'other' : 'mine',
    });
  }, [metric, level, theirs]);
  return (
    <BottomSheet visible={medal !== null} onClose={onClose} closeLabel={t.close}>
      {last ? <Detail medal={last} theirs={theirs} onClose={onClose} /> : null}
    </BottomSheet>
  );
}

function Detail({
  medal,
  theirs,
  onClose,
}: {
  medal: Medal;
  theirs: boolean;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const { family, level } = medal;
  const ring = ringOf(family, level);
  const glow = ring === 'locked' ? colors.borderStrong : TIER_COLORS[ring].light;
  const summary =
    ring === 'locked'
      ? t.how[family.metric]
      : isRankFamily(family)
        ? (theirs ? t.theyReached : t.youReached)(ring)
        : t.earned(ring, text.what(medal));
  return (
    <>
      <View style={styles.hero}>
        <View style={styles.medal}>
          <Glow id="medal-glow" size={BIG} spread={20} color={glow} />
          <FamilyBadge family={family} level={level} size={BIG} />
        </View>
        <Text variant="title" align="center" accessibilityRole="header">
          {text.title(family)}
        </Text>
        <Text align="center">{summary}</Text>
      </View>
      <Ladder medal={medal} />
      {theirs ? <Mine medal={medal} /> : medal.next ? <Next medal={medal} /> : null}
      {theirs ? (
        <Button label={t.understood} size="lg" onPress={onClose} />
      ) : (
        <DoIt medal={medal} onClose={onClose} />
      )}
    </>
  );
}

/** Resplandor detrás de una medalla de `size`, que sale `spread` de cada lado. */
function Glow({
  id,
  size,
  spread,
  color,
}: {
  id: string;
  size: number;
  spread: number;
  color: string;
}) {
  const full = size + spread * 2;
  return (
    <Svg
      width={full}
      height={full}
      style={{ position: 'absolute', left: -spread, top: -spread }}
      pointerEvents="none"
    >
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0.55" stopColor={color} stopOpacity={0.5} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={full / 2} cy={full / 2} r={full / 2} fill={`url(#${id})`} />
    </Svg>
  );
}

/** De la primera a la última van creciendo; la última, el premio mayor, casi el doble que la primera. */
const rungWeight = (i: number, last: number) => (i === last ? 1.8 : 1 + (0.2 * i) / last);

/**
 * Los niveles, todos con su aro de verdad para que se vea lo que viene: a color los conseguidos, con el dibujo
 * en gris los que faltan. El último va siempre a color y con resplandor. Debajo, su meta y cuándo lo consiguió.
 */
function Ladder({ medal: { family, level, dates } }: { medal: Medal }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const locale = useLocale();
  const short = new Intl.DateTimeFormat(locale, SHORT_DATE);
  const full = new Intl.DateTimeFormat(locale, FULL_DATE);
  const [width, setWidth] = useState(0);
  const last = family.tiers.length - 1;
  const total = family.tiers.reduce((sum, _, i) => sum + rungWeight(i, last), 0);
  const unit = Math.min(36, (width - spacing.xs * last) / total);
  return (
    <View
      testID="medal-ladder"
      style={styles.ladder}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {family.tiers.map((tier, i) => {
        const date = dates[i] ? new Date(dates[i]!) : null;
        const done = i < level;
        const top = i === last;
        const ring = text.ringId(family, i + 1);
        const size = Math.floor(unit * rungWeight(i, last));
        return (
          <View
            key={tier.id}
            style={[styles.rung, { flexGrow: rungWeight(i, last) }]}
            accessible
            accessibilityLabel={t.levelA11y(
              ring,
              text.amount(family, tier.threshold),
              date ? full.format(date) : null,
            )}
          >
            {width > 0 ? (
              <View style={{ width: size, height: size }}>
                {top ? (
                  <Glow id="top-glow" size={size} spread={14} color={TIER_COLORS[ring].light} />
                ) : null}
                <FamilyBadge family={family} level={i + 1} size={size} gray={!done && !top} />
                {top && !done ? (
                  <View style={styles.lock}>
                    <Lock color="#FFFFFF" size={11} strokeWidth={2.8} />
                  </View>
                ) : null}
              </View>
            ) : null}
            <Text
              variant="caption"
              color={i === level ? 'gold' : done || top ? 'textStrong' : 'textMuted'}
              numberOfLines={1}
              adjustsFontSizeToFit
              style={done || top || i === level ? styles.strong : undefined}
            >
              {text.number(tier.threshold)}
            </Text>
            <Text
              variant="caption"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
              style={[styles.date, top && !date && { color: TIER_COLORS[ring].light }]}
            >
              {date ? short.format(date) : top ? t.ring(ring) : '\u00a0'}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/** Lo que sigue en la mía: cuánto llevo, la barra y los Polys que paga. */
function Next({ medal }: { medal: Medal }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const c = useStrings(starChestStrings);
  const goal = medal.next!.threshold;
  const value = medal.value ?? 0;
  const polys = text.reward(medal);
  const progress = isRankFamily(medal.family)
    ? t.ratingProgress(text.number(goal), text.number(value))
    : t.progress(text.number(value), text.amount(medal.family, goal));
  return (
    <View style={styles.next}>
      <View style={styles.nextTop}>
        <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
          {t.next(text.ringId(medal.family, medal.level + 1))}
        </Text>
        {polys ? <PolyAmount amount={polys} /> : null}
      </View>
      <Text style={styles.progress}>{progress}</Text>
      <ProgressBar value={nearness(medal)} colors={gradients.gold} accessibilityLabel={progress} />
      {text.inChests(medal) ? <Text variant="caption">{c.medalNote}</Text> : null}
    </View>
  );
}

/** En la medalla de otro: cómo se consigue y cómo voy yo. */
function Mine({ medal }: { medal: Medal }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const achievements = useMyAchievements().data;
  const mine = achievements
    ? myMedals(achievements).find((m) => m.family.metric === medal.family.metric)
    : undefined;
  const me = !mine ? null : mine.level === 0 ? t.youNotYet : t.you(text.got(mine));
  return (
    <Text color="textMuted" align="center" style={styles.progress}>
      {`${t.how[medal.family.metric]}.${me ? ` ${me}.` : ''}`}
    </Text>
  );
}

/** El botón que lleva a hacerlo: Ranked, la lección que sigue o el repaso. */
function DoIt({ medal, onClose }: { medal: Medal; onClose: () => void }) {
  const t = useStrings(medalStrings);
  const c = useStrings(starChestStrings);
  const lesson = useNextLessonId();
  const forStars = useStarLessonId();
  const { family } = medal;
  const review = family.metric === 'reviews_completed' || family.metric === 'words_mastered';
  const [label, go] =
    family.category === 'competitive'
      ? [t.playRanked, () => router.navigate('/ranked')]
      : review
        ? [t.doReview, () => router.push('/review')]
        : family.metric === 'stars_earned'
          ? [c.more, () => openLesson(forStars)]
          : [t.doLesson, () => openLesson(lesson)];
  return (
    <Button
      label={label}
      variant="gold"
      size="lg"
      onPress={() => {
        onClose();
        go();
      }}
    />
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    hero: { alignItems: 'center', gap: spacing.xs },
    medal: { width: BIG, height: BIG, marginBottom: spacing.sm },
    ladder: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.xs, minHeight: 108 },
    rung: { flexBasis: 0, minWidth: 0, alignItems: 'center', gap: 2 },
    lock: {
      position: 'absolute',
      right: -3,
      bottom: -3,
      width: 22,
      height: 22,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#2E1065',
      borderWidth: 1.5,
      borderColor: 'rgba(255,255,255,0.7)',
    },
    strong: { fontWeight: '800' },
    date: { fontSize: 11, lineHeight: 14 },
    next: {
      gap: spacing.sm,
      padding: 14,
      borderRadius: 16,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    nextTop: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
    progress: { fontSize: 15, lineHeight: 21 },
  }),
);
