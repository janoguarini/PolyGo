import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text, colors, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { levelStage, startsLevelStage } from './levelStage';
import { xpStrings } from './strings';

/** El dibujo es más grande que el rombo: las alas y la corona sobresalen de `size` sin ocupar lugar. */
const ART = 1.36;

/**
 * Distintivo del nivel global: número sobre un rombo que evoluciona cada 10 niveles (levelStage.ts).
 * Se lee como «nivel de cuenta», distinto del emblema de rango competitivo. Tamaño en puntos.
 */
export function LevelBadge({
  level,
  size = 44,
  locked = false,
}: {
  level: number;
  size?: number;
  /** El nivel que viene (todavía sin alcanzar): rombo vacío; si estrena etapa, con su color. */
  locked?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(xpStrings);
  const stage = levelStage(level);
  const digits = String(level).length;
  const fontSize = Math.round(size * (digits >= 3 ? 0.3 : 0.38));
  const art = Math.round(size * ART);
  const teaser = locked && startsLevelStage(level);
  return (
    <View
      style={[styles.wrap, { width: size, height: size }]}
      accessible
      accessibilityLabel={t.level(level)}
    >
      <View
        pointerEvents="none"
        style={[
          styles.art,
          { width: art, height: art, left: (size - art) / 2, top: (size - art) / 2 },
          locked ? null : [styles.glow, { shadowColor: stage.base }],
        ]}
      >
        <Svg width={art} height={art} viewBox="-18 -18 136 136">
          {locked ? (
            <Path
              d="M50 4 L96 50 L50 96 L4 50 Z"
              fill={teaser ? stage.base : colors.surfaceRaised}
              fillOpacity={teaser ? 0.4 : 1}
              stroke={teaser ? stage.edge : colors.textMuted}
              strokeWidth={5}
              strokeDasharray="11 7"
              strokeLinejoin="round"
            />
          ) : (
            <>
              {stage.wings ? (
                <Path
                  d="M12 48 L-10 32 L-4 50 L-16 55 L5 67 Z M88 48 L110 32 L104 50 L116 55 L95 67 Z"
                  fill={stage.edge}
                />
              ) : null}
              {stage.crown ? (
                <Path d="M36 10 L31 -11 L42 -3 L50 -16 L58 -3 L69 -11 L64 10 Z" fill="#F5C542" />
              ) : null}
              <Path
                d="M50 4 L96 50 L50 96 L4 50 Z"
                fill={stage.base}
                stroke={stage.edge}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              <Path d="M50 8 L92 50 L8 50 Z" fill={stage.light} />
            </>
          )}
        </Svg>
      </View>
      <Text
        style={[
          styles.number,
          { fontSize, lineHeight: Math.round(fontSize * 1.15) },
          { color: locked ? colors.text : stage.ink },
        ]}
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
    art: { position: 'absolute' },
    // Sin elevation: en Android dibujaría la sombra del cuadrado, no del rombo.
    glow: { shadowOpacity: 0.6, shadowRadius: 8, shadowOffset: { width: 0, height: 0 } },
    number: { fontWeight: '900', fontVariant: ['tabular-nums'] },
  }),
);
