import { useRef } from 'react';
import { Easing, withTiming } from 'react-native-reanimated';

/**
 * Microanimaciones compartidas: lo que se abre al tocar algo «sale» de ese algo, rápido y con un
 * mínimo sobrepaso. Ajustar acá cambia toda la app.
 */

/** Cuánto dura la salida. Arranca al apoyar el dedo, así que no suma espera. */
export const POP_MS = 220;
/** Desde qué tamaño sale (0.5 = la mitad): cuanto más chico, más se nota que sale del botón. */
export const POP_FROM = 0.5;

/**
 * Animación de entrada (`entering`) para globos y recuadros: crece desde su `transformOrigin` (poné
 * ahí el punto del botón que lo abrió). Corre en el hilo de UI: no frena la app.
 */
export function popIn() {
  'worklet';
  const ease = { duration: POP_MS, easing: Easing.out(Easing.back(1.3)) };
  return {
    initialValues: { opacity: 0, transform: [{ translateY: -14 }, { scale: POP_FROM }] },
    animations: {
      opacity: withTiming(1, { duration: 110 }),
      transform: [{ translateY: withTiming(0, ease) }, { scale: withTiming(1, ease) }],
    },
  };
}

/**
 * Acción al apoyar el dedo (onPressIn), no al soltarlo: lo que se abre aparece en el mismo instante en
 * que el botón se hunde. onPress queda para los lectores de pantalla, que activan sin pressIn; tras un
 * pressIn reciente no repite. Usar sólo para abrir/cerrar cosas, no para acciones con consecuencias.
 */
export function useInstantPress(action: () => void) {
  const pressedInAt = useRef(0);
  return {
    onPressIn: () => {
      pressedInAt.current = Date.now();
      action();
    },
    onPress: () => {
      if (Date.now() - pressedInAt.current > 1500) action();
    },
  };
}
