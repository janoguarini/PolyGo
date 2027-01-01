import { Platform } from 'react-native';

import { friendCheerPushes } from '@shared/friendCheerPush';
import { friendRequestPushes } from '@shared/friendRequestPush';

import { fill, type PlanType } from '@/features/reminders/plan';
import { planStrings } from '@/features/reminders/planStrings';
import { smartStrings } from '@/features/reminders/smartStrings';
import { tierNames } from '@/features/ranked/strings';
import { stringsFor, type InterfaceLanguage } from '@/i18n';
import { languageName } from '@/i18n/languages';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

export interface TestNotice {
  label: string;
  title: string;
  body: string;
  route: string;
  type: string;
  variant: string;
}

const ROUTES: Partial<Record<PlanType, string>> = {
  rank_near: '/ranked',
  last_ranked_lost: '/ranked',
  word: '/practice',
};
const LABELS = {
  first_lesson: 'Primera lección',
  second_day: 'Segundo día',
  streak: 'Racha',
  last_call: 'Última llamada (21 h)',
  streak_lost: 'Racha cortada',
  rank_near: 'Cerca del rango',
  last_ranked_lost: 'Última Ranked perdida',
  energy_full: 'Energía llena',
  word: 'Palabra',
  comeback: 'Regreso',
  goodbye: 'Despedida',
} as const;

/** Todos los avisos, con datos de ejemplo y los mismos textos que manda la app. */
export function testNotices(ui: InterfaceLanguage): TestNotice[] {
  const t = stringsFor(planStrings, ui);
  const smart = stringsFor(smartStrings, ui);
  const coach = stringsFor(coachMomentsStrings, ui);
  const values = {
    días: 12,
    puntos: 25,
    rango: stringsFor(tierNames, ui).gold,
    idioma: languageName('fr', ui),
    bandera: '🇫🇷',
    palabra: 'bonjour',
  };
  const out: TestNotice[] = [];
  const add = (
    label: string,
    type: string,
    variant: string,
    text: { title: string; body: string },
    route = '/',
  ) =>
    out.push({
      label: `${label} · ${variant}`,
      type,
      variant,
      route,
      title: fill(text.title, values),
      body: fill(text.body, values),
    });

  for (const type of Object.keys(LABELS) as (keyof typeof LABELS)[]) {
    for (const v of ['a', 'b'] as const)
      add(LABELS[type], type, v, t[type][v], ROUTES[type as PlanType]);
  }
  const last = Platform.OS === 'android' ? t.last_moment_android : t.last_moment_ios;
  add('Último momento', 'last_moment', '12 días', last.many);
  add('Último momento', 'last_moment', '1 día', last.one);
  smart.mission(1).forEach((m, i) => add('Misión', 'mission', i ? 'b' : 'a', m, '/missions'));
  smart.chest().forEach((m, i) => add('Cofre', 'chest', i ? 'b' : 'a', m, '/missions'));
  add(
    'Coach',
    'coach_item',
    'a',
    { title: coach.pushTitle, body: coach.pushBody('Je suis allé') },
    '/practice',
  );
  for (const v of ['a', 'b'] as const) {
    const [push] = friendRequestPushes(
      { requester: '', addressee: '', name: 'Leo', interface_language: ui, tokens: [''], ttl: 0 },
      v,
    );
    add('Solicitud de amistad', 'friend_request', v, push!, push!.data?.route as string);
  }
  for (const [variant, name, others, kind, value] of [
    ['rango', 'Sofi', 2, 'rank_up', 412],
    ['racha', 'Leo', 0, 'streak', 30],
    ['varios', 'Sofi', 1, null, null],
  ] as const) {
    const [push] = friendCheerPushes({
      user_id: '',
      name,
      others,
      kind,
      value,
      interface_language: ui,
      tokens: [''],
      ttl: 0,
    });
    add('Te felicitaron', 'friend_cheer', variant, push!, push!.data.route as string);
  }
  return out;
}
