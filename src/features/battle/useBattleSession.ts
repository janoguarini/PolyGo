import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { ArcadeAnswer } from '@shared/arcade';
import type {
  BattleFinish,
  BattleMode,
  ErrorCode,
  PartyDifficulty,
  PartySettings,
} from '@shared/protocol';

import { notifyBattleInvite } from '@/features/friends/push';
import { prefetchSpeech } from '@/features/learning/speech';
import { playSound, RANKED_VOLUME } from '@/lib/sounds';

import { answerSound } from './answerSound';
import { currentChallenge, verdictSound } from './arcade/arcadeState';

import { connectBattleSocket, connectErrorCode, isErrorCode, type BattleSocket } from './client';
import { humanMatchApi } from './humanMatchApi';
import { partyApi } from './partyApi';
import type { ChallengeRole } from './useLocalBattleSession';
import { isInBattle } from './state';
import { useBattleStore } from './store';

/** Cuánto se muestra el acierto/error antes de pasar a la siguiente pregunta. */
export const FEEDBACK_MS = 350;
/** Igual que localMatch.ts: tiempo para leer cómo se escribía la palabra al fallar. */
const WRITE_FEEDBACK_MS = 1_500;
const ACK_TIMEOUT_MS = 5_000;
/** Mientras el anfitrión espera: cada cuánto se mira si el amigo rechazó el desafío. */
const DECLINE_POLL_MS = 3_000;
/**
 * Al reconectar, quien estaba en una sala vuelve a entrar. Si el servidor se reinició (deploy), la sala
 * no existe hasta que el anfitrión la vuelve a abrir: se reintenta un rato.
 */
const PARTY_REJOIN_TRIES = 6;
const PARTY_REJOIN_MS = 1_500;
/** Sala 1 vs 1: el amigo que se reconecta reintenta mientras el anfitrión vuelve a anunciarse. */
const ROOM_REJOIN_TRIES = 6;
const ROOM_REJOIN_MS = 1_500;

/** Entrar a una sala: el anfitrión la crea (requiere Plus) y los demás entran con el código. */
/** Desafío propio (anfitrión). */
type HostChallenge = Extract<ChallengeRole, { role: 'host' }>;

export type PartyRole =
  | { role: 'host'; language?: string; difficulty?: PartyDifficulty }
  | { role: 'guest'; code: string };

/**
 * Conecta la pantalla de batalla con el servidor. Un socket por pantalla: al salir se cierra
 * (en plena partida eso cuenta como desconexión y corre la gracia de 15 s).
 */
export function useBattleSession() {
  const socketRef = useRef<BattleSocket | null>(null);
  const dispatch = useBattleStore((s) => s.dispatch);
  const queryClient = useQueryClient();
  /** Resultado de la partida: por battle:finish o recuperado en battle:sync tras terminar desconectado. */
  const applyFinish = useCallback(
    (result: BattleFinish) => {
      dispatch({ type: 'finished', result });
      // Amistoso: se guardó (historial con ese amigo y misiones de amigos), sin ELO.
      if (result.mode === 'friendly') {
        void queryClient.invalidateQueries({ queryKey: ['friends'] });
        void queryClient.invalidateQueries({ queryKey: ['profile'] });
      }
      // Práctica (sola o contra un bot fuera del cupo): no cambió nada en la base.
      if (result.mode === 'ranked' && result.rating !== 'unrated') {
        // Rating, historial, logros y clasificación cambiaron en el servidor.
        void queryClient.invalidateQueries({ queryKey: ['profile'] });
        void queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
        void queryClient.invalidateQueries({ queryKey: ['learning', 'missions'] });
        // Las victorias de hoy y los rangos nuevos pagan Polys.
        void queryClient.invalidateQueries({ queryKey: ['learning', 'polys'] });
        // Y XP (ganar o perder una ranked suma experiencia; lo decide la base).
        void queryClient.invalidateQueries({ queryKey: ['learning', 'xp'] });
        // Llegar a Diamante entrega el avatar de ese idioma.
        void queryClient.invalidateQueries({ queryKey: ['learning', 'cosmetic-rewards'] });
      }
    },
    [dispatch, queryClient],
  );
  /** Desafío propio mientras se espera al amigo (para reanunciarlo al reconectar y anularlo al salir). */
  const hostingRef = useRef<string | null>(null);
  /** Dificultad elegida para ese desafío (se reanuncia con ella al reconectar). */
  const hostDifficultyRef = useRef<PartyDifficulty | undefined>(undefined);
  /** El desafío que se está esperando, tal como se pidió (para cambiarle idioma o dificultad). */
  const hostChallengeRef = useRef<HostChallenge | null>(null);
  /** Cada pedido de código nuevo: una respuesta vieja (idioma anterior) no pisa la nueva. */
  const hostSeqRef = useRef(0);
  /** Código con que entró el amigo (sala 1 vs 1): para volver a entrar al reconectarse y para salir. */
  const guestCodeRef = useRef<string | null>(null);
  const declinePollRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Sala en la que se está (para volver a entrar al reconectar y salir al cerrar la pantalla). */
  const partyRef = useRef<{
    role: 'host' | 'guest';
    code: string;
    /** Lo último que eligió el anfitrión: si el servidor se reinicia, la reabre con eso. */
    settings?: PartySettings;
  } | null>(null);

  /** Entra (o vuelve a entrar) a la sala. */
  const enterParty = useCallback(
    (socket: BattleSocket, rejoin = false) => {
      const party = partyRef.current;
      if (!party) return;
      const attempt = (n: number) =>
        socket
          .timeout(ACK_TIMEOUT_MS)
          .emitWithAck(party.role === 'host' ? 'party:host' : 'party:join', {
            code: party.code,
            ...(party.role === 'host' ? party.settings : {}),
          })
          .then((res) => {
            if (partyRef.current !== party) return;
            if (res.ok) {
              party.settings = {
                languageCode: res.data.languageCode,
                difficulty: res.data.difficulty,
              };
              return dispatch({ type: 'party_lobby', lobby: res.data });
            }
            if (rejoin && res.code === 'party_not_found' && n < PARTY_REJOIN_TRIES) {
              setTimeout(() => void attempt(n + 1), PARTY_REJOIN_MS);
              return;
            }
            // Ya está jugando (reconexión en plena partida): sigue la partida, no la sala.
            if (res.code === 'already_in_battle') return;
            partyRef.current = null;
            if (rejoin && res.code === 'party_not_found') {
              return dispatch({ type: 'party_closed', reason: 'host_left' });
            }
            dispatch({ type: 'connection_error', code: res.code });
          })
          .catch(() => {
            if (!rejoin) dispatch({ type: 'connection_error', code: 'connection' });
          });
      void attempt(0);
    },
    [dispatch],
  );

  const stopDeclinePoll = useCallback(() => {
    if (declinePollRef.current) clearTimeout(declinePollRef.current);
    declinePollRef.current = null;
  }, []);

  /** El anfitrión se anuncia en el servidor con su código (también al reconectarse). */
  const host = useCallback(
    (socket: BattleSocket, code: string) => {
      // Con código (no dirigido a un amigo): sala 1 vs 1, el amigo entra y se espera a «Empezar».
      const lobby = hostChallengeRef.current !== null && !hostChallengeRef.current.inviteeId;
      socket
        .timeout(ACK_TIMEOUT_MS)
        .emitWithAck('challenge:host', {
          code,
          ...(hostDifficultyRef.current ? { difficulty: hostDifficultyRef.current } : {}),
          ...(lobby ? { lobby: true } : {}),
        })
        .then((res) => {
          if (res.ok) return;
          hostingRef.current = null;
          // Mirando el resultado de la sala: no se pisa la pantalla, sólo ya no hay sala.
          if (useBattleStore.getState().phase === 'finished')
            return dispatch({ type: 'room_closed' });
          dispatch({ type: 'connection_error', code: res.code });
        })
        .catch(() => dispatch({ type: 'connection_error', code: 'connection' }));
    },
    [dispatch],
  );

  /**
   * El amigo entra con el código. Con una sala 1 vs 1 queda en la sala (challenge:lobby) hasta que el
   * anfitrión la arranca; con un desafío de antes, el servidor arma la partida (match:found).
   * `rejoin`: al reconectarse (el anfitrión puede tardar un poco en volver a anunciarse).
   */
  const joinChallenge = useCallback(
    (socket: BattleSocket, code: string, rejoin = false) => {
      guestCodeRef.current = code;
      const attempt = (n: number) =>
        socket
          .timeout(ACK_TIMEOUT_MS)
          .emitWithAck('challenge:join', { code })
          .then((res) => {
            if (res.ok || guestCodeRef.current !== code) return;
            if (rejoin && res.code === 'host_gone' && n < ROOM_REJOIN_TRIES) {
              setTimeout(() => void attempt(n + 1), ROOM_REJOIN_MS);
              return;
            }
            guestCodeRef.current = null;
            if (rejoin) return dispatch({ type: 'room_closed' });
            dispatch({ type: 'connection_error', code: res.code });
          })
          .catch(() => {
            if (!rejoin) dispatch({ type: 'connection_error', code: 'connection' });
          });
      void attempt(0);
    },
    [dispatch],
  );

  const join = useCallback(
    (socket: BattleSocket, mode: BattleMode) => {
      socket
        .timeout(ACK_TIMEOUT_MS)
        .emitWithAck('queue:join', { mode })
        .then((res) =>
          res.ok
            ? dispatch({ type: 'joined', mode })
            : dispatch({ type: 'connection_error', code: res.code }),
        )
        .catch(() => dispatch({ type: 'connection_error', code: 'connection' }));
    },
    [dispatch],
  );

  const ensureSocket = useCallback((): BattleSocket => {
    if (socketRef.current) return socketRef.current;
    const socket = connectBattleSocket();
    socketRef.current = socket;

    // Caída de red: Socket.IO reconecta solo; la pantalla avisa mientras tanto (la partida no se pausa).
    socket.on('disconnect', () => dispatch({ type: 'socket_status', online: false }));
    socket.on('connect', () => {
      dispatch({ type: 'socket_status', online: true });
      const state = useBattleStore.getState();
      // Sala: al volver se entra de nuevo (si estaba jugando, sigue la partida: battle:sync abajo).
      if (partyRef.current && !isInBattle(state)) enterParty(socket, true);
      // El servidor saca de la cola (o de la espera del desafío) a quien se desconecta: al volver, se
      // reingresa.
      else if (state.phase === 'searching') {
        if (hostingRef.current) host(socket, hostingRef.current);
        else if (guestCodeRef.current) joinChallenge(socket, guestCodeRef.current, true);
        else if (!state.challenge) join(socket, 'ranked');
      }
      // Sala 1 vs 1 mirando el resultado: se vuelve a entrar para poder volver a la sala.
      else if (state.phase === 'finished' && state.room) {
        if (hostingRef.current) host(socket, hostingRef.current);
        else if (guestCodeRef.current) joinChallenge(socket, guestCodeRef.current, true);
      }
      // Si la partida terminó mientras no estábamos, el servidor ya no la tiene.
      if (isInBattle(state)) {
        socket
          .timeout(ACK_TIMEOUT_MS)
          .emitWithAck('battle:sync')
          .then((res) => {
            if (res.ok && res.data) {
              dispatch({ type: 'snapshot', snapshot: res.data, receivedAt: Date.now() });
            } else if (res.ok && isInBattle(useBattleStore.getState())) {
              // Terminó mientras no estábamos: el servidor guardó el resultado (antes: «cancelada»).
              if (res.finished && res.finished.battleId === useBattleStore.getState().battleId) {
                applyFinish(res.finished);
              } else {
                dispatch({ type: 'lost' });
              }
            }
          })
          .catch(() => {});
      }
    });
    socket.on('connect_error', (error) =>
      dispatch({ type: 'connection_error', code: connectErrorCode(error) }),
    );
    socket.on('queue:status', (p) => dispatch({ type: 'queue_status', ...p }));
    socket.on('match:found', (snapshot) => {
      const inRoom = useBattleStore.getState().room !== null;
      // Desafío de antes: llegó el amigo, ya no se espera ni se mira si rechazó. En la sala 1 vs 1 el
      // código sigue (al terminar vuelven a la sala).
      if (!inRoom) {
        hostingRef.current = null;
        stopDeclinePoll();
      }
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      dispatch({ type: 'snapshot', snapshot, receivedAt: Date.now() });
      // En la sala ya eligieron empezar: no hace falta confirmar con «Listo».
      if (inRoom && snapshot.status === 'matched') {
        dispatch({ type: 'ready_sent' });
        void socket
          .timeout(ACK_TIMEOUT_MS)
          .emitWithAck('match:ready', { battleId: snapshot.battleId })
          .catch(() => {});
      }
    });
    socket.on('challenge:lobby', (lobby) => {
      if (hostingRef.current === lobby.code || guestCodeRef.current === lobby.code) {
        dispatch({ type: 'room_lobby', lobby });
      }
    });
    socket.on('challenge:closed', ({ code }) => {
      if (guestCodeRef.current !== code) return;
      guestCodeRef.current = null;
      dispatch({ type: 'room_closed' });
    });
    socket.on('battle:start', (snapshot) =>
      dispatch({ type: 'snapshot', snapshot, receivedAt: Date.now() }),
    );
    socket.on('battle:state', (snapshot) =>
      dispatch({ type: 'snapshot', snapshot, receivedAt: Date.now() }),
    );
    socket.on('battle:question', (question) => dispatch({ type: 'question', question }));
    socket.on('arcade:challenge', (challenge) => dispatch({ type: 'arcade_challenge', challenge }));
    // Cuenta regresiva: se bajan ya los audios de los primeros desafíos (el primero suena al instante).
    socket.on('arcade:preload', (p) => {
      if (!Array.isArray(p?.audio)) return;
      for (const text of p.audio.slice(0, 8)) if (typeof text === 'string') prefetchSpeech(text);
    });
    socket.on('battle:score', ({ scores }) => dispatch({ type: 'scores', scores }));
    socket.on('battle:opponent_status', (p) => dispatch({ type: 'opponent_status', ...p }));
    socket.on('battle:finish', (result) => {
      applyFinish(result);
    });
    socket.on('battle:cancel', ({ reason }) => dispatch({ type: 'cancelled', reason }));
    socket.on('party:lobby', (lobby) => {
      if (partyRef.current) dispatch({ type: 'party_lobby', lobby });
    });
    socket.on('party:closed', ({ code, reason }) => {
      if (partyRef.current?.code !== code) return;
      partyRef.current = null;
      dispatch({ type: 'party_closed', reason });
    });
    socket.on('server:error', ({ code }) => {
      if (code === 'challenge_expired' || code === 'host_gone') {
        hostingRef.current = null;
        stopDeclinePoll();
      }
      dispatch({ type: 'connection_error', code });
    });
    return socket;
  }, [dispatch, join, joinChallenge, host, applyFinish, stopDeclinePoll, enterParty]);

  /** Corre `action` con el socket conectado (conecta si hace falta). */
  const withSocket = useCallback(
    (action: (socket: BattleSocket) => void) => {
      const socket = ensureSocket();
      if (socket.connected) action(socket);
      else {
        socket.once('connect', () => action(socket));
        // Tras un rechazo del handshake Socket.IO no reintenta solo.
        if (!socket.active) socket.connect();
      }
    },
    [ensureSocket],
  );

  /**
   * El anfitrión crea el desafío en la base (y avisa al amigo, si es dirigido) y espera en el servidor
   * con su código. Crear uno nuevo anula el anterior en la base (create_friend_challenge).
   */
  const hostChallenge = useCallback(
    (challenge: HostChallenge) => {
      const seq = ++hostSeqRef.current;
      hostChallengeRef.current = challenge;
      void (async () => {
        try {
          const created = await humanMatchApi.createChallenge(
            challenge.inviteeId,
            challenge.language,
          );
          // Otro pedido más nuevo (cambió el idioma) o salió de la pantalla: éste ya no cuenta.
          if (seq !== hostSeqRef.current) return;
          // Desafío dirigido: push al amigo (si falla, igual lo ve en la app abierta).
          if (challenge.inviteeId) notifyBattleInvite(created.code);
          hostingRef.current = created.code;
          hostDifficultyRef.current = challenge.difficulty;
          dispatch({
            type: 'challenge_waiting',
            code: created.code,
            expiresAt: created.expires_at,
            language: challenge.language,
            difficulty: challenge.difficulty,
          });
          withSocket((socket) => host(socket, created.code));
          // Si el amigo lo rechaza, se avisa enseguida (la base lo sabe; el servidor no).
          const poll = async () => {
            if (hostingRef.current !== created.code) return;
            try {
              const res = await humanMatchApi.challengeStatus(created.code);
              if (hostingRef.current !== created.code) return;
              if (res.status === 'declined' || res.status === 'expired') {
                hostingRef.current = null;
                void socketRef.current?.emitWithAck('queue:leave').catch(() => {});
                return dispatch({
                  type: 'connection_error',
                  code: res.status === 'declined' ? 'challenge_declined' : 'challenge_expired',
                });
              }
            } catch {
              // Sin red: se vuelve a mirar en la próxima vuelta.
            }
            declinePollRef.current = setTimeout(() => void poll(), DECLINE_POLL_MS);
          };
          declinePollRef.current = setTimeout(() => void poll(), DECLINE_POLL_MS);
        } catch (error) {
          if (seq !== hostSeqRef.current) return;
          // Lo que dice la base (sin amistad, idioma sin partidas, límite…) se muestra tal cual; sólo
          // lo desconocido es «no pudimos conectar».
          const code = (error as { message?: string } | null)?.message;
          dispatch({
            type: 'connection_error',
            code: isErrorCode(code) ? code : 'connection',
          });
        }
      })();
    },
    [dispatch, host, withSocket],
  );

  /**
   * Ranked o práctica: a la cola. Con un desafío a un amigo: la MISMA partida que Ranked, sin ELO. El
   * anfitrión crea el desafío en la base (y avisa al amigo), y espera en el servidor con su código; el
   * amigo entra con ese código.
   */
  const start = useCallback(
    (mode: BattleMode, challenge?: ChallengeRole) => {
      stopDeclinePoll();
      hostingRef.current = null;
      hostChallengeRef.current = null;
      hostSeqRef.current++;
      guestCodeRef.current = null;
      dispatch({
        type: 'connecting',
        mode: challenge ? 'friendly' : mode,
        friendly: Boolean(challenge),
      });
      if (!challenge) return withSocket((socket) => join(socket, mode));
      if (challenge.role === 'guest') {
        return withSocket((socket) => joinChallenge(socket, challenge.code));
      }
      hostChallenge(challenge);
    },
    [dispatch, hostChallenge, join, joinChallenge, stopDeclinePoll, withSocket],
  );

  /**
   * Mientras se espera con un código, siempre el MISMO código: el idioma se cambia en la base
   * (set_friend_challenge_language; el servidor lo lee cuando entra el amigo) y la dificultad se
   * reanuncia en el servidor (challenge:host). Devuelve si se pudo (si no, queda lo de antes).
   */
  const updateChallenge = useCallback(
    async (settings: { language?: string; difficulty?: PartyDifficulty }): Promise<boolean> => {
      const current = hostChallengeRef.current;
      const code = hostingRef.current;
      if (!current || current.inviteeId || !code) return false;
      const next: HostChallenge = { ...current, ...settings };
      if (next.language && next.language !== current.language) {
        try {
          await humanMatchApi.setChallengeLanguage(code, next.language);
        } catch {
          return false;
        }
        // Mientras tanto entró el amigo, salió o cambió otra cosa: no se pisa.
        if (hostingRef.current !== code || hostChallengeRef.current !== current) return false;
      }
      const state = useBattleStore.getState();
      if (!state.challenge) return false;
      hostChallengeRef.current = next;
      hostDifficultyRef.current = next.difficulty;
      dispatch({
        type: 'challenge_waiting',
        code,
        expiresAt: state.challenge.expiresAt,
        language: next.language,
        difficulty: next.difficulty,
      });
      // El servidor vuelve a leer el idioma de la base y le avisa al amigo (challenge:lobby).
      const socket = socketRef.current;
      if (socket?.connected) {
        void socket
          .timeout(ACK_TIMEOUT_MS)
          .emitWithAck('challenge:settings', next.difficulty ? { difficulty: next.difficulty } : {})
          .then((res) => {
            if (res.ok) dispatch({ type: 'room_lobby', lobby: res.data });
          })
          .catch(() => {});
      }
      return true;
    },
    [dispatch],
  );

  /** Sala 1 vs 1: el anfitrión la arranca. Devuelve el error (o null) para mostrarlo ahí. */
  const startRoom = useCallback(async (): Promise<ErrorCode | 'connection' | null> => {
    const socket = socketRef.current;
    if (!socket?.connected) return 'connection';
    try {
      const res = await socket.timeout(ACK_TIMEOUT_MS).emitWithAck('challenge:start');
      return res.ok ? null : res.code;
    } catch {
      return 'connection';
    }
  }, []);

  /** Del resultado, de vuelta a la sala 1 vs 1 (para jugar otra con el mismo código). */
  const roomBack = useCallback(() => dispatch({ type: 'room_back' }), [dispatch]);

  /** Sala (party): el anfitrión la crea en la base (requiere Plus) y la abre; los demás entran. */
  const startParty = useCallback(
    (role: PartyRole) => {
      partyRef.current = null;
      dispatch({ type: 'connecting', mode: 'party' });
      if (role.role === 'guest') {
        partyRef.current = { role: 'guest', code: role.code.trim().toUpperCase() };
        return withSocket((socket) => enterParty(socket));
      }
      void (async () => {
        try {
          const created = await partyApi.create(role.language);
          partyRef.current = {
            role: 'host',
            code: created.code,
            ...(role.difficulty ? { settings: { difficulty: role.difficulty } } : {}),
          };
          withSocket((socket) => enterParty(socket));
        } catch (error) {
          const code = (error as { message?: string } | null)?.message;
          dispatch({ type: 'connection_error', code: isErrorCode(code) ? code : 'connection' });
        }
      })();
    },
    [dispatch, enterParty, withSocket],
  );

  /** El anfitrión arranca la partida de la sala. Devuelve el error (o null) para mostrarlo ahí. */
  const startPartyGame = useCallback(async (): Promise<ErrorCode | 'connection' | null> => {
    const socket = socketRef.current;
    if (!socket?.connected) return 'connection';
    try {
      const res = await socket.timeout(ACK_TIMEOUT_MS).emitWithAck('party:start');
      return res.ok ? null : res.code;
    } catch {
      return 'connection';
    }
  }, []);

  /** El anfitrión cambia idioma o dificultad en la sala. Devuelve el error (o null). */
  const partySettings = useCallback(
    async (settings: PartySettings): Promise<ErrorCode | 'connection' | null> => {
      const socket = socketRef.current;
      if (!socket?.connected) return 'connection';
      try {
        const res = await socket.timeout(ACK_TIMEOUT_MS).emitWithAck('party:settings', settings);
        if (!res.ok) return res.code;
        const party = partyRef.current;
        if (party) {
          party.settings = { languageCode: res.data.languageCode, difficulty: res.data.difficulty };
        }
        dispatch({ type: 'party_lobby', lobby: res.data });
        return null;
      } catch {
        return 'connection';
      }
    },
    [dispatch],
  );

  /** Del resultado, de vuelta a la sala (para jugar otra). */
  const partyBack = useCallback(() => dispatch({ type: 'party_back' }), [dispatch]);

  const ready = useCallback(() => {
    const { battleId } = useBattleStore.getState();
    if (!battleId || !socketRef.current) return;
    dispatch({ type: 'ready_sent' });
    void socketRef.current
      .timeout(ACK_TIMEOUT_MS)
      .emitWithAck('match:ready', { battleId })
      .catch(() => {});
  }, [dispatch]);

  /** Opción elegida o, en las preguntas para escribir, el texto: el servidor corrige y puntúa. */
  const answer = useCallback(
    (choice: number | string) => {
      const state = useBattleStore.getState();
      const socket = socketRef.current;
      if (!socket || !state.battleId || !state.question || state.answering || state.feedback)
        return;
      const writing = state.question.kind === 'write';
      if (writing !== (typeof choice === 'string')) return;
      const questionIndex = state.question.index;
      dispatch({ type: 'answer_sent' });
      socket
        .timeout(ACK_TIMEOUT_MS)
        .emitWithAck('battle:answer', {
          battleId: state.battleId,
          questionIndex,
          ...(typeof choice === 'string' ? { text: choice } : { option: choice }),
        })
        .then((res) => {
          if (!res.ok) return dispatch({ type: 'answer_rejected' });
          // En las de escribir no hay opción elegida: se marca la correcta si acertó.
          const chosen =
            typeof choice === 'number' ? choice : res.data.correct ? res.data.correctOption : -1;
          dispatch({ type: 'answer_result', result: res.data, chosen });
          const sound = answerSound(res.data.correct, res.data.streak ?? 0);
          if (sound) playSound(sound, { volume: RANKED_VOLUME });
          void Haptics.notificationAsync(
            res.data.correct
              ? Haptics.NotificationFeedbackType.Success
              : Haptics.NotificationFeedbackType.Error,
          );
          // Al fallar una de escribir se muestra un rato cómo se escribía.
          const feedbackMs = writing && !res.data.correct ? WRITE_FEEDBACK_MS : FEEDBACK_MS;
          setTimeout(() => dispatch({ type: 'feedback_done' }), feedbackMs);
        })
        .catch(() => dispatch({ type: 'answer_rejected' }));
    },
    [dispatch],
  );

  /** Pide la foto al servidor y la aplica (tras un rechazo: el servidor manda). */
  const resync = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    socket
      .timeout(ACK_TIMEOUT_MS)
      .emitWithAck('battle:sync')
      .then((res) => {
        if (res.ok && res.data) {
          dispatch({ type: 'snapshot', snapshot: res.data, receivedAt: Date.now() });
        } else if (
          res.ok &&
          res.finished &&
          isInBattle(useBattleStore.getState()) &&
          res.finished.battleId === useBattleStore.getState().battleId
        ) {
          applyFinish(res.finished);
        }
      })
      .catch(() => {});
  }, [dispatch, applyFinish]);

  /**
   * Arcade: qué hizo el jugador en su desafío actual. La pantalla avanza enseguida (Swipe, Audio,
   * Sentence) o deja la pareja en cola (Connect: se pueden mandar varias seguidas, el servidor las
   * corrige en orden); el veredicto, el combo y los puntos los decide el servidor.
   */
  const arcadeAnswer = useCallback(
    (answer: ArcadeAnswer) => {
      const state = useBattleStore.getState();
      const socket = socketRef.current;
      const arcade = state.arcade;
      if (!socket || !state.battleId || !arcade || state.phase !== 'playing') return;
      const view = currentChallenge(arcade);
      if (!view || view.kind !== answer.kind) return;
      const pair: [number, number] | undefined =
        answer.kind === 'connect' ? [answer.left, answer.right] : undefined;
      // Una casilla ya resuelta o con una pareja en camino no se vuelve a mandar.
      if (
        pair &&
        [...arcade.solved, ...arcade.connectPending].some(
          ([l, r]) => l === pair[0] || r === pair[1],
        )
      ) {
        return;
      }
      const challengeIndex = view.index;
      dispatch({
        type: 'arcade_submit',
        challengeIndex,
        ...(pair ? { pair } : {}),
      });
      socket
        .timeout(ACK_TIMEOUT_MS)
        .emitWithAck('arcade:answer', { battleId: state.battleId, challengeIndex, answer })
        .then((res) => {
          if (!res.ok) {
            dispatch({
              type: 'arcade_rejected',
              challengeIndex,
              kind: answer.kind,
              ...(pair ? { pair } : {}),
            });
            // Desfasado (p. ej. tras una reconexión): la foto del servidor manda.
            if (res.code === 'stale_question' || res.code === 'invalid_payload') resync();
            return;
          }
          dispatch({ type: 'arcade_result', result: res.data });
          const verdict = useBattleStore.getState().arcade?.verdict;
          const sound = verdict ? verdictSound(verdict) : null;
          if (sound) playSound(sound, { volume: RANKED_VOLUME });
          if (res.data.correct) {
            void Haptics.impactAsync(
              verdict?.tierUp
                ? Haptics.ImpactFeedbackStyle.Heavy
                : Haptics.ImpactFeedbackStyle.Light,
            );
          } else {
            void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          }
        })
        .catch(() => {
          dispatch({
            type: 'arcade_rejected',
            challengeIndex,
            kind: answer.kind,
            ...(pair ? { pair } : {}),
          });
          resync();
        });
    },
    [dispatch, resync],
  );

  /** Salir de la cola o abandonar la partida (antes de empezar cancela; en juego es derrota). */
  const leave = useCallback(() => {
    const socket = socketRef.current;
    const state = useBattleStore.getState();
    // Sala: party:leave sale de la sala y, si está jugando, de la partida (los demás siguen).
    const party = partyRef.current;
    partyRef.current = null;
    if (party) {
      if (party.role === 'host') void partyApi.close(party.code).catch(() => {});
      if (socket) void socket.emitWithAck('party:leave').catch(() => {});
      return;
    }
    // Esperando al amigo: se anula el desafío (ya no puede entrar). En la sala 1 vs 1, se cierra.
    const hosting = hostingRef.current;
    hostingRef.current = null;
    hostChallengeRef.current = null;
    hostSeqRef.current++;
    stopDeclinePoll();
    if (hosting) void humanMatchApi.cancelChallenge(hosting).catch(() => {});
    // El amigo sale de la sala (el anfitrión sigue esperando a otro).
    const guestCode = guestCodeRef.current;
    guestCodeRef.current = null;
    if (!socket) return;
    if (isInBattle(state)) void socket.emitWithAck('battle:leave').catch(() => {});
    if (guestCode) void socket.emitWithAck('challenge:leave').catch(() => {});
    if (state.phase === 'searching' || (hosting && !isInBattle(state))) {
      void socket.emitWithAck('queue:leave').catch(() => {});
    }
  }, [stopDeclinePoll]);

  useEffect(
    () => () => {
      stopDeclinePoll();
      hostSeqRef.current++;
      if (hostingRef.current)
        void humanMatchApi.cancelChallenge(hostingRef.current).catch(() => {});
      hostingRef.current = null;
      const party = partyRef.current;
      partyRef.current = null;
      if (party?.role === 'host') void partyApi.close(party.code).catch(() => {});
      if (party) socketRef.current?.emit('party:leave', () => {});
      socketRef.current?.disconnect();
      socketRef.current = null;
      dispatch({ type: 'reset' });
    },
    [dispatch, stopDeclinePoll],
  );

  return {
    start,
    ready,
    answer,
    arcadeAnswer,
    leave,
    updateChallenge,
    startRoom,
    roomBack,
    startParty,
    startPartyGame,
    partySettings,
    partyBack,
  };
}

/** Reloj local que se actualiza cada `intervalMs` (para cuentas regresivas). */
export function useNow(intervalMs = 250): number {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
