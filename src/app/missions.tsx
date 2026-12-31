import { router } from 'expo-router';
import {
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  Layers,
  RotateCcw,
  Sparkles,
  Swords,
  Target,
  Trophy,
} from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { missionDestination, type MissionId } from '@shared/missions';
import { POLYS } from '@shared/polys';
import type { MissionMetric } from '@shared/polysDaily';

import {
  calmEnter,
  Card,
  ErrorState,
  LoadingState,
  PolyCoin,
  ProgressBar,
  Screen,
  ScreenHeader,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { DailyRewardCard } from '@/features/missions/DailyRewardCard';
import { isMissionV2, useDailyMissions, type DailyMission } from '@/features/missions/api';
import { missionStrings } from '@/features/missions/strings';
import { DailyEarningsCard } from '@/features/polys/DailyEarningsCard';
import { openPractice } from '@/features/learning/nextLesson';
import { FreezeCard } from '@/features/polys/StreakCards';
import type { MissionV2 } from '@/features/polys/daily';
import { useStrings } from '@/i18n';
import { missionsScreenStrings } from '@/i18n/screens/missions';

const ICONS: Record<MissionId | MissionMetric, typeof Target> = {
  lessons: BookOpen,
  minutes: Clock,
  correct: Target,
  perfect: Sparkles,
  review: RotateCcw,
  ranked_play: Swords,
  ranked_win: Trophy,
};

/** A dónde ir para avanzar en una meta. */
const goTo = (metric: MissionId | MissionMetric) => {
  if (metric === 'review') openPractice();
  else router.navigate(missionDestination(metric) === 'ranked' ? '/ranked' : '/');
};

/**
 * Misiones del día: 3 metas que se renuevan a medianoche. Cada una da Polys y las 3 juntas abren
 * el cofre del día. Con la economía v2: aprender, competir y una combinada, y arriba lo ganado hoy
 * en cada categoría. Acá también se compra el protector de racha.
 */
export default function MissionsScreen() {
  const styles = useStyles();
  const t = useStrings(missionsScreenStrings);
  const missions = useDailyMissions();

  if (missions.isPending) return <LoadingState label={t.loading} />;
  if (missions.isError || !missions.data) {
    return <ErrorState onRetry={() => void missions.refetch()} />;
  }
  const { missions: list, freezes, max_freezes } = missions.data;

  return (
    <Screen
      edges={['top', 'bottom']}
      onRefresh={() => void missions.refetch()}
      refreshing={missions.isRefetching}
    >
      <ScreenHeader title={t.title} onBack={() => router.back()} />

      <DailyEarningsCard />

      <DailyRewardCard missions={missions.data} />

      <Text variant="overline" color="textStrong">
        {t.today}
      </Text>
      <View style={styles.list}>
        {list.map((m, i) => (
          <Animated.View key={m.id} entering={calmEnter(80 * i)}>
            {isMissionV2(m) ? <MissionV2Row mission={m} /> : <MissionRow mission={m} />}
          </Animated.View>
        ))}
      </View>

      <Text variant="caption" align="center">
        {t.resetHint}
      </Text>

      <FreezeCard freezes={freezes} max={max_freezes} />
    </Screen>
  );
}

function Reward({ polys, done }: { polys: number; done: boolean }) {
  const styles = useStyles();
  return (
    <View style={styles.missionReward} accessible={false}>
      <PolyCoin size={16} />
      <Text variant="caption" color={done ? 'success' : 'gold'}>
        +{polys}
      </Text>
    </View>
  );
}

function MissionIcon({ icon: Icon, done }: { icon: typeof Target; done: boolean }) {
  const styles = useStyles();
  return (
    <View style={[styles.missionIcon, done && styles.missionIconDone]}>
      {done ? (
        <Check color={colors.onPrimary} size={22} strokeWidth={3} />
      ) : (
        <Icon color={colors.primaryBright} size={22} />
      )}
    </View>
  );
}

function Progress({ value, target, done }: { value: number; target: number; done: boolean }) {
  const styles = useStyles();
  return (
    <View style={styles.progressRow}>
      <View style={styles.flex}>
        <ProgressBar
          value={target ? value / target : 0}
          height={8}
          colors={done ? [colors.success, colors.successStrong] : undefined}
        />
      </View>
      <Text variant="caption" color={done ? 'success' : 'text'}>
        {value}/{target}
      </Text>
    </View>
  );
}

function MissionRow({ mission }: { mission: DailyMission }) {
  const styles = useStyles();
  const t = useStrings(missionsScreenStrings);
  const m = useStrings(missionStrings);
  const title = m.title(mission.id, mission.target);
  return (
    <Card
      onPress={mission.done ? undefined : () => goTo(mission.id)}
      style={[styles.mission, mission.done && styles.missionDone]}
      accessibilityLabel={t.missionA11y(
        title,
        mission.progress,
        mission.target,
        mission.done,
        POLYS.mission,
      )}
    >
      <MissionIcon icon={ICONS[mission.id]} done={mission.done} />
      <View style={styles.missionBody}>
        <Text variant="bodyStrong" color={mission.done ? 'textMuted' : 'textStrong'}>
          {title}
        </Text>
        <Progress value={mission.progress} target={mission.target} done={mission.done} />
      </View>
      <Reward polys={POLYS.mission} done={mission.done} />
      {mission.done ? null : <ChevronRight color={colors.textMuted} size={20} />}
    </Card>
  );
}

/** Misión v2: una meta (aprender, competir) o varias (combinada), cada una con su progreso. */
function MissionV2Row({ mission }: { mission: MissionV2 }) {
  const styles = useStyles();
  const t = useStrings(missionsScreenStrings);
  const m = useStrings(missionStrings);
  const combo = mission.goals.length > 1;
  const title = combo ? m.slot.combo : m.goal(mission.goals[0]!.metric, mission.goals[0]!.target);
  const pending = mission.goals.find((g) => g.progress < g.target);
  const a11yTitle = combo
    ? `${title}: ${mission.goals.map((g) => m.goal(g.metric, g.target)).join(', ')}`
    : title;
  return (
    <Card
      onPress={pending ? () => goTo(pending.metric) : undefined}
      style={[styles.mission, mission.done && styles.missionDone, combo && styles.combo]}
      accessibilityLabel={t.missionA11y(
        a11yTitle,
        mission.progress,
        mission.target,
        mission.done,
        mission.reward,
      )}
    >
      <MissionIcon icon={combo ? Layers : ICONS[mission.goals[0]!.metric]} done={mission.done} />
      <View style={styles.missionBody}>
        <Text variant="bodyStrong" color={mission.done ? 'textMuted' : 'textStrong'}>
          {title}
        </Text>
        {combo ? (
          mission.goals.map((g) => (
            <View key={g.metric} style={styles.goal}>
              <Text variant="caption" color={g.progress >= g.target ? 'success' : 'text'}>
                {m.goal(g.metric, g.target)}
              </Text>
              <Progress value={g.progress} target={g.target} done={g.progress >= g.target} />
            </View>
          ))
        ) : (
          <Progress value={mission.progress} target={mission.target} done={mission.done} />
        )}
      </View>
      <Reward polys={mission.reward} done={mission.done} />
      {mission.done ? null : <ChevronRight color={colors.textMuted} size={20} />}
    </Card>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    missionReward: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
    list: { gap: spacing.md },
    mission: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    missionDone: { opacity: 0.85 },
    combo: { borderWidth: 1.5, borderColor: colors.goldStrong },
    missionIcon: {
      width: 44,
      height: 44,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
    },
    missionIconDone: { backgroundColor: colors.successDeep },
    missionBody: { flex: 1, gap: spacing.sm },
    goal: { gap: spacing.xxs },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  }),
);
