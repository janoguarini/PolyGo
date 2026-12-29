import { defineStrings } from '..';

/** El Coach como juego: el contador, la revancha y los aciertos de la sesión. */
export const coachGameStrings = defineStrings({
  es: {
    toTrain: 'por entrenar',
    gotIt: (n: number): string => (n === 1 ? 'te salió' : 'te salieron'),
    mastered: (n: number): string => (n === 1 ? 'superado' : 'superados'),
    revenge: (rival: string | null) => (rival ? `Revancha contra ${rival}` : 'Revancha'),
    revengeSub: (n: number) =>
      n === 1 ? '1 que se te escapó en esa Ranked' : `${n} que se te escaparon en esa Ranked`,
    revengeWon: 'Revancha ganada',
    skip: 'Toca para seguir',
    sayRight: 'Correcto.',
    sayWrong: (right: string) => `Respuesta incorrecta. Era: ${right}.`,
    cheer: '¡5 seguidas!',
    yes: '¡Te salió!',
    beaten: '¡Superado!',
    /** Lo que puso y la correcta, siempre juntas. */
    pair: { before: 'Antes', now: 'Ahora', yours: 'Tu respuesta', right: 'La correcta' },
    round: {
      title: '30 segundos con tus errores de hoy',
      extraTitle: '30 segundos con lo de esta sesión',
      extraBody:
        'Los juegos de la Ranked, con lo que acabas de practicar. Los últimos 10 segundos valen doble.',
      body: 'Los juegos de la Ranked, con lo que fallaste hoy. Los últimos 10 segundos valen doble.',
      saved: 'Tu día ya está guardado.',
      play: 'Jugar',
      skip: 'Saltar',
      points: (n: string) => `${n} puntos`,
      pointsWord: 'puntos',
      best: (n: number) => `Mejor racha: ${n}`,
      paused: 'En pausa',
      go: 'Ver mi día',
      hits: (n: number) => (n === 1 ? '1 acierto' : `${n} aciertos`),
      record: (points: string) => `Tu récord: ${points}`,
      newRecord: '¡Nuevo récord!',
      again: 'Jugar otra vez',
    },
    final: {
      day: (language: string, day: number) => `${language}, día ${day}`,
      got: (n: number): string =>
        n === 1 ? 'error que hoy sí te salió' : 'errores que hoy sí te salieron',
      hard: 'Hoy costó, y sirve',
      learned: (n: number) =>
        n === 1 ? 'Aprendiste 1 palabra nueva' : `Aprendiste ${n} palabras nuevas`,
      streak: (n: number): string => (n === 1 ? 'día de racha' : 'días de racha'),
      later: 'Se suma cuando vuelva internet',
      chestIn: (n: number) =>
        n === 1 ? 'Falta 1 día para tu cofre' : `Faltan ${n} días para tu cofre`,
      share: 'Compartir mi día',
      cardTop: 'MI COACH',
      cardGot: (n: number) =>
        n === 1 ? '¡Hoy me salió algo que fallaba!' : `¡Hoy me salieron ${n} que fallaba!`,
      cardBeaten: (n: number) => (n === 1 ? '¡Hoy superé un error!' : `¡Hoy superé ${n} errores!`),
    },
    voice: {
      errors: (n: number, topic: string, times: number) =>
        `Miré tus ${n} errores. Lo que más se te escapa: ${topic}, ${times} veces.`,
      startThere: 'Empezamos por ahí.',
      escaped: (yesterday: boolean) =>
        `${yesterday ? 'Ayer' : 'La última vez'} se te escapó una. Empezamos por esa.`,
      ready: (n: number, yesterday: boolean) =>
        n === 1
          ? `${yesterday ? 'Ayer' : 'La última vez'} te salió una que fallabas. Hoy vemos si se quedó.`
          : `${yesterday ? 'Ayer' : 'La última vez'} te salieron cosas que fallabas. Hoy vemos si ${n} se quedaron.`,
      topicAll: (topic: string, n: number) => `${topic}: te salió las ${n} veces.`,
      topicSome: (topic: string, right: number, n: number) =>
        `${topic}: te salió ${right} de ${n} veces.`,
      opensTomorrow: 'Mañana empezamos por algo que hoy se te escapó.',
      checkTomorrow: 'Mañana vemos si se quedó.',
    },
  },
  en: {
    toTrain: 'to train',
    gotIt: (_n: number) => 'got right',
    mastered: (_n: number) => 'beaten',
    revenge: (rival: string | null) => (rival ? `Rematch with ${rival}` : 'Rematch'),
    revengeSub: (n: number) =>
      n === 1 ? '1 that got away in that Ranked' : `${n} that got away in that Ranked`,
    revengeWon: 'Rematch won',
    skip: 'Tap to continue',
    sayRight: 'Correct.',
    sayWrong: (right: string) => `Wrong answer. It was: ${right}.`,
    cheer: '5 in a row!',
    yes: 'You got it!',
    beaten: 'Beaten!',
    /** Lo que puso y la correcta, siempre juntas. */
    pair: { before: 'Before', now: 'Now', yours: 'Your answer', right: 'The right one' },
    round: {
      title: '30 seconds with today’s mistakes',
      extraTitle: '30 seconds with this session',
      extraBody:
        'The Ranked games, with what you just practiced. The last 10 seconds count double.',
      body: 'The Ranked games, with what you missed today. The last 10 seconds count double.',
      saved: 'Your day is already saved.',
      play: 'Play',
      skip: 'Skip',
      points: (n: string) => `${n} points`,
      pointsWord: 'points',
      best: (n: number) => `Best streak: ${n}`,
      paused: 'Paused',
      go: 'See my day',
      hits: (n: number) => (n === 1 ? '1 right' : `${n} right`),
      record: (points: string) => `Your best: ${points}`,
      newRecord: 'New record!',
      again: 'Play again',
    },
    final: {
      day: (language: string, day: number) => `${language}, day ${day}`,
      got: (n: number) =>
        n === 1 ? 'mistake you got right today' : 'mistakes you got right today',
      hard: 'Today was hard, and it helps',
      learned: (n: number) => (n === 1 ? 'You learned 1 new word' : `You learned ${n} new words`),
      streak: (_n: number) => 'day streak',
      later: 'It counts once you’re back online',
      chestIn: (n: number) => (n === 1 ? '1 day to your chest' : `${n} days to your chest`),
      share: 'Share my day',
      cardTop: 'MY COACH',
      cardGot: (n: number) =>
        n === 1 ? 'I got one I used to miss!' : `I got ${n} I used to miss!`,
      cardBeaten: (n: number) =>
        n === 1 ? 'I beat a mistake today!' : `I beat ${n} mistakes today!`,
    },
    voice: {
      errors: (n: number, topic: string, times: number) =>
        `I looked at your ${n} mistakes. What trips you up most: ${topic}, ${times} times.`,
      startThere: 'Let’s start there.',
      escaped: (yesterday: boolean) =>
        `${yesterday ? 'Yesterday' : 'Last time'} one got away. Let’s start with that one.`,
      ready: (n: number, yesterday: boolean) =>
        n === 1
          ? `${yesterday ? 'Yesterday' : 'Last time'} you got one you used to miss. Let’s see if it stuck.`
          : `${yesterday ? 'Yesterday' : 'Last time'} you got things you used to miss. Let’s see if ${n} stuck.`,
      topicAll: (topic: string, n: number) => `${topic}: right all ${n} times.`,
      topicSome: (topic: string, right: number, n: number) =>
        `${topic}: right ${right} of ${n} times.`,
      opensTomorrow: 'Tomorrow we start with one that got away today.',
      checkTomorrow: 'Tomorrow we’ll see if it stuck.',
    },
  },
  'pt-BR': {
    toTrain: 'para treinar',
    gotIt: (n: number) => (n === 1 ? 'acertado' : 'acertados'),
    mastered: (n: number) => (n === 1 ? 'superado' : 'superados'),
    revenge: (rival: string | null) => (rival ? `Revanche contra ${rival}` : 'Revanche'),
    revengeSub: (n: number) =>
      n === 1 ? '1 que escapou nessa Ranked' : `${n} que escaparam nessa Ranked`,
    revengeWon: 'Revanche vencida',
    skip: 'Toque para continuar',
    sayRight: 'Correto.',
    sayWrong: (right: string) => `Resposta incorreta. Era: ${right}.`,
    cheer: '5 seguidas!',
    yes: 'Você acertou!',
    beaten: 'Superado!',
    pair: { before: 'Antes', now: 'Agora', yours: 'Sua resposta', right: 'A correta' },
    round: {
      title: '30 segundos com seus erros de hoje',
      extraTitle: '30 segundos com esta sessão',
      extraBody:
        'Os jogos da Ranked, com o que você acabou de praticar. Os últimos 10 segundos valem o dobro.',
      body: 'Os jogos da Ranked, com o que você errou hoje. Os últimos 10 segundos valem o dobro.',
      saved: 'Seu dia já está salvo.',
      play: 'Jogar',
      skip: 'Pular',
      points: (n: string) => `${n} pontos`,
      pointsWord: 'pontos',
      best: (n: number) => `Melhor sequência: ${n}`,
      paused: 'Em pausa',
      go: 'Ver meu dia',
      hits: (n: number) => (n === 1 ? '1 acerto' : `${n} acertos`),
      record: (points: string) => `Seu recorde: ${points}`,
      newRecord: 'Novo recorde!',
      again: 'Jogar de novo',
    },
    final: {
      day: (language: string, day: number) => `${language}, dia ${day}`,
      got: (n: number) => (n === 1 ? 'erro que hoje você acertou' : 'erros que hoje você acertou'),
      hard: 'Hoje foi difícil, e ajuda',
      learned: (n: number) =>
        n === 1 ? 'Você aprendeu 1 palavra nova' : `Você aprendeu ${n} palavras novas`,
      streak: (n: number) => (n === 1 ? 'dia de sequência' : 'dias de sequência'),
      later: 'Conta quando a internet voltar',
      chestIn: (n: number) =>
        n === 1 ? 'Falta 1 dia para o seu baú' : `Faltam ${n} dias para o seu baú`,
      share: 'Compartilhar meu dia',
      cardTop: 'MEU COACH',
      cardGot: (n: number) =>
        n === 1 ? 'Hoje acertei algo que errava!' : `Hoje acertei ${n} que errava!`,
      cardBeaten: (n: number) => (n === 1 ? 'Hoje superei um erro!' : `Hoje superei ${n} erros!`),
    },
    voice: {
      errors: (n: number, topic: string, times: number) =>
        `Olhei seus ${n} erros. O que mais escapa: ${topic}, ${times} vezes.`,
      startThere: 'Começamos por aí.',
      escaped: (yesterday: boolean) =>
        `${yesterday ? 'Ontem' : 'Da última vez'} uma escapou. Começamos por essa.`,
      ready: (n: number, yesterday: boolean) =>
        n === 1
          ? `${yesterday ? 'Ontem' : 'Da última vez'} você acertou uma que errava. Hoje vemos se ficou.`
          : `${yesterday ? 'Ontem' : 'Da última vez'} você acertou coisas que errava. Hoje vemos se ${n} ficaram.`,
      topicAll: (topic: string, n: number) => `${topic}: você acertou as ${n} vezes.`,
      topicSome: (topic: string, right: number, n: number) =>
        `${topic}: você acertou ${right} de ${n} vezes.`,
      opensTomorrow: 'Amanhã começamos por algo que escapou hoje.',
      checkTomorrow: 'Amanhã vemos se ficou.',
    },
  },
  it: {
    toTrain: 'da allenare',
    gotIt: (n: number) => (n === 1 ? 'riuscito' : 'riusciti'),
    mastered: (n: number) => (n === 1 ? 'superato' : 'superati'),
    revenge: (rival: string | null) => (rival ? `Rivincita contro ${rival}` : 'Rivincita'),
    revengeSub: (n: number) =>
      n === 1
        ? '1 che ti è sfuggita in quella Ranked'
        : `${n} che ti sono sfuggite in quella Ranked`,
    revengeWon: 'Rivincita vinta',
    skip: 'Tocca per continuare',
    sayRight: 'Corretto.',
    sayWrong: (right: string) => `Risposta sbagliata. Era: ${right}.`,
    cheer: '5 di fila!',
    yes: 'Ti è riuscita!',
    beaten: 'Superato!',
    pair: { before: 'Prima', now: 'Ora', yours: 'La tua risposta', right: 'Quella giusta' },
    round: {
      title: '30 secondi con i tuoi errori di oggi',
      extraTitle: '30 secondi con questa sessione',
      extraBody:
        'I giochi della Ranked, con quello che hai appena praticato. Gli ultimi 10 secondi valgono doppio.',
      body: 'I giochi della Ranked, con quello che hai sbagliato oggi. Gli ultimi 10 secondi valgono doppio.',
      saved: 'La tua giornata è già salvata.',
      play: 'Gioca',
      skip: 'Salta',
      points: (n: string) => `${n} punti`,
      pointsWord: 'punti',
      best: (n: number) => `Miglior serie: ${n}`,
      paused: 'In pausa',
      go: 'Vedi la mia giornata',
      hits: (n: number) => (n === 1 ? '1 giusta' : `${n} giuste`),
      record: (points: string) => `Il tuo record: ${points}`,
      newRecord: 'Nuovo record!',
      again: 'Gioca ancora',
    },
    final: {
      day: (language: string, day: number) => `${language}, giorno ${day}`,
      got: (n: number) =>
        n === 1 ? 'errore che oggi hai azzeccato' : 'errori che oggi hai azzeccato',
      hard: 'Oggi è stata dura, e serve',
      learned: (n: number) =>
        n === 1 ? 'Hai imparato 1 parola nuova' : `Hai imparato ${n} parole nuove`,
      streak: (n: number) => (n === 1 ? 'giorno di serie' : 'giorni di serie'),
      later: 'Si aggiunge quando torna internet',
      chestIn: (n: number) =>
        n === 1 ? 'Manca 1 giorno al tuo forziere' : `Mancano ${n} giorni al tuo forziere`,
      share: 'Condividi la mia giornata',
      cardTop: 'IL MIO COACH',
      cardGot: (n: number) =>
        n === 1
          ? 'Oggi ne ho azzeccata una che sbagliavo!'
          : `Oggi ne ho azzeccate ${n} che sbagliavo!`,
      cardBeaten: (n: number) =>
        n === 1 ? 'Oggi ho superato un errore!' : `Oggi ho superato ${n} errori!`,
    },
    voice: {
      errors: (n: number, topic: string, times: number) =>
        `Ho guardato i tuoi ${n} errori. Quello che ti sfugge di più: ${topic}, ${times} volte.`,
      startThere: 'Partiamo da lì.',
      escaped: (yesterday: boolean) =>
        `${yesterday ? 'Ieri' : 'L’ultima volta'} te n’è sfuggita una. Partiamo da quella.`,
      ready: (n: number, yesterday: boolean) =>
        n === 1
          ? `${yesterday ? 'Ieri' : 'L’ultima volta'} te n’è riuscita una che sbagliavi. Oggi vediamo se è rimasta.`
          : `${yesterday ? 'Ieri' : 'L’ultima volta'} ti sono riuscite cose che sbagliavi. Oggi vediamo se ${n} sono rimaste.`,
      topicAll: (topic: string, n: number) => `${topic}: giusto tutte e ${n} le volte.`,
      topicSome: (topic: string, right: number, n: number) =>
        `${topic}: giusto ${right} volte su ${n}.`,
      opensTomorrow: 'Domani partiamo da qualcosa che oggi ti è sfuggito.',
      checkTomorrow: 'Domani vediamo se è rimasto.',
    },
  },
  fr: {
    toTrain: 'à travailler',
    gotIt: (n: number) => (n === 1 ? 'réussie' : 'réussies'),
    mastered: (n: number) => (n === 1 ? 'surmontée' : 'surmontées'),
    revenge: (rival: string | null) => (rival ? `Revanche contre ${rival}` : 'Revanche'),
    revengeSub: (n: number) =>
      n === 1 ? '1 qui t’a échappé dans cette Ranked' : `${n} qui t’ont échappé dans cette Ranked`,
    revengeWon: 'Revanche gagnée',
    skip: 'Touche pour continuer',
    sayRight: 'Correct.',
    sayWrong: (right: string) => `Mauvaise réponse. C’était : ${right}.`,
    cheer: '5 d’affilée !',
    yes: 'Tu l’as eue !',
    beaten: 'Surmontée !',
    pair: { before: 'Avant', now: 'Maintenant', yours: 'Ta réponse', right: 'La bonne' },
    round: {
      title: '30 secondes avec tes erreurs du jour',
      extraTitle: '30 secondes avec cette séance',
      extraBody:
        'Les jeux de la Ranked, avec ce que tu viens de pratiquer. Les 10 dernières secondes comptent double.',
      body: 'Les jeux de la Ranked, avec ce que tu as raté aujourd’hui. Les 10 dernières secondes comptent double.',
      saved: 'Ta journée est déjà enregistrée.',
      play: 'Jouer',
      skip: 'Passer',
      points: (n: string) => `${n} points`,
      pointsWord: 'points',
      best: (n: number) => `Meilleure série : ${n}`,
      paused: 'En pause',
      go: 'Voir ma journée',
      hits: (n: number) => (n === 1 ? '1 bonne réponse' : `${n} bonnes réponses`),
      record: (points: string) => `Ton record : ${points}`,
      newRecord: 'Nouveau record !',
      again: 'Rejouer',
    },
    final: {
      day: (language: string, day: number) => `${language}, jour ${day}`,
      got: (n: number) => (n === 1 ? 'erreur réussie aujourd’hui' : 'erreurs réussies aujourd’hui'),
      hard: 'C’était dur aujourd’hui, et ça sert',
      learned: (n: number) =>
        n === 1 ? 'Tu as appris 1 nouveau mot' : `Tu as appris ${n} nouveaux mots`,
      streak: (n: number) => (n === 1 ? 'jour de série' : 'jours de série'),
      later: 'Ça compte dès le retour d’internet',
      chestIn: (n: number) =>
        n === 1 ? 'Plus qu’1 jour avant ton coffre' : `Plus que ${n} jours avant ton coffre`,
      share: 'Partager ma journée',
      cardTop: 'MON COACH',
      cardGot: (n: number) =>
        n === 1 ? 'J’ai réussi ce que je ratais !' : `J’ai réussi ${n} choses que je ratais !`,
      cardBeaten: (n: number) =>
        n === 1 ? 'J’ai surmonté une erreur !' : `J’ai surmonté ${n} erreurs !`,
    },
    voice: {
      errors: (n: number, topic: string, times: number) =>
        `J’ai regardé tes ${n} erreurs. Ce qui t’échappe le plus : ${topic}, ${times} fois.`,
      startThere: 'On commence par là.',
      escaped: (yesterday: boolean) =>
        `${yesterday ? 'Hier' : 'La dernière fois'}, une t’a échappé. On commence par celle-là.`,
      ready: (n: number, yesterday: boolean) =>
        n === 1
          ? `${yesterday ? 'Hier' : 'La dernière fois'}, tu en as réussi une que tu ratais. On voit si c’est resté.`
          : `${yesterday ? 'Hier' : 'La dernière fois'}, tu as réussi des choses que tu ratais. On voit si ${n} sont restées.`,
      topicAll: (topic: string, n: number) => `${topic} : réussi les ${n} fois.`,
      topicSome: (topic: string, right: number, n: number) =>
        `${topic} : réussi ${right} fois sur ${n}.`,
      opensTomorrow: 'Demain, on commence par quelque chose qui t’a échappé aujourd’hui.',
      checkTomorrow: 'Demain, on voit si c’est resté.',
    },
  },
});
