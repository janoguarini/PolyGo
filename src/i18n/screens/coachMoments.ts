import { defineStrings } from '..';

/** El Coach fuera de su pestaña: en Aprender, en una lección, la palabra y el aviso. */
export const coachMomentsStrings = defineStrings({
  es: {
    fixed: 'Arreglada',
    fixedNext: 'Mañana vemos si se quedó',
    seeWeek: 'Ver mi semana',
    notNow: 'Ahora no',
    fixError: 'No pudimos abrirla. Revisa tu conexión.',
    learnCheck: (ayer: boolean) =>
      `Coach: ¿todavía te sale ${ayer ? 'lo de ayer' : 'lo del otro día'}?`,
    learnTitle: (min: number) => `Hoy con tu Coach, ${min} min`,
    learnClose: 'Cerrar el aviso de tu Coach',
    /** Después del número: «33 errores para entrenar». Nunca es 1. */
    lessonErrors: 'errores para entrenar',
    lessonCta: 'Entrenar',
    wordChose: (rival: string | null, given: string) =>
      `${rival ? `Contra ${rival}` : 'En una Ranked'} elegiste «${given}»`,
    wordMissed: (rival: string | null) =>
      rival ? `Se te escapó contra ${rival}` : 'Se te escapó en una Ranked',
    wordLesson: (title: string | null, given: string | null) =>
      given
        ? `En una lección pusiste «${given}»`
        : title
          ? `Se te escapó en «${title}»`
          : 'Se te escapó en una lección',
    wordNew: 'Palabra nueva para ti',
    pin: 'Ponla en tu pantalla',
    pushTitle: '¿Todavía te sale?',
    pushBody: (text: string) => `Ayer arreglaste «${text}». Compruébalo en 5 minutos.`,
  },
  en: {
    fixed: 'Fixed',
    fixedNext: 'Tomorrow we’ll see if it stuck',
    seeWeek: 'See my week',
    notNow: 'Not now',
    fixError: 'We couldn’t open it. Check your connection.',
    learnCheck: (ayer: boolean) =>
      `Coach: do you still get ${ayer ? 'yesterday’s' : 'the ones from before'}?`,
    learnTitle: (min: number) => `Today with your Coach, ${min} min`,
    learnClose: 'Close your Coach reminder',
    lessonErrors: 'mistakes to train',
    lessonCta: 'Train',
    wordChose: (rival: string | null, given: string) =>
      `${rival ? `Against ${rival}` : 'In a Ranked match'} you chose “${given}”`,
    wordMissed: (rival: string | null) =>
      rival ? `It got away against ${rival}` : 'It got away in a Ranked match',
    wordLesson: (title: string | null, given: string | null) =>
      given
        ? `In a lesson you put “${given}”`
        : title
          ? `It got away in “${title}”`
          : 'It got away in a lesson',
    wordNew: 'A new word for you',
    pin: 'Put it on your screen',
    pushTitle: 'Do you still get it?',
    pushBody: (text: string) => `Yesterday you fixed “${text}”. Check it in 5 minutes.`,
  },
  'pt-BR': {
    fixed: 'Corrigida',
    fixedNext: 'Amanhã vemos se ficou',
    seeWeek: 'Ver minha semana',
    notNow: 'Agora não',
    fixError: 'Não conseguimos abrir. Verifique sua conexão.',
    learnCheck: (ayer: boolean) =>
      `Coach: você ainda acerta ${ayer ? 'o de ontem' : 'o do outro dia'}?`,
    learnTitle: (min: number) => `Hoje com seu Coach, ${min} min`,
    learnClose: 'Fechar o aviso do seu Coach',
    lessonErrors: 'erros para treinar',
    lessonCta: 'Treinar',
    wordChose: (rival: string | null, given: string) =>
      `${rival ? `Contra ${rival}` : 'Em uma Ranked'} você escolheu «${given}»`,
    wordMissed: (rival: string | null) =>
      rival ? `Escapou contra ${rival}` : 'Escapou em uma Ranked',
    wordLesson: (title: string | null, given: string | null) =>
      given
        ? `Em uma lição você colocou «${given}»`
        : title
          ? `Escapou em «${title}»`
          : 'Escapou em uma lição',
    wordNew: 'Palavra nova para você',
    pin: 'Coloque na sua tela',
    pushTitle: 'Você ainda acerta?',
    pushBody: (text: string) => `Ontem você corrigiu «${text}». Confira em 5 minutos.`,
  },
  it: {
    fixed: 'Corretta',
    fixedNext: 'Domani vediamo se è rimasta',
    seeWeek: 'Vedi la mia settimana',
    notNow: 'Non ora',
    fixError: 'Non siamo riusciti ad aprirla. Controlla la connessione.',
    learnCheck: (ayer: boolean) =>
      `Coach: ti riesce ancora ${ayer ? 'quello di ieri' : 'quello dell’altro giorno'}?`,
    learnTitle: (min: number) => `Oggi con il tuo Coach, ${min} min`,
    learnClose: 'Chiudi l’avviso del tuo Coach',
    lessonErrors: 'errori da allenare',
    lessonCta: 'Allenati',
    wordChose: (rival: string | null, given: string) =>
      `${rival ? `Contro ${rival}` : 'In una Ranked'} hai scelto «${given}»`,
    wordMissed: (rival: string | null) =>
      rival ? `Ti è sfuggita contro ${rival}` : 'Ti è sfuggita in una Ranked',
    wordLesson: (title: string | null, given: string | null) =>
      given
        ? `In una lezione hai messo «${given}»`
        : title
          ? `Ti è sfuggita in «${title}»`
          : 'Ti è sfuggita in una lezione',
    wordNew: 'Parola nuova per te',
    pin: 'Mettila sul tuo schermo',
    pushTitle: 'Ti riesce ancora?',
    pushBody: (text: string) => `Ieri hai corretto «${text}». Verificalo in 5 minuti.`,
  },
  fr: {
    fixed: 'Corrigée',
    fixedNext: 'Demain, on verra si c’est resté',
    seeWeek: 'Voir ma semaine',
    notNow: 'Pas maintenant',
    fixError: 'Impossible de l’ouvrir. Vérifie ta connexion.',
    learnCheck: (ayer: boolean) =>
      `Coach : tu y arrives encore, ${ayer ? 'comme hier' : 'comme l’autre jour'} ?`,
    learnTitle: (min: number) => `Aujourd’hui avec ton Coach, ${min} min`,
    learnClose: 'Fermer le rappel de ton Coach',
    lessonErrors: 'erreurs à travailler',
    lessonCta: 'M’entraîner',
    wordChose: (rival: string | null, given: string) =>
      `${rival ? `Contre ${rival}` : 'Dans une Ranked'}, tu as choisi « ${given} »`,
    wordMissed: (rival: string | null) =>
      rival ? `Il t’a échappé contre ${rival}` : 'Il t’a échappé dans une Ranked',
    wordLesson: (title: string | null, given: string | null) =>
      given
        ? `Dans une leçon, tu as mis « ${given} »`
        : title
          ? `Il t’a échappé dans « ${title} »`
          : 'Il t’a échappé dans une leçon',
    wordNew: 'Un mot nouveau pour toi',
    pin: 'Mets-le sur ton écran',
    pushTitle: 'Tu y arrives encore ?',
    pushBody: (text: string) => `Hier, tu as corrigé « ${text} ». Vérifie-le en 5 minutes.`,
  },
});
