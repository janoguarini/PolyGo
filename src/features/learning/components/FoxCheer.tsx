import { useEventListener } from 'expo';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Text, spacing, themedStyles } from '@/design-system';
import { Confetti } from '@/features/battle/components/Confetti';
import { useStrings } from '@/i18n';

import { cheerStrings } from '../strings';

/**
 * Video del zorro festejando (ElevenLabs · Seedance 2.5: el tramo de 1,1 s a 2,1 s, interpolado a
 * 60 fps, 0,93 s a 720×610, sin audio: el «¡wujuu!» es aparte). La entrada (sube desde abajo) y la
 * salida (baja) son animaciones de la app, no del video: van a 60 fps y no alargan el festejo.
 * El cuerpo del zorro toca el borde de abajo del video, por eso va pegado al borde de abajo de la
 * pantalla. Su fondo es un color liso: la pantalla usa el mismo y el borde de arriba se difumina.
 */
const FOX_CHEER_VIDEO = require('../../../../assets/videos/fox-cheer.mp4') as number;
/** Color de fondo del video (muestreado de sus cuadros). */
export const FOX_CHEER_BG = '#090918';
/**
 * Tope: a esta altura empieza a irse aunque el video no haya terminado. Con la salida, el festejo
 * entero nunca pasa de 1,5 s (pedido explícito: más largo resta en vez de sumar).
 */
const CLOSE_AT_MS = 1200;
/** Ancho / alto del video (recortado justo donde termina el cuerpo del zorro). */
const VIDEO_ASPECT = 720 / 610;
const ENTER_MS = 220;
const EXIT_MS = 220;
/** Cuándo suena el «¡wujuu!» desde que aparece el festejo (mientras el zorro sube). */
export const FOX_CHEER_SOUND_DELAY_MS = 80;

/**
 * Reproductor del festejo, creado al entrar en la lección para que el video ya esté cargado cuando
 * llegan las 5 correctas (arranca sin demora). Sin `enabled`, no carga nada.
 */
export function useFoxCheerPlayer(enabled: boolean): VideoPlayer {
  return useVideoPlayer(enabled ? FOX_CHEER_VIDEO : null, (player) => {
    player.muted = true;
    player.loop = false;
    // No corta la voz de pronunciación ni la música del usuario.
    player.audioMixingMode = 'mixWithOthers';
  });
}

/**
 * Festejo del zorro cada 5 respuestas correctas de la lección: una pantalla propia (tapa la lección)
 * con el video del zorro y «¡5 correctas!». Se va sola cuando termina el video; tocarla la cierra antes.
 */
export function FoxCheer({
  count,
  player,
  onDone,
}: {
  count: number;
  player: VideoPlayer;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(cheerStrings);
  const { width } = useWindowDimensions();
  const videoWidth = Math.min(width, 520);
  const videoHeight = videoWidth / VIDEO_ASPECT;
  const opacity = useSharedValue(0);
  // 0 = abajo, fuera de la pantalla; 1 = en su lugar.
  const rise = useSharedValue(0);
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    rise.value = withTiming(0, { duration: EXIT_MS, easing: Easing.in(Easing.cubic) });
    opacity.value = withTiming(0, { duration: EXIT_MS }, (done) => {
      if (done) runOnJS(onDone)();
    });
  };

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 120 });
    rise.value = withTiming(1, { duration: ENTER_MS, easing: Easing.out(Easing.back(1.6)) });
    // Desde el principio (el mismo reproductor sirve para todos los festejos de la lección).
    player.replay();
    const cap = setTimeout(close, CLOSE_AT_MS);
    return () => {
      clearTimeout(cap);
      player.pause();
    };
    // Una vez por festejo (el componente se monta con key = número de correctas).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEventListener(player, 'playToEnd', close);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const foxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - rise.value) * videoHeight }],
  }));
  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.7 + rise.value * 0.3 }],
  }));
  // Una frase distinta cada vez (5, 10, 15…), siempre la misma para el mismo número.
  const line = t.lines[(Math.floor(count / 5) - 1) % t.lines.length]!;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, style]}>
      <Pressable
        style={styles.fill}
        onPress={close}
        accessibilityRole="button"
        accessibilityLabel={`${t.title(count)} ${line}`}
        accessibilityLiveRegion="polite"
      >
        <Animated.View style={[styles.titles, titleStyle]}>
          <Text variant="display" color="textStrong" align="center">
            {t.title(count)}
          </Text>
          <Text variant="title" color="gold" align="center">
            {line}
          </Text>
        </Animated.View>
        <Animated.View
          style={[{ width: videoWidth, height: videoHeight }, foxStyle]}
          pointerEvents="none"
        >
          <VideoView
            player={player}
            style={{ width: videoWidth, height: videoHeight }}
            contentFit="contain"
            nativeControls={false}
            allowsPictureInPicture={false}
          />
          <LinearGradient colors={[FOX_CHEER_BG, `${FOX_CHEER_BG}00`]} style={styles.fadeTop} />
        </Animated.View>
        <Confetti pieces={20} />
      </Pressable>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    screen: { backgroundColor: FOX_CHEER_BG, zIndex: 10 },
    fill: { flex: 1, alignItems: 'center' },
    titles: { flex: 1, justifyContent: 'center', gap: spacing.xs, paddingHorizontal: spacing.xl },
    fadeTop: { position: 'absolute', top: 0, left: 0, right: 0, height: 48 },
  }),
);
