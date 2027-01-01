import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text, colors, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useStrings } from '@/i18n';

import { levelStage, startsLevelStage } from './levelStage';
import { xpStrings } from './strings';

/** Desde este tamaño se ve el emblema completo; más chico, sólo el rombo con el número. */
const FULL_FROM = 60;

/**
 * Distintivo del nivel global: número sobre un emblema que cambia cada 10 niveles (levelStage.ts).
 * Se lee como «nivel de cuenta», distinto del emblema de rango competitivo. Tamaño en puntos.
 */
export function LevelBadge({
  level,
  size = 44,
  locked = false,
}: {
  level: number;
  size?: number;
  /** El nivel que viene (todavía sin alcanzar): rombo vacío; si estrena emblema, el suyo apagado. */
  locked?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(xpStrings);
  const stage = levelStage(level);
  const full = !locked && size >= FULL_FROM;
  const gem = full ? size * stage.gemWidth : size;
  const fontSize = Math.round(gem * (String(level).length >= 3 ? 0.32 : 0.42));
  const empty = locked && !startsLevelStage(level);
  return (
    <View
      style={[styles.wrap, { width: size, height: size }]}
      accessible
      accessibilityLabel={t.level(level)}
    >
      {empty ? (
        <Svg width={size} height={size} viewBox="0 0 100 100" style={StyleSheet.absoluteFill}>
          <Path
            d="M50 4 L96 50 L50 96 L4 50 Z"
            fill={colors.surfaceRaised}
            stroke={colors.textMuted}
            strokeWidth={5}
            strokeDasharray="11 7"
            strokeLinejoin="round"
          />
        </Svg>
      ) : (
        <AppImage
          source={full ? stage.emblem : stage.gem}
          style={[StyleSheet.absoluteFill, { width: size, height: size }, locked && styles.locked]}
          resizeMode="contain"
          pointerEvents="none"
        />
      )}
      <Text
        style={[styles.number, { fontSize, lineHeight: Math.round(fontSize * 1.15) }]}
        accessible={false}
        numberOfLines={1}
      >
        {level}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { alignItems: 'center', justifyContent: 'center' },
    locked: { opacity: 0.45 },
    number: {
      color: '#FFFFFF',
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
      textShadowColor: 'rgba(0, 0, 0, 0.9)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 3,
    },
  }),
);
