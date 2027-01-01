/**
 * Invitaciones con recompensas. Fuente única de los valores: la base los replica en
 * public.referral_config() (migración 20261222120100_referrals) y supabase/tests/referrals.test.mjs
 * compara ambos lados. Toda la validación y la entrega de premios ocurre en el servidor; la app sólo
 * muestra.
 *
 * El código de invitación es el código de amigo de siempre (profiles.public_code, 'PG-XXXXXX').
 */

import type { SeasonBadgeId } from './cosmeticRewards';
import { APP_URL, generateReferralLink } from './smartLinks';

/** Insignias de invitaciones (las entrega refresh_referrals). */
export type ReferralBadgeId = 'recruiter' | 'ambassador' | 'elite_inviter';
/** Todas las insignias del perfil: invitaciones y temporadas (shared/cosmeticRewards.ts). */
export type BadgeId = ReferralBadgeId | SeasonBadgeId;

export interface ReferralMilestone {
  /** Amigos válidos necesarios. */
  at: number;
  polys: number;
  /** Días de PolyGo Plus (energía ilimitada) que se suman (20261225120100_referral_plus_days). */
  plus_days: number;
  badge: ReferralBadgeId;
  /** Cosméticos exclusivos que se desbloquean (ids de shared/cosmetics.ts). */
  items: readonly string[];
}

export const REFERRALS = {
  /** Días desde que se creó la cuenta del invitado en los que todavía puede cargar un código. */
  attributionWindowDays: 7,
  /** El primer amigo: sólo Polys. Aparte de `milestones`, que las apps 1.0.x leen siempre con insignia. */
  first: { at: 1, polys: 100 },
  milestones: [
    { at: 3, polys: 0, plus_days: 7, badge: 'recruiter', items: [] },
    { at: 5, polys: 750, plus_days: 0, badge: 'ambassador', items: ['skin-social-explorer'] },
    {
      at: 10,
      polys: 0,
      plus_days: 30,
      badge: 'elite_inviter',
      items: ['skin-team-legend', 'frame_referral_legend'],
    },
  ],
} as const satisfies {
  attributionWindowDays: number;
  first: { at: number; polys: number };
  milestones: readonly ReferralMilestone[];
};

export const REFERRAL_GOAL = REFERRALS.milestones[REFERRALS.milestones.length - 1]!.at;

export const BADGES: Record<BadgeId, { name: string; description: string }> = {
  recruiter: { name: 'Reclutador', description: '3 amigos aprendiendo contigo' },
  ambassador: { name: 'Embajador PolyGo', description: '5 amigos aprendiendo contigo' },
  elite_inviter: { name: 'Invitador Élite', description: '10 amigos aprendiendo contigo' },
  season_1_gold: {
    name: 'Temporada 1 · Oro',
    description: 'Terminaste la Temporada 1 en Oro o más',
  },
  season_1_diamond: {
    name: 'Temporada 1 · Diamante',
    description: 'Terminaste la Temporada 1 en Diamante o más',
  },
  season_1_grandmaster: {
    name: 'Temporada 1 · Gran Maestro',
    description: 'Terminaste la Temporada 1 en Gran Maestro',
  },
};

/** Paso que le falta a una invitación pendiente (lo calcula el servidor). */
export type ReferralMissingStep = 'verify_email' | 'onboarding' | 'first_activity';

export function missingStepLabel(step: ReferralMissingStep | null | undefined): string {
  switch (step) {
    case 'verify_email':
      return 'Falta verificar su email';
    case 'onboarding':
      return 'Falta terminar el registro';
    case 'first_activity':
      return 'Falta su primera lección';
    default:
      return 'Validando…';
  }
}

/**
 * Enlace de invitación (https://polygoidiomas.com/invitar/?ref=PG-XXXXXX). Lo arma el generador
 * central (shared/smartLinks.ts). Antes apuntaba a polygo.app/invite/…, un dominio que no es de
 * PolyGo: esos enlaces viejos no se pueden recuperar.
 */
export function inviteLink(code: string): string {
  return generateReferralLink(code) ?? APP_URL;
}

/**
 * El código dentro de lo que la persona copió: el código solo ('PG-ABC123' o 'abc123'), el enlace o el
 * mensaje entero con el enlace. Una palabra suelta de un texto cualquiera no cuenta.
 */
export function findInviteCode(text: string | null | undefined): string | null {
  if (!text) return null;
  const match =
    /(?:^|[^A-Z0-9])PG-([A-Z0-9]{6})(?![A-Z0-9])/i.exec(text) ??
    /^\s*([A-Z0-9]{6})\s*$/i.exec(text);
  return match ? `PG-${match[1]!.toUpperCase()}` : null;
}

/**
 * Extrae un código de lo que pegue o abra el usuario: 'PG-ABC123', 'abc123', el enlace web o el
 * deep link polygo://invite/PG-ABC123. null si no hay un código con forma válida (el servidor
 * decide si existe).
 */
export function parseInviteCode(input: string | null | undefined): string | null {
  if (!input) return null;
  const found = findInviteCode(input);
  if (found) return found;
  const match = /(?:^|[/\s])(?:PG-)?([A-Z0-9]{6})\s*$/i.exec(input.trim());
  return match ? `PG-${match[1]!.toUpperCase()}` : null;
}

/** Próximo hito sin alcanzar (o null si ya llegó al máximo). */
export function nextMilestone(qualified: number): ReferralMilestone | null {
  return REFERRALS.milestones.find((m) => qualified < m.at) ?? null;
}

export const INVITE_SHARE_MESSAGE =
  '¡Estoy aprendiendo idiomas en PolyGo! Súmate con mi invitación y desbloqueemos recompensas juntos. 🚀';
