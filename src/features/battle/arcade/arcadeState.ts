import {
  comboMultiplier,
  type ArcadeAnswerResult,
  type ArcadeSnapshot,
  type ChallengeKind,
  type ChallengeView,
} from '@shared/arcade';
import type { SoundEffect } from '@/lib/sounds';
import { answerSound } from '../answerSound';

/**
 * Estado arcade de la pantalla (protocolo 3). Es un reflejo del servidor con UNA licencia: al
 * responder Swipe, Audio o Sentence la app pasa al desafío siguiente sin esperar la confirmación (ya
 * lo tiene por adelantado), así no hay espera entre tarjetas. El veredicto, el combo y los puntos
 * llegan con la confirmación del servidor, que es el único que los decide. Connect no sabe cuál es
 * la pareja correcta: cada una espera su veredicto, pero se pueden mandar varias seguidas (cola).
 */
export interface ArcadeVerdict {
  /** Crece con cada veredicto: dispara las animaciones aunque se repita el resultado. */
  id: number;
  challengeIndex: number;
  kind: ChallengeKind;
  correct: boolean;
  points: number;
  multiplier: number;
  /** Preguntas terminadas seguidas después de este veredicto (0 si falló). */
  questionStreak: number;
  /** El desafío terminó con este veredicto (en Connect, al completar el tablero). */
  done: boolean;
  frenzy: boolean;
  /** Se cortó un combo de al menos 3. */
  comboBroken: boolean;
  /** Subió de multiplicador con este acierto. */
  tierUp: boolean;
  /** Lo que había que responder (traducción, palabra escuchada, frase). */
  solution?: string;
  tooFast?: boolean;
}

export interface ArcadeClientState {
  /** Desafíos recibidos por índice (el actual y el siguiente; los viejos se descartan). */
  challenges: Record<number, ChallengeView>;
  /** Desafío que ve el jugador. */
  current: number;
  /** Respuestas enviadas sin confirmar (Swipe/Audio/Sentence avanzan antes). */
  pending: number;
  combo: number;
  multiplier: number;
  bestCombo: number;
  /**
   * Preguntas terminadas seguidas sin errores (sólo para el sonido). En Connect cada pareja suma al
   * combo, pero acá el tablero entero cuenta como una pregunta, recién al completarlo.
   */
  questionStreak: number;
  /** Instante del servidor en que empieza el Frenesí. */
  frenzyAt: number | null;
  durationMs: number;
  /** Connect: parejas confirmadas del tablero actual [izquierda, derecha]. */
  solved: [number, number][];
  /** Connect: parejas enviadas esperando veredicto, en el orden en que se mandaron. */
  connectPending: [number, number][];
  /** Connect: última pareja equivocada (para sacudirla). */
  connectWrong: { pair: [number, number]; id: number } | null;
  verdict: ArcadeVerdict | null;
}

export type ArcadeAction =
  | { type: 'arcade_challenge'; challenge: ChallengeView }
  | { type: 'arcade_submit'; challengeIndex: number; pair?: [number, number] }
  | { type: 'arcade_result'; result: ArcadeAnswerResult }
  | {
      type: 'arcade_rejected';
      challengeIndex: number;
      kind: ChallengeKind;
      /** Connect: la pareja rechazada (sin ella se descartan todas las pendientes). */
      pair?: [number, number];
    };

const samePair = (a: readonly [number, number], b: readonly [number, number]) =>
  a[0] === b[0] && a[1] === b[1];

/** Saca la primera aparición de una pareja de la cola. */
function withoutPair(queue: [number, number][], pair: readonly [number, number] | undefined) {
  if (!pair) return [];
  const at = queue.findIndex((p) => samePair(p, pair));
  return at < 0 ? queue : [...queue.slice(0, at), ...queue.slice(at + 1)];
}

export function arcadeFromSnapshot(
  previous: ArcadeClientState | null,
  s: ArcadeSnapshot,
): ArcadeClientState {
  const challenges: Record<number, ChallengeView> = {};
  for (const c of s.challenges) challenges[c.index] = c;
  const currentView = challenges[s.current];
  return {
    challenges,
    current: s.current,
    pending: 0,
    combo: s.combo,
    multiplier: comboMultiplier(s.combo),
    bestCombo: s.bestCombo,
    questionStreak: previous?.questionStreak ?? 0,
    frenzyAt: s.frenzyAt,
    durationMs: s.durationMs,
    solved: currentView?.kind === 'connect' ? currentView.solved.map(([l, r]) => [l, r]) : [],
    connectPending: [],
    connectWrong: null,
    verdict: previous?.verdict ?? null,
  };
}

/** Saca los desafíos que ya pasaron (la ventana es chica: no crece en toda la partida). */
function prune(challenges: Record<number, ChallengeView>, current: number) {
  const kept: Record<number, ChallengeView> = {};
  for (const [key, value] of Object.entries(challenges)) {
    if (Number(key) >= current) kept[Number(key)] = value;
  }
  return kept;
}

export function arcadeReducer(state: ArcadeClientState, action: ArcadeAction): ArcadeClientState {
  switch (action.type) {
    case 'arcade_challenge': {
      if (action.challenge.index < state.current) return state;
      const challenges = { ...state.challenges, [action.challenge.index]: action.challenge };
      const solved =
        action.challenge.index === state.current && action.challenge.kind === 'connect'
          ? action.challenge.solved.map(([l, r]): [number, number] => [l, r])
          : state.solved;
      return { ...state, challenges, solved };
    }

    case 'arcade_submit': {
      if (action.challengeIndex !== state.current) return state;
      const view = state.challenges[state.current];
      if (view?.kind === 'connect') {
        return action.pair
          ? { ...state, connectPending: [...state.connectPending, action.pair] }
          : state;
      }
      const current = state.current + 1;
      return {
        ...state,
        current,
        pending: state.pending + 1,
        solved: [],
        challenges: prune(state.challenges, current),
      };
    }

    case 'arcade_result': {
      const r = action.result;
      const previousCombo = state.combo;
      const questionStreak = !r.correct
        ? 0
        : r.done
          ? state.questionStreak + 1
          : state.questionStreak;
      const verdict: ArcadeVerdict = {
        id: (state.verdict?.id ?? 0) + 1,
        challengeIndex: r.challengeIndex,
        kind: r.kind,
        correct: r.correct,
        points: r.points,
        multiplier: r.multiplier,
        questionStreak,
        done: r.done,
        frenzy: r.frenzy,
        comboBroken: !r.correct && previousCombo >= 3,
        tierUp: r.correct && comboMultiplier(r.combo) > comboMultiplier(previousCombo),
        ...(r.solution !== undefined ? { solution: r.solution } : {}),
        ...(r.tooFast ? { tooFast: true } : {}),
      };
      const base = {
        ...state,
        combo: r.combo,
        multiplier: comboMultiplier(r.combo),
        bestCombo: Math.max(state.bestCombo, r.combo),
        questionStreak,
        verdict,
      };
      if (r.kind !== 'connect') {
        return { ...base, pending: Math.max(0, state.pending - 1) };
      }
      // Connect: la app avanza recién con la confirmación.
      if (r.challengeIndex !== state.current) return { ...base, connectPending: [] };
      if (r.done) {
        const current = state.current + 1;
        return {
          ...base,
          current,
          solved: [],
          connectPending: [],
          connectWrong: null,
          challenges: prune(state.challenges, current),
        };
      }
      return {
        ...base,
        connectPending: withoutPair(state.connectPending, r.pair),
        solved: r.correct && r.pair ? [...state.solved, r.pair] : state.solved,
        connectWrong:
          !r.correct && r.pair
            ? { pair: r.pair, id: (state.connectWrong?.id ?? 0) + 1 }
            : state.connectWrong,
      };
    }

    case 'arcade_rejected':
      if (action.kind === 'connect') {
        return { ...state, connectPending: withoutPair(state.connectPending, action.pair) };
      }
      return { ...state, pending: Math.max(0, state.pending - 1) };
  }
}

/** Desafío en pantalla, o null si todavía no llegó (sólo con mala conexión). */
export function currentChallenge(state: ArcadeClientState): ChallengeView | null {
  return state.challenges[state.current] ?? null;
}

/** Si el Frenesí está activo según el reloj local corregido con el del servidor. */
export function frenzyActive(
  state: Pick<ArcadeClientState, 'frenzyAt' | 'durationMs'>,
  endsAt: number | null,
  clockOffset: number,
  localNow: number,
): boolean {
  if (state.frenzyAt === null || endsAt === null) return false;
  const serverNow = localNow + clockOffset;
  return serverNow >= state.frenzyAt && serverNow < endsAt;
}

/**
 * Sonido de un veredicto: cada error, y el acierto sólo al terminar cada 3 preguntas seguidas (3, 6,
 * 9…). Una pregunta de varias partes (Connect) cuenta una vez, al completarla. El resto de los
 * aciertos no suena (la vibración avisa igual). null = sin sonido.
 */
export function verdictSound(
  v: Pick<ArcadeVerdict, 'correct' | 'done' | 'questionStreak'>,
): SoundEffect | null {
  if (v.correct && !v.done) return null;
  return answerSound(v.correct, v.questionStreak);
}
