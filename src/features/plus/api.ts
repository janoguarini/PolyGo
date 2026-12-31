import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import type { QueryClient } from '@tanstack/react-query';

import { projectEnergy, type EnergySnapshot, type EnergyView } from '@shared/energy';

import { useAuth } from '@/features/auth/AuthProvider';
import { requireSupabase } from '@/lib/supabase';

import {
  energyTick,
  fullAtWith,
  missingCharges,
  putUnconfirmed,
  setUnconfirmed,
  useUnconfirmed,
  withUnconfirmed,
  type EnergyNow,
} from './unconfirmed';

/**
 * Dentro de ['learning']: guardar una lección invalida todo ese prefijo, así que la energía se
 * vuelve a leer sola después de gastarla.
 */
export const energyKeys = {
  state: (userId: string) => ['learning', 'energy', userId] as const,
};

export interface EnergyReading {
  snapshot: EnergySnapshot;
  /**
   * Hora del servidor menos la del teléfono, medida al pedirla. La cuenta regresiva usa la hora
   * del servidor: adelantar el reloj del teléfono no cambia nada (y el servidor decide igual).
   */
  offsetMs: number;
  /** Cuándo se pidió (energyTick): lo confirmado después todavía no está en esta lectura. */
  askedAt: number;
}

export async function fetchEnergy(): Promise<EnergyReading> {
  const sentAt = Date.now();
  const askedAt = energyTick();
  const { data, error } = await requireSupabase().rpc('get_energy');
  if (error) throw error;
  const snapshot = data as unknown as EnergySnapshot;
  const receivedAt = Date.now();
  const offsetMs = new Date(snapshot.server_now).getTime() - (sentAt + receivedAt) / 2;
  return { snapshot, offsetMs, askedAt };
}

/**
 * Cobra la energía de una Práctica libre terminada (lo mismo que una lección; con Plus no gasta).
 * Idempotente por sesión: reintentar nunca cobra dos veces. Rechaza con `no_energy` si no alcanza.
 */
export async function consumePracticeEnergy(sessionId: string): Promise<void> {
  const { error } = await requireSupabase().rpc('consume_practice_energy', {
    p_session_id: sessionId,
  });
  if (error) throw error;
}

/**
 * consumePracticeEnergy descontando la energía en el momento, no cuando vuelve la lectura. Si no se pudo
 * cobrar, deja de descontarse (la práctica no queda pendiente).
 */
export async function chargePracticeEnergy(
  qc: QueryClient,
  userId: string,
  sessionId: string,
): Promise<void> {
  putUnconfirmed({ id: sessionId, userId, lessonId: null, startedAt: null, state: 'sending' });
  try {
    await consumePracticeEnergy(sessionId);
    setUnconfirmed(sessionId, 'saved');
    // La práctica cuenta para las misiones de repasar.
    void qc.invalidateQueries({ queryKey: ['learning', 'missions'] });
    void qc.invalidateQueries({ queryKey: ['friends', 'daily'] });
  } catch (error) {
    setUnconfirmed(sessionId, 'rejected');
    throw error;
  } finally {
    void qc.invalidateQueries({ queryKey: energyKeys.state(userId) });
  }
}

/** Re-render periódico para que la cuenta regresiva avance. */
function useNow(intervalMs: number | null): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (intervalMs === null) return;
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export interface EnergyState {
  /** Lo que queda ya: la lectura del servidor menos lo sin confirmar. null si nunca se pudo leer. */
  view: EnergyNow | null;
  /** La lectura del servidor sin descontar nada, y cuándo se pidió: decide cuándo reenviar una lección. */
  server: { view: EnergyView; askedAt: number } | null;
  isPending: boolean;
  /** Sin red y sin ningún dato: la consulta espera a que vuelva la conexión. */
  isPaused: boolean;
  /** Falló la lectura y no hay ningún dato. */
  isError: boolean;
  /** Hay un dato anterior pero la última actualización falló: puede no estar al día. */
  isStale: boolean;
  /** Vencimiento de Plus según el servidor (null sin Plus o si no vence). */
  plusExpiresAt: string | null;
  /** Cuándo vuelve al máximo (null si está llena o con Plus). */
  fullAt: string | null;
  refetch: () => void;
}

/** Energía y estado de Plus del usuario: lo que dice el servidor menos lo terminado sin confirmar. */
export function useEnergy(): EnergyState {
  const { session } = useAuth();
  const userId = session?.user.id;
  const query = useQuery({
    queryKey: energyKeys.state(userId ?? 'anonymous'),
    queryFn: fetchEnergy,
    enabled: Boolean(userId),
    // Otro dispositivo pudo gastar energía: se relee cada tanto mientras la app está abierta.
    refetchInterval: 5 * 60_000,
  });
  const reading = query.data;
  const ticking = reading && !reading.snapshot.plus && reading.snapshot.next_unit_at;
  const now = useNow(ticking ? 15_000 : null);
  const charges = useUnconfirmed((all) => missingCharges(all, userId, reading?.askedAt ?? 0));
  const server = reading ? projectEnergy(reading.snapshot, now + reading.offsetMs) : null;
  const view = reading && server ? withUnconfirmed(server, reading.snapshot, charges) : null;
  return {
    view,
    server: reading && server ? { view: server, askedAt: reading.askedAt } : null,
    isPending: query.isPending,
    isPaused: query.isPending && query.isPaused,
    isError: query.isError && !reading,
    isStale: Boolean(reading) && query.isError,
    plusExpiresAt: reading?.snapshot.plus_expires_at ?? null,
    fullAt: reading ? fullAtWith(reading.snapshot, view?.reserved ?? 0) : null,
    refetch: () => void query.refetch(),
  };
}

/**
 * ¿Tiene PolyGo Plus? Lo decide el servidor (user_entitlements, que el cliente no puede escribir).
 * undefined mientras no se sabe: la UI no debe asumir ninguna de las dos.
 */
export function usePlus(): boolean | undefined {
  return useEnergy().view?.plus;
}
