import {
  __resetPromptGate,
  claimPrompt,
  claimReview,
  releasePrompt,
  releaseReview,
} from '../promptGate';

beforeEach(() => {
  jest.useFakeTimers();
  __resetPromptGate();
});
afterEach(() => jest.useRealTimers());

it('entre los demás: uno a la vez y sin espera', () => {
  expect(claimPrompt('a')).toBe(true);
  expect(claimPrompt('a')).toBe(true);
  expect(claimPrompt('b')).toBe(false);
  releasePrompt('a');
  expect(claimPrompt('b')).toBe(true);
});

it('la reseña: nunca con otro abierto ni antes de 60 segundos de que se cerró', () => {
  claimPrompt('a');
  jest.advanceTimersByTime(300_000);
  expect(claimReview()).toBe(false);
  releasePrompt('a');
  jest.advanceTimersByTime(59_000);
  expect(claimReview()).toBe(false);
  jest.advanceTimersByTime(1_000);
  expect(claimReview()).toBe(true);
});

it('tras la reseña los demás esperan 60 segundos; si no se llegó a pedir, no', () => {
  claimReview();
  expect(claimPrompt('a')).toBe(false);
  releaseReview(false);
  expect(claimPrompt('a')).toBe(true);
  releasePrompt('a');
  releaseReview(true);
  jest.advanceTimersByTime(59_000);
  expect(claimPrompt('a')).toBe(false);
  jest.advanceTimersByTime(1_000);
  expect(claimPrompt('a')).toBe(true);
});

it('el aviso antes de un cobro no se frena nunca', () => {
  claimReview();
  releaseReview(true);
  expect(claimPrompt('push-offer', { always: true })).toBe(true);
  claimPrompt('a');
  expect(claimPrompt('push-offer', { always: true })).toBe(true);
});
