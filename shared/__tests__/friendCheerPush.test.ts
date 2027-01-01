import { friendCheerPushes, type FriendCheerClaim } from '../friendCheerPush';

const claim = (over: Partial<FriendCheerClaim> = {}): FriendCheerClaim => ({
  user_id: 'u',
  name: 'Sofi',
  others: 0,
  kind: 'rank_up',
  value: 412,
  interface_language: 'es',
  tokens: ['t'],
  ttl: 60,
  ...over,
});
const text = (over?: Partial<FriendCheerClaim>) => {
  const [m] = friendCheerPushes(claim(over));
  return `${m!.title} | ${m!.body}`;
};

it('dice quién, cuántos más y por qué', () => {
  expect(text()).toBe('🎉 Sofi te felicitó | Por subir a Plata.');
  expect(text({ others: 2, kind: 'streak', value: 30 })).toBe(
    '🎉 Sofi y 2 más te felicitaron | Por tus 30 días de racha.',
  );
  expect(text({ others: 1, kind: null, value: null })).toBe(
    '🎉 Sofi y 1 más te felicitaron | Por tus últimos logros.',
  );
});

it.each([
  ['en', 'For reaching Silver.'],
  ['pt-BR', 'Por subir para Prata.'],
  ['it', 'Hai raggiunto Argento.'],
  ['fr', 'Tu as atteint le rang Argent.'],
])('en %s, con el rango en su idioma', (interface_language, body) => {
  expect(text({ interface_language })).toContain(body);
});

it('un aviso por teléfono, y abre Amigos también en las apps que no conocen este tipo', () => {
  const all = friendCheerPushes(claim({ tokens: ['a', 'b'] }));
  expect(all.map((m) => m.to)).toEqual(['a', 'b']);
  expect(all[0]!.data).toMatchObject({ kind: 'smart', route: '/friends', type: 'friend_cheer' });
});
