import * as Haptics from 'expo-haptics';
import { BookOpen, CheckCircle2, Clock, Swords, Users } from 'lucide-react-native';
import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { friendChallengeById, type FriendMissionId } from '@shared/friendChallenges';

import {
  Avatar,
  Button,
  Card,
  MIN_TOUCH,
  PolyCoin,
  ProgressBar,
  Text,
  colors,
  gradients,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { FormMessage } from '@/features/auth/FormMessage';
import { useStrings } from '@/i18n';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { toUserMessage } from '@/lib/errors';

import { endsInLabel } from '../format';
import { useClaimFriendMission, useFriendDailyMissions, type FriendMissionState } from '../social';
import { friendMissionStrings, friendsStrings } from '../strings';
import { IconTile } from './IconTile';

const ICON_SIZE = 18;
/** Ícono de cada misión (se crea al dibujar: el color depende del tema). */
function missionIcon(id: string): ReactNode {
  const Icon = { play_3: Swords, review_20: BookOpen, friendly_1: Users }[id] ?? Swords;
  return <Icon color={colors.primarySoft} size={ICON_SIZE} />;
}

/** Misiones diarias de Amigos: progreso real, premio en Polys y qué amigos ya las completaron. */
export function DailyMissionsCard({ now }: { now: number }) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const missions = useFriendDailyMissions();
  const claim = useClaimFriendMission();
  /** Polys recién cobrados: se anuncian un momento en la tarjeta. */
  const [earned, setEarned] = useState<{ polys: number; at: number } | null>(null);
  useEffect(() => {
    if (!earned) return;
    const timer = setTimeout(() => setEarned(null), 2800);
    return () => clearTimeout(timer);
  }, [earned]);

  // Pasada la medianoche, las de ayer ya no valen: se vuelven a pedir.
  const stale = missions.data ? now >= missions.data.ends_at : false;
  const { refetch } = missions;
  useEffect(() => {
    if (stale) void refetch();
  }, [stale, refetch]);

  if (missions.isPending)
    return (
      <Card style={styles.center}>
        <ActivityIndicator color={colors.primaryBright} accessibilityLabel={t.loadingMissions} />
      </Card>
    );
  if (missions.isError || !missions.data)
    return (
      <Card style={styles.card}>
        <Text color="textMuted">{t.missionsError}</Text>
        <Button label={t.retry} variant="secondary" onPress={() => void missions.refetch()} />
      </Card>
    );

  return (
    <Card style={styles.card}>
      {missions.data.challenges.map((c, i) => (
        <Fragment key={c.id}>
          {i > 0 ? <View style={styles.divider} /> : null}
          <MissionRow
            mission={c}
            claiming={claim.isPending && claim.variables === c.id}
            onClaim={() =>
              claim.mutate(c.id, {
                onSuccess: (r) => {
                  if (r.polys <= 0) return;
                  setEarned({ polys: r.polys, at: Date.now() });
                  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                },
              })
            }
          />
        </Fragment>
      ))}
      {earned ? (
        <View key={earned.at} style={styles.earned} accessible accessibilityLiveRegion="polite">
          <PolyCoin size={18} />
          <Text variant="bodyStrong" color="gold">
            {t.claimedToast(earned.polys)}
          </Text>
        </View>
      ) : null}
      {claim.isError ? <FormMessage tone="error" message={toUserMessage(claim.error)} /> : null}
      <View style={styles.footer}>
        <Clock color={colors.textMuted} size={14} />
        <Text variant="caption">{t.newEveryDay(endsInLabel(missions.data.ends_at, now))}</Text>
      </View>
    </Card>
  );
}

function MissionRow({
  mission,
  claiming,
  onClaim,
}: {
  mission: FriendMissionState;
  claiming: boolean;
  onClaim: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const missionTexts = useStrings(friendMissionStrings);
  // Los textos de shared/ están en español (los replica la base): se muestran por id.
  const meta = friendChallengeById(mission.id)
    ? missionTexts[mission.id as FriendMissionId]
    : undefined;
  const done = mission.progress >= mission.target;
  const title = meta?.title ?? mission.id;
  const claimable = done && !mission.claimed;
  return (
    <View style={styles.row}>
      <IconTile size={36}>
        {mission.claimed ? (
          <CheckCircle2 color={colors.success} size={ICON_SIZE} />
        ) : (
          missionIcon(mission.id)
        )}
      </IconTile>
      <View style={styles.body}>
        <Text
          variant="bodyStrong"
          color={mission.claimed ? 'textMuted' : 'textStrong'}
          numberOfLines={1}
          style={styles.title}
          accessibilityHint={meta?.description}
        >
          {title}
        </Text>
        <View style={styles.progressRow}>
          <View style={styles.flex}>
            <ProgressBar
              value={mission.progress / mission.target}
              height={6}
              colors={done ? gradients.gold : undefined}
              accessibilityLabel={t.missionProgressA11y(title, mission.progress, mission.target)}
            />
          </View>
          <Text variant="caption" color={done ? 'gold' : 'textMuted'} style={styles.count}>
            {mission.progress}/{mission.target}
          </Text>
        </View>
        {mission.friends_done > 0 ? <FriendsDone mission={mission} /> : null}
      </View>
      <Reward mission={mission} claimable={claimable} claiming={claiming} onClaim={onClaim} />
    </View>
  );
}

/** Premio exacto de cada misión (+N Polys); lista para cobrar, se vuelve botón dorado «Reclamar». */
function Reward({
  mission,
  claimable,
  claiming,
  onClaim,
}: {
  mission: FriendMissionState;
  claimable: boolean;
  claiming: boolean;
  onClaim: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  // Pagan 10 / 10 / 15 (friend_daily_config); reward 0 sólo con una base sin la migración nueva.
  const paid = mission.reward > 0;
  if (claimable)
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={paid ? t.claimA11y(mission.reward) : t.markDoneA11y}
        accessibilityState={{ busy: claiming }}
        disabled={claiming}
        onPress={onClaim}
        hitSlop={6}
        style={({ pressed }) => [styles.reward, styles.claim, pressed && styles.pressed]}
      >
        {claiming ? (
          <ActivityIndicator color={colors.backgroundDeep} size="small" />
        ) : paid ? (
          <View style={styles.claimInner}>
            <Text variant="caption" style={styles.claimText}>
              {t.claimLabel}
            </Text>
            <View style={styles.amount}>
              <PolyCoin size={14} />
              <Text variant="caption" style={styles.claimText}>
                +{mission.reward}
              </Text>
            </View>
          </View>
        ) : (
          <CheckCircle2 color={colors.backgroundDeep} size={18} />
        )}
      </Pressable>
    );
  if (!paid)
    return mission.claimed ? (
      <View style={styles.reward} accessible accessibilityLabel={t.doneA11y}>
        <CheckCircle2 color={colors.success} size={18} />
      </View>
    ) : null;
  return (
    <View
      style={[styles.reward, mission.claimed && styles.rewardClaimed]}
      accessible
      accessibilityLabel={mission.claimed ? t.rewardClaimed : t.rewardA11y(mission.reward)}
    >
      {mission.claimed ? (
        <CheckCircle2 color={colors.success} size={14} />
      ) : (
        <PolyCoin size={14} />
      )}
      <Text variant="caption" color={mission.claimed ? 'textMuted' : 'gold'} style={styles.bold}>
        +{mission.reward}
      </Text>
    </View>
  );
}

function FriendsDone({ mission }: { mission: FriendMissionState }) {
  const styles = useStyles();
  const t = useStrings(friendsStrings);
  const [first] = mission.friends;
  const others = mission.friends_done - 1;
  return (
    <View style={styles.friends}>
      <View style={styles.stack}>
        {mission.friends.slice(0, 3).map((f, i) => (
          <View key={f.user_id} style={[styles.stackItem, i > 0 && styles.overlap]}>
            <Avatar avatarId={f.avatar_id} photoUrl={avatarPhotoUrl(f.avatar_path)} size={18} />
          </View>
        ))}
      </View>
      <Text variant="caption" numberOfLines={1} style={styles.flex}>
        {t.friendsDone(first?.username ?? '', first ? others : 0, mission.friends_done)}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    center: { alignItems: 'center' },
    card: {
      gap: spacing.md,
      paddingVertical: spacing.md,
      borderColor: 'rgba(167, 139, 250, 0.3)',
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    body: { flex: 1, gap: spacing.xs },
    title: { fontSize: 15, lineHeight: 20 },
    flex: { flex: 1 },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    count: { minWidth: 34, textAlign: 'right' },
    divider: { height: 1, backgroundColor: colors.border },
    footer: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    reward: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      minWidth: 52,
      justifyContent: 'center',
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceHighlight,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    rewardClaimed: { opacity: 0.6 },
    claim: {
      minHeight: MIN_TOUCH - 12,
      backgroundColor: colors.gold,
      borderColor: colors.goldStrong,
    },
    claimText: { color: colors.backgroundDeep, fontWeight: '800' },
    claimInner: { alignItems: 'center' },
    amount: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
    earned: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      backgroundColor: colors.surfaceHighlight,
    },
    bold: { fontWeight: '700' },
    pressed: { opacity: 0.75 },
    friends: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    stack: { flexDirection: 'row' },
    stackItem: { borderRadius: radii.pill, borderWidth: 2, borderColor: colors.surface },
    overlap: { marginLeft: -6 },
  }),
);
