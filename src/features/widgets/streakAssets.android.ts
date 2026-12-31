import type { StreakFiles } from './streakAssets';

export type { StreakFiles } from './streakAssets';

/**
 * Android no copia nada: el zorro y la llama son recursos nativos que el layout pide por nombre
 * (plugins/withAndroidWidgetArt.js). En la versión de tienda las imágenes de la app no son archivos y
 * copiarlas fallaba. Este archivo aparte también evita empaquetar los fondos que sólo usa iOS.
 */
export function ensureStreakFiles(_widgetsDirectory: string): Promise<StreakFiles | null> {
  return Promise.resolve(null);
}
