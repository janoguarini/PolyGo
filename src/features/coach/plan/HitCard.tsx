import { useQuery } from '@tanstack/react-query';
import { Check } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { CoachState } from '@shared/coachPlan';

import { Card, calmEnter, Text, colors, spacing } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { userTimeZone } from '@/features/learning/api';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';
import { requireSupabase } from '@/lib/supabase';

import { useCoachOn } from './api';
import { trackCoach } from './events';

interface BattleHit {
  text: string;
  state: CoachState;
  origin: string;
  opponent: string | null;
  lesson_title: string | null;
}

async function fetchBattleHit(battleId: string): Promise<BattleHit | null> {
  const { data, error } = await requireSupabase().rpc(
    'coach_battle_hit' as never,
    {
      p_battle_id: battleId,
      p_time_zone: userTimeZone(),
    } as never,
  );
  if (error) throw error;
  return data as BattleHit | null;
}

/** Lo que antes fallaba y en esta partida le salió. El servidor lo guarda sin demorar el resultado. */
function useBattleHit(battleId: string) {
  const userId = useAuth().session?.user.id;
  const on = useCoachOn();
  return useQuery({
    queryKey: ['coach-hit', userId ?? 'anonymous', battleId],
    queryFn: () => fetchBattleHit(battleId),
    enabled: Boolean(userId && on?.supported),
    staleTime: Infinity,
    retry: 1,
    // Puede llegar un instante después que el resultado: se pregunta una vez más.
    refetchInterval: (q) => (q.state.data === null && q.state.dataUpdateCount < 2 ? 2500 : false),
  });
}

export function HitCard({ battleId }: { battleId: string }) {
  const t = useStrings(coachMomentsStrings);
  const hit = useBattleHit(battleId).data;
  const mastered = hit?.state === 2;
  const sent = useRef(false);
  useEffect(() => {
    if (!mastered || sent.current) return;
    sent.current = true;
    trackCoach('item_mastered', { origin: 'ranked' });
  }, [mastered]);
  if (!hit) return null;
  return (
    <Animated.View entering={calmEnter()}>
      <Card style={styles.card}>
        <View style={styles.title}>
          <Check color={colors.success} size={20} strokeWidth={3} />
          <Text variant="bodyStrong" color="success" style={styles.shrink}>
            {mastered ? `${t.hitTitle} · ${t.hitMastered}` : t.hitTitle}
          </Text>
        </View>
        <Text variant="heading" color="textStrong">
          {hit.text}
        </Text>
        <Text color="textMuted">
          {t.hitBefore(
            hit.origin === 'ranked' ? hit.opponent : null,
            hit.origin === 'lesson' ? hit.lesson_title : null,
          )}
        </Text>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  title: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  shrink: { flexShrink: 1 },
});
