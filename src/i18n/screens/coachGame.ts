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
    cheer: '¡5 seguidas!',
    yes: '¡Te salió!',
    beaten: '¡Superado!',
    was: (given: string) => `Antes: «${given}»`,
  },
  en: {
    toTrain: 'to train',
    gotIt: () => 'got once',
    mastered: () => 'beaten',
    revenge: (rival: string | null) => (rival ? `Rematch with ${rival}` : 'Rematch'),
    revengeSub: (n: number) =>
      n === 1 ? '1 that got away in that Ranked' : `${n} that got away in that Ranked`,
    revengeWon: 'Rematch won',
    skip: 'Tap to continue',
    cheer: '5 in a row!',
    yes: 'You got it!',
    beaten: 'Beaten!',
    was: (given: string) => `Before: “${given}”`,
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
    cheer: '5 seguidas!',
    yes: 'Você acertou!',
    beaten: 'Superado!',
    was: (given: string) => `Antes: «${given}»`,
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
    cheer: '5 di fila!',
    yes: 'Ti è riuscita!',
    beaten: 'Superato!',
    was: (given: string) => `Prima: «${given}»`,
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
    cheer: '5 d’affilée !',
    yes: 'Tu l’as eue !',
    beaten: 'Surmontée !',
    was: (given: string) => `Avant : « ${given} »`,
  },
});
