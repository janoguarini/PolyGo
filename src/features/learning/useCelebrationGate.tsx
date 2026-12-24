import { useEffect, useRef, useState, type ReactNode } from 'react';

import { useMyProfile } from '@/features/profile/hooks';

import type { LearningSummary } from './api';
import { DailyCelebration } from './components/DailyCelebration';
import { useLearningSummary } from './hooks';
import { celebrationFor } from './streak';

/** Si la acción debía salir de la pantalla y no salió, el festejo se cierra igual a este tiempo. */
export const RELEASE_MS = 1000;

interface Pending {
  action: () => void;
  staysHere: boolean;
}

/**
 * Festejo de racha / objetivo diario entre los resultados de una sesión y lo que sigue.
 * Guarda el resumen de antes de la sesión y lo compara con el que se refresca al guardarla.
 * `guard(action)` envuelve los botones de los resultados: la primera vez muestra el festejo y
 * al continuar ejecuta la acción.
 *
 * `staysHere`: la acción sigue en esta misma pantalla (jugar otra partida), así que el festejo se
 * cierra en el momento; si no, taparía la partida nueva. Las que navegan lo dejan puesto mientras
 * dura la transición, para que no se vean los resultados de fondo.
 */
export function useCelebrationGate(
  submit: { isSuccess: boolean; submittedAt: number },
  enabled = true,
): {
  screen: ReactNode;
  guard: (action: () => void, options?: { staysHere?: boolean }) => () => void;
} {
  const summary = useLearningSummary();
  const goal = useMyProfile().data?.profile.daily_goal_minutes;
  const [before, setBefore] = useState<LearningSummary | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [shown, setShown] = useState(false);
  /** Ya se tocó «Continuar»: un segundo toque no repite la acción (volvería dos pantallas). */
  const release = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (release.current) clearTimeout(release.current);
    },
    [],
  );

  // Sólo vale una foto tomada antes de enviar la sesión.
  if (enabled && !before && summary.data && !submit.submittedAt) setBefore(summary.data);

  const after = summary.data;
  const fresh = submit.isSuccess && after && summary.dataUpdatedAt > submit.submittedAt;
  const celebration =
    enabled && fresh && before && goal !== undefined ? celebrationFor(before, after, goal) : null;

  const guard =
    (action: () => void, { staysHere = false }: { staysHere?: boolean } = {}) =>
    () => {
      if (celebration && !shown) {
        setShown(true);
        setPending({ action, staysHere });
      } else {
        action();
      }
    };

  const onContinue = () => {
    if (!pending || release.current) return;
    if (pending.staysHere) setPending(null);
    else release.current = setTimeout(() => setPending(null), RELEASE_MS);
    pending.action();
  };

  const screen =
    pending && celebration ? (
      <DailyCelebration celebration={celebration} onContinue={onContinue} />
    ) : null;
  return { screen, guard };
}
