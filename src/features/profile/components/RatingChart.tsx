import { useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { Text, colors, spacing, useTheme } from '@/design-system';
import { useLocale, useStrings } from '@/i18n';

import { areaPath, chartGeometry, formatDelta, nearestIndex, type RatingPoint } from '../stats';
import { historyStrings } from '../strings';

const HEIGHT = 96;
/** Alto de la línea de lectura: lugar para los dos renglones del texto de ayuda. */
const READOUT = 36;
export const RATING_CHART_HEIGHT = HEIGHT + READOUT + spacing.xs;
const PADDING = { top: 8, bottom: 8, left: 6, right: 6 };

const DATE_OPTIONS: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };

/**
 * Evolución del ELO: una sola línea con su área, verde si el saldo subió y roja si bajó. Tocar o
 * arrastrar muestra cada partida debajo (ELO, cambio y fecha); sin tocar, el resumen. El ELO actual no
 * se repite: está en la tarjeta de rango.
 */
export function RatingChart({ series }: { series: readonly RatingPoint[] }) {
  useTheme();
  const t = useStrings(historyStrings);
  const dateFormat = new Intl.DateTimeFormat(useLocale(), DATE_OPTIONS);
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const geo = chartGeometry(series, width, HEIGHT, PADDING);
  const last = series.length - 1;
  const point = series[selected ?? last]!;
  const spot = geo.points[selected ?? last]!;
  const first = series[0]!;
  const total = series[last]!.rating - first.rating;
  const games = series.filter((p) => p.reason === 'battle').length;
  const color = total >= 0 ? colors.success : colors.danger;

  const inspect = (e: GestureResponderEvent) =>
    setSelected(nearestIndex(geo.points, e.nativeEvent.locationX));

  return (
    <View style={styles.wrapper}>
      <View
        style={styles.chart}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        accessible
        accessibilityRole="image"
        accessibilityLabel={t.chartA11y(
          games,
          first.rating,
          series[last]!.rating,
          formatDelta(total),
        )}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderGrant={inspect}
        onResponderMove={inspect}
        onResponderRelease={() => setSelected(null)}
        onResponderTerminate={() => setSelected(null)}
      >
        {width > 0 ? (
          <Svg width={width} height={HEIGHT} pointerEvents="none">
            <Path
              d={areaPath(geo.points, HEIGHT - PADDING.bottom)}
              fill={color}
              fillOpacity={0.13}
            />
            <Path
              d={geo.points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join('')}
              fill="none"
              stroke={color}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {selected !== null ? (
              <>
                <Line
                  x1={spot.x}
                  x2={spot.x}
                  y1={PADDING.top}
                  y2={HEIGHT - PADDING.bottom}
                  stroke={colors.textSubtle}
                  strokeWidth={1}
                />
                <Circle
                  cx={spot.x}
                  cy={spot.y}
                  r={5}
                  fill={point.delta < 0 ? colors.danger : colors.success}
                  stroke={colors.surface}
                  strokeWidth={2}
                />
              </>
            ) : null}
          </Svg>
        ) : null}
      </View>
      <View style={styles.readout} accessibilityLiveRegion="polite">
        {selected === null ? (
          <Text variant="caption" numberOfLines={2}>
            {t.chartFooter(games, formatDelta(total))}
          </Text>
        ) : (
          <Text variant="caption" color="textStrong" numberOfLines={1} style={styles.reading}>
            {selected === 0 && point.reason === 'initial'
              ? `${point.rating} · ${t.start(dateFormat.format(new Date(point.at)))}`
              : `${point.rating} · ${formatDelta(point.delta)} · ${dateFormat.format(new Date(point.at))}`}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  chart: { height: HEIGHT },
  readout: { minHeight: READOUT },
  reading: { fontWeight: '700', fontVariant: ['tabular-nums'] },
});
