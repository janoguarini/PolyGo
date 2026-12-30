import type { TierId } from './ranking';

/**
 * Logros que se pueden compartir como imagen y que pagan Polys la primera vez que se
 * comparten. La base (claim_share_reward) valida cada logro contra sus propios datos y paga una sola
 * vez por `shareRef`: el cliente nunca decide el monto.
 */
export type ShareAchievement =
  /** Llegaste a un rango nuevo (de Bronce a Plata, de Plata a Oro…). */
  | { kind: 'rank'; tier: TierId; language: string }
  /** Ganaste tu primera Ranked. */
  | { kind: 'win'; language: string }
  /** Hito de racha (3, 7, 14, 30, 50, 100… días). */
  | { kind: 'streak'; days: number; language: string }
  /** Terminaste un nivel entero de un curso (A1 → A2). */
  | { kind: 'level'; level: string; language: string };

/** Polys por compartir cada logro (una vez por logro). Igual que public.share_reward_polys(). */
export const SHARE_REWARD_POLYS = 20;

/** Hitos de racha que se pueden compartir: 3, 7, 14 y 30 días; después, cada 50 y cada año cumplido. */
export function isStreakShareMilestone(days: number): boolean {
  if (days === 3 || days === 7 || days === 14 || days === 30) return true;
  return days > 30 && (days % 50 === 0 || days % 365 === 0);
}

/** Lo que paga la base sin 20270501120000_share_stories: para no prometer de más si todavía no está. */
export function paidBeforeStories(a: ShareAchievement): boolean {
  if (a.kind !== 'streak') return a.kind !== 'win';
  const d = a.days;
  return [7, 14, 30, 365].includes(d) || (d > 30 && d % (d <= 300 ? 50 : 100) === 0);
}

/**
 * Identificador estable del logro (el `ref` del movimiento de Polys): un mismo logro paga una sola
 * vez aunque se comparta muchas veces o desde otro teléfono. El idioma sólo va en el nivel: la racha, el
 * rango y la primera victoria pagan una vez por cuenta.
 */
export function shareRef(a: ShareAchievement): string {
  switch (a.kind) {
    case 'rank':
      return `rank:${a.tier}`;
    case 'win':
      return 'win:first';
    case 'streak':
      return `streak:${a.days}`;
    case 'level':
      return `level:${a.language}:${a.level}`;
  }
}

/**
 * El logro en el enlace compartido (?a=…, shared/smartLinks.ts): 'rank-gold', 'streak-30',
 * 'win-first', 'level-a1-en'. Sólo describe qué se compartió (para la página y la analítica); nunca reemplaza al
 * código de invitación ni paga nada.
 */
export function achievementLinkToken(a: ShareAchievement): string {
  const slug = (v: string | number) =>
    String(v)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  switch (a.kind) {
    case 'rank':
      return `rank-${slug(a.tier)}`;
    case 'win':
      return 'win-first';
    case 'streak':
      return `streak-${a.days}`;
    case 'level':
      return `level-${slug(a.level)}-${slug(a.language)}`;
  }
}
