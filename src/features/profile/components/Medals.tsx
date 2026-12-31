import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import {
  BrandCard,
  ErrorState,
  ProgressBar,
  Text,
  colors,
  gradients,
  spacing,
  themedStyles,
} from '@/design-system';
import { PolyAmount } from '@/features/polys/PolyAmount';
import { useStrings } from '@/i18n';

import type { PublicProfile } from '../api';
import {
  earnedCount,
  myMedals,
  nearestMedal,
  nearness,
  theirMedals,
  topMedals,
  type Medal,
  type MyMedal,
} from '../families';
import { useMyAchievements } from '../hooks';
import { useMedalText } from '../medalText';
import { medalStrings } from '../medalStrings';
import { achievementStrings } from '../strings';
import { FamilyBadge } from './AchievementBadge';
import { MedalSheet } from './MedalSheet';
import { SectionTitle } from './ProfileSections';

const SHOWN = 4;
const MEDAL = 74;
const GAP = spacing.xs;

/** Pantallas chicas o letra grande: dos columnas en vez de tres o cuatro. */
export function useFewColumns() {
  const { width, fontScale } = useWindowDimensions();
  return width < 360 || fontScale > 1.3;
}

/** Logros propios: el que tengo más cerca y mis cuatro medallas de nivel más alto. */
export function MyAchievementsCard() {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const a = useStrings(achievementStrings);
  const achievements = useMyAchievements();
  const [open, setOpen] = useState<MyMedal | null>(null);
  const medals = achievements.data ? myMedals(achievements.data) : null;
  const nearest = medals ? nearestMedal(medals) : null;
  return (
    <BrandCard>
      <SectionTitle
        title={t.title}
        note={medals ? t.count(earnedCount(medals), medals.length) : undefined}
        action={{ label: a.seeAll, onPress: () => router.push('/achievements') }}
      />
      <Text variant="caption" style={styles.scope}>
        {t.allMine}
      </Text>
      {achievements.isError && !medals ? (
        <ErrorState message={a.loadError} onRetry={() => void achievements.refetch()} />
      ) : (
        <>
          {!medals ? (
            <View style={styles.nearestSlot} />
          ) : nearest ? (
            <NearestCard medal={nearest} onPress={() => setOpen(nearest)} />
          ) : null}
          {medals ? (
            <MedalRow medals={topMedals(medals, SHOWN)} onPress={setOpen} />
          ) : (
            <View style={styles.medalsSlot} />
          )}
        </>
      )}
      <MedalSheet medal={open} onClose={() => setOpen(null)} />
    </BrandCard>
  );
}

/** Logros de otro jugador: cuántos tiene y sus cuatro medallas de nivel más alto. */
export function TheirAchievementsCard({ player }: { player: PublicProfile }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const a = useStrings(achievementStrings);
  const [open, setOpen] = useState<Medal | null>(null);
  const medals = theirMedals(player.achievements ?? []);
  return (
    <BrandCard>
      <SectionTitle
        title={t.title}
        note={t.count(earnedCount(medals), medals.length)}
        action={{
          label: a.seeAll,
          onPress: () =>
            router.push({ pathname: '/player-achievements/[id]', params: { id: player.id } }),
        }}
      />
      <Text variant="caption" style={styles.scope}>
        {t.allTheirs}
      </Text>
      <MedalRow medals={topMedals(medals, SHOWN)} onPress={setOpen} />
      <MedalSheet medal={open} onClose={() => setOpen(null)} theirs />
    </BrandCard>
  );
}

/** «Te falta 1 para 15 lecciones perfectas», con la barra y lo que paga. */
function NearestCard({ medal, onPress }: { medal: MyMedal; onPress: () => void }) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const goal = medal.next!.threshold;
  const left = goal - medal.value;
  // Sin empezar, cómo se consigue: «te falta 1 para 1 lección» no dice nada.
  const missing =
    medal.value === 0
      ? t.how[medal.family.metric]
      : t.missing(left, text.number(left), text.amount(medal.family, goal));
  const polys = text.reward(medal);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${text.title(medal.family)}. ${missing}.${polys ? ` +${polys} Polys` : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.nearest, pressed && styles.pressed]}
    >
      <FamilyBadge family={medal.family} level={medal.level} size={60} />
      <View style={styles.nearestBody}>
        <View style={styles.nearestTop}>
          <Text
            variant="bodyStrong"
            color="textStrong"
            numberOfLines={1}
            adjustsFontSizeToFit
            style={styles.flex}
          >
            {text.title(medal.family)}
          </Text>
          {polys ? <PolyAmount amount={polys} /> : null}
        </View>
        <Text style={styles.missing}>{missing}</Text>
        <ProgressBar value={nearness(medal)} colors={gradients.gold} />
      </View>
    </Pressable>
  );
}

function MedalRow<T extends Medal>({
  medals,
  onPress,
}: {
  medals: readonly T[];
  onPress: (medal: T) => void;
}) {
  const styles = useStyles();
  const text = useMedalText();
  const few = useFewColumns();
  const [width, setWidth] = useState(0);
  const columns = few ? 2 : SHOWN;
  const column = Math.floor((width - GAP * (columns - 1)) / columns);
  return (
    <View
      testID="medal-row"
      style={[styles.medals, few && styles.medalsFew]}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {width > 0
        ? medals.map((m) => (
            <Pressable
              key={m.family.metric}
              accessibilityRole="button"
              accessibilityLabel={`${text.title(m.family)}: ${text.got(m)}`}
              onPress={() => onPress(m)}
              style={({ pressed }) => [styles.medal, { width: column }, pressed && styles.pressed]}
            >
              <FamilyBadge family={m.family} level={m.level} size={Math.min(MEDAL, column)} />
              <MedalName name={text.title(m.family)} width={column} size={13} />
              <Text variant="caption" align="center" style={styles.got}>
                {text.got(m)}
              </Text>
            </Pressable>
          ))
        : null}
    </View>
  );
}

/** Nombre de un logro. Una palabra larga («Perfeccionista») se achica para no partirse al medio. */
export function MedalName({ name, width, size }: { name: string; width: number; size: number }) {
  const { fontScale } = useWindowDimensions();
  const longest = Math.max(...name.split(' ').map((w) => w.length));
  const fits = width / (longest * 0.56 * Math.min(fontScale, 1.6));
  const fontSize = Math.max(9, Math.min(size, fits));
  return (
    <Text
      variant="bodyStrong"
      color="textStrong"
      align="center"
      style={{ fontSize, lineHeight: Math.round(fontSize * 1.3) }}
    >
      {name}
    </Text>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    scope: { marginTop: -10 },
    nearest: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: 16,
      backgroundColor: colors.inset,
      borderWidth: 1,
      borderColor: colors.border,
    },
    nearestBody: { flex: 1, minWidth: 0 },
    nearestTop: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
    missing: { fontSize: 14, lineHeight: 19, marginTop: 1, marginBottom: 7 },
    nearestSlot: { height: 86 },
    medals: { flexDirection: 'row', gap: GAP, marginHorizontal: -GAP, minHeight: 130 },
    medalsFew: { flexWrap: 'wrap', rowGap: spacing.sm },
    medalsSlot: { height: 130 },
    medal: { alignItems: 'center', gap: 2, paddingVertical: spacing.xs },
    got: { lineHeight: 16 },
    pressed: { opacity: 0.8 },
  }),
);
