import { useEventListener } from 'expo';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView, type VideoPlayer } from 'expo-video';
import { useEffect, useRef, useState } from 'react';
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
import { AppImage } from '@/design-system/components/AppImage';

/**
 * Video del zorro festejando (ElevenLabs · Seedance 2.5: el tramo de 1,1 s a 2,1 s, interpolado a
 * 60 fps, 0,93 s a 720×610, sin audio: el «¡wujuu!» es aparte). La entrada (sube desde abajo) y la
 * salida (baja) son animaciones de la app, no del video: van a 60 fps y no alargan el festejo.
 * El cuerpo del zorro toca el borde de abajo del video, por eso va pegado al borde de abajo de la
 * pantalla. Su fondo es un color liso: la pantalla usa el mismo y el borde de arriba se difumina.
 */
const FOX_CHEER_VIDEO = require('../../../../assets/videos/fox-cheer.mp4') as number;
/** Primer cuadro del video, como foto: se ve aunque el video no llegue a dibujarse. */
const FOX_CHEER_POSTER = require('../../../../assets/videos/fox-cheer-poster.jpg') as number;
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
 *
 * Está montado (invisible) durante TODA la lección, no sólo en el festejo: así el video ya está
 * conectado a su vista y con el primer cuadro dibujado cuando llegan las 5 correctas. Montarlo recién
 * ahí hacía que en el iPhone el video tardara en aparecer y, como el festejo dura 1,2 s, a veces se
 * oía el «¡wujuu!» sin ver al zorro. Además, debajo del video está la foto fija del zorro (su primer
 * cuadro, incluida en la app): si el video no llega a dibujarse, el zorro se ve igual. Siempre.
 * `count` null = escondido.
 */
export function FoxCheer({
  count,
  player,
  title,
  onDone,
}: {
  count: number | null;
  player: VideoPlayer;
  /** En lugar de «¡5 correctas!» (el Coach: «¡5 seguidas!»). */
  title?: string;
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
  const closing = useRef(true);
  // El video ya dibujó su primer cuadro: desde ahí tapa la foto (que queda abajo por las dudas).
  const [videoReady, setVideoReady] = useState(false);
  // El festejo a la vista: se fija al llegar un número nuevo y se borra al terminar de irse.
  const [shown, setShown] = useState<number | null>(null);
  const [lastCount, setLastCount] = useState<number | null>(null);
  if (count !== lastCount) {
    setLastCount(count);
    if (count !== null) setShown(count);
  }

  const finish = () => {
    setShown(null);
    onDone();
  };
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    player.pause();
    rise.value = withTiming(0, { duration: EXIT_MS, easing: Easing.in(Easing.cubic) });
    opacity.value = withTiming(0, { duration: EXIT_MS }, (done) => {
      if (done) runOnJS(finish)();
    });
  };

  useEffect(() => {
    if (count === null) {
      // La lección siguió sin esperar al festejo: se va (si estaba a la vista).
      close();
      return;
    }
    closing.current = false;
    opacity.value = withTiming(1, { duration: 120 });
    rise.value = withTiming(1, { duration: ENTER_MS, easing: Easing.out(Easing.back(1.6)) });
    // Desde el principio (el mismo reproductor sirve para todos los festejos de la lección).
    try {
      player.replay();
    } catch {
      // Sin video igual se ve la foto del zorro.
    }
    const cap = setTimeout(close, CLOSE_AT_MS);
    return () => clearTimeout(cap);
    // Una vez por festejo (cambia `count`: 5, 10, 15…).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);
  useEventListener(player, 'playToEnd', close);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const foxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - rise.value) * videoHeight }],
  }));
  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.7 + rise.value * 0.3 }],
  }));
  const visible = shown !== null;
  // Una frase distinta cada vez (5, 10, 15…), siempre la misma para el mismo número.
  const line = visible ? t.lines[(Math.floor(shown / 5) - 1) % t.lines.length]! : '';

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.screen, style]}
      pointerEvents={visible ? 'auto' : 'none'}
      accessibilityElementsHidden={!visible}
      importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
    >
      <Pressable
        style={styles.fill}
        onPress={close}
        disabled={!visible}
        accessibilityRole="button"
        accessibilityLabel={visible ? `${title ?? t.title(shown)} ${line}` : undefined}
        accessibilityLiveRegion="polite"
      >
        <Animated.View style={[styles.titles, titleStyle]}>
          {visible ? (
            <>
              <Text variant="display" color="textStrong" align="center">
                {title ?? t.title(shown)}
              </Text>
              <Text variant="title" color="gold" align="center">
                {line}
              </Text>
            </>
          ) : null}
        </Animated.View>
        <Animated.View
          style={[{ width: videoWidth, height: videoHeight }, foxStyle]}
          pointerEvents="none"
        >
          <AppImage
            source={FOX_CHEER_POSTER}
            style={[StyleSheet.absoluteFill, { width: videoWidth, height: videoHeight }]}
            resizeMode="contain"
            fadeDuration={0}
          />
          <VideoView
            player={player}
            style={{ width: videoWidth, height: videoHeight, opacity: videoReady ? 1 : 0 }}
            contentFit="contain"
            nativeControls={false}
            allowsPictureInPicture={false}
            // Android: la vista se anima (opacidad y desplazamiento); SurfaceView no lo respeta.
            surfaceType="textureView"
            useExoShutter={false}
            onFirstFrameRender={() => setVideoReady(true)}
          />
          <LinearGradient colors={[FOX_CHEER_BG, `${FOX_CHEER_BG}00`]} style={styles.fadeTop} />
        </Animated.View>
        {visible ? <Confetti key={shown} pieces={20} /> : null}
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
