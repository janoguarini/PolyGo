import { Check, Gift } from 'lucide-react-native';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Path, RadialGradient, Stop } from 'react-native-svg';

import type { ChestReward, CoachChest } from '@shared/coachPlanService';
import { cosmeticById, type CosmeticItem } from '@shared/cosmetics';

import {
  Avatar,
  BrandCard,
  PolyCoin,
  Text,
  colors,
  radii,
  softPop,
  spacing,
  themedStyles,
} from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { BACKGROUND_IMAGES } from '@/features/cosmetics/assets';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import { useMyProfile } from '@/features/profile/hooks';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { getStrings, useStrings } from '@/i18n';
import { coachWeekStrings, type PrizeKind } from '@/i18n/screens/coachWeek';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

/** Qué trae un cofre, con lo que esta versión de la app conoce. null: sólo Polys. */
export type Prize = { kind: PrizeKind; item: CosmeticItem | null } | null;

export function prizeOf(id: string | null | undefined): Prize {
  if (!id) return null;
  const item = cosmeticById(id);
  return item ? { kind: item.kind, item } : { kind: 'unknown', item: null };
}

type Words = (typeof coachWeekStrings)['es'];

/** «Marco Ola», o «Un premio exclusivo» si es de una versión más nueva. */
export function prizeTitle(w: Words, prize: NonNullable<Prize>): string {
  return prize.item && prize.kind !== 'unknown'
    ? w.prizeTitle(prize.kind, getStrings(cosmeticStrings).name(prize.item))
    : w.unknown;
}

/** La línea debajo del cofre: qué trae y, si son sólo Polys, cuándo llega el exclusivo de este mes. */
export function chestLine(
  w: Words,
  { chest, polys, item }: ChestReward,
  month: ChestReward[] = [],
) {
  const prize = prizeOf(item);
  if (prize) return w.brings(prize.kind, polys);
  const next = month.find((m) => m.chest > chest && m.item);
  const line = w.bringsPolys(polys);
  return next ? `${line}. ${w.soon(next.chest - chest, prizeOf(next.item)!.kind)}` : line;
}

/** Lo mismo en el camino de la semana. Sin el dato del servidor, lo que decía antes. */
export function pathLine(w: Words, chest: CoachChest | null | undefined): string {
  if (!chest?.next) return chest?.frame === false ? w.chestPolys(chest.polys) : w.chestFrame;
  if (chest.pending) return w.chestAfter;
  const prize = prizeOf(chest.next.item);
  return prize ? w.chestBrings(prize.kind) : w.chestPolys(chest.next.polys);
}

function useMe() {
  const me = useMyProfile().data;
  return {
    profile: me?.profile,
    rating: me?.rating ?? null,
    avatarId: me?.profile.avatar_id,
    photoUrl: avatarPhotoUrl(me?.profile.avatar_path ?? null),
  };
}

/** La escena en chico: la parte con lo mejor del dibujo. */
const SCENE = { left: '68%', top: '40%' } as const;

function PrizeCircle({ reward }: { reward: ChestReward }) {
  const styles = useStyles();
  const { avatarId, photoUrl } = useMe();
  const prize = prizeOf(reward.item);
  return (
    <View style={styles.circle}>
      {prize?.kind === 'frame' ? (
        <FramedAvatar avatarId={avatarId} photoUrl={photoUrl} size={50} frameId={reward.item} />
      ) : prize?.kind === 'background' ? (
        <AppImage
          source={BACKGROUND_IMAGES[reward.item!]}
          style={StyleSheet.absoluteFill}
          contentPosition={SCENE}
        />
      ) : prize?.kind === 'skin' ? (
        <Avatar avatarId={reward.item} size={CIRCLE - 6} />
      ) : prize ? (
        <Gift color={colors.gold} size={40} />
      ) : (
        <>
          <PolyCoin size={34} />
          <Text variant="heading" color="gold" maxFontSizeMultiplier={1.2}>
            +{reward.polys}
          </Text>
        </>
      )}
    </View>
  );
}

/**
 * El cofre listo para abrir, con lo que trae en un círculo, y debajo los cuatro del mes. El número es el de los
 * cofres de la persona (no el de la semana de este curso): el mismo que decide el premio.
 */
export function ChestReady({
  next,
  month,
  action,
}: {
  next: ChestReward;
  month?: ChestReward[];
  action: ReactNode;
}) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  return (
    <>
      <BrandCard highlight glow contentStyle={styles.ready}>
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
        >
          <LegendaryChest size={168} open={false} celebrate={false} />
          <PrizeCircle reward={next} />
        </View>
        <Text variant="heading" color="textStrong" align="center" accessibilityRole="header">
          {w.finishedWeek(next.chest)}
        </Text>
        <Text color="text" align="center">
          {chestLine(w, next, month)}
        </Text>
        <View style={styles.action}>{action}</View>
      </BrandCard>
      {month?.length ? (
        <View style={styles.monthBox}>
          <Text variant="heading" color="textStrong" accessibilityRole="header">
            {w.month}
          </Text>
          <View style={styles.month}>
            {month.map((m) => (
              <MonthCell key={m.chest} reward={m} at={m.chest - next.chest} />
            ))}
          </View>
        </View>
      ) : null}
    </>
  );
}

/** Uno de los cuatro del mes. `at`: negativo si ya lo abrió, 0 el de ahora. */
function MonthCell({ reward, at }: { reward: ChestReward; at: number }) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  const { avatarId, photoUrl } = useMe();
  const prize = prizeOf(reward.item);
  const status = at < 0 ? w.opened : at === 0 ? w.current : null;
  return (
    <View
      accessible
      accessibilityLabel={[
        w.weekNumber(reward.chest),
        prize ? prizeTitle(w, prize) : null,
        w.polys(reward.polys),
        status,
      ]
        .filter(Boolean)
        .join('. ')}
      style={[styles.cell, at === 0 && styles.cellNow, at < 0 && styles.cellPast]}
    >
      <View style={styles.cellArt}>
        {prize?.kind === 'frame' ? (
          <FramedAvatar avatarId={avatarId} photoUrl={photoUrl} size={30} frameId={reward.item} />
        ) : prize?.kind === 'background' ? (
          <AppImage
            source={BACKGROUND_IMAGES[reward.item!]}
            style={styles.scene}
            contentPosition={SCENE}
          />
        ) : prize?.kind === 'skin' ? (
          <Avatar avatarId={reward.item} size={46} />
        ) : prize ? (
          <Gift color={colors.gold} size={32} />
        ) : (
          <PolyCoin size={36} />
        )}
      </View>
      <Text
        variant="bodyStrong"
        color="textStrong"
        align="center"
        numberOfLines={1}
        adjustsFontSizeToFit
        maxFontSizeMultiplier={1.2}
        style={styles.cellText}
      >
        {prize ? w.kind[prize.kind] : reward.polys}
      </Text>
      <Text
        variant="caption"
        color={at === 0 ? 'textStrong' : 'textMuted'}
        align="center"
        maxFontSizeMultiplier={1.2}
      >
        {w.weekNumber(reward.chest)}
      </Text>
    </View>
  );
}

/** El premio en grande: el marco en su avatar, el personaje en su círculo o el fondo en su tarjeta de perfil. */
export function PrizeArt({ prize, id }: { prize: NonNullable<Prize>; id: string }) {
  const styles = useStyles();
  const calm = useReducedMotion();
  const { profile, rating, avatarId, photoUrl } = useMe();
  const { kind } = prize;
  return (
    <View style={styles.art}>
      <Rays color={RAYS[id] ?? '#FFC94A38'} />
      <Animated.View
        entering={calm ? undefined : softPop(0, 0.7)}
        style={kind === 'background' && styles.wide}
      >
        {kind === 'frame' ? (
          <FramedAvatar avatarId={avatarId} photoUrl={photoUrl} size={132} frameId={id} instant />
        ) : kind === 'skin' ? (
          <Avatar avatarId={id} size={200} />
        ) : kind === 'background' && profile ? (
          <ProfileHeader
            profile={{ ...profile, background_id: id }}
            rating={rating}
            showRank={false}
            preview
          />
        ) : (
          <LegendaryChest size={168} open celebrate />
        )}
      </Animated.View>
    </View>
  );
}

/** El color de los rayos de cada premio. Uno sin color propio, dorado. */
const RAYS: Record<string, string> = {
  frame_coach_week_1: '#FF7A4A40',
  bg_coach_sunrise: '#FFB03A45',
  'skin-coach': '#FF7A4A40',
  bg_coach_harbor: '#38BDF840',
  frame_coach_wave: '#2DD4BF45',
  'skin-astronaut': '#38BDF845',
  bg_coach_moon: '#7DA2FF45',
};
const RAYS_R = 170;
const WEDGES = Array.from({ length: 18 }, (_, i) => {
  const point = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(RAYS_R * (1 + Math.cos(a))).toFixed(2)} ${(RAYS_R * (1 + Math.sin(a))).toFixed(2)}`;
  };
  return `M${RAYS_R} ${RAYS_R}L${point(i * 20)}L${point(i * 20 + 9)}Z`;
}).join('');

/** Rayos que giran muy despacio y se apagan hacia afuera. Quietos con «reducir movimiento». */
function Rays({ color }: { color: string }) {
  const styles = useStyles();
  const calm = useReducedMotion();
  const turn = useSharedValue(0);
  useEffect(() => {
    if (calm) return;
    turn.value = withRepeat(withTiming(360, { duration: 26_000, easing: Easing.linear }), -1);
  }, [calm, turn]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  // #RRGGBBAA: el SVG lleva la transparencia aparte.
  const solid = color.slice(0, 7);
  const alpha = parseInt(color.slice(7), 16) / 255;
  return (
    <Animated.View style={[styles.rays, spin]} pointerEvents="none">
      <Svg width={RAYS_R * 2} height={RAYS_R * 2}>
        <Defs>
          <RadialGradient
            id="prize-rays"
            cx={RAYS_R}
            cy={RAYS_R}
            r={RAYS_R}
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0.25" stopColor={solid} stopOpacity={alpha} />
            <Stop offset="1" stopColor={solid} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Path d={WEDGES} fill="url(#prize-rays)" />
      </Svg>
    </Animated.View>
  );
}

/** Quedó puesto. */
export function PrizeUsed() {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  return (
    <View style={styles.used} accessibilityLiveRegion="polite">
      <Check color={colors.success} size={22} strokeWidth={3} />
      <Text variant="bodyStrong" color="success">
        {w.used}
      </Text>
    </View>
  );
}

const CIRCLE = 92;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    ready: { alignItems: 'center', gap: spacing.sm },
    action: { alignSelf: 'stretch', marginTop: spacing.xs },
    // Arriba a la derecha del cofre, que mide 168 dentro de una caja de 252.
    circle: {
      position: 'absolute',
      left: 156,
      top: -3,
      width: CIRCLE,
      height: CIRCLE,
      borderRadius: CIRCLE / 2,
      borderWidth: 3,
      borderColor: colors.gold,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    monthBox: { gap: spacing.md },
    month: { flexDirection: 'row', gap: spacing.sm },
    cell: {
      flex: 1,
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: 10,
      paddingHorizontal: 2,
      borderRadius: radii.lg,
      borderWidth: 2,
      borderColor: 'transparent',
      backgroundColor: colors.surfaceRaised,
    },
    cellNow: { borderColor: colors.gold, backgroundColor: colors.surfaceHighlight },
    cellPast: { opacity: 0.62 },
    cellArt: { height: 50, alignItems: 'center', justifyContent: 'center' },
    cellText: { alignSelf: 'stretch', fontSize: 14, lineHeight: 18 },
    scene: { width: 58, height: 44, borderRadius: 10 },
    art: { minHeight: 220, alignItems: 'center', justifyContent: 'center' },
    wide: { alignSelf: 'stretch' },
    rays: { position: 'absolute' },
    used: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      minHeight: 50,
    },
  }),
);
