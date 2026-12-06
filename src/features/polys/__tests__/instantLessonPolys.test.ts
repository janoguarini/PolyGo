import { QueryClient } from '@tanstack/react-query';

import { polysKeys, type PolysState } from '../api';
import { grantLessonPolysInstantly } from '../instantLessonPolys';
import { announcePolys } from '../PolysToast';

jest.mock('../PolysToast', () => ({ announcePolys: jest.fn() }));

const pad = (n: number) => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

function wallet(lessonsEarned: number, totalEarned: number, day = today): PolysState {
  return {
    balance: 100,
    granted: [],
    daily: {
      day,
      resets_at: 0,
      lessons: { earned: lessonsEarned, cap: 50 },
      ranked: { earned: 0, cap: 50 },
      missions: { earned: 0, cap: 50 },
      total: { earned: totalEarned, cap: 150 },
    },
  };
}

function setup(state: PolysState | undefined) {
  const qc = new QueryClient();
  if (state) qc.setQueryData(polysKeys.wallet('u1'), state);
  grantLessonPolysInstantly(qc, 'u1', 'lesson-1');
  return qc.getQueryData<PolysState>(polysKeys.wallet('u1'));
}

beforeEach(() => jest.mocked(announcePolys).mockClear());

test('lección nueva: +10 al instante, con la misma clave que sync_polys', () => {
  const after = setup(wallet(0, 0));
  expect(after?.balance).toBe(110);
  expect(after?.daily?.lessons.earned).toBe(10);
  expect(announcePolys).toHaveBeenCalledWith([{ reason: 'lesson', ref: 'lesson-1', amount: 10 }]);
});

test('respeta lo que queda del presupuesto de lecciones', () => {
  const after = setup(wallet(45, 45));
  expect(after?.balance).toBe(105);
  expect(announcePolys).toHaveBeenCalledWith([{ reason: 'lesson', ref: 'lesson-1', amount: 5 }]);
});

test('presupuesto lleno o tope de 150: no adivina nada', () => {
  setup(wallet(50, 50));
  setup(wallet(20, 150));
  expect(announcePolys).not.toHaveBeenCalled();
});

test('sin economía v2, sin datos o con datos de otro día: espera al servidor', () => {
  setup({ balance: 100, granted: [] });
  setup(undefined);
  setup(wallet(0, 0, '2000-01-01'));
  expect(announcePolys).not.toHaveBeenCalled();
});
