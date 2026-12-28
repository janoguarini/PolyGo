import { useEffect, useRef, useState, type ReactNode } from 'react';

import { xpProgress } from '@shared/xp';

import { useXp, type XpState } from './api';
import { requestLevelUp } from './levelUpBus';
import { LevelUpMoment } from './LevelUpMoment';

/** Si el servidor no confirma el nivel a este tiempo de tocar «Siguiente», se sigue sin las pantallas. */
export const CONFIRM_MS = 4_000;
/** Lo que se dejan puestas mientras dura la transición a otra pantalla (como useCelebrationGate). */
const RELEASE_MS = 1_000;

/**
 * Las pantallas de nivel («Nivel 10» y «Tu camino») entre los resultados y lo que sigue. Nada avanza
 * solo: `guard(key)` envuelve los botones de los resultados, y si subiste de nivel los muestra antes de
 * hacer `actions[key]`. El nivel lo confirma siempre el servidor: `predictedGain` sólo adelanta que el
 * botón diga «Siguiente».
 *
 * Quien se va por otro lado (atrás de Android) las ve al volver a un lugar tranquilo (XpCelebration).
 */
export function useLevelUpGate<K extends string>({
  before,
  predictedGain,
  actions,
  staysHere,
}: {
  before: XpState | null | undefined;
  predictedGain?: number;
  actions: Record<K, () => void>;
  /** Acción que sigue en esta misma pantalla (jugar otra): se cierran en el momento. */
  staysHere?: NoInfer<K>;
}): {
  /** Subiste de nivel y todavía no lo viste. */
  expected: boolean;
  /** Se tocó el botón y falta que el servidor confirme. */
  waiting: boolean;
  screen: ReactNode;
  guard: (key: K) => () => void;
} {
  const xp = useXp().data;
  const [pressed, setPressed] = useState<K | null>(null);
  const [seen, setSeen] = useState(0);
  const from = before?.level ?? 0;
  const confirmed = before && xp && xp.level > from ? xp.level : 0;
  const predicted = before && predictedGain ? xpProgress(before.total + predictedGain).level : 0;
  const ready = confirmed > seen;
  const expected = ready || (predicted > from && predicted > seen);
  const waiting = pressed !== null && !ready;

  // Siempre la acción del último render (p. ej. el festejo de racha que se supo mientras tanto).
  const latest = useRef(actions);
  const missed = useRef<{ from: number; to: number } | null>(null);
  useEffect(() => {
    latest.current = actions;
    missed.current = ready && pressed === null ? { from, to: confirmed } : null;
  });
  const release = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (release.current) clearTimeout(release.current);
      if (missed.current) requestLevelUp(missed.current);
    },
    [],
  );

  useEffect(() => {
    if (!waiting || pressed === null) return;
    const timer = setTimeout(() => {
      setSeen(predicted);
      setPressed(null);
      latest.current[pressed]();
    }, CONFIRM_MS);
    return () => clearTimeout(timer);
  }, [waiting, pressed, predicted]);

  const guard = (key: K) => () => {
    if (expected) setPressed(key);
    else actions[key]();
  };

  const finish = () => {
    // Un segundo toque no repite la acción (volvería dos pantallas).
    if (pressed === null || release.current) return;
    const close = () => {
      release.current = null;
      setSeen(confirmed);
      setPressed(null);
    };
    if (pressed === staysHere) close();
    else release.current = setTimeout(close, RELEASE_MS);
    latest.current[pressed]();
  };

  const screen =
    pressed !== null && ready ? (
      <LevelUpMoment from={from} to={confirmed} xp={xp} onClose={finish} />
    ) : null;
  return { expected, waiting, screen, guard };
}
