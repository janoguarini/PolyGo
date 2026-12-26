import { StyleSheet, View } from 'react-native';

import { cosmeticById } from '@shared/cosmetics';
import { WELCOME_REWARDS } from '@shared/welcomeRewards';

import { Button, Text, spacing } from '@/design-system';
import { useLocale, useStrings } from '@/i18n';
import { welcomeRewardsStrings } from '@/i18n/screens/welcome-rewards';

import { isSamePhoneDay } from './nextClaim';

/**
 * Prueba «premio-manana», grupo B: después de cobrar, qué viene, desde qué hora se puede cobrar (en la
 * hora del teléfono) y cuánto falta para el próximo premio grande.
 */
export function NextReward({
  claimedDay,
  claimedAt,
  availableAt,
  onDone,
}: {
  claimedDay: number;
  claimedAt: number;
  availableAt: number;
  onDone: () => void;
}) {
  const t = useStrings(welcomeRewardsStrings);
  const locale = useLocale();
  const next = WELCOME_REWARDS.find((r) => r.day === claimedDay + 1);
  if (!next) return null;
  const itemName = (id: string) => {
    const item = cosmeticById(id);
    return item?.kind === 'frame' ? t.frameName(item.name) : t.skinName(item?.name ?? '');
  };
  const goal = WELCOME_REWARDS.find((r) => r.kind === 'item' && r.day > claimedDay);
  const left = goal ? goal.day - claimedDay : 0;
  const time = new Date(availableAt).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
  return (
    <View style={styles.box}>
      <Text variant="bodyStrong" color="textStrong" align="center">
        {t.nextReward(next.kind === 'item' ? itemName(next.item) : t.polys(next.polys))}
      </Text>
      <Text align="center">
        {isSamePhoneDay(availableAt, claimedAt) ? t.nextToday(time) : t.nextTomorrow(time)}
      </Text>
      {goal?.kind === 'item' && left > 1 ? (
        <Text variant="caption" color="gold" align="center">
          {t.goalLeft(left, itemName(goal.item))}
        </Text>
      ) : null}
      <Button label={t.done} size="lg" onPress={onDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.xs },
});
