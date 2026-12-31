import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Defs, Path, RadialGradient, Circle, Stop } from 'react-native-svg';

import { Text, colors, spacing, themedStyles } from '@/design-system';
import { mascotCelebrate } from '@/design-system/imageData.generated';
import { useStrings } from '@/i18n';

import { heroStrings } from '../strings';
import { AppImage } from '@/design-system/components/AppImage';

/** Ancho / alto de la pose de festejo (assets/mascot/celebrate.webp). */
const FOX_ASPECT = 480 / 510;
/** Puntos del zorro que quedan detrás del borde superior de la primera unidad. */
const FOX_TUCK = 10;

/**
 * Cabecera del mapa de Aprender: título y subtítulo a la izquierda y el zorro festejando en su propia
 * columna a la derecha (nunca encima de un texto), «parado» sobre la tarjeta de la primera unidad.
 */
export function LearnHero() {
  const styles = useStyles();
  const t = useStrings(heroStrings);
  const { width } = useWindowDimensions();
  // El zorro escala con la pantalla, sin pasarse en tablets ni achicarse de más en teléfonos chicos.
  const foxWidth = Math.round(Math.min(128, Math.max(92, width * 0.26)));
  const foxHeight = Math.round(foxWidth / FOX_ASPECT);
  // Ancho que le queda al título (pantalla − márgenes − columna del zorro): «Tu camino de» entra en
  // una línea; si igual no entra (fuente grande del sistema), se achica en vez de cortarse.
  const textWidth = width - spacing.xl * 2 - foxWidth;
  const titleSize = Math.round(Math.min(30, Math.max(24, textWidth / 6.9)));
  const titleStyle = [
    styles.title,
    styles.readable,
    { fontSize: titleSize, lineHeight: titleSize + 6 },
  ];
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <View
          style={styles.texts}
          accessible
          accessibilityRole="header"
          accessibilityLabel={t.a11y}
        >
          <Text style={titleStyle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
            {t.titleTop}
          </Text>
          <Text
            style={[titleStyle, styles.accent]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
          >
            {t.titleAccent}
          </Text>
          <Text
            color="text"
            style={[styles.subtitle, styles.readable]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {t.subtitle}
          </Text>
        </View>

        <View style={[styles.fox, { width: foxWidth, height: foxHeight }]} pointerEvents="none">
          <Svg width={foxWidth} height={foxHeight} style={StyleSheet.absoluteFill}>
            <Defs>
              <RadialGradient id="foxGlow" cx="50%" cy="55%" r="50%">
                <Stop offset="0" stopColor={colors.primaryBright} stopOpacity={0.45} />
                <Stop offset="1" stopColor={colors.primaryBright} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Circle
              cx={foxWidth / 2}
              cy={foxHeight * 0.55}
              r={foxWidth * 0.55}
              fill="url(#foxGlow)"
            />
          </Svg>
          <AppImage
            source={mascotCelebrate}
            style={{ width: foxWidth, height: foxHeight }}
            resizeMode="contain"
            fadeDuration={0}
            accessible={false}
          />
          {/* Destellos de festejo junto al puño levantado. */}
          <Svg width={34} height={34} viewBox="0 0 34 34" style={styles.sparks}>
            <Path d="M6 20 L2 12" stroke={colors.gold} strokeWidth={4} strokeLinecap="round" />
            <Path d="M14 15 L14 4" stroke={colors.gold} strokeWidth={4} strokeLinecap="round" />
            <Path d="M21 20 L29 13" stroke={colors.gold} strokeWidth={4} strokeLinecap="round" />
          </Svg>
        </View>
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // Sin el espacio de la pantalla debajo: el zorro queda parado sobre la primera unidad.
    root: { paddingTop: spacing.xs, marginBottom: -spacing.lg },
    top: { flexDirection: 'row', alignItems: 'flex-end' },
    texts: { flex: 1, paddingBottom: spacing.md },
    subtitle: { marginTop: spacing.xs, fontSize: 15, lineHeight: 21 },
    title: { fontWeight: '800', letterSpacing: -0.5, color: colors.textStrong },
    // Violeta claro: el fuerte se perdía sobre las escenas violetas.
    accent: { color: colors.primarySoft },
    // Sombra del color del fondo: separa el texto de la escena de atrás.
    readable: {
      textShadowColor: colors.backgroundDeep,
      textShadowRadius: 8,
      textShadowOffset: { width: 0, height: 1 },
    },
    fox: { marginRight: -spacing.sm, marginBottom: -FOX_TUCK },
    sparks: { position: 'absolute', top: 0, right: 2 },
  }),
);
