import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import type { ChallengeLobby } from '@shared/protocol';

import { useBattleStore } from '../store';
import { useBattleSession } from '../useBattleSession';

/** Socket falso: guarda lo emitido y deja disparar eventos del servidor. */
class FakeSocket {
  connected = true;
  active = true;
  emitted: { event: string; payload: unknown }[] = [];
  handlers = new Map<string, ((...args: unknown[]) => void)[]>();
  replies: Record<string, unknown> = {};
  on(event: string, fn: (...args: unknown[]) => void) {
    this.handlers.set(event, [...(this.handlers.get(event) ?? []), fn]);
    return this;
  }
  once(event: string, fn: (...args: unknown[]) => void) {
    return this.on(event, fn);
  }
  fire(event: string, ...args: unknown[]) {
    for (const fn of this.handlers.get(event) ?? []) fn(...args);
  }
  timeout() {
    return this;
  }
  emitWithAck(event: string, payload?: unknown) {
    this.emitted.push({ event, payload });
    return Promise.resolve(this.replies[event] ?? { ok: true, data: payload ?? null });
  }
  connect() {}
  disconnect() {}
}

let mockSocket: FakeSocket;
const mockCreate = jest.fn();
const mockStatus = jest.fn();
const mockCancel = jest.fn();
const mockSetLanguage = jest.fn();
const mockNotify = jest.fn();

jest.mock('../client', () => ({
  connectBattleSocket: () => mockSocket,
  connectErrorCode: () => 'connection',
}));
jest.mock('../humanMatchApi', () => ({
  humanMatchApi: {
    createChallenge: (...a: unknown[]) => mockCreate(...a),
    challengeStatus: (...a: unknown[]) => mockStatus(...a),
    cancelChallenge: (...a: unknown[]) => mockCancel(...a),
    setChallengeLanguage: (...a: unknown[]) => mockSetLanguage(...a),
  },
}));
jest.mock('@/features/friends/push', () => ({
  notifyBattleInvite: (...a: unknown[]) => mockNotify(...a),
}));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  impactAsync: jest.fn(),
  NotificationFeedbackType: {},
  ImpactFeedbackStyle: {},
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));

/** Sala 1 vs 1 como la manda el servidor. */
function lobby(over: Partial<ChallengeLobby> = {}): ChallengeLobby {
  const host = { slot: 1, username: 'ana', avatarId: 'fox', rating: 1000, gamesPlayed: 3 };
  return {
    code: 'ABC123',
    languageCode: 'en',
    difficulty: 'auto',
    isHost: true,
    host,
    guest: null,
    playing: false,
    ...over,
  };
}

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
);
const flush = () => act(async () => await new Promise((r) => setTimeout(r, 0)));

beforeEach(() => {
  mockSocket = new FakeSocket();
  mockCreate.mockReset().mockResolvedValue({ code: 'ABC123', expires_at: Date.now() + 120_000 });
  mockStatus.mockReset().mockResolvedValue({ status: 'waiting', battle_id: null });
  mockCancel.mockReset().mockResolvedValue(undefined);
  mockSetLanguage.mockReset().mockResolvedValue(undefined);
  mockNotify.mockReset();
  useBattleStore.getState().dispatch({ type: 'reset' });
});

describe('desafío a un amigo por el servidor de partidas (= Ranked, sin ELO)', () => {
  it('anfitrión: crea el desafío, avisa al amigo y espera en el servidor con el código', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', inviteeId: 'beto' }));
    await flush();

    expect(mockCreate).toHaveBeenCalledWith('beto', undefined);
    expect(mockNotify).toHaveBeenCalledWith('ABC123');
    expect(mockSocket.emitted).toContainEqual({
      event: 'challenge:host',
      payload: { code: 'ABC123' },
    });
    const state = useBattleStore.getState();
    expect(state.friendly).toBe(true);
    expect(state.phase).toBe('searching');
    expect(state.challenge?.code).toBe('ABC123');
    // Nunca entra a la cola de Ranked.
    expect(mockSocket.emitted.some((e) => e.event === 'queue:join')).toBe(false);
  });

  it('al reconectarse vuelve a anunciarse con su código, como sala 1 vs 1 (no a la cola de Ranked)', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host' }));
    await flush();
    mockSocket.emitted = [];
    await act(async () => mockSocket.fire('connect'));
    await flush();
    expect(mockSocket.emitted).toEqual([
      { event: 'challenge:host', payload: { code: 'ABC123', lobby: true } },
    ]);
  });

  it('el desafío dirigido a un amigo no es sala: arranca solo como siempre', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', inviteeId: 'beto' }));
    await flush();
    expect(mockSocket.emitted).toContainEqual({
      event: 'challenge:host',
      payload: { code: 'ABC123' },
    });
  });

  it('en la sala: la dificultad va al servidor con el mismo código', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', language: 'en' }));
    await flush();
    mockSocket.emitted = [];
    mockSocket.replies['challenge:settings'] = {
      ok: true,
      data: lobby({ difficulty: 'b1' }),
    };
    await act(async () => result.current.updateChallenge({ difficulty: 'b1' }));
    await flush();
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockSocket.emitted).toEqual([
      { event: 'challenge:settings', payload: { difficulty: 'b1' } },
    ]);
    expect(useBattleStore.getState().challenge).toMatchObject({
      code: 'ABC123',
      difficulty: 'b1',
    });
    // Al reconectarse, también con la dificultad.
    mockSocket.emitted = [];
    await act(async () => mockSocket.fire('connect'));
    await flush();
    expect(mockSocket.emitted).toEqual([
      { event: 'challenge:host', payload: { code: 'ABC123', difficulty: 'b1', lobby: true } },
    ]);
  });

  it('en la sala: cambiar el idioma mantiene el MISMO código y se lo avisa al servidor', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', language: 'en' }));
    await flush();
    mockSocket.emitted = [];
    mockSocket.replies['challenge:settings'] = { ok: true, data: lobby({ languageCode: 'fr' }) };
    let ok = false;
    await act(async () => {
      ok = await result.current.updateChallenge({ language: 'fr' });
    });
    await flush();
    expect(ok).toBe(true);
    expect(mockSetLanguage).toHaveBeenCalledWith('ABC123', 'fr');
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockCancel).not.toHaveBeenCalled();
    expect(mockSocket.emitted).toEqual([{ event: 'challenge:settings', payload: {} }]);
    expect(useBattleStore.getState().challenge).toMatchObject({ code: 'ABC123', language: 'fr' });
  });

  it('sala 1 vs 1: entra el amigo, el anfitrión empieza (sin «Listo») y al terminar vuelven a la sala', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', language: 'en' }));
    await flush();
    const guest = { slot: 2, username: 'beto', avatarId: 'fox', rating: 900, gamesPlayed: 1 };
    await act(async () => mockSocket.fire('challenge:lobby', lobby({ guest })));
    let state = useBattleStore.getState();
    expect(state.phase).toBe('searching');
    expect(state.room?.guest?.username).toBe('beto');

    let err: unknown = 'x';
    await act(async () => {
      err = await result.current.startRoom();
    });
    expect(err).toBeNull();
    expect(mockSocket.emitted.some((e) => e.event === 'challenge:start')).toBe(true);

    mockSocket.emitted = [];
    await act(async () =>
      mockSocket.fire('match:found', {
        battleId: 'b1',
        mode: 'friendly',
        status: 'matched',
        yourSlot: 1,
        players: [],
        serverNow: Date.now(),
        readyDeadline: Date.now() + 10_000,
        startsAt: null,
        endsAt: null,
        question: null,
        scores: [],
      }),
    );
    await flush();
    // Ya eligieron empezar: se confirma solo.
    expect(mockSocket.emitted).toContainEqual({
      event: 'match:ready',
      payload: { battleId: 'b1' },
    });
    expect(useBattleStore.getState().room).not.toBeNull();

    // Terminó: el servidor manda la sala de nuevo, pero se sigue mirando el resultado.
    await act(async () =>
      mockSocket.fire('battle:finish', {
        battleId: 'b1',
        mode: 'friendly',
        status: 'completed',
        yourSlot: 1,
        players: [],
        achievementsUnlocked: [],
        rating: 'unrated',
        friendly: true,
      }),
    );
    await act(async () => mockSocket.fire('challenge:lobby', lobby({ guest })));
    expect(useBattleStore.getState().phase).toBe('finished');
    await act(async () => result.current.roomBack());
    state = useBattleStore.getState();
    expect(state.phase).toBe('searching');
    expect(state.challenge?.code).toBe('ABC123');
    expect(state.room?.guest?.username).toBe('beto');
    // El código no se anuló.
    expect(mockCancel).not.toHaveBeenCalled();
  });

  it('sala 1 vs 1 (amigo): entra, espera y, si el anfitrión cierra, lo dice', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'guest', code: 'ABC123' }));
    await flush();
    const host = lobby({
      isHost: false,
      guest: { slot: 2, username: 'yo', avatarId: 'fox', rating: 1, gamesPlayed: 0 },
    });
    await act(async () => mockSocket.fire('challenge:lobby', host));
    expect(useBattleStore.getState().phase).toBe('searching');
    expect(useBattleStore.getState().room?.isHost).toBe(false);
    await act(async () =>
      mockSocket.fire('challenge:closed', { code: 'ABC123', reason: 'host_left' }),
    );
    expect(useBattleStore.getState().phase).toBe('error');
    expect(useBattleStore.getState().errorCode).toBe('host_gone');
  });

  it('sala 1 vs 1 (amigo): salir avisa al servidor', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'guest', code: 'ABC123' }));
    await flush();
    await act(async () => mockSocket.fire('challenge:lobby', lobby({ isHost: false })));
    await act(async () => result.current.leave());
    expect(mockSocket.emitted.some((e) => e.event === 'challenge:leave')).toBe(true);
  });

  it('si la base no deja cambiar el idioma, queda el de antes', async () => {
    mockSetLanguage.mockRejectedValueOnce(new Error('challenge_expired'));
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', language: 'en' }));
    await flush();
    let ok = true;
    await act(async () => {
      ok = await result.current.updateChallenge({ language: 'fr' });
    });
    expect(ok).toBe(false);
    expect(useBattleStore.getState().challenge).toMatchObject({ code: 'ABC123', language: 'en' });
  });

  it('un desafío dirigido a un amigo no se cambia desde la espera', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host', inviteeId: 'beto' }));
    await flush();
    mockSocket.emitted = [];
    await act(async () => result.current.updateChallenge({ language: 'fr' }));
    await flush();
    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockSetLanguage).not.toHaveBeenCalled();
    expect(mockSocket.emitted).toEqual([]);
  });

  it('salir de la espera anula el desafío', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'host' }));
    await flush();
    await act(async () => result.current.leave());
    expect(mockCancel).toHaveBeenCalledWith('ABC123');
    expect(mockSocket.emitted.some((e) => e.event === 'queue:leave')).toBe(true);
  });

  it('amigo: entra con el código; si el anfitrión ya no está, lo dice', async () => {
    mockSocket.replies['challenge:join'] = { ok: false, code: 'host_gone' };
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked', { role: 'guest', code: 'ABC123' }));
    await flush();
    expect(mockSocket.emitted).toContainEqual({
      event: 'challenge:join',
      payload: { code: 'ABC123' },
    });
    expect(mockCreate).not.toHaveBeenCalled();
    const state = useBattleStore.getState();
    expect(state.phase).toBe('error');
    expect(state.errorCode).toBe('host_gone');
  });

  it('Ranked sigue igual: a la cola', async () => {
    const { result } = await renderHook(() => useBattleSession(), { wrapper });
    await act(async () => result.current.start('ranked'));
    await flush();
    expect(mockSocket.emitted).toContainEqual({ event: 'queue:join', payload: { mode: 'ranked' } });
    expect(useBattleStore.getState().friendly).toBe(false);
  });
});
