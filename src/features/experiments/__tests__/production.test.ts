import { readFileSync } from 'fs';
import { join } from 'path';

import config, { assertNoForcedExperiments } from '../../../../app.config';

const root = join(__dirname, '../../../..');
const VAR = 'EXPO_PUBLIC_EXPERIMENTS_FORCE';

it('eas.json: la variable está sólo en development y preview', () => {
  const { build } = JSON.parse(readFileSync(join(root, 'eas.json'), 'utf8')) as {
    build: Record<string, { extends?: string; env?: Record<string, string> }>;
  };
  const withForce = Object.keys(build).filter((p) => build[p]?.env?.[VAR] !== undefined);
  expect(withForce).toEqual(['development', 'preview']);
  expect(build.production?.extends).toBeUndefined();
});

it('el build de producción falla si la variable aparece', () => {
  expect(() => assertNoForcedExperiments('production', '1')).toThrow(VAR);
  expect(() => assertNoForcedExperiments('otro-perfil', '1')).toThrow(VAR);
  expect(() => assertNoForcedExperiments('production', undefined)).not.toThrow();
  for (const ok of ['development', 'development-simulator', 'preview', undefined]) {
    expect(() => assertNoForcedExperiments(ok, '1')).not.toThrow();
  }
});

it('app.config.ts hace esa comprobación al armar', () => {
  const env = { ...process.env };
  process.env.EAS_BUILD_PROFILE = 'production';
  process.env[VAR] = '1';
  try {
    expect(() => config({ config: {} } as Parameters<typeof config>[0])).toThrow(VAR);
  } finally {
    process.env = env;
  }
});
