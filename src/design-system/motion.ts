import { FadeIn } from 'react-native-reanimated';

/**
 * Entrada tranquila para pantallas y listas: sólo aparece (fundido corto), sin resorte, zoom ni
 * desplazamiento. Las escalonadas quedan casi juntas: el retraso nunca pasa de 150 ms.
 *
 * Regla: nada de springify/ZoomIn/FadeInDown/FadeInRight en el flujo normal; se reservan para
 * festejos puntuales (subir de rango, nivel, resultado).
 */
export const calmEnter = (delayMs = 0) => FadeIn.duration(200).delay(Math.min(delayMs, 150));
