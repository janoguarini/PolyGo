import { LinearGradient } from 'expo-linear-gradient';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View, type ImageStyle, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { colors, radii, spacing, themedStyles } from '@/design-system';

import { BACKGROUND_ART_SIZE, BACKGROUND_FOCUS, BACKGROUND_IMAGES } from './assets';
import { DEFAULT_BACKGROUND, backgroundStyle, type BackgroundStyle } from './visuals';
import { AppImage } from '@/design-system/components/AppImage';

/** Alto del dibujo en la tarjeta del jugador (el nivel va debajo, fuera del arte). */
export const PROFILE_ART_HEIGHT = 190;

/**
 * Proporción del dibujo en la tarjeta del jugador (ancho / alto) en un teléfono común. La ficha de
 * cada fondo en la tienda usa la misma, así se ve el mismo recorte que vas a tener puesto.
 */
export const PROFILE_CARD_ASPECT = 1.88;

const DEFAULT_FOCUS = { x: 0.5, y: 0.5, zoom: 1 };
// La tarjeta tiene borde de 1 px: lo de adentro mide 2 px menos por lado.
const BORDER = 1;

/** Tamaño y posición del arte para que el punto focal quede centrado sin dejar huecos. */
export function artFrame(
  box: { width: number; height: number },
  focus: { x: number; y: number; zoom: number },
  border: number,
): ImageStyle {
  const boxW = Math.max(0, box.width - border * 2);
  const boxH = Math.max(0, box.height - border * 2);
  const scale =
    Math.max(boxW / BACKGROUND_ART_SIZE.width, boxH / BACKGROUND_ART_SIZE.height) *
    Math.max(1, focus.zoom);
  const width = BACKGROUND_ART_SIZE.width * scale;
  const height = BACKGROUND_ART_SIZE.height * scale;
  const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
  return {
    position: 'absolute',
    width,
    height,
    left: clamp(boxW / 2 - focus.x * width, boxW - width),
    top: clamp(boxH / 2 - focus.y * height, boxH - height),
  };
}

// Posiciones fijas (en %) para que el dibujo no cambie entre renders.
const STARS = [
  [6, 18, 1.4],
  [14, 72, 1],
  [22, 40, 1.8],
  [31, 88, 1.1],
  [38, 12, 1],
  [47, 58, 1.5],
  [55, 26, 1],
  [63, 80, 1.7],
  [71, 46, 1.1],
  [79, 14, 1.6],
  [86, 66, 1],
  [93, 34, 1.3],
  [97, 90, 1],
] as const;

/**
 * Fondo del perfil que el jugador tiene puesto. Sin fondo de la tienda usa el violeta por defecto,
 * así la tarjeta nunca queda vacía.
 */
export function ProfileBackdrop({
  backgroundId,
  children,
  style,
  flush = false,
}: {
  backgroundId: string | null | undefined;
  children: ReactNode;
  /** Sin borde ni esquinas propias: va dentro de una tarjeta que ya los tiene. */
  flush?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const styles = useStyles();
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);
  const image = backgroundId ? BACKGROUND_IMAGES[backgroundId] : undefined;
  if (image) {
    // Panorámico recortado según el encuadre de cada escena (nunca se deforma): lo más llamativo
    // queda en el centro, igual en el perfil y en la ficha de la tienda. Hasta medir la tarjeta no
    // se dibuja, así no salta de un encuadre a otro. El velo es suave y va hacia abajo: el arte se
    // ve entero y el texto se sigue leyendo.
    const focus = (backgroundId && BACKGROUND_FOCUS[backgroundId]) || DEFAULT_FOCUS;
    return (
      <View
        style={[styles.card, styles.imageCard, flush && styles.flush, style]}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (width !== box?.width || height !== box?.height) setBox({ width, height });
        }}
      >
        {box ? (
          <AppImage
            source={image}
            style={artFrame(box, focus, flush ? 0 : BORDER)}
            resizeMode="stretch"
            fadeDuration={0}
            accessibilityIgnoresInvertColors
          />
        ) : null}
        <LinearGradient
          colors={['rgba(12,8,32,0.08)', 'rgba(12,8,32,0.22)', 'rgba(12,8,32,0.55)']}
          locations={[0, 0.5, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        {children}
      </View>
    );
  }
  const custom = backgroundStyle(backgroundId);
  const bg = custom ?? DEFAULT_BACKGROUND;
  return (
    <LinearGradient
      colors={bg.colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, !custom && styles.defaultCard, flush && styles.flush, style]}
    >
      <BackdropPattern bg={bg} />
      {children}
    </LinearGradient>
  );
}

export function BackdropPattern({ bg }: { bg: BackgroundStyle }) {
  const accent = bg.accent ?? '#FFFFFF';
  if (!bg.pattern) return null;
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      {bg.pattern === 'stars'
        ? STARS.map(([x, y, r], i) => (
            <Circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill={accent} opacity={0.75} />
          ))
        : null}
      {bg.pattern === 'sparkles'
        ? STARS.filter((_, i) => i % 2 === 0).map(([x, y, r], i) => (
            <Circle key={i} cx={`${x}%`} cy={`${y}%`} r={r * 1.6} fill={accent} opacity={0.35} />
          ))
        : null}
      {bg.pattern === 'grid'
        ? [20, 40, 60, 80].flatMap((p) => [
            <Line
              key={`h${p}`}
              x1="0"
              x2="100%"
              y1={`${p}%`}
              y2={`${p}%`}
              stroke={accent}
              strokeOpacity={0.14}
              strokeWidth={1}
            />,
            <Line
              key={`v${p}`}
              y1="0"
              y2="100%"
              x1={`${p}%`}
              x2={`${p}%`}
              stroke={accent}
              strokeOpacity={0.14}
              strokeWidth={1}
            />,
          ])
        : null}
      {bg.pattern === 'waves'
        ? [0, 1, 2].map((i) => (
            <Path
              key={i}
              d={`M0 ${70 + i * 18} C 80 ${50 + i * 18}, 160 ${95 + i * 18}, 260 ${68 + i * 18} S 420 ${60 + i * 18}, 520 ${80 + i * 18}`}
              stroke={accent}
              strokeOpacity={0.12 + i * 0.04}
              strokeWidth={2}
              fill="none"
            />
          ))
        : null}
    </Svg>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      borderRadius: radii.xl,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: colors.border,
      overflow: 'hidden',
    },
    flush: { borderWidth: 0, borderRadius: 0 },
    defaultCard: { borderColor: 'rgba(167, 139, 250, 0.45)' },
    imageCard: { borderColor: 'rgba(196, 181, 253, 0.45)', backgroundColor: '#151036' },
  }),
);
