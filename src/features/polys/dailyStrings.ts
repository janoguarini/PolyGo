import type { PolyBucket } from '@shared/polysDaily';

import { defineStrings } from '@/i18n';

/** «Polys de hoy» (DailyEarningsCard) y el aviso de tope alcanzado (PolysToast). */
export const polysDailyStrings = defineStrings({
  es: {
    title: 'POLYS DE HOY',
    buckets: { lessons: 'Lecciones', ranked: 'Ranked', missions: 'Misiones' } satisfies Record<
      PolyBucket,
      string
    >,
    total: 'Total',
    keepGoing: {
      lessons: 'Ya ganaste tus Polys de lecciones de hoy. Puedes seguir aprendiendo.',
      ranked: 'Ya ganaste tus Polys de Ranked de hoy. Puedes seguir jugando.',
      missions: 'Ya ganaste tus Polys de misiones de hoy.',
    } satisfies Record<PolyBucket, string>,
    resetHint: 'Se renueva todos los días a la medianoche.',
    rowA11y: (label: string, earned: number, cap: number) =>
      `${label}: ${earned} de ${cap} Polys hoy`,
    capToast: (label: string) => `Máximo de ${label} de hoy`,
  },
  en: {
    title: 'TODAY’S POLYS',
    buckets: { lessons: 'Lessons', ranked: 'Ranked', missions: 'Missions' },
    total: 'Total',
    keepGoing: {
      lessons: 'You’ve earned today’s Polys from lessons. You can keep learning.',
      ranked: 'You’ve earned today’s Polys from Ranked. You can keep playing.',
      missions: 'You’ve earned today’s Polys from missions.',
    },
    resetHint: 'Resets every day at midnight.',
    rowA11y: (label: string, earned: number, cap: number) =>
      `${label}: ${earned} of ${cap} Polys today`,
    capToast: (label: string) => `Today’s ${label} max reached`,
  },
  'pt-BR': {
    title: 'POLYS DE HOJE',
    buckets: { lessons: 'Lições', ranked: 'Ranked', missions: 'Missões' },
    total: 'Total',
    keepGoing: {
      lessons: 'Você já ganhou seus Polys de lições de hoje. Pode continuar aprendendo.',
      ranked: 'Você já ganhou seus Polys de Ranked de hoje. Pode continuar jogando.',
      missions: 'Você já ganhou seus Polys de missões de hoje.',
    },
    resetHint: 'Renova todos os dias à meia-noite.',
    rowA11y: (label: string, earned: number, cap: number) =>
      `${label}: ${earned} de ${cap} Polys hoje`,
    capToast: (label: string) => `Máximo de ${label} de hoje`,
  },
  it: {
    title: 'POLYS DI OGGI',
    buckets: { lessons: 'Lezioni', ranked: 'Ranked', missions: 'Missioni' },
    total: 'Totale',
    keepGoing: {
      lessons: 'Hai già ottenuto i Polys delle lezioni di oggi. Puoi continuare a imparare.',
      ranked: 'Hai già ottenuto i Polys di Ranked di oggi. Puoi continuare a giocare.',
      missions: 'Hai già ottenuto i Polys delle missioni di oggi.',
    },
    resetHint: 'Si rinnova ogni giorno a mezzanotte.',
    rowA11y: (label: string, earned: number, cap: number) =>
      `${label}: ${earned} su ${cap} Polys oggi`,
    capToast: (label: string) => `Massimo di ${label} di oggi`,
  },
  fr: {
    title: 'POLYS DU JOUR',
    buckets: { lessons: 'Leçons', ranked: 'Ranked', missions: 'Missions' },
    total: 'Total',
    keepGoing: {
      lessons: 'Tu as gagné tes Polys de leçons du jour. Tu peux continuer à apprendre.',
      ranked: 'Tu as gagné tes Polys de Ranked du jour. Tu peux continuer à jouer.',
      missions: 'Tu as gagné tes Polys de missions du jour.',
    },
    resetHint: 'Se renouvelle chaque jour à minuit.',
    rowA11y: (label: string, earned: number, cap: number) =>
      `${label} : ${earned} sur ${cap} Polys aujourd’hui`,
    capToast: (label: string) => `Maximum ${label} du jour atteint`,
  },
});
