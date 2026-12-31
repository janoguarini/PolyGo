import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { accountFlagsReady, loadAccountFlags, onAccountFlagsReady } from '@/lib/analytics';

import type { ExperimentFlag, ExperimentVariant } from './config';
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

/**
 * Lo mismo para lo que se arma por detrás, sin pantalla que pueda cambiar a la vista (los avisos): si los
 * flags de PostHog llegan después de arrancar la app, se vuelve a evaluar cuando están listos. Si esa carga
 * falló, se vuelve a pedir al volver a la app.
 */
export function useBackgroundExperiment(
  flag: ExperimentFlag,
  eligible: boolean,
): ExperimentVariant | null {
  const userId = useAuth().session?.user.id;
  const [variant, setVariant] = useState<ExperimentVariant | null>(null);
  const open = eligible && variant === null;

  useEffect(() => {
    if (!open || !userId) return;
    let cancelled = false;
    const enter = () =>
      void enterExperiment(flag, userId, () => cancelled)
        .catch(() => OUT)
        .then((d) => {
          if (!cancelled && d.variant) setVariant(d.variant);
        });
    enter();
    const stop = onAccountFlagsReady(enter);
    const state = AppState.addEventListener('change', (next) => {
      if (next === 'active' && !accountFlagsReady(userId)) loadAccountFlags(userId);
    });
    return () => {
      cancelled = true;
      stop();
      state.remove();
    };
  }, [open, flag, userId]);

  return variant;
}
