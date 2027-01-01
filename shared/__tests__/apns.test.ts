import { generateKeyPairSync, verify } from 'node:crypto';

import { createApnsSender, type ApnsKeys } from '../apns';
import { STREAK_ALERT_TEXTS, foxOfDay, messageFor } from '../streakAlert';
import { endRequest, startRequest, type StreakAlertClaim } from '../streakAlertPush';

const pair = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const KEYS: ApnsKeys = {
  key: pair.privateKey.export({ type: 'pkcs8', format: 'pem' }) as string,
  keyId: 'KID',
  teamId: 'TEAM',
};
const NOW = Date.UTC(2027, 5, 2, 1, 1); // 22:01 del 1 de junio en Buenos Aires
const claim: StreakAlertClaim = {
  device: 'd',
  night: '2027-06-01',
  token: 'aa11',
  environment: 'production',
  images: { [foxOfDay('2027-06-01')]: 'file:///grupo/zorro.png' },
  days: 12,
  from: Date.UTC(2027, 5, 2, 1),
  deadline: Date.UTC(2027, 5, 2, 3),
  interface_language: 'es',
  language_code: 'en',
};

function apple(answers: ([number, string?] | 'down' | 'slow')[], keys = KEYS) {
  let saved: { token: string; issued_at: number } | null = null;
  let now = NOW;
  const calls: { url: string; init: RequestInit & { headers: Record<string, string> } }[] = [];
  const make = () =>
    createApnsSender({
      keys,
      now: () => now,
      store: {
        load: async () => saved,
        save: async (_signer, token, issued_at) =>
          void (saved = token ? { token, issued_at } : null),
      },
      fetch: (async (url: string, init: never) => {
        calls.push({ url, init });
        const a = answers.length > 1 ? answers.shift()! : answers[0]!;
        if (a === 'down') throw new TypeError('network');
        if (a === 'slow') throw Object.assign(new Error('t'), { name: 'TimeoutError' });
        return { status: a[0], json: async () => (a[1] ? { reason: a[1] } : null) };
      }) as unknown as typeof fetch,
    });
  return { calls, make, later: (minutes: number) => (now += minutes * 60_000), saved: () => saved };
}
const request = startRequest(claim, NOW);

describe('el envío a Apple', () => {
  it('va al entorno de cada teléfono, con el topic y el tipo de Live Activity', async () => {
    const a = apple([[200]]);
    const send = a.make();
    expect(await send(request)).toEqual({ outcome: 'sent' });
    await send({ ...request, environment: 'development' });
    expect(a.calls.map((c) => c.url)).toEqual([
      'https://api.push.apple.com/3/device/aa11',
      'https://api.sandbox.push.apple.com/3/device/aa11',
    ]);
    expect(a.calls[0]!.init.headers).toMatchObject({
      'apns-topic': 'com.polygoidiomas.app.push-type.liveactivity',
      'apns-push-type': 'liveactivity',
      'apns-priority': '10',
      'apns-expiration': String(claim.deadline / 1000 - 60),
    });
  });

  it('firma ES256 y reutiliza el permiso entre corridas, sin pasar de una hora', async () => {
    const a = apple([[200]]);
    await a.make()(request);
    const bearer = a.calls[0]!.init.headers.authorization!.replace('bearer ', '');
    const [head, body, signature] = bearer.split('.') as [string, string, string];
    const read = (s: string) => JSON.parse(Buffer.from(s, 'base64url').toString());
    expect(read(head)).toEqual({ alg: 'ES256', kid: 'KID' });
    expect(read(body)).toEqual({ iss: 'TEAM', iat: NOW / 1000 });
    expect(
      verify(
        'sha256',
        Buffer.from(`${head}.${body}`),
        { key: pair.publicKey, dsaEncoding: 'ieee-p1363' },
        Buffer.from(signature, 'base64url'),
      ),
    ).toBe(true);
    a.later(45);
    await a.make()(request);
    expect(a.calls[1]!.init.headers.authorization).toBe(`bearer ${bearer}`);
    a.later(10);
    await a.make()(request);
    expect(a.calls[2]!.init.headers.authorization).not.toBe(`bearer ${bearer}`);
  });

  it('acepta la clave con los saltos de línea escritos', async () => {
    const a = apple([[200]], { ...KEYS, key: KEYS.key.replace(/\n/g, '\\n') });
    expect((await a.make()(request)).outcome).toBe('sent');
  });

  it.each([
    [[410, 'Unregistered'], 'dead'],
    [[410, 'ExpiredToken'], 'dead'],
    [[400, 'BadDeviceToken'], 'dead'],
    [[429, 'TooManyRequests'], 'retry'],
    [[500, 'InternalServerError'], 'retry'],
    [[503], 'retry'],
    ['down', 'retry'],
    ['slow', 'unknown'],
    [[403, 'ExpiredProviderToken'], 'retry'],
    [[403, 'InvalidProviderToken'], 'problem'],
    [[400, 'TopicDisallowed'], 'problem'],
  ] as const)('respuesta %j → %s', async (answer, outcome) => {
    expect((await apple([answer as never]).make()(request)).outcome).toBe(outcome);
  });

  it('con la clave rechazada no insiste en ese entorno y descarta el permiso', async () => {
    const a = apple([[403, 'InvalidProviderToken'], [200]]);
    const send = a.make();
    await send(request);
    expect((await send(request)).error).toBe('InvalidProviderToken');
    expect(a.calls).toHaveLength(1);
    expect((await send({ ...request, environment: 'development' })).outcome).toBe('sent');
  });

  it('una clave que no es una clave no llega a Apple ni sale en el error', async () => {
    const a = apple([[200]], { ...KEYS, key: 'secreto-mal-pegado' });
    const result = await a.make()(request);
    expect(result).toMatchObject({ outcome: 'problem', error: 'ApnsBadKey' });
    expect(JSON.stringify(result)).not.toContain('secreto');
    expect(a.calls).toHaveLength(0);
  });
});

describe('el contenido', () => {
  const t = STREAK_ALERT_TEXTS.es;
  const props = JSON.stringify({
    days: 12,
    from: claim.from,
    deadline: claim.deadline,
    message: messageFor('2027-06-01', t),
    image: 'file:///grupo/zorro.png',
    expired: t.expired,
  });

  it('arranque exacto: sin sonido y vence a la medianoche', () => {
    expect(request.payload).toEqual({
      aps: {
        timestamp: NOW / 1000,
        event: 'start',
        'content-state': { name: 'StreakAlert', props },
        'attributes-type': 'LiveActivityAttributes',
        attributes: { url: 'polygo://' },
        'input-push-token': 1,
        'stale-date': claim.deadline / 1000,
        alert: { title: messageFor('2027-06-01', t), body: '12 días' },
      },
    });
  });

  it('cierre exacto: desaparece al instante', () => {
    expect(endRequest(claim, NOW).payload).toEqual({
      aps: {
        timestamp: NOW / 1000,
        event: 'end',
        'content-state': { name: 'StreakAlert', props },
        'dismissal-date': NOW / 1000 - 1,
      },
    });
  });

  it('en el idioma de cada persona; sin imagen registrada, sale sin imagen', () => {
    for (const lang of ['es', 'en', 'pt-BR', 'it', 'fr'] as const) {
      const { payload } = startRequest({ ...claim, interface_language: lang, images: {} }, NOW);
      const { aps } = payload as {
        aps: { alert: { title: string }; 'content-state': { props: string } };
      };
      expect(aps.alert.title).toBe(messageFor('2027-06-01', STREAK_ALERT_TEXTS[lang]));
      expect(JSON.parse(aps['content-state'].props).image).toBe('');
    }
  });
});
