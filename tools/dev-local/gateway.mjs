// Entrada del entorno local: hace de https://<proyecto>.supabase.co para la app.
//   /auth/v1      cuentas con email y contraseña (mínimo; sin Google, Apple ni correos)
//   /rest/v1      PostgREST
//   /functions/v1 Edge Functions en Deno
//   /storage/v1   sólo los audios públicos, desde build/tts
//   /dev/v1       control de desarrollo: pasar al día siguiente
import { Buffer } from 'node:buffer';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { createReadStream, statSync } from 'node:fs';
import { createServer, request } from 'node:http';
import { join, normalize } from 'node:path';

import { dbConfig, FUNCTIONS, keys, pg, PORTS, REPO, sign, verify } from './config.mjs';

const { secret } = keys();
const db = new pg.Pool({ ...dbConfig(), max: 4 });
db.on('error', (e) => console.error('base:', e.message));

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS',
  'access-control-expose-headers': '*',
};
const HOUR = 3600;

const send = (res, status, body) => {
  res.writeHead(status, { ...CORS, 'content-type': 'application/json' });
  res.end(body === undefined ? '' : JSON.stringify(body));
};
const fail = (res, status, code, message) =>
  send(res, status, { code: status, error_code: code, msg: message });

async function readJson(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try {
    return JSON.parse(Buffer.concat(chunks).toString() || '{}');
  } catch {
    return {};
  }
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return `${salt}:${scryptSync(password, salt, 32).toString('hex')}`;
}
function samePassword(password, saved) {
  const [salt, hash] = saved.split(':');
  return timingSafeEqual(scryptSync(password, salt, 32), Buffer.from(hash, 'hex'));
}

const publicUser = (u) => ({
  id: u.id,
  aud: 'authenticated',
  role: 'authenticated',
  email: u.email,
  email_confirmed_at: u.created_at,
  confirmed_at: u.created_at,
  created_at: u.created_at,
  updated_at: u.created_at,
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: u.raw_user_meta_data ?? {},
  identities: [{ id: u.id, user_id: u.id, provider: 'email', identity_data: { email: u.email } }],
});

function session(u) {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    sub: u.id,
    role: 'authenticated',
    aud: 'authenticated',
    email: u.email,
    iat: now,
  };
  return {
    access_token: sign({ ...claims, exp: now + HOUR }, secret),
    token_type: 'bearer',
    expires_in: HOUR,
    expires_at: now + HOUR,
    refresh_token: sign({ sub: u.id, use: 'refresh', jti: randomBytes(6).toString('hex') }, secret),
    user: publicUser(u),
  };
}

const userById = async (id) =>
  (await db.query('select * from auth.users where id = $1', [id])).rows[0] ?? null;
const bearer = (req) =>
  verify((req.headers.authorization ?? '').replace(/^Bearer\s+/i, ''), secret);

async function auth(req, res, path, url) {
  if (path === '/signup' && req.method === 'POST') {
    const { email, password, data } = await readJson(req);
    if (!email || String(password ?? '').length < 6)
      return fail(res, 422, 'weak_password', 'Password should be at least 6 characters');
    const c = await db.connect();
    try {
      await c.query('begin');
      const { rows } = await c.query(
        'insert into auth.users (email, raw_user_meta_data) values (lower($1), $2) returning *',
        [email, data ?? {}],
      );
      await c.query('insert into dev.accounts (user_id, password_hash) values ($1, $2)', [
        rows[0].id,
        hashPassword(password),
      ]);
      await c.query('commit');
      return send(res, 200, session(rows[0]));
    } catch (e) {
      await c.query('rollback');
      if (e.code === '23505')
        return fail(res, 422, 'user_already_exists', 'User already registered');
      throw e;
    } finally {
      c.release();
    }
  }
  if (path === '/token' && req.method === 'POST') {
    const body = await readJson(req);
    if (url.searchParams.get('grant_type') === 'refresh_token') {
      const claims = verify(body.refresh_token, secret);
      const u = claims?.use === 'refresh' ? await userById(claims.sub) : null;
      return u
        ? send(res, 200, session(u))
        : fail(res, 400, 'refresh_token_not_found', 'Invalid Refresh Token');
    }
    const { rows } = await db.query(
      `select u.*, a.password_hash from auth.users u join dev.accounts a on a.user_id = u.id
        where u.email = lower($1)`,
      [body.email ?? ''],
    );
    if (!rows[0] || !samePassword(String(body.password ?? ''), rows[0].password_hash))
      return fail(res, 400, 'invalid_credentials', 'Invalid login credentials');
    return send(res, 200, session(rows[0]));
  }
  if (path === '/logout') return send(res, 204);
  if (path === '/user') {
    const u = await userById(bearer(req)?.sub ?? null);
    return u ? send(res, 200, publicUser(u)) : fail(res, 403, 'bad_jwt', 'invalid JWT');
  }
  const target = /^\/admin\/users\/([0-9a-f-]{36})$/.exec(path)?.[1];
  if (target && bearer(req)?.role === 'service_role') {
    if (req.method === 'DELETE') {
      await db.query('delete from auth.users where id = $1', [target]);
      return send(res, 200, {});
    }
    const u = await userById(target);
    return u ? send(res, 200, publicUser(u)) : fail(res, 404, 'user_not_found', 'User not found');
  }
  if (path === '/settings' || path === '/health') return send(res, 200, { external: {} });
  return fail(res, 404, 'not_available', 'No existe en el entorno de desarrollo');
}

function proxy(req, res, port, path) {
  const headers = { ...req.headers, host: `127.0.0.1:${port}` };
  // PostgREST: la clave pública sola vale como rol anon (en Supabase lo hace su entrada).
  if (!headers.authorization && headers.apikey) headers.authorization = `Bearer ${headers.apikey}`;
  const out = request({ host: '127.0.0.1', port, path, method: req.method, headers }, (back) => {
    const h = { ...back.headers };
    for (const k of Object.keys(h)) if (k.startsWith('access-control-')) delete h[k];
    res.writeHead(back.statusCode ?? 502, { ...h, ...CORS });
    back.pipe(res);
  });
  out.on('error', (e) => {
    console.error(`${req.method} ${req.url}: ${e.message}`);
    if (!res.headersSent) fail(res, 502, 'unavailable', e.message);
    else res.destroy();
  });
  req.pipe(out);
}

function audio(req, res, path) {
  const root = join(REPO, 'build', 'tts');
  const file = normalize(join(root, decodeURIComponent(path)));
  try {
    if (!file.startsWith(root) || !statSync(file).isFile()) throw new Error('no');
  } catch {
    return fail(res, 404, 'not_found', 'Object not found');
  }
  res.writeHead(200, {
    ...CORS,
    'content-type': file.endsWith('.json') ? 'application/json' : 'audio/mpeg',
    'content-length': statSync(file).size,
  });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
}

async function control(req, res, path) {
  const uid = bearer(req)?.sub;
  if (!uid) return fail(res, 401, 'unauthorized', 'Sin sesión');
  if (path === '/next-day' && req.method === 'POST') {
    const { days = 1 } = await readJson(req);
    const n = Math.max(1, Math.min(60, Math.trunc(Number(days)) || 1));
    const { rows } = await db.query('select dev.next_day($1, $2) as moved', [uid, n]);
    return send(res, 200, { days: n, moved: rows[0].moved });
  }
  return fail(res, 404, 'not_found', 'No existe');
}

createServer((req, res) => {
  const url = new URL(req.url, 'http://local');
  const p = url.pathname;
  const started = Date.now();
  res.on('finish', () => {
    if (res.statusCode >= 400 || process.env.DEV_LOG)
      console.log(`${res.statusCode} ${req.method} ${p} ${Date.now() - started} ms`);
  });
  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS);
    return res.end();
  }
  const run = async () => {
    if (p.startsWith('/auth/v1')) return auth(req, res, p.slice(8), url);
    if (p.startsWith('/rest/v1'))
      return proxy(req, res, PORTS.rest, p.slice(8) + url.search || '/');
    if (p.startsWith('/functions/v1/')) {
      const i = FUNCTIONS.indexOf(p.split('/')[3]);
      if (i < 0) return fail(res, 404, 'not_found', 'Esa función no corre en desarrollo');
      return proxy(req, res, PORTS.functions + i, req.url);
    }
    if (p.startsWith('/storage/v1/object/public/tts/')) return audio(req, res, p.slice(30));
    if (p.startsWith('/dev/v1')) return control(req, res, p.slice(7));
    return fail(res, 404, 'not_found', 'No existe en el entorno de desarrollo');
  };
  run().catch((e) => {
    console.error(`${req.method} ${p}:`, e.message);
    if (!res.headersSent) fail(res, 500, 'server_error', e.message);
  });
}).listen(PORTS.gateway, '0.0.0.0', () => console.log(`entrada lista en ${PORTS.gateway}`));
