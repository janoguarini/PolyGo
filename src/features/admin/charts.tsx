import {
  AlertTriangle,
  CheckCircle2,
  Info,
  OctagonAlert,
  TrendingDown,
  TrendingUp,
} from 'lucide-react-native';
import { useId, useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';

import { Text, colors, radii, spacing, themedStyles, useTheme } from '@/design-system';

import { deltaPct, fmtInt } from './format';

/**
 * Gráficos del panel de administración (react-native-svg, sin librerías). La app es sólo oscura.
 *
 * Colores por métrica, en orden fijo (validados con el validador de dataviz sobre #110F24: banda de
 * luminosidad, croma, separación para daltonismo y contraste ≥ 3:1). Cada métrica lleva SIEMPRE el
 * mismo color en todo el panel. Verde/rojo/naranja quedan reservados para el estado (subió, bajó,
 * alerta) y siempre van con ícono y texto.
 */
export const SERIES = {
  active: '#8B5CF6', // usuarios activos
  signups: '#0891B2', // registros
  lessons: '#CA8A04', // lecciones / aprendizaje
  battles: '#EC4899', // partidas / Ranked
} as const;

export type SeriesColor = string;

const STATUS = {
  good: '#34D399',
  bad: '#F87171',
  warn: '#FB923C',
  flat: '#8D88B5',
} as const;

// ---------------------------------------------------------------------------------------------
// Geometría

type Point = { x: number; y: number };

function scale(data: { value: number }[], w: number, h: number, padTop: number, padBottom: number) {
  const max = Math.max(0, ...data.map((d) => d.value));
  const top = max > 0 ? max : 1;
  const n = data.length;
  const pts: Point[] = data.map((d, i) => ({
    x: n === 1 ? w / 2 : (i / (n - 1)) * w,
    y: padTop + (1 - d.value / top) * (h - padTop - padBottom),
  }));
  return { pts, max };
}

/** Curva suave (monótona en x) por los puntos. */
function linePath(pts: Point[]): string {
  if (!pts.length) return '';
  if (pts.length === 1) return `M0 ${pts[0]!.y} H${pts[0]!.x * 2}`;
  let d = `M${pts[0]!.x} ${pts[0]!.y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const mx = (a.x + b.x) / 2;
    d += ` C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
  }
  return d;
}

function areaPath(pts: Point[], h: number): string {
  if (pts.length < 2) return '';
  return `${linePath(pts)} L${pts[pts.length - 1]!.x} ${h} L${pts[0]!.x} ${h} Z`;
}

function useWidth() {
  const [w, setW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setW(Math.round(e.nativeEvent.layout.width));
  return { w, onLayout };
}

// ---------------------------------------------------------------------------------------------
// Sparkline: tendencia mínima dentro de una tarjeta (sin ejes, punto final marcado).

export function Sparkline({
  data,
  color,
  height = 36,
}: {
  data: { value: number }[];
  color: SeriesColor;
  height?: number;
}) {
  const { w, onLayout } = useWidth();
  const id = `sp${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const geo = useMemo(() => (w ? scale(data, w - 4, height, 4, 2) : null), [data, w, height]);
  return (
    <View onLayout={onLayout} style={{ height }} importantForAccessibility="no-hide-descendants">
      {geo && data.length > 1 ? (
        <Svg width={w} height={height}>
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity={0.35} />
              <Stop offset="1" stopColor={color} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={areaPath(geo.pts, height)} fill={`url(#${id})`} />
          <Path
            d={linePath(geo.pts)}
            stroke={color}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
          <Circle
            cx={geo.pts[geo.pts.length - 1]!.x}
            cy={geo.pts[geo.pts.length - 1]!.y}
            r={3.5}
            fill={color}
            stroke={colors.surface}
            strokeWidth={2}
          />
        </Svg>
      ) : null}
    </View>
  );
}

// ---------------------------------------------------------------------------------------------
// TrendChart: serie en el tiempo con área, máximo, último valor y lectura al deslizar el dedo.

export function TrendChart({
  data,
  color = SERIES.active,
  height = 140,
  format = fmtInt,
  title,
}: {
  data: { label: string; value: number }[];
  color?: SeriesColor;
  height?: number;
  format?: (v: unknown) => string;
  /** Nombre de la serie (se muestra arriba con su color). */
  title?: string;
}) {
  useTheme();
  const styles = useStyles();
  const { w, onLayout } = useWidth();
  const [hover, setHover] = useState<number | null>(null);
  const id = `tc${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const geo = useMemo(() => (w ? scale(data, w, height, 14, 2) : null), [data, w, height]);

  // Tocar o deslizar el dedo sobre el gráfico muestra el punto más cercano; al soltar vuelve al último.
  const pick = (e: GestureResponderEvent) => {
    if (!geo || !geo.pts.length) return;
    const x = e.nativeEvent.locationX;
    let best = 0;
    for (let i = 1; i < geo.pts.length; i++) {
      if (Math.abs(geo.pts[i]!.x - x) < Math.abs(geo.pts[best]!.x - x)) best = i;
    }
    setHover(best);
  };
  const touch = {
    onStartShouldSetResponder: () => true,
    onResponderGrant: pick,
    onResponderMove: pick,
    onResponderRelease: () => setHover(null),
    onResponderTerminate: () => setHover(null),
    // El scroll vertical de la pantalla puede quedarse con el gesto.
    onResponderTerminationRequest: () => true,
  };

  if (!data.length) return <Text variant="caption">Sin datos.</Text>;
  const total = data.reduce((a, b) => a + b.value, 0);
  const lastIdx = data.length - 1;
  const shown = hover ?? lastIdx;
  const sel = data[shown]!;
  const selPt = geo?.pts[shown];

  return (
    <View style={{ gap: spacing.xs }}>
      <View style={styles.head}>
        <View style={styles.headLeft}>
          {title ? (
            <View style={styles.legend}>
              <View style={[styles.swatch, { backgroundColor: color }]} />
              <Text variant="caption" color="text">
                {title}
              </Text>
            </View>
          ) : null}
          <Text variant="caption">{hover === null ? `último · ${sel.label}` : sel.label}</Text>
        </View>
        <Text variant="heading" style={styles.tabular}>
          {format(sel.value)}
        </Text>
      </View>
      <View
        onLayout={onLayout}
        style={{ height }}
        {...touch}
        accessible
        accessibilityLabel={`${title ?? 'Serie'}: último ${format(data[lastIdx]!.value)}, máximo ${format(geo?.max ?? 0)}, total ${format(total)}`}
      >
        {geo ? (
          <Svg width={w} height={height}>
            <Defs>
              <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color} stopOpacity={0.32} />
                <Stop offset="1" stopColor={color} stopOpacity={0.02} />
              </LinearGradient>
            </Defs>
            {/* Línea del máximo y base: recesivas. */}
            <Line x1={0} x2={w} y1={14} y2={14} stroke={colors.border} strokeDasharray="3 4" />
            <Line x1={0} x2={w} y1={height - 1} y2={height - 1} stroke={colors.borderStrong} />
            {data.length > 1 ? (
              <>
                <Path d={areaPath(geo.pts, height)} fill={`url(#${id})`} />
                <Path
                  d={linePath(geo.pts)}
                  stroke={color}
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : null}
            {selPt ? (
              <>
                {hover !== null ? (
                  <Line
                    x1={selPt.x}
                    x2={selPt.x}
                    y1={0}
                    y2={height}
                    stroke={colors.textMuted}
                    strokeWidth={1}
                  />
                ) : null}
                <Circle
                  cx={Math.min(Math.max(selPt.x, 5), w - 5)}
                  cy={selPt.y}
                  r={5}
                  fill={color}
                  stroke={colors.surface}
                  strokeWidth={2}
                />
              </>
            ) : null}
          </Svg>
        ) : null}
        <Text variant="caption" style={styles.maxLabel}>
          máx. {format(geo?.max ?? 0)}
        </Text>
      </View>
      <View style={styles.axis}>
        <Text variant="caption">{data[0]!.label}</Text>
        <Text variant="caption">total {format(total)}</Text>
        <Text variant="caption">{data[lastIdx]!.label}</Text>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------------------------
// Variación vs el período anterior: pastilla verde (mejoró), roja (empeoró) o gris (igual).

export function DeltaPill({
  value,
  previous,
  invert = false,
}: {
  value: unknown;
  previous: unknown;
  /** true si bajar es bueno (abandonos, errores). */
  invert?: boolean;
}) {
  const d = deltaPct(value, previous);
  if (d === null) return null;
  const good = invert ? d < 0 : d > 0;
  const tone = d === 0 ? STATUS.flat : good ? STATUS.good : STATUS.bad;
  const Icon = d >= 0 ? TrendingUp : TrendingDown;
  return (
    <View
      style={[pill.base, { backgroundColor: `${tone}22` }]}
      accessible
      accessibilityLabel={`${d > 0 ? 'subió' : d < 0 ? 'bajó' : 'igual'} ${Math.abs(d)} por ciento`}
    >
      {d === 0 ? null : <Icon color={tone} size={12} strokeWidth={2.6} />}
      <Text variant="caption" style={{ color: tone, fontWeight: '800' }}>
        {d > 0 ? '+' : d < 0 ? '−' : ''}
        {Math.abs(d).toLocaleString('es-AR')} %
      </Text>
    </View>
  );
}

const pill = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: radii.pill,
  },
});

// ---------------------------------------------------------------------------------------------
// Tarjeta héroe: número grande + variación + sparkline, con el color de la métrica.

export function HeroStat({
  label,
  value,
  previous,
  series,
  color,
  format = fmtInt,
  invert,
  onPress,
}: {
  label: string;
  value: unknown;
  previous?: unknown;
  series: { value: number }[];
  color: SeriesColor;
  format?: (v: unknown) => string;
  invert?: boolean;
  onPress?: () => void;
}) {
  useTheme();
  const styles = useStyles();
  const noData = value === null || value === undefined;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.hero,
        { borderColor: `${color}55`, opacity: pressed ? 0.85 : 1 },
      ]}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${label}: ${noData ? 'sin datos' : format(value)}`}
    >
      <View style={styles.legend}>
        <View style={[styles.swatch, { backgroundColor: color }]} />
        <Text variant="caption" color="textMuted" numberOfLines={1}>
          {label}
        </Text>
      </View>
      <Text variant="stat" numberOfLines={1} adjustsFontSizeToFit style={styles.tabular}>
        {noData ? '—' : format(value)}
      </Text>
      {previous !== undefined && !noData ? (
        <DeltaPill value={value} previous={previous} invert={invert} />
      ) : (
        <View style={{ height: 18 }} />
      )}
      <Sparkline data={series} color={color} />
    </Pressable>
  );
}

// ---------------------------------------------------------------------------------------------
// Medidor horizontal (proporción de un total), p. ej. DAU/MAU o conversión.

export function Meter({
  label,
  value,
  total,
  color = SERIES.active,
  detail,
}: {
  label: string;
  value: number | null;
  total: number | null;
  color?: SeriesColor;
  detail?: string;
}) {
  useTheme();
  const styles = useStyles();
  const pct =
    value !== null && total ? Math.min(100, Math.round((value / total) * 1000) / 10) : null;
  return (
    <View style={{ gap: 6 }} accessible accessibilityLabel={`${label}: ${pct ?? 'sin datos'} %`}>
      <View style={styles.head}>
        <Text variant="caption" color="text">
          {label}
        </Text>
        <Text variant="bodyStrong" style={styles.tabular}>
          {pct === null ? '—' : `${pct.toLocaleString('es-AR')} %`}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct ?? 0}%`, backgroundColor: color }]} />
      </View>
      {detail ? <Text variant="caption">{detail}</Text> : null}
    </View>
  );
}

// ---------------------------------------------------------------------------------------------
// Estado general: verde si no hay alertas, naranja con avisos, rojo con críticas.

export type AlertLevel = 'critical' | 'warning' | 'info';

export function statusOf(alerts: { level: AlertLevel }[]): 'ok' | 'warning' | 'critical' {
  if (alerts.some((a) => a.level === 'critical')) return 'critical';
  if (alerts.some((a) => a.level === 'warning')) return 'warning';
  return 'ok';
}

export function StatusBanner({
  alerts,
  onPress,
}: {
  alerts: { level: AlertLevel }[];
  onPress?: () => void;
}) {
  useTheme();
  const styles = useStyles();
  const status = statusOf(alerts);
  const critical = alerts.filter((a) => a.level === 'critical').length;
  const warning = alerts.filter((a) => a.level === 'warning').length;
  const tone =
    status === 'critical' ? STATUS.bad : status === 'warning' ? STATUS.warn : STATUS.good;
  const Icon =
    status === 'critical' ? OctagonAlert : status === 'warning' ? AlertTriangle : CheckCircle2;
  const title =
    status === 'ok'
      ? 'Todo en orden'
      : status === 'critical'
        ? `${critical} alerta${critical === 1 ? '' : 's'} crítica${critical === 1 ? '' : 's'}`
        : `${warning} aviso${warning === 1 ? '' : 's'} para revisar`;
  const sub =
    status === 'ok'
      ? 'Sin alertas con los datos disponibles'
      : `${alerts.length} en total · toca para ver el detalle`;
  return (
    <Pressable
      onPress={onPress}
      disabled={status === 'ok' || !onPress}
      style={[styles.banner, { backgroundColor: `${tone}1A`, borderColor: `${tone}66` }]}
      accessibilityRole={status === 'ok' ? undefined : 'button'}
      accessibilityLabel={`${title}. ${sub}`}
    >
      <View style={[styles.bannerIcon, { backgroundColor: `${tone}33` }]}>
        <Icon color={tone} size={22} strokeWidth={2.4} />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong" color="textStrong">
          {title}
        </Text>
        <Text variant="caption">{sub}</Text>
      </View>
    </Pressable>
  );
}

/** Lista de alertas con color e ícono por nivel. */
export function AlertList({
  alerts,
}: {
  alerts: { key: string; level: AlertLevel; title: string; detail?: string; value?: unknown }[];
}) {
  useTheme();
  const styles = useStyles();
  if (!alerts.length)
    return (
      <View style={styles.alertRow}>
        <CheckCircle2 color={STATUS.good} size={18} />
        <Text variant="caption" color="text">
          Sin alertas con los datos disponibles.
        </Text>
      </View>
    );
  return (
    <View style={{ gap: spacing.sm }}>
      {alerts.map((a) => {
        const tone =
          a.level === 'critical' ? STATUS.bad : a.level === 'warning' ? STATUS.warn : STATUS.flat;
        const Icon =
          a.level === 'critical' ? OctagonAlert : a.level === 'warning' ? AlertTriangle : Info;
        const label =
          a.level === 'critical' ? 'Crítico' : a.level === 'warning' ? 'Atención' : 'Info';
        return (
          <View key={a.key} style={[styles.alertCard, { borderLeftColor: tone }]}>
            <Icon color={tone} size={18} strokeWidth={2.4} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="bodyStrong" color="textStrong">
                {a.title}
              </Text>
              <Text variant="caption">
                {label}
                {a.detail ? ` · ${a.detail}` : ''}
              </Text>
            </View>
            {a.value !== undefined && a.value !== null ? (
              <Text variant="bodyStrong" style={styles.tabular}>
                {String(a.value)}
              </Text>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    head: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    headLeft: { flex: 1, gap: 2 },
    legend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    swatch: { width: 10, height: 10, borderRadius: 3 },
    tabular: { fontVariant: ['tabular-nums'] },
    maxLabel: { position: 'absolute', right: 0, top: 0 },
    axis: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
    hero: {
      flexGrow: 1,
      flexBasis: '45%',
      minWidth: 150,
      padding: spacing.md,
      gap: 4,
      borderRadius: radii.lg,
      borderWidth: 1,
      backgroundColor: colors.surface,
    },
    track: {
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.surfaceRaised,
      overflow: 'hidden',
    },
    fill: { height: '100%', borderRadius: 5 },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radii.lg,
      borderWidth: 1,
    },
    bannerIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    alertRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    alertCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: radii.md,
      borderLeftWidth: 3,
      backgroundColor: colors.surfaceRaised,
    },
  }),
);
