import { defineStrings } from '@/i18n';

import { STREAK_ALERT_MESSAGES } from './streakAlert';

const days = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * Textos de la alerta de racha (widget de bloqueo y Live Activity). `messages` rota un mensaje por día
 * (messageOfDay): tienen que ser STREAK_ALERT_MESSAGES en cada idioma (lo comprueba un test).
 */
export const streakAlertStrings = defineStrings({
  es: {
    messages: [
      '¡No pierdas tu racha!',
      '¡Todavía estás a tiempo!',
      '¡Salva tus días!',
      '¡Tu zorro te necesita!',
      '¡Haz tu lección!',
    ],
    calmDone: 'Hoy ya sumaste ✓',
    calmPending: 'Hoy te falta la lección',
    calmStart: 'Empieza tu racha hoy',
    expired: '¡Mañana hay revancha!',
    days: (n: number) => days(n, 'día', 'días'),
  },
  en: {
    messages: [
      'Don’t lose your streak!',
      'There’s still time!',
      'Save your streak!',
      'Your fox needs you!',
      'Do your lesson!',
    ],
    calmDone: 'Done for today ✓',
    calmPending: 'Today’s lesson is waiting',
    calmStart: 'Start your streak today',
    expired: 'Tomorrow is a new day!',
    days: (n: number) => days(n, 'day', 'days'),
  },
  'pt-BR': {
    messages: [
      'Não perca sua sequência!',
      'Ainda dá tempo!',
      'Salve seus dias!',
      'Sua raposa precisa de você!',
      'Faça sua lição!',
    ],
    calmDone: 'Hoje já está feito ✓',
    calmPending: 'Falta a lição de hoje',
    calmStart: 'Comece sua sequência hoje',
    expired: 'Amanhã tem revanche!',
    days: (n: number) => days(n, 'dia', 'dias'),
  },
  it: {
    messages: [
      'Non perdere la tua serie!',
      'Sei ancora in tempo!',
      'Salva i tuoi giorni!',
      'La tua volpe ha bisogno di te!',
      'Fai la tua lezione!',
    ],
    calmDone: 'Oggi fatto ✓',
    calmPending: 'Manca la lezione di oggi',
    calmStart: 'Inizia la tua serie oggi',
    expired: 'Domani si riparte!',
    days: (n: number) => days(n, 'giorno', 'giorni'),
  },
  fr: {
    messages: [
      'Ne perds pas ta série !',
      'Il est encore temps !',
      'Sauve tes jours !',
      'Ton renard a besoin de toi !',
      'Fais ta leçon !',
    ],
    calmDone: 'C’est fait pour aujourd’hui ✓',
    calmPending: 'La leçon du jour t’attend',
    calmStart: 'Commence ta série aujourd’hui',
    expired: 'Demain, c’est la revanche !',
    days: (n: number) => days(n, 'jour', 'jours'),
  },
});

/** Para el test: cuántos mensajes debe tener cada idioma. */
export const EXPECTED_MESSAGES = STREAK_ALERT_MESSAGES;
