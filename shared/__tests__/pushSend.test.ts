import { readReceipts, sendPushes, type PushMessage } from '../pushSend';

const T1 = 'ExponentPushToken[uno]';
const T2 = 'ExponentPushToken[dos]';
const message = (to: string): PushMessage => ({
  to,
  title: 't',
  body: 'b',
  data: {},
  sound: 'default',
  priority: 'high',
});

/** Un Expo simulado: responde en orden lo que se le pone. */
function setup(replies: (() => Response | Promise<Response>)[], db: Record<string, unknown> = {}) {
  const calls: { url: string; body: unknown; headers: Record<string, string> }[] = [];
  const rpcs: { name: string; args?: Record<string, unknown> }[] = [];
  return {
    calls,
    rpcs,
    deps: {
      wait: async () => {},
      fetch: (async (url: string, init: RequestInit) => {
        calls.push({
          url,
          body: JSON.parse(init.body as string),
          headers: init.headers as Record<string, string>,
        });
        return replies.shift()!();
      }) as unknown as typeof fetch,
      admin: {
        rpc: async (name: string, args?: Record<string, unknown>) => {
          rpcs.push({ name, args });
          const r = db[name];
          return r instanceof Error
            ? { data: null, error: { message: r.message } }
            : { data: r ?? null, error: null };
        },
      },
    },
  };
}
const reply =
  (body: unknown, status = 200) =>
  () =>
    ({ ok: status < 400, status, json: async () => body }) as Response;

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

test('lee la respuesta de cada teléfono y guarda cada envío', async () => {
  const s = setup([
    reply({
      data: [
        { status: 'ok', id: 'r1' },
        {
          status: 'error',
          message: `"${T2}" is not a registered push notification recipient`,
          details: { error: 'DeviceNotRegistered' },
        },
      ],
    }),
  ]);
  const r = await sendPushes(s.deps, 'sale', [message(T1), message(T2)]);
  expect(r).toEqual({ sent: 1, failed: 1, reached: true });
  expect(s.rpcs).toEqual([
    {
      name: 'push_record_sends',
      args: {
        p_rows: [
          { kind: 'sale', token: T1, ticket: 'r1' },
          {
            kind: 'sale',
            token: T2,
            error: 'DeviceNotRegistered',
            message: '"[teléfono]" is not a registered push notification recipient',
          },
        ],
      },
    },
  ]);
  expect(JSON.stringify((console.log as jest.Mock).mock.calls)).not.toContain('PushToken');
});

test('Expo caído: prueba una vez más y queda anotado', async () => {
  const s = setup([
    reply(null, 503),
    () => {
      throw new TypeError('network');
    },
  ]);
  const r = await sendPushes(s.deps, 'sale', [message(T1)]);
  expect(r).toEqual({ sent: 0, failed: 1, reached: false });
  expect(s.calls).toHaveLength(2);
  expect(s.rpcs[0]!.args).toMatchObject({ p_rows: [{ error: 'expo_unreachable' }] });
});

test('un pedido mal hecho no se repite y guarda el código de Expo', async () => {
  const s = setup([reply({ errors: [{ code: 'UNAUTHORIZED', message: 'bad token' }] }, 401)]);
  await sendPushes({ ...s.deps, accessToken: 'x' }, 'sale', [message(T1)]);
  expect(s.calls).toHaveLength(1);
  expect(s.calls[0]!.headers.Authorization).toBe('Bearer x');
  expect(s.rpcs[0]!.args).toMatchObject({ p_rows: [{ error: 'UNAUTHORIZED' }] });
});

test('manda de a 100', async () => {
  const ok = (n: number) =>
    reply({ data: Array.from({ length: n }, () => ({ status: 'ok', id: 'x' })) });
  const s = setup([ok(100), ok(20)]);
  const r = await sendPushes(
    s.deps,
    'sale',
    Array.from({ length: 120 }, (_, i) => message(`ExponentPushToken[${i}]`)),
  );
  expect(r.sent).toBe(120);
  expect(s.calls.map((c) => (c.body as unknown[]).length)).toEqual([100, 20]);
});

test('con la base de antes, el teléfono muerto igual se da de baja', async () => {
  const s = setup(
    [reply({ data: [{ status: 'error', details: { error: 'DeviceNotRegistered' } }] })],
    { push_record_sends: new Error('no existe') },
  );
  await sendPushes(s.deps, 'sale', [message(T1)]);
  expect(s.rpcs[1]).toEqual({ name: 'deactivate_push_tokens', args: { p_tokens: [T1] } });
});

test('recibos: guarda los que ya están y deja los que Expo todavía no tiene', async () => {
  const s = setup(
    [
      reply({
        data: {
          a: { status: 'ok' },
          b: { status: 'error', message: 'falta', details: { error: 'InvalidCredentials' } },
        },
      }),
    ],
    {
      push_claim_receipts: [
        { id: 1, ticket: 'a' },
        { id: 2, ticket: 'b' },
        { id: 3, ticket: 'c' },
      ],
    },
  );
  expect(await readReceipts(s.deps)).toEqual({ read: 2, failed: 1 });
  expect(s.rpcs[1]).toEqual({
    name: 'push_record_receipts',
    args: { p_rows: [{ id: 1 }, { id: 2, error: 'InvalidCredentials', message: 'falta' }] },
  });
});

test('recibos: sin nada pendiente no llama a Expo, y con Expo caído no marca nada', async () => {
  const none = setup([], { push_claim_receipts: [] });
  await readReceipts(none.deps);
  expect(none.calls).toHaveLength(0);
  const down = setup([reply(null, 500), reply(null, 500)], {
    push_claim_receipts: [{ id: 1, ticket: 'a' }],
  });
  await readReceipts(down.deps);
  expect(down.rpcs.map((r) => r.name)).toEqual(['push_claim_receipts']);
});
