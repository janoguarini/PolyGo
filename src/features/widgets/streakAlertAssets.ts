import type { StreakAlertFox } from './streakAlert';

/**
 * Ilustraciones de la Live Activity «Salva tu racha» (assets/widgets/lock, PNG 1086 × 362 a sangre).
 * La actividad corre en la extensión de widgets y sólo lee la carpeta compartida
 * (`widgetsDirectory`): se copian ahí UNA vez por versión, como las del widget «Racha» de inicio
 * (streakAssets.ts), con nombres propios para no mezclarse.
 */

/** Subir al cambiar las imágenes: los nombres nuevos fuerzan una copia nueva. */
export const STREAK_ALERT_ASSETS_VERSION = 1;

const MODULES: Record<StreakAlertFox, number> = {
  'sad-hourglass': require('../../../assets/widgets/lock/sad-hourglass.png'),
  'sad-please': require('../../../assets/widgets/lock/sad-please.png'),
  'sad-panic': require('../../../assets/widgets/lock/sad-panic.png'),
  'sad-raincloud': require('../../../assets/widgets/lock/sad-raincloud.png'),
};

export type StreakAlertFiles = Readonly<Record<StreakAlertFox, string>>;

let pending: Promise<StreakAlertFiles | null> | null = null;

/** Deja las imágenes en la carpeta del widget y devuelve sus URIs (null si no se pudo). */
export function ensureStreakAlertFiles(widgetsDirectory: string): Promise<StreakAlertFiles | null> {
  if (!widgetsDirectory) return Promise.resolve(null);
  pending ??= copyAll(widgetsDirectory).catch(() => {
    pending = null; // un fallo pasajero se reintenta en la próxima sincronización
    return null;
  });
  return pending;
}

async function copyAll(widgetsDirectory: string): Promise<StreakAlertFiles> {
  /* eslint-disable @typescript-eslint/no-require-imports */
  const { File } = require('expo-file-system') as typeof import('expo-file-system');
  const { Asset } = require('expo-asset') as typeof import('expo-asset');
  /* eslint-enable @typescript-eslint/no-require-imports */
  const out = {} as Record<StreakAlertFox, string>;
  for (const [name, mod] of Object.entries(MODULES) as [StreakAlertFox, number][]) {
    const target = new File(widgetsDirectory, `streak-alert-v${STREAK_ALERT_ASSETS_VERSION}-${name}.png`);
    if (!target.exists) {
      const asset = await Asset.fromModule(mod).downloadAsync();
      if (!asset.localUri) throw new Error(`streak alert: sin archivo local para ${name}`);
      await new File(asset.localUri).copy(target);
    }
    out[name] = target.uri;
  }
  return out;
}

/** Sólo para tests. */
export function resetStreakAlertFilesForTests(): void {
  pending = null;
}
