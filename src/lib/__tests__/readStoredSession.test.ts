import { readStoredSession } from '@/lib/supabase';

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async () => null),
  setItemAsync: jest.fn(async () => {}),
  deleteItemAsync: jest.fn(async () => {}),
}));


const KEY = 'sb-test-auth-token';
const storeWith = (value: string | null) => ({ getItem: jest.fn(async () => value) });
const valid = {
  access_token: 'a',
  refresh_token: 'r',
  expires_at: 1,
  user: { id: 'u1' },
};

describe('readStoredSession (apertura instantánea)', () => {
  it('devuelve la sesión guardada aunque el token esté vencido', async () => {
    const s = await readStoredSession(storeWith(JSON.stringify(valid)), KEY);
    expect(s?.user.id).toBe('u1');
  });

  it('null si no hay nada, si el JSON está roto o le faltan datos', async () => {
    expect(await readStoredSession(storeWith(null), KEY)).toBeNull();
    expect(await readStoredSession(storeWith('{roto'), KEY)).toBeNull();
    expect(
      await readStoredSession(storeWith(JSON.stringify({ ...valid, refresh_token: '' })), KEY),
    ).toBeNull();
    expect(
      await readStoredSession(storeWith(JSON.stringify({ ...valid, user: null })), KEY),
    ).toBeNull();
  });

  it('null si el almacenamiento falla o no hay clave', async () => {
    const broken = {
      getItem: jest.fn(async () => {
        throw new Error('keychain');
      }),
    };
    expect(await readStoredSession(broken, KEY)).toBeNull();
    expect(await readStoredSession(storeWith(JSON.stringify(valid)), null)).toBeNull();
  });
});
