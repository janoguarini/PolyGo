import {
  accountFlagsReady,
  exposeExperiment,
  loadAccountFlags,
  peekExperiment,
} from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

import { EXPERIMENTS, type ExperimentFlag, type ExperimentVariant } from './config';
import { clearForced, forceAllowed, loadForced } from './force';

export interface Decision {
  /** null = no entra en la prueba: la app se ve como hoy. */
  variant: ExperimentVariant | null;
  forced: boolean;
}

export const OUT: Decision = { variant: null, forced: false };

/** Grupo guardado por cuenta. Que exista quiere decir también que PostHog ya contó a la persona. */
const groupKey = (flag: ExperimentFlag, userId: string) => `polygo.exp.${flag}.${userId}`;

async function storedGroup(
  flag: ExperimentFlag,
  userId: string,
): Promise<ExperimentVariant | null> {
  try {
    const raw = await deviceStorage.getItem(groupKey(flag, userId));
    return raw === 'control' || raw === 'test' ? raw : null;
  } catch {
    return null;
  }
}

/** ¿Puede haber algo que decidir? Si no, la pantalla se dibuja ya mismo, sin esperar nada. */
export function mayRun(flag: ExperimentFlag): boolean {
  return forceAllowed() || peekExperiment(flag) !== null;
}

/**
 * Entra en la prueba; se llama justo antes de mostrar su pantalla y sólo si la persona corresponde.
 *
 * 1. Forzado (development y preview): ese grupo, sin avisar a PostHog.
 * 2. Prueba apagada o sin cargar: como hoy, aunque el teléfono tenga un grupo guardado.
 * 3. Con grupo guardado: el mismo de siempre (ya se avisó cuando se guardó).
 * 4. Primera vez: se lee el flag de ESTA cuenta, sale el aviso a PostHog y se guarda el grupo.
 *
 * `cancelled`: la pantalla ya no espera la respuesta; entonces no se cuenta a la persona.
 */
export async function enterExperiment(
  flag: ExperimentFlag,
  userId: string | undefined,
  cancelled: () => boolean = () => false,
): Promise<Decision> {
  const force = (await loadForced())[flag];
  if (force) return { variant: force, forced: true };
  if (!userId || peekExperiment(flag) === null) return OUT;

  const stored = await storedGroup(flag, userId);
  if (cancelled()) return OUT;
  if (stored) return { variant: stored, forced: false };

  if (!accountFlagsReady(userId)) {
    loadAccountFlags(userId);
    return OUT;
  }
  const variant = exposeExperiment(flag);
  if (!variant) return OUT;
  // Sin esperar: desde el aviso, la persona ve su grupo sí o sí. Si no se pudo guardar, la próxima vez
  // PostHog da el mismo grupo para esta cuenta.
  void deviceStorage.setItem(groupKey(flag, userId), variant).catch(() => {});
  return { variant, forced: false };
}

/** «Reiniciar pruebas» de Ajustes: todo en Normal y sin grupos guardados. */
export async function resetExperiments(userId: string | undefined) {
  await clearForced();
  if (!userId) return;
  await Promise.all(
    Object.values(EXPERIMENTS).map((flag) => deviceStorage.removeItem(groupKey(flag, userId))),
  );
}
