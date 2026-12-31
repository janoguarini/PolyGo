import { RequestTimeoutError } from '@/lib/network';

import { LearningSessionHttpError } from '../api';
import {
  MAX_AGE_MS,
  MAX_ENTRIES,
  REPLAY_AFTER_MS,
  createLessonOutbox,
  isTransientSubmitError,
  shouldRetrySubmit,
  type SubmitInput,
} from '../lessonOutbox';

jest.mock('@/lib/secureStorage', () => ({ deviceStorage: {} }));
jest.mock('../api', () => {
  class LearningSessionHttpError extends Error {
    code: string;
    constructor(mockCode: string) {
      super(mockCode);
      this.code = mockCode;
    }
  }
  return { LearningSessionHttpError, submitLearningSession: jest.fn() };
});

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    map: m,
    getItem: async (k: string) => m.get(k) ?? null,
    setItem: async (k: string, v: string) => void m.set(k, v),
    removeItem: async (k: string) => void m.delete(k),
  };
}

const input = (sessionId: string): SubmitInput => ({
  sessionId,
  kind: 'lesson',
  lessonId: 'l1',
  startedAt: new Date('2026-11-28T10:00:00Z'),
  attempts: [{ exerciseId: 'e1', answer: 'a', correct: true, firstTry: true, responseMs: 900 }],
});

function setup() {
  let t = 1_000_000;
  const storage = memoryStorage();
  const box = createLessonOutbox(storage, () => t);
  return { box, storage, advance: (ms: number) => (t += ms) };
}

test('cierre sin red: lo guardado se reenvía después y se borra', async () => {
  const { box, advance } = setup();
  await box.put('u1', input('s1'));
  advance(REPLAY_AFTER_MS + 1);
  const send = jest.fn(async () => ({}));
  expect(await box.replay('u1', send)).toBe(1);
  expect(send).toHaveBeenCalledTimes(1);
  const sent = (send.mock.calls[0] as unknown as [SubmitInput])[0];
  expect(sent.startedAt).toEqual(new Date('2026-11-28T10:00:00Z'));
  expect(sent.attempts).toHaveLength(1);
  expect(await box.pending()).toEqual([]);
});

test('no se adelanta al envío en vivo', async () => {
  const { box } = setup();
  await box.put('u1', input('s1'));
  const send = jest.fn(async () => ({}));
  expect(await box.replay('u1', send)).toBe(0);
  expect(send).not.toHaveBeenCalled();
});

test('nunca reenvía con otra cuenta', async () => {
  const { box, advance } = setup();
  await box.put('u1', input('s1'));
  advance(REPLAY_AFTER_MS + 1);
  const send = jest.fn(async () => ({}));
  expect(await box.replay('u2', send)).toBe(0);
  expect(send).not.toHaveBeenCalled();
  expect(await box.pending()).toEqual(['s1']);
});

test('sin red: conserva todo y corta en el primer error', async () => {
  const { box, advance } = setup();
  await box.put('u1', input('s1'));
  await box.put('u1', input('s2'));
  advance(REPLAY_AFTER_MS + 1);
  const send = jest.fn(async () => {
    throw new TypeError('Network request failed');
  });
  expect(await box.replay('u1', send)).toBe(0);
  expect(send).toHaveBeenCalledTimes(1);
  expect(await box.pending()).toEqual(['s1', 's2']);
});

test('rechazo definitivo: se descarta y sigue con la siguiente', async () => {
  const { box, advance } = setup();
  await box.put('u1', input('s1'));
  await box.put('u1', input('s2'));
  advance(REPLAY_AFTER_MS + 1);
  const send = jest
    .fn()
    .mockRejectedValueOnce(new LearningSessionHttpError('invalid_started_at'))
    .mockResolvedValueOnce({});
  expect(await box.replay('u1', send)).toBe(1);
  expect(await box.pending()).toEqual([]);
});

test('lo vencido se descarta sin enviar', async () => {
  const { box, advance } = setup();
  await box.put('u1', input('s1'));
  advance(MAX_AGE_MS + 1);
  const send = jest.fn(async () => ({}));
  expect(await box.replay('u1', send)).toBe(0);
  expect(send).not.toHaveBeenCalled();
  expect(await box.pending()).toEqual([]);
});

test('tope de tamaño: descarta lo más viejo y no deja basura', async () => {
  const { box, storage } = setup();
  for (let i = 0; i < MAX_ENTRIES + 3; i++) await box.put('u1', input(`s${i}`));
  const ids = await box.pending();
  expect(ids).toHaveLength(MAX_ENTRIES);
  expect(ids[0]).toBe('s3');
  expect(storage.map.has('polygo.lesson.outbox.s0')).toBe(false);
});

test('volver a guardar la misma sesión no la duplica', async () => {
  const { box } = setup();
  await box.put('u1', input('s1'));
  await box.put('u1', input('s1'));
  expect(await box.pending()).toEqual(['s1']);
});

test('clasificación de errores', () => {
  expect(isTransientSubmitError(new TypeError('Network request failed'))).toBe(true);
  expect(isTransientSubmitError(new RequestTimeoutError('u', 1))).toBe(true);
  expect(isTransientSubmitError(new LearningSessionHttpError('server_error'))).toBe(true);
  expect(isTransientSubmitError(new LearningSessionHttpError('lesson_locked'))).toBe(false);
  expect(isTransientSubmitError({ code: 'P0001', message: 'no energy' })).toBe(false);
  expect(isTransientSubmitError({ code: '40P01' })).toBe(true);
});

test('sin energía se conserva; al liberarla se puede reenviar sin esperar los 3 minutos', async () => {
  expect(isTransientSubmitError(new LearningSessionHttpError('no_energy'))).toBe(true);
  expect(shouldRetrySubmit(0, new LearningSessionHttpError('no_energy'))).toBe(false);
  const { box } = setup();
  await box.put('u1', input('s1'));
  const send = jest.fn(async () => ({}));
  expect(await box.replay('u1', send)).toBe(0);
  box.release('s1');
  send.mockRejectedValueOnce(new LearningSessionHttpError('no_energy'));
  expect(await box.replay('u1', send)).toBe(0);
  expect(await box.pending()).toEqual(['s1']);
  expect(await box.replay('u1', send)).toBe(1);
  expect(await box.pending()).toEqual([]);
});

test('lo que quedó de antes de cerrar la app se lista y se reenvía al abrir', async () => {
  const { box, storage } = setup();
  await box.put('u1', input('s1'));
  const reopened = createLessonOutbox(storage, () => 1_000_001);
  expect(await reopened.entries('u2')).toEqual([]);
  expect(await reopened.entries('u1')).toEqual([{ id: 's1', input: input('s1') }]);
  expect(await reopened.replay('u1', async () => ({}))).toBe(1);
});
