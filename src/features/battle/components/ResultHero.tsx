import { LinearGradient } from 'expo-linear-gradient';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react-native';
import { useContext, useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { getRank, type RankInfo } from '@shared/ranking';

import {
  calmEnter,
  Card,
  RankEmblemForRating,
  Text,
  colors,
  gradients,
  spacing,
  themedStyles,
} from '@/design-system';
import { foxDefeat, foxVictory } from '@/design-system/imageData.generated';
import { useRankLabels } from '@/features/ranked/strings';
import { useStrings } from '@/i18n';

import { battleStrings } from '../strings';
import { AppImage } from '@/design-system/components/AppImage';

// Incrustadas en el bundle (scripts/build-image-data.ts): aparecen al instante.
const FOX = { win: foxVictory, loss: foxDefeat };
const FOX_LABEL = { win: 'foxWin', loss: 'foxLoss' } as const;
/**
 * Alto que necesita el resto del resultado para que TODO se vea sin desplazar, hasta los botones:
 * título, ELO, tarjeta de división, XP (compacta), marcador, botones y los espacios entre medio (medido).
 */
const RESERVED_RATED = 452;
/** Sin ELO no hay tarjetas de rango ni de XP: el zorro puede ser más grande. */
const RESERVED_UNRATED = 330;
/** «Analiza tus errores», dentro de la tarjeta del marcador: sólo si hubo errores. */
const ANALYSIS = 92;
/** La línea de abajo del título («La próxima es tuya»), cuando está. */
const SUBTITLE = 22;
const FOX_MAX = 300;
/** Más chico que esto no se luce: mejor no mostrarlo y dejar el rango a la vista. */
const FOX_MIN = 100;

/**
 * Tamaño del zorro según el alto disponible (pantalla menos zonas seguras): lo que sobra después de
 * reservar todo lo demás, hasta FOX_MAX. 0 = no entra (pantalla chica): no se muestra.
 */
export function resultFoxSize(availableHeight: number, rated: boolean, analysis = false): number {
  const size = Math.min(
    FOX_MAX,
    availableHeight - (rated ? RESERVED_RATED : RESERVED_UNRATED) - (analysis ? ANALYSIS : 0),
  );
  return size >= FOX_MIN ? Math.round(size) : 0;
}

interface Props {
  outcome: 'win' | 'loss';
  /** null en partidas sin ELO (amistosos, abandono sin rating). */
  ratingBefore: number | null;
  ratingAfter: number | null;
  /** Si ya estaba posicionado: la primera victoria te posiciona en vez de «ascender». */
  placedBefore: boolean;
  subtitle: string | null;
  /** Abajo va «Analiza tus errores»: el zorro le deja lugar. */
  analysis?: boolean;
}

/** Encabezado de victoria o derrota: título, el zorro (festejando o triste) y la división. */
export function ResultHero({
  outcome,
  ratingBefore,
  ratingAfter,
  placedBefore,
  subtitle,
  analysis = false,
}: Props) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const win = outcome === 'win';
  const rated = ratingBefore !== null && ratingAfter !== null;
  const delta = rated ? ratingAfter - ratingBefore : 0;
  const line = subtitle ?? (win ? null : t.nextOneIsYours);
  const { height } = useWindowDimensions();
  // Sin proveedor (p. ej. en tests) las zonas seguras valen 0.
  const insets = useContext(SafeAreaInsetsContext) ?? { top: 0, bottom: 0 };
  const foxSize = resultFoxSize(
    height - insets.top - insets.bottom - (line ? SUBTITLE : 0),
    rated,
    analysis,
  );
  const reduceMotion = useReducedMotion();
  // Victoria y derrota entran igual: sólo se funden, sin rebote, zoom ni deslizamiento (se movía
  // demasiado).
  const enter = (delayMs = 0) => (reduceMotion ? undefined : calmEnter(delayMs));

  return (
    <View style={styles.wrap}>
      <Animated.View entering={enter()} style={styles.titles}>
        <Text variant="display" align="center" color="textStrong" style={styles.title}>
          {win ? t.victory : t.defeat}
        </Text>
        {rated && delta !== 0 ? (
          <Text variant="title" align="center" color={delta > 0 ? 'primarySoft' : 'danger'}>
            {delta > 0 ? '+' : ''}
            {delta} ELO
          </Text>
        ) : null}
        {line ? (
          <Text color="textMuted" align="center">
            {line}
          </Text>
        ) : null}
      </Animated.View>

      {foxSize > 0 ? (
        // El zorro aparece quieto, sin rebote ni zoom (moverse para adelante y atrás molesta).
        <View style={[styles.foxWrap, { width: foxSize, height: foxSize }]}>
          <AppImage
            source={FOX[outcome]}
            style={styles.fox}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
            accessibilityLabel={t[FOX_LABEL[outcome]]}
          />
        </View>
      ) : null}

      {rated && !placedBefore && !win ? (
        <Animated.View entering={calmEnter(250)}>
          <Card style={styles.division} accessibilityLabel={t.stillUnplaced}>
            <RankEmblemForRating rating={ratingAfter} size={44} dimmed />
            <View style={styles.flex}>
              <Text variant="heading">{t.noRankYet}</Text>
              <Text variant="caption">{t.unplacedHint}</Text>
            </View>
          </Card>
        </Animated.View>
      ) : rated ? (
        <Animated.View entering={enter(250)}>
          <DivisionProgress before={ratingBefore} after={ratingAfter} placedBefore={placedBefore} />
        </Animated.View>
      ) : null}
    </View>
  );
}

/**
 * División y ELO en una sola tarjeta: emblema, división, «135 → 151» y la barra hacia la próxima
 * división. La barra arranca donde estabas antes de la partida y va hasta donde
 * quedaste. Si cambiaste de división, primero llega al borde (lleno al subir, vacío al bajar)
 * y sigue desde el otro extremo en la división nueva.
 */
function DivisionProgress({
  before,
  after,
  placedBefore,
}: {
  before: number;
  after: number;
  placedBefore: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const ranks = useRankLabels();
  const reduceMotion = useReducedMotion();
  const rankBefore = getRank(before);
  const rankAfter = getRank(after);
  const promoted = placedBefore && rankAfter.stepMin > rankBefore.stepMin;
  const demoted = placedBefore && rankAfter.stepMin < rankBefore.stepMin;
  const start = placedBefore ? rankBefore.progress : 0;
  const fill = useSharedValue(reduceMotion ? rankAfter.progress : start);

  useEffect(() => {
    if (reduceMotion) return;
    const ease = { duration: 900, easing: Easing.out(Easing.cubic) };
    const edge = { duration: 600, easing: Easing.in(Easing.quad) };
    fill.value = withDelay(
      600,
      promoted || demoted
        ? withSequence(
            withTiming(promoted ? 1 : 0, edge),
            withTiming(promoted ? 0 : 1, { duration: 0 }),
            withTiming(rankAfter.progress, ease),
          )
        : withTiming(rankAfter.progress, ease),
    );
  }, [fill, promoted, demoted, rankAfter.progress, reduceMotion]);

  const barStyle = useAnimatedStyle(() => ({ width: `${fill.value * 100}%` }));

  const heading = !placedBefore
    ? t.placedIn
    : promoted
      ? t.promotedTo
      : demoted
        ? t.demotedTo
        : t.yourDivision;
  const afterLabel = ranks.label(rankAfter);
  const next = nextLabel(rankAfter, after, t, ranks.label);
  const delta = after - before;
  const eloColor = delta > 0 ? 'primarySoft' : delta < 0 ? 'danger' : 'textStrong';

  return (
    // Card sólo lee su etiqueta si es un botón: la lleva la caja.
    <View
      accessible
      accessibilityLabel={`${heading} ${afterLabel}. ${placedBefore ? t.eloBeforeAfterA11y(before, after) + '. ' : ''}${next}`}
    >
      <Card style={[styles.division, promoted && styles.promoted, demoted && styles.demoted]}>
        <RankEmblemForRating rating={after} size={44} />
        <View style={styles.flex}>
          <View style={styles.rankRow}>
            {/* Cambió de división: la flecha lo dice (el texto entero, para el lector de pantalla). */}
            {promoted || !placedBefore ? (
              <ArrowUp color={colors.primarySoft} size={18} strokeWidth={3} />
            ) : demoted ? (
              <ArrowDown color={colors.danger} size={18} strokeWidth={3} />
            ) : null}
            <Text
              variant="heading"
              color={promoted || !placedBefore ? 'primarySoft' : demoted ? 'danger' : 'textStrong'}
              style={styles.flexShrink}
              numberOfLines={1}
            >
              {afterLabel}
            </Text>
            {/* ELO de antes → ahora (al posicionarte por primera vez no hay «antes»). */}
            <View style={styles.eloChange}>
              {placedBefore ? (
                <>
                  <Text variant="bodyStrong" color="textMuted" style={styles.tabular}>
                    {before}
                  </Text>
                  <ArrowRight color={colors.textMuted} size={16} />
                </>
              ) : null}
              <Text variant="heading" color={eloColor} style={styles.tabular}>
                {after}
              </Text>
              <Text variant="caption">ELO</Text>
            </View>
          </View>
          <View style={styles.track}>
            <Animated.View style={[styles.fill, barStyle]}>
              <LinearGradient
                colors={gradients.primary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
          <Text variant="caption">{next}</Text>
        </View>
      </Card>
    </View>
  );
}

/** «Faltan 38 ELO para Bronce II», o el tope si no hay más divisiones. */
function nextLabel(
  rank: RankInfo,
  rating: number,
  t: (typeof battleStrings)['es'],
  label: (rank: RankInfo) => string,
) {
  if (rank.nextStepMin === null) return t.topOfLadder;
  const next = label(getRank(rank.nextStepMin));
  return t.eloToNext(Math.max(1, rank.nextStepMin - Math.floor(rating)), next);
}

const BAR = 8;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { gap: spacing.sm, alignItems: 'stretch' },
    titles: { alignItems: 'center', gap: spacing.xxs },
    title: { fontSize: 40, lineHeight: 46 },
    // El tamaño lo da resultFoxSize (cuadrado, según el alto de la pantalla).
    foxWrap: {
      alignSelf: 'center',
      marginVertical: -spacing.md,
    },
    fox: { width: '100%', height: '100%' },
    rankRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    flexShrink: { flexShrink: 1 },
    eloChange: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
    tabular: { fontVariant: ['tabular-nums'] },
    // Baja, como la de XP: así el zorro tiene más lugar.
    division: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.sm,
    },
    promoted: { borderColor: colors.primaryBright },
    demoted: { borderColor: colors.dangerStrong },
    flex: { flex: 1, gap: spacing.xxs },
    track: {
      height: BAR,
      borderRadius: BAR / 2,
      backgroundColor: colors.surfaceHighlight,
      overflow: 'hidden',
      marginTop: spacing.xs,
    },
    fill: { height: '100%', borderRadius: BAR / 2, overflow: 'hidden' },
  }),
);
