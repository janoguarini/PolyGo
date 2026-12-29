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
    was: (given: string) => `Antes: «${given}»`,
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
    gotIt: (_n: number) => 'got once',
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
    was: (given: string) => `Before: “${given}”`,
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
    was: (given: string) => `Antes: «${given}»`,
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
    was: (given: string) => `Prima: «${given}»`,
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
    was: (given: string) => `Avant : « ${given} »`,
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
