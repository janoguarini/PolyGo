// Temporada 1 (supabase/pending/20270502120000_season_1.sql).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { createDb } from './harness.mjs';

const sql = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('cambia nombre y fecha de la misma temporada, se puede repetir y volver atrás', async () => {
  const db = await createDb();
  const seasons = async () =>
    (await db.query('select id, name, starts_at, ends_at, status from public.seasons')).rows;
  const [before] = await seasons();
  const up = sql('pending/20270502120000_season_1.sql');
  await db.exec(up);
  await db.exec(up);
  const after = await seasons();
  assert.deepEqual(after, [
    { ...before, name: 'Temporada 1', ends_at: new Date('2027-06-02T02:59:59Z') },
  ]);
  await db.exec(sql('rollback/20270502120000_season_1.down.sql'));
  assert.deepEqual(await seasons(), [
    { ...before, name: 'Temporada Beta', ends_at: new Date('2027-04-01T02:59:59Z') },
  ]);
  await db.query(`update public.seasons set status = 'finished'`);
  await assert.rejects(db.exec(up), /season_1/);
});
