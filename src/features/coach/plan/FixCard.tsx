import { router } from 'expo-router';
import { Check } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BrandCard, Button, calmEnter, Text, colors, spacing } from '@/design-system';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { trackCoach, useSeen } from './events';
import { useBattleFix } from './fix';

/** En el resultado de la partida: un error para arreglar ahí mismo, siempre gratis. */
export function FixCard({ battleId }: { battleId: string }) {
  const t = useStrings(coachMomentsStrings);
  const fix = useBattleFix(battleId).data;
  useSeen('ranked_fix_shown', fix?.phase === 'fix' ? {} : null);
  if (!fix || fix.phase === 'none') return null;
  if (fix.phase === 'fixed') {
    return (
      <View style={styles.fixed}>
        <Check color={colors.success} size={20} strokeWidth={3} />
        <Text variant="bodyStrong" color="success">
          {t.fixed}.
        </Text>
        <Text color="text" style={styles.shrink}>
          {t.fixedNext}
        </Text>
      </View>
    );
  }
  const item = Object.values(fix.items)[0];
  return (
    <Animated.View entering={calmEnter()}>
      <BrandCard highlight contentStyle={styles.card}>
        <Text variant="heading" color="textStrong" accessibilityRole="header">
          {t.fixTitle}
        </Text>
        <Text color="text">{item?.given ? t.fixPut(item.given) : item?.prompt}</Text>
        <Button
          label={t.fixCta}
          onPress={() => {
            trackCoach('ranked_fix_started');
            router.push({ pathname: '/coach-fix', params: { battleId } });
          }}
        />
      </BrandCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md, padding: spacing.lg },
  fixed: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  shrink: { flexShrink: 1 },
});
