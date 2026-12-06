import type { QueryClient } from '@tanstack/react-query';

import { coachKeys, type CoachStatus } from '@/features/coach/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';

import { energyKeys, type EnergyReading } from './api';
import { entitlementKeys } from './entitlements';

/**
 * Después de pagar Plus: lo que está en caché pasa a Plus AL INSTANTE (el Coach deja empezar la
 * sesión, la energía deja de contar) y todo lo que depende de Plus se vuelve a leer del servidor
 * (errores con texto bloqueado del Coach, patrones, misiones…). Así, al volver del paywall la
 * pantalla ya está desbloqueada, sin salir y entrar.
 *
 * `confirmed`: el servidor ya confirmó el derecho (plus-store sync). Sólo entonces se marca Plus en
 * caché; si todavía está confirmando, únicamente se relee (el servidor decide).
 */
export function applyPlusNow(qc: QueryClient, userId: string, confirmed: boolean) {
  if (confirmed) {
    qc.setQueryData<CoachStatus>(coachKeys.status(userId), (prev) =>
      prev ? { ...prev, plus: true, canStart: true } : prev,
    );
    qc.setQueryData<EnergyReading>(energyKeys.state(userId), (prev) =>
      prev ? { ...prev, snapshot: { ...prev.snapshot, plus: true } } : prev,
    );
  }
  void qc.invalidateQueries({ queryKey: entitlementKeys.all });
  void invalidateLearningProgress(qc);
}

/** Reintentos (ms después del pago) cuando la tienda cobró pero el servidor todavía no lo vio. */
const CONFIRM_RETRIES_MS = [2_000, 5_000, 10_000];

/**
 * La tienda cobró pero el servidor todavía no confirmó Plus («confirmando»): se le vuelve a preguntar
 * unas veces en segundo plano y, apenas lo confirma, se aplica en toda la app (applyPlusNow).
 */
export function confirmPlusSoon(
  qc: QueryClient,
  userId: string,
  sync: () => Promise<{ plus: boolean } | null>,
) {
  let done = false;
  for (const ms of CONFIRM_RETRIES_MS) {
    setTimeout(() => {
      if (done) return;
      void sync().then((r) => {
        if (done || !r?.plus) return;
        done = true;
        applyPlusNow(qc, userId, true);
      });
    }, ms);
  }
}
