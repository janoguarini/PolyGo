import * as Application from 'expo-application';
import { Platform } from 'react-native';

/**
 * Datos chicos de ESTA instalación, en la carpeta de documentos de la app: se borran al desinstalar. El
 * llavero del iPhone (deviceStorage) sobrevive, y una copia de seguridad de Android puede devolver el
 * archivo viejo; por eso el archivo también anota de qué instalación es y, si no es esta, no cuenta.
 */
type FileSystem = typeof import('expo-file-system');

function open(name: string) {
  if (Platform.OS === 'web') return null;
  // Carga diferida: en web y en las pruebas que no tocan el disco no hace falta el módulo nativo.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { File, Paths } = require('expo-file-system') as FileSystem;
  return new File(Paths.document, name);
}

/** Cuándo se instaló la app (no cambia al actualizarla). 0 si el teléfono no lo dice. */
export async function installedAt(): Promise<number> {
  try {
    return (await Application.getInstallationTimeAsync()).getTime();
  } catch {
    return 0;
  }
}

export async function readInstallFile<T>(name: string): Promise<T | null> {
  try {
    const file = open(name);
    if (!file?.exists) return null;
    const { install, data } = JSON.parse(await file.text()) as { install?: number; data?: T };
    // Un minuto de margen: los dos relojes no son el mismo.
    if (typeof install !== 'number' || (await installedAt()) > install + 60_000) return null;
    return data ?? null;
  } catch {
    return null;
  }
}

export async function writeInstallFile(name: string, data: unknown): Promise<void> {
  const file = open(name);
  if (!file) return;
  await file.write(JSON.stringify({ install: await installedAt(), data }));
}
