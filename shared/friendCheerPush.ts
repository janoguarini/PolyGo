/** «Te felicitaron»: textos y contenido del aviso. Lo manda push-worker; tocarlo abre Amigos. */
import {
  pushLanguage,
  type PushLanguage,
} from '../supabase/functions/notify-battle-invite/message';

import type { PushMessage } from './pushSend';
import { getRank } from './ranking';
import { TIER_NAMES } from './tierNames';

interface Texts {
  one: (name: string) => string;
  more: (name: string, others: number) => string;
  rank: (tier: string) => string;
  streak: (days: number) => string;
  /** Por más de un logro. */
  several: string;
}

const TEXTS: Record<PushLanguage, Texts> = {
  es: {
    one: (name) => `🎉 ${name} te felicitó`,
    more: (name, n) => `🎉 ${name} y ${n} más te felicitaron`,
    rank: (tier) => `Por subir a ${tier}.`,
    streak: (days) => `Por tus ${days} días de racha.`,
    several: 'Por tus últimos logros.',
  },
  en: {
    one: (name) => `🎉 ${name} congratulated you`,
    more: (name, n) => `🎉 ${name} and ${n} more congratulated you`,
    rank: (tier) => `For reaching ${tier}.`,
    streak: (days) => `For your ${days}-day streak.`,
    several: 'For your latest achievements.',
  },
  'pt-BR': {
    one: (name) => `🎉 ${name} te deu parabéns`,
    more: (name, n) => `🎉 ${name} e mais ${n} te deram parabéns`,
    rank: (tier) => `Por subir para ${tier}.`,
    streak: (days) => `Pelos seus ${days} dias de sequência.`,
    several: 'Pelas suas últimas conquistas.',
  },
  it: {
    one: (name) => `🎉 ${name} si congratula con te`,
    more: (name, n) => `🎉 ${name} e altri ${n} si congratulano con te`,
    rank: (tier) => `Hai raggiunto ${tier}.`,
    streak: (days) => `Per la tua serie di ${days} giorni.`,
    several: 'Per i tuoi ultimi traguardi.',
  },
  fr: {
    one: (name) => `🎉 ${name} te félicite`,
    more: (name, n) => `🎉 ${name} et ${n} de plus te félicitent`,
    rank: (tier) => `Tu as atteint le rang ${tier}.`,
    streak: (days) => `Pour ta série de ${days} jours.`,
    several: 'Pour tes derniers exploits.',
  },
};

export interface FriendCheerClaim {
  user_id: string;
  /** Quien felicitó último, y cuántas personas más. */
  name: string;
  others: number;
  /** El logro; nulo si fue por más de uno. `value`: los días de racha o el ELO al subir. */
  kind: 'rank_up' | 'streak' | null;
  value: number | null;
  interface_language?: string | null;
  language_code?: string | null;
  tokens: string[];
  /** Segundos que puede esperar a un teléfono apagado. */
  ttl: number;
}

export function friendCheerPushes(claim: FriendCheerClaim): PushMessage[] {
  const language = pushLanguage({
    interfaceLanguage: claim.interface_language,
    languageCode: claim.language_code,
  });
  const t = TEXTS[language];
  const body =
    claim.kind === null || claim.value === null
      ? t.several
      : claim.kind === 'streak'
        ? t.streak(claim.value)
        : t.rank(TIER_NAMES[language][getRank(claim.value).tier.id]);
  return claim.tokens.map((to) => ({
    to,
    title: claim.others > 0 ? t.more(claim.name, claim.others) : t.one(claim.name),
    body,
    data: { type: 'friend_cheer', kind: 'smart', route: '/friends', variant: 'friend_cheer' },
    sound: 'default',
    priority: 'high',
    // En Android, el canal tranquilo de los avisos de práctica: no salta arriba de lo que esté haciendo.
    channelId: 'smart-push',
    ttl: claim.ttl,
  }));
}
