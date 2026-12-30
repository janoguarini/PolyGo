import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { APP_LINK_PATHS, appLinkHost } from '../../app.config';
import { gameLink } from '../gameLink';
import { inviteLink, parseInviteCode } from '../referrals';
import { achievementLinkToken } from '../share';
import {
  SMART_LINK_PATH_LIST,
  generateAchievementLink,
  generateChallengeLink,
  generateMatchInvitationLink,
  generateReferralLink,
  generateShareLink,
  generateVictoryLink,
  installReferrerPayload,
  parseInstallReferrer,
  parseQuery,
  parseSmartLink,
  resolveAppUrl,
} from '../smartLinks';

describe('generar enlaces inteligentes', () => {
  it('cada tipo con su ruta y el código de invitación aparte del contenido', () => {
    expect(generateReferralLink('pg-abc123')).toBe(
      'https://polygoidiomas.com/invitar/?ref=PG-ABC123',
    );
    expect(generateAchievementLink('rank-gold', 'PG-ABC123')).toBe(
      'https://polygoidiomas.com/logro/?a=rank-gold&ref=PG-ABC123',
    );
    expect(generateVictoryLink('PG-ABC123')).toBe(
      'https://polygoidiomas.com/victoria/?ref=PG-ABC123',
    );
    expect(generateChallengeLink('hq4rzt', 'PG-ABC123')).toBe(
      'https://polygoidiomas.com/jugar/?c=HQ4RZT&ref=PG-ABC123',
    );
    expect(generateMatchInvitationLink('AB12CD', null)).toBe(
      'https://polygoidiomas.com/jugar/?c=AB12CD',
    );
  });

  it('nunca arma un enlace inválido: sin código de partida no hay enlace; un ref roto se omite', () => {
    expect(generateChallengeLink('ABC', 'PG-ABC123')).toBeNull();
    expect(generateReferralLink('no-es-un-codigo')).toBeNull();
    expect(generateVictoryLink('PG-AB')).toBe('https://polygoidiomas.com/victoria/');
    expect(generateShareLink({ kind: 'achievement', achievement: '<script>', ref: null })).toBe(
      'https://polygoidiomas.com/logro/',
    );
  });

  it('los nombres de siempre delegan en el generador central', () => {
    expect(inviteLink('PG-ABC123')).toBe('https://polygoidiomas.com/invitar/?ref=PG-ABC123');
    expect(gameLink('ab12cd')).toBe('https://polygoidiomas.com/jugar/?c=AB12CD');
    expect(gameLink('ab12cd', 'PG-ABC123')).toBe(
      'https://polygoidiomas.com/jugar/?c=AB12CD&ref=PG-ABC123',
    );
  });

  it('el logro viaja como token, nunca como texto libre', () => {
    expect(achievementLinkToken({ kind: 'rank', tier: 'gold', language: 'en' })).toBe('rank-gold');
    expect(achievementLinkToken({ kind: 'streak', days: 30, language: 'en' })).toBe('streak-30');
    expect(achievementLinkToken({ kind: 'level', level: 'A1', language: 'pt-BR' })).toBe(
      'level-a1-pt-br',
    );
  });

  it('EXPO_PUBLIC_APP_URL: sólo https con dominio; si no, polygoidiomas.com', () => {
    expect(resolveAppUrl('https://Polygo.example.com/')).toBe('https://polygo.example.com');
    expect(resolveAppUrl('http://polygo.example.com')).toBe('https://polygoidiomas.com');
    expect(resolveAppUrl('https://polygo.example.com/ruta')).toBe('https://polygoidiomas.com');
    expect(resolveAppUrl(undefined)).toBe('https://polygoidiomas.com');
  });
});

describe('leer enlaces', () => {
  it('https de la web, esquema propio y ruta sola', () => {
    const expected = {
      kind: 'achievement',
      ref: 'PG-ABC123',
      gameCode: null,
      achievement: 'rank-gold',
    };
    expect(
      parseSmartLink('https://polygoidiomas.com/logro/?a=rank-gold&ref=PG-ABC123'),
    ).toEqual(expected);
    expect(parseSmartLink('https://www.polygoidiomas.com/logro?a=rank-gold&ref=pg-abc123')).toEqual(
      expected,
    );
    expect(parseSmartLink('polygo://logro?a=rank-gold&ref=PG-ABC123')).toEqual(expected);
    expect(parseSmartLink('/logro?a=rank-gold&ref=PG-ABC123')).toEqual(expected);
  });

  it('desafíos y salas: el código de partida y el de invitación por separado', () => {
    expect(parseSmartLink('https://polygoidiomas.com/jugar/?c=hq4rzt&ref=PG-ABC123')).toEqual({
      kind: 'challenge',
      ref: 'PG-ABC123',
      gameCode: 'HQ4RZT',
      achievement: null,
    });
  });

  it('un id de contenido nunca pasa por código de invitación', () => {
    const link = parseSmartLink('https://polygoidiomas.com/logro/?a=rank-gold&ref=rank-gold');
    expect(link?.ref).toBeNull();
    expect(link?.achievement).toBe('rank-gold');
  });

  it('no toca lo que no es un enlace inteligente', () => {
    expect(parseSmartLink('https://otro-sitio.com/logro/?ref=PG-ABC123')).toBeNull();
    expect(parseSmartLink('polygo://invite/PG-ABC123')).toBeNull();
    expect(parseSmartLink('exp+polygo://expo-development-client/?url=http%3A%2F%2Fx')).toBeNull();
    expect(parseSmartLink('/battle?code=ABC123')).toBeNull();
    expect(parseSmartLink('')).toBeNull();
  });

  it('query: decodifica, ignora basura y se queda con el primer valor', () => {
    expect(parseQuery('?a=1&a=2&b=%E2%9C%93&c=%ZZ&&d')).toEqual({
      a: '1',
      b: '✓',
      c: '%ZZ',
      d: '',
    });
  });

  it('el enlace viejo de invitación sigue sirviendo para cargar el código', () => {
    expect(parseInviteCode('https://polygo.app/invite/PG-ABC123')).toBe('PG-ABC123');
  });
});

describe('Google Play Install Referrer', () => {
  it('ida y vuelta', () => {
    const link = parseSmartLink('https://polygoidiomas.com/victoria/?ref=PG-ABC123')!;
    const payload = installReferrerPayload(link);
    expect(payload).toBe(
      'utm_source=polygo_share&utm_medium=smart_link&utm_campaign=victory&ref=PG-ABC123&k=victory',
    );
    expect(parseInstallReferrer(payload)).toEqual({
      kind: 'victory',
      ref: 'PG-ABC123',
      gameCode: null,
      achievement: null,
    });
  });

  it('instalaciones orgánicas o de otras campañas no traen código', () => {
    expect(parseInstallReferrer('utm_source=google-play&utm_medium=organic')).toBeNull();
    expect(parseInstallReferrer('utm_source=polygo_share&k=invite&ref=nada')).toBeNull();
    expect(parseInstallReferrer('')).toBeNull();
    expect(parseInstallReferrer(null)).toBeNull();
  });

  it('la página web arma el mismo referrer que la app sabe leer', () => {
    const page = readFileSync(join(__dirname, '../../website/src/enlace/index.html'), 'utf8');
    expect(page).toContain("'utm_source=polygo_share', 'utm_medium=smart_link'");
    expect(page).toContain("'utm_campaign=' + KIND");
    expect(page).toContain("referrer.push('k=' + KIND)");
  });
});

describe('configuración nativa y web coinciden con los enlaces', () => {
  it('app.config.ts (associatedDomains / intentFilters) usa las mismas rutas y dominio', () => {
    expect([...APP_LINK_PATHS].sort()).toEqual([...SMART_LINK_PATH_LIST].sort());
    expect(appLinkHost(undefined)).toBe('polygoidiomas.com');
    expect(appLinkHost('https://polygo.example.com')).toBe('polygo.example.com');
  });

  it('website/site.config.json (páginas + apple-app-site-association) también', () => {
    const config = JSON.parse(
      readFileSync(join(__dirname, '../../website/site.config.json'), 'utf8'),
    ) as { siteUrl: string; appLinks: { paths: Record<string, string> } };
    expect(Object.keys(config.appLinks.paths).sort()).toEqual([...SMART_LINK_PATH_LIST].sort());
    expect(config.siteUrl).toBe('https://polygoidiomas.com');
    for (const [path, kind] of Object.entries(config.appLinks.paths)) {
      expect(parseSmartLink(`https://polygoidiomas.com${path}/?c=ABC123`)?.kind).toBe(kind);
    }
  });
});
