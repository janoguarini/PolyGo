import { callPendingRpc } from '@/lib/pendingRpc';
import { XP, xpSourceLabel, type XpSource } from '@shared/xp';

import { nextXpAnnouncement, resetXpAnnouncements } from '../announce';
import { syncXp } from '../api';

jest.mock('@/lib/pendingRpc', () => ({ callPendingRpc: jest.fn(), isMissingRpc: () => false }));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));

const BASE = {
  total: 60,
  level: 2,
  into: 10,
  need: 60,
  remaining: 50,
  level_before: 2,
  initial: false,
};
const COACH = { source: 'coach_day', ref: 'p1:1', amount: XP.amounts.coach_day };

beforeEach(() => resetXpAnnouncements());

it('los días del Coach llegan aparte y se suman a lo ganado', async () => {
  (callPendingRpc as jest.Mock).mockResolvedValue({
    ...BASE,
    granted: [],
    granted_total: 20,
    coach_days: [COACH],
  });
  const xp = (await syncXp())!;
  expect(xp.granted).toEqual([COACH]);
  // Sincronizado tarde (sin su pantalla a la vista): el aviso de siempre, con su nombre y una vez.
  expect(nextXpAnnouncement(xp)).toEqual({ kind: 'toast', total: 20, label: 'Día del Coach' });
  expect(nextXpAnnouncement(xp)).toBeNull();
});

it('sin días del Coach, la respuesta queda como vino', async () => {
  const answer = { ...BASE, granted: [], granted_total: 0 };
  (callPendingRpc as jest.Mock).mockResolvedValue(answer);
  expect(await syncXp()).toEqual(answer);
});

it('una fuente que esta versión no conoce tiene un nombre', () => {
  expect(xpSourceLabel('algo_nuevo' as XpSource)).toBe('Experiencia');
});
