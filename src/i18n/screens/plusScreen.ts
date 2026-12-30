import { defineStrings } from '..';

/** La pantalla de Plus (src/app/plus.tsx). Cada título entra en un renglón. */
export const plusScreenStrings = defineStrings({
  es: {
    titles: {
      energy: 'Sigue sin esperar',
      match: 'Entrena lo que fallaste',
      week: 'Termina tu semana',
      errors: 'Tu semana ya está lista',
      new: 'Tu Coach, todos los días',
      plain: 'Aprende sin límites',
      expired: 'Vuelve a Plus',
      active: 'Ya eres PolyGo Plus',
    },
    labels: {
      errors: 'errores tuyos',
      week: (_n: number): string => 'de 7 días hechos',
      match: (n: number): string => (n === 1 ? 'fallo en esta partida' : 'fallos en esta partida'),
      new: 'días de Coach para ti',
    },
    refill: (hours: number) => `Gratis vuelve 1 cada ${hours} horas`,
    free: 'Gratis',
    rows: {
      coach: 'Coach personal',
      energy: 'Energía ilimitada',
      match: 'Análisis de partidas',
      ads: 'Sin anuncios',
      rooms: (n: number) => `Salas de hasta ${n}`,
      topic: 'Repaso por tema',
      widget: 'Widgets a tu gusto',
    },
    coachFree: (n: number) => `${n} gratis`,
    daily: '1 al día',
    hourly: '1 por hora',
    unlimited: 'sin límite',
    rowA11y: (name: string, free: string | false, plus: string | true) =>
      `${name}: gratis ${free || 'no'}, Plus ${plus === true ? 'sí' : plus}`,
    annual: 'Anual',
    monthly: 'Mensual',
    perYear: '/año',
    perMonth: '/mes',
    monthOfAnnual: (price: string) => `Son ${price} al mes`,
    monthlyNote: 'Se cobra cada mes',
    save: (percent: number) => `Ahorras ${percent}%`,
    /** Lo primero va en negrita. */
    charge: (date: string, reminded: boolean): [string, string] =>
      reminded
        ? [`Primer cobro: ${date}.`, ' Te avisamos 2 días antes.']
        : [`Primer cobro: ${date}.`, ''],
    payToday: (price: string, annual: boolean): [string, string] =>
      annual
        ? [`Pagas ${price} hoy.`, ' Se renueva cada año.']
        : [`Pagas ${price} hoy.`, ' Se renueva cada mes.'],
    then: (price: string, annual: boolean) =>
      annual ? `Después, ${price} al año` : `Después, ${price} al mes`,
    renewsApple: 'Se renueva sola. Cancela en App Store hasta 24 horas antes.',
    renewsGoogle: 'Se renueva sola. Cancela en Google Play.',
    links: { restore: 'Restaurar', terms: 'Términos', privacy: 'Privacidad' },
    noAds: (price: string) => `Sin anuncios ${price}`,
    askTitle: '¿Te avisamos 2 días antes del cobro?',
    askAccept: 'Activar avisos',
    askLater: 'Ahora no',
  },
  en: {
    titles: {
      energy: 'Keep going, no waiting',
      match: 'Fix what you missed',
      week: 'Finish your week',
      errors: 'Your week is ready',
      new: 'Your Coach, every day',
      plain: 'Learn without limits',
      expired: 'Come back to Plus',
      active: 'You’re PolyGo Plus',
    },
    labels: {
      errors: 'mistakes of yours',
      week: (_n: number): string => 'of 7 days done',
      match: (n: number): string => (n === 1 ? 'miss in this match' : 'misses in this match'),
      new: 'days of Coach for you',
    },
    refill: (hours: number) => `Free gets 1 back every ${hours} hours`,
    free: 'Free',
    rows: {
      coach: 'Personal Coach',
      energy: 'Unlimited energy',
      match: 'Match analysis',
      ads: 'No ads',
      rooms: (n: number) => `Rooms for up to ${n}`,
      topic: 'Review by topic',
      widget: 'Widgets your way',
    },
    coachFree: (n: number) => `${n} free`,
    daily: '1 a day',
    hourly: '1 an hour',
    unlimited: 'unlimited',
    rowA11y: (name: string, free: string | false, plus: string | true) =>
      `${name}: free ${free || 'no'}, Plus ${plus === true ? 'yes' : plus}`,
    annual: 'Annual',
    monthly: 'Monthly',
    perYear: '/year',
    perMonth: '/mo',
    monthOfAnnual: (price: string) => `That’s ${price} a month`,
    monthlyNote: 'Billed monthly',
    save: (percent: number) => `Save ${percent}%`,
    /** Lo primero va en negrita. */
    charge: (date: string, reminded: boolean): [string, string] =>
      reminded
        ? [`First charge: ${date}.`, ' We’ll remind you 2 days before.']
        : [`First charge: ${date}.`, ''],
    payToday: (price: string, annual: boolean): [string, string] =>
      annual
        ? [`You pay ${price} today.`, ' Renews every year.']
        : [`You pay ${price} today.`, ' Renews every month.'],
    then: (price: string, annual: boolean) =>
      annual ? `Then ${price} a year` : `Then ${price} a month`,
    renewsApple: 'Renews by itself. Cancel in the App Store 24 hours before.',
    renewsGoogle: 'Renews by itself. Cancel in Google Play.',
    links: { restore: 'Restore', terms: 'Terms', privacy: 'Privacy' },
    noAds: (price: string) => `No ads ${price}`,
    askTitle: 'Want a reminder 2 days before the charge?',
    askAccept: 'Turn on reminders',
    askLater: 'Not now',
  },
  'pt-BR': {
    titles: {
      energy: 'Continue sem esperar',
      match: 'Treine o que você errou',
      week: 'Termine sua semana',
      errors: 'Sua semana está pronta',
      new: 'Seu Coach, todos os dias',
      plain: 'Aprenda sem limites',
      expired: 'Volte para o Plus',
      active: 'Agora você é PolyGo Plus',
    },
    labels: {
      errors: 'erros seus',
      week: (_n: number): string => 'de 7 dias feitos',
      match: (n: number): string => (n === 1 ? 'erro nesta partida' : 'erros nesta partida'),
      new: 'dias de Coach para você',
    },
    refill: (hours: number) => `Grátis volta 1 a cada ${hours} horas`,
    free: 'Grátis',
    rows: {
      coach: 'Coach pessoal',
      energy: 'Energia ilimitada',
      match: 'Análise de partidas',
      ads: 'Sem anúncios',
      rooms: (n: number) => `Salas de até ${n}`,
      topic: 'Revisão por tema',
      widget: 'Widgets do seu jeito',
    },
    coachFree: (n: number) => `${n} grátis`,
    daily: '1 por dia',
    hourly: '1 por hora',
    unlimited: 'sem limite',
    rowA11y: (name: string, free: string | false, plus: string | true) =>
      `${name}: grátis ${free || 'não'}, Plus ${plus === true ? 'sim' : plus}`,
    annual: 'Anual',
    monthly: 'Mensal',
    perYear: '/ano',
    perMonth: '/mês',
    monthOfAnnual: (price: string) => `São ${price} por mês`,
    monthlyNote: 'Cobrado todo mês',
    save: (percent: number) => `Economize ${percent}%`,
    /** Lo primero va en negrita. */
    charge: (date: string, reminded: boolean): [string, string] =>
      reminded
        ? [`Primeira cobrança: ${date}.`, ' Avisamos 2 dias antes.']
        : [`Primeira cobrança: ${date}.`, ''],
    payToday: (price: string, annual: boolean): [string, string] =>
      annual
        ? [`Você paga ${price} hoje.`, ' Renova todo ano.']
        : [`Você paga ${price} hoje.`, ' Renova todo mês.'],
    then: (price: string, annual: boolean) =>
      annual ? `Depois, ${price} por ano` : `Depois, ${price} por mês`,
    renewsApple: 'Renova sozinha. Cancele na App Store até 24 horas antes.',
    renewsGoogle: 'Renova sozinha. Cancele no Google Play.',
    links: { restore: 'Restaurar', terms: 'Termos', privacy: 'Privacidade' },
    noAds: (price: string) => `Sem anúncios ${price}`,
    askTitle: 'Quer um aviso 2 dias antes da cobrança?',
    askAccept: 'Ativar avisos',
    askLater: 'Agora não',
  },
  it: {
    titles: {
      energy: 'Continua senza aspettare',
      match: 'Allena i tuoi errori',
      week: 'Finisci la settimana',
      errors: 'La tua settimana è pronta',
      new: 'Il tuo Coach, ogni giorno',
      plain: 'Impara senza limiti',
      expired: 'Torna a Plus',
      active: 'Ora sei PolyGo Plus',
    },
    labels: {
      errors: 'errori tuoi',
      week: (_n: number): string => 'di 7 giorni fatti',
      match: (n: number): string =>
        n === 1 ? 'errore in questa partita' : 'errori in questa partita',
      new: 'giorni di Coach per te',
    },
    refill: (hours: number) => `Gratis ne torna 1 ogni ${hours} ore`,
    free: 'Gratis',
    rows: {
      coach: 'Coach personale',
      energy: 'Energia illimitata',
      match: 'Analisi delle partite',
      ads: 'Senza annunci',
      rooms: (n: number) => `Stanze fino a ${n}`,
      topic: 'Ripasso per argomento',
      widget: 'Widget a modo tuo',
    },
    coachFree: (n: number) => `${n} gratis`,
    daily: '1 al giorno',
    hourly: '1 all’ora',
    unlimited: 'illimitato',
    rowA11y: (name: string, free: string | false, plus: string | true) =>
      `${name}: gratis ${free || 'no'}, Plus ${plus === true ? 'sì' : plus}`,
    annual: 'Annuale',
    monthly: 'Mensile',
    perYear: '/anno',
    perMonth: '/mese',
    monthOfAnnual: (price: string) => `Sono ${price} al mese`,
    monthlyNote: 'Addebito ogni mese',
    save: (percent: number) => `Risparmi ${percent}%`,
    /** Lo primero va en negrita. */
    charge: (date: string, reminded: boolean): [string, string] =>
      reminded
        ? [`Primo addebito: ${date}.`, ' Ti avvisiamo 2 giorni prima.']
        : [`Primo addebito: ${date}.`, ''],
    payToday: (price: string, annual: boolean): [string, string] =>
      annual
        ? [`Paghi ${price} oggi.`, ' Si rinnova ogni anno.']
        : [`Paghi ${price} oggi.`, ' Si rinnova ogni mese.'],
    then: (price: string, annual: boolean) =>
      annual ? `Poi ${price} all’anno` : `Poi ${price} al mese`,
    renewsApple: 'Si rinnova da solo. Disdici nell’App Store 24 ore prima.',
    renewsGoogle: 'Si rinnova da solo. Disdici su Google Play.',
    links: { restore: 'Ripristina', terms: 'Termini', privacy: 'Privacy' },
    noAds: (price: string) => `Senza annunci ${price}`,
    askTitle: 'Ti avvisiamo 2 giorni prima dell’addebito?',
    askAccept: 'Attiva gli avvisi',
    askLater: 'Non ora',
  },
  fr: {
    titles: {
      energy: 'Continue sans attendre',
      match: 'Travaille tes erreurs',
      week: 'Termine ta semaine',
      errors: 'Ta semaine est prête',
      new: 'Ton Coach, chaque jour',
      plain: 'Apprends sans limites',
      expired: 'Reviens à Plus',
      active: 'Tu es PolyGo Plus',
    },
    labels: {
      errors: 'erreurs à toi',
      week: (n: number): string => (n === 1 ? 'jour fait sur 7' : 'jours faits sur 7'),
      match: (n: number): string =>
        n === 1 ? 'erreur dans cette partie' : 'erreurs dans cette partie',
      new: 'jours de Coach pour toi',
    },
    refill: (hours: number) => `Gratuit : 1 de plus toutes les ${hours} heures`,
    free: 'Gratuit',
    rows: {
      coach: 'Coach personnel',
      energy: 'Énergie illimitée',
      match: 'Analyse des parties',
      ads: 'Sans publicité',
      rooms: (n: number) => `Salons jusqu’à ${n}`,
      topic: 'Révision par thème',
      widget: 'Widgets à ton goût',
    },
    coachFree: (n: number) => `${n} offertes`,
    daily: '1 par jour',
    hourly: '1 par heure',
    unlimited: 'illimité',
    rowA11y: (name: string, free: string | false, plus: string | true) =>
      `${name}: gratuit ${free || 'non'}, Plus ${plus === true ? 'oui' : plus}`,
    annual: 'Annuel',
    monthly: 'Mensuel',
    perYear: '/an',
    perMonth: '/mois',
    monthOfAnnual: (price: string) => `Soit ${price} par mois`,
    monthlyNote: 'Payé chaque mois',
    save: (percent: number) => `-${percent} %`,
    /** Lo primero va en negrita. */
    charge: (date: string, reminded: boolean): [string, string] =>
      reminded
        ? [`Premier paiement : ${date}.`, ' Rappel 2 jours avant.']
        : [`Premier paiement : ${date}.`, ''],
    payToday: (price: string, annual: boolean): [string, string] =>
      annual
        ? [`${price} aujourd’hui`, ', puis chaque année.']
        : [`${price} aujourd’hui`, ', puis chaque mois.'],
    then: (price: string, annual: boolean) =>
      annual ? `Ensuite, ${price} par an` : `Ensuite, ${price} par mois`,
    renewsApple: 'Renouvelé tout seul. Annule dans l’App Store 24 h avant.',
    renewsGoogle: 'Renouvelé tout seul. Annule dans Google Play.',
    links: { restore: 'Restaurer', terms: 'Conditions', privacy: 'Vie privée' },
    noAds: (price: string) => `Sans pub ${price}`,
    askTitle: 'On te prévient 2 jours avant le paiement ?',
    askAccept: 'Activer les rappels',
    askLater: 'Pas maintenant',
  },
});
