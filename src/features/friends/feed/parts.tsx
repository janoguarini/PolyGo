import {
  BookOpen,
  Check,
  Heart,
  Medal,
  PartyPopper,
  Swords,
  TrendingUp,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from 'react-native';

import {
  RankEmblemForRating,
  Text,
  colors,
  palette,
  radii,
  spacing,
  themedStyles,
  useTheme,
} from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';

import type { FeedKind } from './feed';

const FLAME: ImageSourcePropType = require('../../../../assets/streak/flame-3d.webp');
const ARMS: ImageSourcePropType = require('../../../../assets/friends/st-arms.webp');
const VICTORY: ImageSourcePropType = require('../../../../assets/friends/st-victory.webp');
export const WAVE: ImageSourcePropType = require('../../../../assets/friends/st-wave.webp');

const STICKERS: Record<FeedKind, ImageSourcePropType> = {
  streak: ARMS,
  achievement: ARMS,
  rank_up: VICTORY,
  wins_week: VICTORY,
  lessons_week: WAVE,
};

/** Teléfonos angostos: letra, botón y cara apenas más chicos. */
export function useFeedSize() {
  const { width } = useWindowDimensions();
  return { narrow: width < 374, tiny: width < 350 };
}

const ICON = 16;
/** Ícono de cada logro. `rating`: para el escudo del rango al que subió. */
export function KindIcon({ kind, rating }: { kind: FeedKind; rating?: number | null }) {
  useTheme();
  switch (kind) {
    case 'streak':
      return <AppImage source={FLAME} style={base.icon} resizeMode="contain" />;
    case 'rank_up':
      return rating == null ? (
        <TrendingUp color={colors.gold} size={ICON} />
      ) : (
        <RankEmblemForRating rating={rating} size={ICON} />
      );
    case 'achievement':
      return <Medal color={colors.gold} size={ICON} />;
    case 'wins_week':
      return <Swords color={colors.primarySoft} size={ICON} />;
    case 'lessons_week':
      return <BookOpen color={colors.info} size={ICON} />;
  }
}

/** Botón de 36 con 48 de toque: con borde violeta (Felicitar) o dorado lleno (Gracias, Invitar). */
export function FeedButton({
  label,
  accessibilityLabel,
  onPress,
  gold = false,
}: {
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
  gold?: boolean;
}) {
  const styles = useStyles();
  const { narrow, tiny } = useFeedSize();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.button,
        narrow && styles.buttonNarrow,
        tiny && styles.buttonTiny,
        gold && styles.buttonGold,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text
        variant="bodyStrong"
        color="textStrong"
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        style={[styles.buttonText, narrow && styles.buttonTextNarrow, gold && styles.onGold]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

/** Poly con tilde; con corazón si te dieron las gracias. */
export function CheerSticker({
  kind,
  thanked,
  label,
}: {
  kind: FeedKind;
  thanked: boolean;
  label: string;
}) {
  return (
    <Stamp label={label} badge={thanked ? 'heart' : 'check'}>
      <AppImage source={STICKERS[kind]} style={base.sticker} resizeMode="contain" />
    </Stamp>
  );
}

/** El corazón de «Diste las gracias». */
export function ThankedHeart({ label }: { label: string }) {
  return (
    <Stamp label={label} badge="check">
      <Heart color="#FF6FAE" fill="#FF6FAE" size={30} />
    </Stamp>
  );
}

function Stamp({
  label,
  badge,
  children,
}: {
  label: string;
  badge: 'check' | 'heart';
  children: ReactNode;
}) {
  const styles = useStyles();
  return (
    <View style={base.stamp} accessible accessibilityRole="image" accessibilityLabel={label}>
      {children}
      <View
        style={[styles.badge, badge === 'heart' && styles.badgeHeart]}
        testID={`badge-${badge}`}
      >
        {badge === 'heart' ? (
          <Heart color={palette.white} fill={palette.white} size={10} />
        ) : (
          <Check color="#06281C" size={11} strokeWidth={4} />
        )}
      </View>
    </View>
  );
}

export function FeedTitle({ children }: { children: string }) {
  const styles = useStyles();
  return (
    <View style={styles.title}>
      <PartyPopper color={colors.primarySoft} size={20} />
      <Text
        variant="overline"
        color="textStrong"
        style={styles.titleText}
        accessibilityRole="header"
      >
        {children}
      </Text>
    </View>
  );
}

/** El renglón de abajo: ícono y texto corto, que se corta con puntos suspensivos. */
export function FeedLine({ icon, children }: { icon?: ReactNode; children: string }) {
  const styles = useStyles();
  const { narrow } = useFeedSize();
  return (
    <View style={styles.line}>
      {icon ? <View style={base.fixed}>{icon}</View> : null}
      <Text numberOfLines={1} style={[styles.lineText, narrow && styles.lineTextNarrow]}>
        {children}
      </Text>
    </View>
  );
}

const base = StyleSheet.create({
  icon: { width: ICON, height: ICON },
  fixed: { flexShrink: 0 },
  sticker: { width: 46, height: 46 },
  stamp: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
});

export const useStyles = themedStyles(() =>
  StyleSheet.create({
    section: { gap: spacing.md },
    box: {
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      paddingVertical: spacing.xs,
      paddingHorizontal: 14,
    },
    line1: { flexDirection: 'row', alignItems: 'baseline', gap: 7 },
    name: { fontSize: 16, lineHeight: 21, flexShrink: 1 },
    when: { flexShrink: 0 },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      minHeight: 60,
    },
    divided: { borderTopWidth: 1, borderTopColor: colors.border },
    who: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      alignSelf: 'stretch',
      paddingVertical: spacing.xs,
    },
    whoTiny: { gap: 9 },
    pressed: { opacity: 0.6 },
    text: { flex: 1 },
    line: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    lineText: {
      flexShrink: 1,
      fontSize: 14,
      lineHeight: 19,
      fontWeight: '500',
      color: colors.text,
      opacity: 0.88,
    },
    lineTextNarrow: { fontSize: 13 },
    error: { paddingBottom: spacing.sm },
    title: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    titleText: { flexShrink: 1, fontSize: 13, lineHeight: 18, letterSpacing: 1.2 },
    button: {
      minHeight: 36,
      paddingHorizontal: 14,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      borderColor: colors.primaryBright,
      backgroundColor: 'rgba(124, 58, 237, 0.14)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonNarrow: { paddingHorizontal: 12 },
    buttonTiny: { paddingHorizontal: 10 },
    buttonGold: { borderColor: palette.gold400, backgroundColor: palette.gold400 },
    buttonPressed: { transform: [{ scale: 0.93 }] },
    buttonText: { fontSize: 15, lineHeight: 20 },
    buttonTextNarrow: { fontSize: 14 },
    onGold: { color: '#241500', fontWeight: '700' },
    badge: {
      position: 'absolute',
      right: -3,
      bottom: 0,
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 2,
      borderColor: colors.surface,
      backgroundColor: palette.green400,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badgeHeart: { backgroundColor: '#FF4F9A' },
    all: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      minHeight: 46,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    allText: { fontSize: 15 },
    up: { transform: [{ rotate: '180deg' }] },
  }),
);
