/**
 * Pide la pantalla de subida de nivel (XpCelebration, en el layout raíz) desde los resultados de una
 * lección o una partida. `now: false` = la persona ya siguió de largo: se muestra al volver a un lugar
 * tranquilo, nunca encima de una partida o lección en curso.
 */
export interface LevelUpRequest {
  from: number;
  to: number;
  now: boolean;
}

const listeners = new Set<(request: LevelUpRequest) => void>();

export function requestLevelUp(request: LevelUpRequest) {
  listeners.forEach((l) => l(request));
}

export function onLevelUpRequest(listener: (request: LevelUpRequest) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Lugares donde no se interrumpe: la subida espera. */
export function isBusyRoute(pathname: string): boolean {
  return /^\/(battle|lesson|lesson-intro|review|coach-session|party|room|challenge|placement|skip-level|writing|ranked-training|jugar)(\/|$)/.test(
    pathname,
  );
}
