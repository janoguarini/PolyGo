import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Check, ChevronDown, Lock, Sparkles, Trophy } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import {
  ACHIEVEMENT_FAMILIES,
  type AchievementCategory,
  type AchievementFamilyDef,
} from '@shared/achievements';

import {
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { FamilyBadge } from '@/features/profile/components/AchievementBadge';
import { usePublicProfile } from '@/features/profile/hooks';
import { achievementStrings } from '@/features/profile/strings';
import { useLocale, useStrings } from '@/i18n';
import { achievementsScreenStrings } from '@/i18n/screens/achievements';
import { playerAchievementsStrings } from '@/i18n/screens/player-achievements';

const CATEGORIES: readonly AchievementCategory[] = [
  'streak',
  'learning',
  'vocabulary',
  'competitive',
];
const DATE: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };

interface FamilyState {
  family: AchievementFamilyDef;
  level: number;
}

/**
 * Logros de otro jugador: todas las familias, las suyas encendidas. Tocar una despliega qué consiguió
 * nivel por nivel (con la fecha) y cuál es el próximo. Mismos datos que su perfil (get_public_profile).
 */
export default function PlayerAchievementsScreen() {
  const styles = useStyles();
  const t = useStrings(playerAchievementsStrings);
  const c = useStrings(achievementsScreenStrings);
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = usePublicProfile(id);
  const [open, setOpen] = useState<string | null>(null);
  const back = () => router.back();

  if (player.isPending) return <LoadingState />;
  if (player.isError) return <ErrorState onRetry={() => void player.refetch()} />;
  const p = player.data;
  if (!p || p.blocked || !p.is_public) {
    return (
      <Screen>
        <ScreenHeader title={p ? t.title(p.username) : ''} onBack={back} />
        <EmptyState
          icon={<Lock color={colors.textMuted} size={36} />}
          title={p?.blocked ? t.unavailable : t.privateProfile}
        />
      </Screen>
    );
  }

  const unlocked = new Map((p.achievements ?? []).map((a) => [a.id, a.unlocked_at]));
  const states: FamilyState[] = ACHIEVEMENT_FAMILIES.map((family) => ({
    family,
    level: family.tiers.filter((tier) => unlocked.has(tier.id)).length,
  }));
  const levels = states.reduce((n, s) => n + s.level, 0);
  const max = states.reduce((n, s) => n + s.family.tiers.length, 0);

  const toggle = (metric: string) => {
    void Haptics.selectionAsync();
    setOpen((o) => (o === metric ? null : metric));
  };

  return (
    <Screen
      edges={['top', 'bottom']}
      onRefresh={() => void player.refetch()}
      refreshing={player.isRefetching}
    >
      <ScreenHeader title={t.title(p.username)} onBack={back} />

      <LinearGradient
        colors={['#2A1B5E', '#171233']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.summary}
      >
        <View style={styles.trophy}>
          <Trophy color={colors.brandSolid} size={24} strokeWidth={2.4} />
        </View>
        <View style={styles.flex}>
          <Text variant="heading" color="gold">
            {t.summary(levels, max)}
          </Text>
          <View style={styles.track}>
            <LinearGradient
              colors={['#FDE68A', '#F5C542', '#F59E0B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.fill, { width: `${Math.max(3, max ? (levels / max) * 100 : 0)}%` }]}
            />
          </View>
          <Text variant="caption" color="textMuted">
            {t.hint}
          </Text>
        </View>
      </LinearGradient>

      {CATEGORIES.map((category) => {
        // Las que tiene primero (más alto el nivel, antes), después las bloqueadas.
        const items = states
          .filter((s) => s.family.category === category)
          .sort((a, b) => b.level - a.level);
        if (items.length === 0) return null;
        return (
          <View key={category} style={styles.category}>
            <Text variant="overline" color="textStrong" style={styles.overline}>
              {c.categories[category].toUpperCase()}
            </Text>
            {items.map((s) => (
              <FamilyCard
                key={s.family.metric}
                state={s}
                unlocked={unlocked}
                open={open === s.family.metric}
                onPress={() => toggle(s.family.metric)}
              />
            ))}
          </View>
        );
      })}
    </Screen>
  );
}

function FamilyCard({
  state,
  unlocked,
  open,
  onPress,
}: {
  state: FamilyState;
  unlocked: ReadonlyMap<string, string>;
  open: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(playerAchievementsStrings);
  const a = useStrings(achievementStrings);
  const locale = useLocale();
  const { family, level } = state;
  const max = family.tiers.length;
  const earned = family.tiers.slice(0, level);
  const next = family.tiers[level];
  const title = a.familyTitle(family);
  const [light, dark] = family.colors;
  const date = (iso: string | undefined) =>
    iso ? t.on(new Intl.DateTimeFormat(locale, DATE).format(new Date(iso))) : '';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      accessibilityLabel={a.familyA11y(title, level, max)}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        level > 0 && { borderColor: `${light}88` },
        open && { borderColor: light },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.badge, level === 0 && styles.dim]}>
          {level > 0 ? <View style={[styles.halo, { backgroundColor: light }]} /> : null}
          <FamilyBadge family={family} level={level} size={56} />
        </View>
        <View style={styles.flex}>
          <Text variant="bodyStrong" color={level > 0 ? 'textStrong' : 'textMuted'}>
            {title}
          </Text>
          <Text variant="caption" style={level > 0 ? { color: light } : undefined}>
            {level > 0 ? t.levelOf(level, max) : t.locked}
          </Text>
          <View style={styles.pips}>
            {family.tiers.map((tier, i) => (
              <View
                key={tier.id}
                style={[styles.pip, i < level && { backgroundColor: light, borderColor: dark }]}
              />
            ))}
          </View>
        </View>
        <ChevronDown
          color={colors.textMuted}
          size={20}
          style={open ? styles.chevronOpen : undefined}
        />
      </View>

      {open ? (
        <Animated.View entering={FadeInDown.duration(200)} style={styles.detail}>
          {earned.length > 0 ? (
            <Text variant="overline" style={{ color: light }}>
              {t.achieved}
            </Text>
          ) : (
            <Text variant="caption" color="textMuted">
              {t.notYet}
            </Text>
          )}
          {earned.map((tier, i) => (
            <View key={tier.id} style={styles.tier}>
              <View style={[styles.check, { backgroundColor: light }]}>
                <Check color={dark} size={14} strokeWidth={3.5} />
              </View>
              <View style={styles.flex}>
                <Text variant="body" color="textStrong">
                  {a.tierDescription(family, tier)}
                </Text>
                <Text variant="caption" color="textMuted">
                  {a.ribbon(i + 1)} {date(unlocked.get(tier.id))}
                </Text>
              </View>
            </View>
          ))}
          {next ? (
            <>
              <Text variant="overline" color="textMuted" style={styles.nextLabel}>
                {t.next}
              </Text>
              <View style={styles.tier}>
                <View style={[styles.check, styles.lockedCheck]}>
                  <Lock color={colors.textSubtle} size={13} />
                </View>
                <Text variant="body" color="textMuted" style={styles.flex}>
                  {a.tierDescription(family, next)}
                </Text>
              </View>
            </>
          ) : (
            <View style={styles.maxed}>
              <Sparkles color={colors.gold} size={16} />
              <Text variant="bodyStrong" color="gold">
                {t.maxed}
              </Text>
            </View>
          )}
        </Animated.View>
      ) : null}
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1, gap: 2 },
    summary: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: 'rgba(245, 197, 66, 0.6)',
    },
    trophy: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.gold,
    },
    track: {
      height: 8,
      borderRadius: 4,
      marginVertical: spacing.xs,
      backgroundColor: 'rgba(0,0,0,0.35)',
      overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: 4 },
    category: { gap: spacing.sm },
    overline: { letterSpacing: 2 },
    card: {
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    pressed: { opacity: 0.85 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    badge: { width: 64, height: 70, alignItems: 'center', justifyContent: 'center' },
    halo: { position: 'absolute', width: 60, height: 60, borderRadius: 30, opacity: 0.25 },
    dim: { opacity: 0.55 },
    pips: { flexDirection: 'row', gap: 4, marginTop: 4, flexWrap: 'wrap' },
    pip: {
      width: 14,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    chevronOpen: { transform: [{ rotate: '180deg' }] },
    detail: {
      gap: spacing.sm,
      paddingTop: spacing.sm,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    tier: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    check: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lockedCheck: { backgroundColor: colors.inset, borderWidth: 1, borderColor: colors.border },
    nextLabel: { marginTop: spacing.xs },
    maxed: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  }),
);
