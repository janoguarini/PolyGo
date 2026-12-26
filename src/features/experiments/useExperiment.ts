import { useEffect, useState } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';

import type { ExperimentFlag } from './config';
import { OUT, enterExperiment, mayRun, type Decision } from './enter';

/**
 * Grupo de esta persona para la pantalla que se está por mostrar. Se decide una sola vez por visita.
 *
 * `eligible`: true = le toca (se lee el flag); false = no le toca; null = todavía no se sabe.
 * `maxWaitMs`: la pantalla espera la decisión (`settled`) hasta ese tiempo; después se ve como hoy y la
 * persona no se cuenta. Con la prueba apagada no se espera nada.
 */
export function useExperiment(
  flag: ExperimentFlag,
  eligible: boolean | null,
  maxWaitMs?: number,
): Decision & { settled: boolean } {
  const userId = useAuth().session?.user.id;
  const holds = maxWaitMs !== undefined;
  const [skip] = useState(() => holds && !mayRun(flag));
  const [decision, setDecision] = useState<Decision | null>(null);
  const open = !skip && decision === null;

  useEffect(() => {
    if (!open || eligible !== true) return;
    let cancelled = false;
    void enterExperiment(flag, userId, () => cancelled)
      .catch(() => OUT)
      .then((d) => {
        if (!cancelled) setDecision(d);
      });
    return () => {
      cancelled = true;
    };
  }, [open, eligible, flag, userId]);

  useEffect(() => {
    if (!open || maxWaitMs === undefined) return;
    const id = setTimeout(() => setDecision(OUT), maxWaitMs);
    return () => clearTimeout(id);
  }, [open, maxWaitMs]);

  return { ...(decision ?? OUT), settled: !open || eligible === false };
}
