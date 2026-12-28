import { Check, Lock } from 'lucide-react-native';
import { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { MAX_REWARD_LEVEL } from '@shared/levelRewards';

import { ProgressBar, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { usePlus } from '@/features/plus/api';
import { useStrings } from '@/i18n';

import type { XpState } from './api';
import { LevelBadge } from './LevelBadge';
import { XP_BAR_COLORS } from './LevelProgress';
import { levelPrizes, useLevelRewards, type Prize } from './levelRewards';
import { roadStrings } from './roadStrings';
import { xpStrings } from './strings';
import { PrizeIcon, usePrizeText } from './usePrizeText';

const ROW = 66;
const BIG_ROW = 96;
const GAP = 10;
/** Del 2 al 100: todo el camino. */
const LEVELS = Array.from({ length: MAX_REWARD_LEVEL - 1 }, (_, i) => i + 2);

const rowHeight = (level: number) => (level % 10 === 0 ? BIG_ROW : ROW) + GAP;
const OFFSETS = LEVELS.reduce<number[]>((acc, level, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1]! + rowHeight(level - 1));
  return acc;
}, []);
export const roadLayout = (index: number) => ({
  index,
  length: rowHeight(LEVELS[index]!),
  offset: OFFSETS[index]!,
});

/**
 * «Tu camino»: tu nivel y la barra hasta el próximo, y debajo todos los niveles hasta el 100 con lo que
 * da cada uno. Se abre parado en tu nivel, con los dos anteriores a la vista.
 */
export function LevelRoad({ xp }: { xp: XpState }) {
  const styles = useStyles();
  const r = useStrings(roadStrings);
  const t = useStrings(xpStrings);
  const text = usePrizeText();
  const { available, legacyLevel } = useLevelRewards();
  const plus = usePlus() === true;
  const level = xp.level;
  const maxed = xp.need === 0;

  const renderItem = useCallback(
    ({ item }: { item: number }) => {
      const prizes = levelPrizes(item, { rewards: available, plus });
      const done = item <= level;
      const next = item === level + 1;
      const big = item % 10 === 0;
      const paid = done && item > legacyLevel;
      const [first, ...rest] = headline(prizes);
      const state = done
        ? paid && available
          ? r.claimed
          : r.reached
        : next
          ? available
            ? r.nextReward
            : r.nextLevel
          : t.level(item);
      return (
        <View
          accessible
          accessibilityLabel={[t.level(item), ...prizes.map(text), state].join('. ')}
          style={[
            styles.row,
            { height: big ? BIG_ROW : ROW },
            big && styles.rowBig,
            next && styles.rowNext,
          ]}
        >
          <LevelBadge level={item} size={big ? 54 : 40} />
          <View style={styles.flex}>
            <Text
              variant={big ? 'heading' : 'bodyStrong'}
              color="textStrong"
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {first ? text(first) : t.level(item)}
            </Text>
            <Text variant="caption" color={next ? 'gold' : 'text'} numberOfLines={big ? 2 : 1}>
              {rest.length && (big || !done)
                ? [...(next ? [state] : []), ...rest.map(text)].join(' · ')
                : state}
            </Text>
          </View>
          {done ? (
            <Check color={colors.success} size={22} strokeWidth={3} />
          ) : first ? (
            <PrizeIcon prize={first} size={24} />
          ) : (
            <Lock color={colors.textMuted} size={18} />
          )}
        </View>
      );
    },
    [available, legacyLevel, level, plus, r, styles, t, text],
  );

  return (
    <View style={styles.wrap}>
      <View
        style={styles.progress}
        accessible
        accessibilityLabel={
          maxed ? t.levelMaxA11y(level) : t.levelA11y(level, xp.into, xp.need, xp.remaining)
        }
      >
        <LevelBadge level={level} size={42} />
        <View style={styles.flex}>
          <ProgressBar value={maxed ? 1 : xp.into / xp.need} height={14} colors={XP_BAR_COLORS} />
          {maxed ? null : (
            <Text variant="caption" color="text" align="center" style={styles.missing}>
              {t.rewardMissing(`${xp.remaining} XP`)}
            </Text>
          )}
        </View>
        {maxed ? null : <LevelBadge level={level + 1} size={42} locked />}
      </View>
      <FlatList
        data={LEVELS}
        keyExtractor={String}
        renderItem={renderItem}
        getItemLayout={(_, index) => roadLayout(index)}
        // Dos niveles antes del tuyo (LEVELS empieza en el 2).
        initialScrollIndex={Math.max(0, Math.min(level, MAX_REWARD_LEVEL) - 4)}
        initialNumToRender={9}
        windowSize={7}
        showsVerticalScrollIndicator={false}
        style={styles.flex}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

/** Lo primero de la fila: el rombo nuevo con alas o corona; si sólo cambia de color, el marco. */
function headline(prizes: Prize[]): Prize[] {
  const badge = prizes.find((p) => p.kind === 'badge');
  const item = prizes.find((p) => p.kind === 'item');
  if (badge?.kind === 'badge' && badge.feature === 'color' && item) {
    return [item, ...prizes.filter((p) => p !== item && p !== badge)];
  }
  return prizes;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { flex: 1, gap: spacing.md },
    flex: { flex: 1 },
    progress: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    missing: { position: 'absolute', top: 18, left: 0, right: 0, fontVariant: ['tabular-nums'] },
    list: { paddingBottom: spacing.xl },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      marginBottom: GAP,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    rowBig: { gap: spacing.lg, backgroundColor: '#2A1766', borderColor: colors.goldStrong },
    rowNext: { borderColor: colors.gold },
  }),
);
