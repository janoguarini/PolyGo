import { Easing, FadeIn, Keyframe } from 'react-native-reanimated';

/**
 * Entrada tranquila para pantallas y listas: sólo aparece (fundido corto), sin resorte, zoom ni
 * desplazamiento. Las escalonadas quedan casi juntas: el retraso nunca pasa de 150 ms.
 *
 * Regla: nada de springify/ZoomIn/FadeInDown/FadeInRight en el flujo normal; se reservan para
 * festejos puntuales (subir de rango, nivel, resultado).
 */
export const calmEnter = (delayMs = 0) => FadeIn.duration(200).delay(Math.min(delayMs, 150));

/**
 * Festejo leve: se funde y crece apenas (de 92 % a 100 %), sin resorte ni rebote. Para lo que tiene
 * que notarse un poco (la racha que sube) sin sacudir la pantalla.
 */
export const softPop = (delayMs = 0, from = 0.92) =>
  new Keyframe({
    0: { opacity: 0, transform: [{ scale: from }] },
    100: { opacity: 1, transform: [{ scale: 1 }], easing: Easing.out(Easing.cubic) },
  })
    .duration(320)
    .delay(delayMs);
