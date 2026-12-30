import { defineStrings } from '@/i18n';

/** Pantalla propia antes del permiso de avisos del sistema (PushOfferPrompt). */
export const pushOfferStrings = defineStrings({
  es: {
    title: '¿Te avisamos para que no pierdas tu racha?',
    bodyTest: 'Ninguno si ya practicaste ese día. También te enteras cuando un amigo te desafía.',
    body: 'Como máximo 2 avisos por día, y ninguno si ya practicaste. También te enteras cuando un amigo te desafía.',
    accept: 'Sí, avísenme',
    acceptMe: 'Sí, avísame',
    later: 'Ahora no',
  },
  en: {
    title: 'Want a reminder so you don’t lose your streak?',
    bodyTest:
      'None if you’ve already practiced that day. You’ll also know when a friend challenges you.',
    body: 'At most 2 a day, and none if you’ve already practiced. You’ll also know when a friend challenges you.',
    accept: 'Yes, remind me',
    acceptMe: 'Yes, remind me',
    later: 'Not now',
  },
  'pt-BR': {
    title: 'Quer um aviso para não perder sua ofensiva?',
    bodyTest:
      'Nenhum se você já praticou no dia. Você também fica sabendo quando um amigo te desafia.',
    body: 'No máximo 2 avisos por dia, e nenhum se você já praticou. Você também fica sabendo quando um amigo te desafia.',
    accept: 'Sim, me avise',
    acceptMe: 'Sim, me avise',
    later: 'Agora não',
  },
  it: {
    title: 'Vuoi un avviso per non perdere la tua serie?',
    bodyTest:
      'Nessuno se quel giorno hai già fatto pratica. Saprai anche quando un amico ti sfida.',
    body: 'Al massimo 2 avvisi al giorno, e nessuno se hai già fatto pratica. Saprai anche quando un amico ti sfida.',
    accept: 'Sì, avvisami',
    acceptMe: 'Sì, avvisami',
    later: 'Non ora',
  },
  fr: {
    title: 'On te prévient pour ne pas perdre ta série ?',
    bodyTest: 'Aucun si tu as déjà pratiqué ce jour-là. Tu sauras aussi quand un ami te défie.',
    body: 'Au maximum 2 rappels par jour, et aucun si tu as déjà pratiqué. Tu sauras aussi quand un ami te défie.',
    accept: 'Oui, préviens-moi',
    acceptMe: 'Oui, préviens-moi',
    later: 'Pas maintenant',
  },
});
