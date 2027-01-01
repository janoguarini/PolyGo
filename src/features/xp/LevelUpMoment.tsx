import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { usePlus } from '@/features/plus/api';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import type { XpState } from './api';
import { LevelBadge } from './LevelBadge';
import { LevelRoad } from './LevelRoad';
import { nextStageLevel, prizesBetween, useLevelRewards } from './levelRewards';
import { levelStage } from './levelStage';
import { roadStrings } from './roadStrings';
import { xpStrings } from './strings';
import { PrizeIcon, usePrizeText } from './usePrizeText';

/** Medidas de la escena respecto del ancho del zorro: el emblema le tapa el cuerpo y deja ver la cara. */
const EMBLEM = 0.7;
const EMBLEM_TOP = 0.79;
const MAX_FOX = 340;

/**
 * Subir de nivel, en dos pantallas que la persona pasa con «Siguiente»: el emblema con lo que ganó y
 * «Tu camino» hasta el nivel 100. Nada avanza solo ni hace esperar.
 */
export function LevelUpMoment({
  from,
  to,
  xp,
  onClose,
}: {
  from: number;
  to: number;
  xp: XpState | null | undefined;
  onClose: () => void;
}) {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const r = useStrings(roadStrings);
  const [road, setRoad] = useState(false);

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg },
      ]}
      accessibilityViewIsModal
    >
      {road && xp ? (
        <Animated.View
          entering={reduceMotion ? undefined : FadeIn.duration(180)}
          style={styles.road}
        >
          <Text variant="title" color="textStrong" align="center">
            {r.road}
          </Text>
          <LevelRoad xp={xp} />
          <Button label={r.next} size="lg" onPress={onClose} />
        </Animated.View>
      ) : (
        <>
          <AppImage
            source={require('../../../assets/profile/levels/level-up.webp')}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <Reward from={from} to={to} onNext={() => (xp ? setRoad(true) : onClose())} />
        </>
      )}
    </View>
  );
}

function Reward({ from, to, onNext }: { from: number; to: number; onNext: () => void }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const r = useStrings(roadStrings);
  const t = useStrings(xpStrings);
  const text = usePrizeText();
  const { available } = useLevelRewards();
  const plus = usePlus() === true;
  const prizes = prizesBetween(from, to, { rewards: available, plus });
  const next = nextStageLevel(to);
  const changed = levelStage(to) !== levelStage(from);
  const avatarId = useMyProfile().data?.profile.avatar_id;
  // El zorro y el emblema ocupan lo que dejan los premios: entran en cualquier teléfono.
  const [stage, setStage] = useState<{ width: number; height: number } | null>(null);
  const fox = stage ? Math.min(MAX_FOX, stage.width, stage.height / (EMBLEM_TOP + EMBLEM)) : 0;

  useEffect(() => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    playSound('streak3');
  }, []);

  return (
    <View style={styles.reward}>
      <View
        style={styles.stage}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          setStage({ width, height });
        }}
      >
        {stage ? (
          <Animated.View
            entering={reduceMotion ? undefined : ZoomIn.duration(220)}
            style={[styles.scene, { width: fox, height: fox * (EMBLEM_TOP + EMBLEM) }]}
          >
            <AppImage
              source={require('../../../assets/mascot/fox-trophy.webp')}
              style={{ width: fox, height: fox }}
              resizeMode="contain"
            />
            <View style={[styles.emblem, { top: fox * EMBLEM_TOP }]}>
              <LevelBadge level={to} size={fox * EMBLEM} />
            </View>
          </Animated.View>
        ) : null}
      </View>
      <View style={styles.texts} accessible accessibilityLiveRegion="assertive">
        <Text style={styles.level}>{t.level(to)}</Text>
        <Text variant="bodyStrong" color="textStrong" align="center" style={styles.onArt}>
          {changed
            ? r.newEmblem(r.emblems[levelStage(to).minLevel] ?? '')
            : next
              ? r.nextStage(next)
              : r.topStage}
        </Text>
      </View>
      <View style={styles.prizes}>
        {prizes.slice(0, 4).map((p, i) => (
          <View key={`${p.kind}${i}`} style={styles.prize}>
            <PrizeIcon prize={p} avatarId={avatarId} />
            <Text variant="heading" color="textStrong" numberOfLines={1} style={styles.flex}>
              {text(p)}
            </Text>
          </View>
        ))}
      </View>
      <Button label={r.next} size="lg" onPress={onNext} />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#07060F', paddingHorizontal: spacing.lg },
    road: { flex: 1, gap: spacing.lg },
    flex: { flex: 1 },
    stage: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    scene: { alignItems: 'center' },
    emblem: { position: 'absolute' },
    texts: { alignItems: 'center' },
    onArt: {
      textShadowColor: 'rgba(0, 0, 0, 0.85)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 8,
    },
    reward: { flex: 1, gap: spacing.lg },
    level: {
      color: colors.textStrong,
      fontSize: 42,
      lineHeight: 50,
      fontWeight: '900',
      textShadowColor: 'rgba(0, 0, 0, 0.85)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 12,
    },
    prizes: { gap: spacing.sm },
    prize: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 56,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: 'rgba(34, 30, 66, 0.9)',
    },
  }),
);
