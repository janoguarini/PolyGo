import { defineStrings } from '..';

/** El Coach fuera de su pestaña: al terminar una Ranked, en Aprender, en una lección, la palabra y el aviso. */
export const coachMomentsStrings = defineStrings({
  es: {
    hitTitle: 'Esta vez no se te escapó',
    hitBefore: (rival: string | null, lesson: string | null) =>
      rival
        ? `La fallaste contra ${rival}. Hoy te salió.`
        : lesson
          ? `La fallaste en «${lesson}». Hoy te salió.`
          : 'Antes la fallaste. Hoy te salió.',
    hitMastered: 'Superado',
    fixTitle: 'Se te escapó una',
    fixPut: (given: string) => `Pusiste «${given}»`,
    fixCta: 'Arreglarla ahora',
    fixed: 'Arreglada',
    fixedNext: 'Mañana vemos si se quedó',
    seeWeek: 'Ver mi semana',
    notNow: 'Ahora no',
    fixError: 'No pudimos abrirla. Revisa tu conexión.',
    learnCheck: (ayer: boolean) =>
      `Coach: ¿todavía te sale ${ayer ? 'lo de ayer' : 'lo del otro día'}?`,
    learnTitle: (min: number) => `Hoy con tu Coach, ${min} min`,
    learnClose: 'Cerrar el aviso de tu Coach',
    lessonTitle: (n: number) =>
      n === 1 ? 'Ya tienes 1 error para entrenar' : `Ya tienes ${n} errores para entrenar`,
    lessonBody: 'Tu Coach te armó un plan de la semana con ellos.',
    lessonCta: 'Ver mi plan',
    word: 'Palabra del día',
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
    hitTitle: 'It didn’t get away this time',
    hitBefore: (rival: string | null, lesson: string | null) =>
      rival
        ? `You missed it against ${rival}. Today you got it.`
        : lesson
          ? `You missed it in “${lesson}”. Today you got it.`
          : 'You missed it before. Today you got it.',
    hitMastered: 'Beaten',
    fixTitle: 'One got away',
    fixPut: (given: string) => `You put “${given}”`,
    fixCta: 'Fix it now',
    fixed: 'Fixed',
    fixedNext: 'Tomorrow we’ll see if it stuck',
    seeWeek: 'See my week',
    notNow: 'Not now',
    fixError: 'We couldn’t open it. Check your connection.',
    learnCheck: (ayer: boolean) =>
      `Coach: do you still get ${ayer ? 'yesterday’s' : 'the ones from before'}?`,
    learnTitle: (min: number) => `Today with your Coach, ${min} min`,
    learnClose: 'Close your Coach reminder',
    lessonTitle: (n: number) =>
      n === 1 ? 'You have 1 mistake to train' : `You have ${n} mistakes to train`,
    lessonBody: 'Your Coach built you a week’s plan with them.',
    lessonCta: 'See my plan',
    word: 'Word of the day',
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
    hitTitle: 'Desta vez não escapou',
    hitBefore: (rival: string | null, lesson: string | null) =>
      rival
        ? `Você errou contra ${rival}. Hoje acertou.`
        : lesson
          ? `Você errou em «${lesson}». Hoje acertou.`
          : 'Antes você errou. Hoje acertou.',
    hitMastered: 'Superado',
    fixTitle: 'Uma escapou',
    fixPut: (given: string) => `Você colocou «${given}»`,
    fixCta: 'Corrigir agora',
    fixed: 'Corrigida',
    fixedNext: 'Amanhã vemos se ficou',
    seeWeek: 'Ver minha semana',
    notNow: 'Agora não',
    fixError: 'Não conseguimos abrir. Verifique sua conexão.',
    learnCheck: (ayer: boolean) =>
      `Coach: você ainda acerta ${ayer ? 'o de ontem' : 'o do outro dia'}?`,
    learnTitle: (min: number) => `Hoje com seu Coach, ${min} min`,
    learnClose: 'Fechar o aviso do seu Coach',
    lessonTitle: (n: number) =>
      n === 1 ? 'Você já tem 1 erro para treinar' : `Você já tem ${n} erros para treinar`,
    lessonBody: 'Seu Coach montou um plano da semana com eles.',
    lessonCta: 'Ver meu plano',
    word: 'Palavra do dia',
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
    hitTitle: 'Stavolta non ti è sfuggita',
    hitBefore: (rival: string | null, lesson: string | null) =>
      rival
        ? `L’avevi sbagliata contro ${rival}. Oggi ti è riuscita.`
        : lesson
          ? `L’avevi sbagliata in «${lesson}». Oggi ti è riuscita.`
          : 'Prima l’avevi sbagliata. Oggi ti è riuscita.',
    hitMastered: 'Superato',
    fixTitle: 'Una ti è sfuggita',
    fixPut: (given: string) => `Hai messo «${given}»`,
    fixCta: 'Correggila ora',
    fixed: 'Corretta',
    fixedNext: 'Domani vediamo se è rimasta',
    seeWeek: 'Vedi la mia settimana',
    notNow: 'Non ora',
    fixError: 'Non siamo riusciti ad aprirla. Controlla la connessione.',
    learnCheck: (ayer: boolean) =>
      `Coach: ti riesce ancora ${ayer ? 'quello di ieri' : 'quello dell’altro giorno'}?`,
    learnTitle: (min: number) => `Oggi con il tuo Coach, ${min} min`,
    learnClose: 'Chiudi l’avviso del tuo Coach',
    lessonTitle: (n: number) =>
      n === 1 ? 'Hai già 1 errore da allenare' : `Hai già ${n} errori da allenare`,
    lessonBody: 'Il tuo Coach ti ha preparato un piano della settimana.',
    lessonCta: 'Vedi il mio piano',
    word: 'Parola del giorno',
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
    hitTitle: 'Cette fois, tu l’as eue',
    hitBefore: (rival: string | null, lesson: string | null) =>
      rival
        ? `Tu l’avais ratée contre ${rival}. Aujourd’hui, c’est bon.`
        : lesson
          ? `Tu l’avais ratée dans « ${lesson} ». Aujourd’hui, c’est bon.`
          : 'Tu l’avais ratée avant. Aujourd’hui, c’est bon.',
    hitMastered: 'Surmonté',
    fixTitle: 'Une t’a échappé',
    fixPut: (given: string) => `Tu as mis « ${given} »`,
    fixCta: 'La corriger maintenant',
    fixed: 'Corrigée',
    fixedNext: 'Demain, on verra si c’est resté',
    seeWeek: 'Voir ma semaine',
    notNow: 'Pas maintenant',
    fixError: 'Impossible de l’ouvrir. Vérifie ta connexion.',
    learnCheck: (ayer: boolean) =>
      `Coach : tu y arrives encore, ${ayer ? 'comme hier' : 'comme l’autre jour'} ?`,
    learnTitle: (min: number) => `Aujourd’hui avec ton Coach, ${min} min`,
    learnClose: 'Fermer le rappel de ton Coach',
    lessonTitle: (n: number) =>
      n === 1 ? 'Tu as déjà 1 erreur à travailler' : `Tu as déjà ${n} erreurs à travailler`,
    lessonBody: 'Ton Coach t’a préparé un plan de la semaine avec elles.',
    lessonCta: 'Voir mon plan',
    word: 'Mot du jour',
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
