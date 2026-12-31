import type { StreakFileName } from './streak';

/**
 * Fondos y llama del widget «Racha». El widget corre en otro proceso (extensión de iOS / proveedor de
 * Android) y sólo puede leer imágenes de la carpeta compartida de expo-widgets (`widgetsDirectory`),
 * nunca de Internet. Vienen dentro de la app (assets/widgets/streak, sin descargas) y se copian a esa
 * carpeta UNA vez por versión: si el archivo ya está, no se vuelve a copiar.
 */

/** Subir al cambiar las imágenes: los nombres nuevos fuerzan una copia nueva. */
export const STREAK_ASSETS_VERSION = 1;

const MODULES: Record<StreakFileName, number> = {
  'sad-room-rain': require('../../../assets/widgets/streak/sad-room-rain.jpg'),
  'sad-park-rain': require('../../../assets/widgets/streak/sad-park-rain.jpg'),
  'sad-room-tea': require('../../../assets/widgets/streak/sad-room-tea.jpg'),
  'happy-confetti': require('../../../assets/widgets/streak/happy-confetti.jpg'),
  'happy-mountain': require('../../../assets/widgets/streak/happy-mountain.jpg'),
  'happy-park': require('../../../assets/widgets/streak/happy-park.jpg'),
  'sad-campfire': require('../../../assets/widgets/streak/sad-campfire.jpg'),
  'sad-blanket': require('../../../assets/widgets/streak/sad-blanket.jpg'),
  'sad-flower': require('../../../assets/widgets/streak/sad-flower.jpg'),
  'happy-trophy': require('../../../assets/widgets/streak/happy-trophy.jpg'),
  'happy-surf': require('../../../assets/widgets/streak/happy-surf.jpg'),
  'happy-rocket': require('../../../assets/widgets/streak/happy-rocket.jpg'),
  flame: require('../../../assets/widgets/streak/flame.png'),
  'flame-off': require('../../../assets/widgets/streak/flame-off.png'),
};

export type StreakFiles = Readonly<Record<StreakFileName, string>>;

const fileName = (name: string) =>
  `streak-v${STREAK_ASSETS_VERSION}-${name}.${name.startsWith('flame') ? 'png' : 'jpg'}`;

let pending: Promise<StreakFiles | null> | null = null;

/**
 * Deja los archivos en la carpeta del widget y devuelve sus URIs. Se resuelve una sola vez por
 * sesión de la app (los siguientes llamados reusan el resultado). null si no se pudo (sin módulo
 * nativo, sin carpeta compartida): el widget se ve igual, con el violeta de fondo.
 */
export function ensureStreakFiles(widgetsDirectory: string): Promise<StreakFiles | null> {
  if (!widgetsDirectory) return Promise.resolve(null);
  pending ??= copyAll(widgetsDirectory).catch(() => {
    pending = null; // un fallo pasajero se reintenta en la próxima sincronización
    return null;
  });
  return pending;
}

async function copyAll(widgetsDirectory: string): Promise<StreakFiles> {
  /* eslint-disable @typescript-eslint/no-require-imports */
  const { File } = require('expo-file-system') as typeof import('expo-file-system');
  const { Asset } = require('expo-asset') as typeof import('expo-asset');
  /* eslint-enable @typescript-eslint/no-require-imports */
  const out = {} as Record<StreakFileName, string>;
  for (const [name, mod] of Object.entries(MODULES) as [StreakFileName, number][]) {
    const target = new File(widgetsDirectory, fileName(name));
    if (!target.exists) {
      const asset = await Asset.fromModule(mod).downloadAsync();
      if (!asset.localUri) throw new Error(`streak widget: sin archivo local para ${name}`);
      await new File(asset.localUri).copy(target);
    }
    out[name] = target.uri;
  }
  return out;
}

/** Sólo para tests. */
export function resetStreakFilesForTests(): void {
  pending = null;
}
