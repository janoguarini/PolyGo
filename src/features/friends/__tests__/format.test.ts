import type { FriendEntry } from '../api';
import { endsInLabel, leagueLabel, presenceLabel, sortFriends } from '../format';

const NOW = Date.parse('2026-11-01T12:00:00Z');
const ago = (ms: number) => new Date(NOW - ms).toISOString();
const MIN = 60_000;

function friend(partial: Partial<FriendEntry>): FriendEntry {
  return {
    userId: partial.username ?? 'x',
    username: 'x',
    avatarId: 'bolt',
    avatarPath: null,
    frameId: null,
    state: 'friends',
    rating: null,
    placed: false,
    streak: 0,
    since: ago(0),
    online: false,
    lastSeenAt: null,
    invitedByMe: false,
    inviteCode: null,
    ...partial,
  };
}

test('liga: rango, sin posicionar o sin rango', () => {
  expect(leagueLabel(950, true)).toBe('Oro II');
  expect(leagueLabel(100, false)).toBe('Sin posicionar');
  expect(leagueLabel(null, false)).toBe('Sin rango');
});

test('estado de conexión', () => {
  expect(presenceLabel({ online: true, lastSeenAt: null }, NOW)).toBe('En línea');
  expect(presenceLabel({ online: false, lastSeenAt: null }, NOW)).toBe('Desconectado');
  expect(presenceLabel({ online: false, lastSeenAt: ago(5 * MIN) }, NOW)).toBe('Hace 5 min');
  expect(presenceLabel({ online: false, lastSeenAt: ago(3 * 60 * MIN) }, NOW)).toBe('Hace 3 h');
  expect(presenceLabel({ online: false, lastSeenAt: ago(26 * 60 * MIN) }, NOW)).toBe('Hace 1 día');
});

test('tiempos relativos', () => {
  expect(endsInLabel(NOW + 3 * 24 * 60 * MIN, NOW)).toBe('Terminan en 3 días');
  expect(endsInLabel(NOW + 5 * 60 * MIN, NOW)).toBe('Terminan en 5 h');
});

test('orden: en línea, después posicionados por ELO, después por nombre', () => {
  const sorted = sortFriends([
    friend({ username: 'zoe', rating: 900, placed: true }),
    friend({ username: 'ana' }),
    friend({ username: 'luca', online: true }),
    friend({ username: 'mateo', rating: 1200, placed: true }),
  ]);
  expect(sorted.map((f) => f.username)).toEqual(['luca', 'mateo', 'zoe', 'ana']);
});
