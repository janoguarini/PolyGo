import { router } from 'expo-router';
import { useEffect, useState } from 'react';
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
import { AppImage } from '@/design-system/components/AppImage';
import { openLesson, useNextLessonId, useStarLessonId } from '@/features/learning/nextLesson';
import { PolyAmount } from '@/features/polys/PolyAmount';
import { starChestStrings } from '@/features/starChests/strings';
import { useLocale, useStrings } from '@/i18n';
import { track } from '@/lib/analytics';

import { RING_ART_SMALL } from '../achievementArt';
import { isRankFamily, myMedals, nearness, ringOf, type Medal } from '../families';
import { useMyAchievements } from '../hooks';
import { useMedalText } from '../medalText';
import { medalStrings } from '../medalStrings';
import { FamilyBadge } from './AchievementBadge';

const BIG = 150;
const GLOW = BIG + 40;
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
          <Svg width={GLOW} height={GLOW} style={styles.glow} pointerEvents="none">
            <Defs>
              <RadialGradient id="medal-glow" cx="50%" cy="50%" r="50%">
                <Stop offset="0.55" stopColor={glow} stopOpacity={0.5} />
                <Stop offset="1" stopColor={glow} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle cx={GLOW / 2} cy={GLOW / 2} r={GLOW / 2} fill="url(#medal-glow)" />
          </Svg>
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

/** Los niveles: el aro de cada uno, su meta y, si ya está, cuándo lo consiguió. */
function Ladder({ medal: { family, level, dates } }: { medal: Medal }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const locale = useLocale();
  const short = new Intl.DateTimeFormat(locale, SHORT_DATE);
  const full = new Intl.DateTimeFormat(locale, FULL_DATE);
  return (
    <View style={styles.ladder}>
      {family.tiers.map((tier, i) => {
        const date = dates[i] ? new Date(dates[i]!) : null;
        const done = i < level;
        return (
          <View
            key={tier.id}
            style={styles.rung}
            accessible
            accessibilityLabel={t.levelA11y(
              text.ringId(family, i + 1),
              text.amount(family, tier.threshold),
              date ? full.format(date) : null,
            )}
          >
            <AppImage
              source={RING_ART_SMALL[done ? ringOf(family, i + 1) : 'locked']}
              style={styles.ring}
              resizeMode="contain"
            />
            <Text
              variant="caption"
              color={done ? 'textStrong' : i === level ? 'gold' : 'textMuted'}
              numberOfLines={1}
              adjustsFontSizeToFit
              style={done || i === level ? styles.strong : undefined}
            >
              {text.number(tier.threshold)}
            </Text>
            <Text
              variant="caption"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={styles.date}
            >
              {date ? short.format(date) : ' '}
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
    glow: { position: 'absolute', left: (BIG - GLOW) / 2, top: (BIG - GLOW) / 2 },
    ladder: { flexDirection: 'row', gap: spacing.xs },
    rung: { flex: 1, minWidth: 0, alignItems: 'center', gap: 2 },
    ring: { width: '100%', maxWidth: 38, aspectRatio: 1 },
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
