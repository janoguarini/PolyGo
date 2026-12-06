import { defineStrings } from '@/i18n';

import type { elapsed } from './trace';

type Elapsed = ReturnType<typeof elapsed>;

/**
 * Textos de las pantallas del análisis de la partida y de «Entrena tus errores de Ranked»
 * (lo de siempre del análisis está en analysisStrings).
 */
export const trainingStrings = defineStrings({
  es: {
    mistakesWord: (n: number): string => (n === 1 ? 'error' : 'errores'),
    against: (opponent: string | null) => (opponent ? `contra ${opponent}` : 'en esta partida'),
    heroCoach: (n: number): string =>
      n === 1 ? 'Practícalo con el Coach' : 'Practícalos todos con el Coach',
    heroCoachSub: 'Te arma una lección con tus errores y te corrige',
    whereTitle: 'Dónde fallaste',
    practiceCta: 'Practicar mis errores',
    practiceSub: (n: number) =>
      n <= 1 ? 'Una lección hecha con tus errores' : `Una lección con tus ${n} errores de Ranked`,
    trainingTitle: 'Entrena tus errores',
    trainingSub: 'Todo lo que fallaste en Ranked, uno por uno',
    statPending: 'por entrenar',
    statBattles: 'partidas',
    statRivals: 'rivales',
    statTrained: 'entrenados',
    whereMost: 'Dónde fallas más',
    listTitle: 'Tus errores, uno por uno',
    ago: (e: Elapsed) =>
      e.unit === 'now'
        ? 'recién'
        : e.unit === 'min'
          ? `hace ${e.n} min`
          : e.unit === 'h'
            ? `hace ${e.n} h`
            : e.unit === 'yesterday'
              ? 'ayer'
              : `hace ${e.n} días`,
    vs: (opponent: string | null) => (opponent ? `vs. ${opponent}` : 'Ranked'),
    times: (n: number) => `Fallada ${n} veces`,
    inBattles: (n: number) => `en ${n} partidas`,
    lockedRow: 'Texto bloqueado',
    lockedMore: (n: number) =>
      n === 1
        ? '1 error con el texto bloqueado: lo ves con Plus'
        : `${n} errores con el texto bloqueado: los ves con Plus`,
    seeAll: 'Ver todos con Plus',
    start: 'Practicar mis errores',
    startSub: (n: number) => (n === 1 ? '1 ejercicio' : `${n} ejercicios`),
    freeNote: 'Con Plus, entrenamiento ilimitado',
    plusNote: 'Ilimitado con tu Plus',
    emptyTitle: '¡No tienes errores pendientes!',
    emptyBody: 'Juega Ranked: lo que falles aparece aquí para entrenarlo.',
    playRanked: 'Jugar Ranked',
    resultTitle: '¡Entrenamiento completo!',
    mastered: 'errores dominados',
    leftPending: (n: number) =>
      n === 1 ? 'Te queda 1 por entrenar' : `Te quedan ${n} por entrenar`,
    allDone: 'No te queda ninguno pendiente 🎉',
    again: 'Seguir entrenando',
    done: 'Listo',
    back: 'Volver',
  },
  en: {
    mistakesWord: (n: number) => (n === 1 ? 'mistake' : 'mistakes'),
    against: (opponent: string | null) => (opponent ? `against ${opponent}` : 'in this match'),
    heroCoach: (n: number) =>
      n === 1 ? 'Practice it with the Coach' : 'Practice them all with the Coach',
    heroCoachSub: 'A lesson built from your mistakes, with feedback',
    whereTitle: 'Where you slipped',
    practiceCta: 'Practice my mistakes',
    practiceSub: (n: number) =>
      n <= 1 ? 'A lesson made from your mistakes' : `A lesson with your ${n} Ranked mistakes`,
    trainingTitle: 'Train your mistakes',
    trainingSub: 'Everything you missed in Ranked, one by one',
    statPending: 'to train',
    statBattles: 'matches',
    statRivals: 'rivals',
    statTrained: 'trained',
    whereMost: 'Where you slip the most',
    listTitle: 'Your mistakes, one by one',
    ago: (e: Elapsed) =>
      e.unit === 'now'
        ? 'just now'
        : e.unit === 'min'
          ? `${e.n} min ago`
          : e.unit === 'h'
            ? `${e.n} h ago`
            : e.unit === 'yesterday'
              ? 'yesterday'
              : `${e.n} days ago`,
    vs: (opponent: string | null) => (opponent ? `vs. ${opponent}` : 'Ranked'),
    times: (n: number) => `Missed ${n} times`,
    inBattles: (n: number) => `in ${n} matches`,
    lockedRow: 'Text locked',
    lockedMore: (n: number) =>
      n === 1
        ? '1 mistake with locked text: see it with Plus'
        : `${n} mistakes with locked text: see them with Plus`,
    seeAll: 'See all with Plus',
    start: 'Practice my mistakes',
    startSub: (n: number) => (n === 1 ? '1 exercise' : `${n} exercises`),
    freeNote: 'Unlimited training with Plus',
    plusNote: 'Unlimited with your Plus',
    emptyTitle: 'No mistakes to train!',
    emptyBody: 'Play Ranked: whatever you miss shows up here to train.',
    playRanked: 'Play Ranked',
    resultTitle: 'Training complete!',
    mastered: 'mistakes mastered',
    leftPending: (n: number) => (n === 1 ? '1 left to train' : `${n} left to train`),
    allDone: 'Nothing left to train 🎉',
    again: 'Keep training',
    done: 'Done',
    back: 'Back',
  },
  'pt-BR': {
    mistakesWord: (n: number) => (n === 1 ? 'erro' : 'erros'),
    against: (opponent: string | null) => (opponent ? `contra ${opponent}` : 'nesta partida'),
    heroCoach: (n: number) => (n === 1 ? 'Pratique com o Coach' : 'Pratique todos com o Coach'),
    heroCoachSub: 'Uma lição feita com seus erros, com correção',
    whereTitle: 'Onde você errou',
    practiceCta: 'Praticar meus erros',
    practiceSub: (n: number) =>
      n <= 1 ? 'Uma lição feita com seus erros' : `Uma lição com seus ${n} erros do Ranked`,
    trainingTitle: 'Treine seus erros',
    trainingSub: 'Tudo o que você errou no Ranked, um por um',
    statPending: 'para treinar',
    statBattles: 'partidas',
    statRivals: 'rivais',
    statTrained: 'treinados',
    whereMost: 'Onde você mais erra',
    listTitle: 'Seus erros, um por um',
    ago: (e: Elapsed) =>
      e.unit === 'now'
        ? 'agora'
        : e.unit === 'min'
          ? `há ${e.n} min`
          : e.unit === 'h'
            ? `há ${e.n} h`
            : e.unit === 'yesterday'
              ? 'ontem'
              : `há ${e.n} dias`,
    vs: (opponent: string | null) => (opponent ? `vs. ${opponent}` : 'Ranked'),
    times: (n: number) => `Errou ${n} vezes`,
    inBattles: (n: number) => `em ${n} partidas`,
    lockedRow: 'Texto bloqueado',
    lockedMore: (n: number) =>
      n === 1
        ? '1 erro com o texto bloqueado: veja com Plus'
        : `${n} erros com o texto bloqueado: veja com Plus`,
    seeAll: 'Ver todos com Plus',
    start: 'Praticar meus erros',
    startSub: (n: number) => (n === 1 ? '1 exercício' : `${n} exercícios`),
    freeNote: 'Com Plus, treino ilimitado',
    plusNote: 'Ilimitado com seu Plus',
    emptyTitle: 'Nenhum erro para treinar!',
    emptyBody: 'Jogue Ranked: o que você errar aparece aqui para treinar.',
    playRanked: 'Jogar Ranked',
    resultTitle: 'Treino completo!',
    mastered: 'erros dominados',
    leftPending: (n: number) => (n === 1 ? 'Falta 1 para treinar' : `Faltam ${n} para treinar`),
    allDone: 'Nenhum pendente 🎉',
    again: 'Continuar treinando',
    done: 'Pronto',
    back: 'Voltar',
  },
  it: {
    mistakesWord: (n: number) => (n === 1 ? 'errore' : 'errori'),
    against: (opponent: string | null) => (opponent ? `contro ${opponent}` : 'in questa partita'),
    heroCoach: (n: number) => (n === 1 ? 'Allenalo con il Coach' : 'Allenali tutti con il Coach'),
    heroCoachSub: 'Una lezione fatta con i tuoi errori, con correzione',
    whereTitle: 'Dove hai sbagliato',
    practiceCta: 'Allena i miei errori',
    practiceSub: (n: number) =>
      n <= 1
        ? 'Una lezione fatta con i tuoi errori'
        : `Una lezione con i tuoi ${n} errori in Ranked`,
    trainingTitle: 'Allena i tuoi errori',
    trainingSub: 'Tutto quello che hai sbagliato in Ranked, uno per uno',
    statPending: 'da allenare',
    statBattles: 'partite',
    statRivals: 'rivali',
    statTrained: 'allenati',
    whereMost: 'Dove sbagli di più',
    listTitle: 'I tuoi errori, uno per uno',
    ago: (e: Elapsed) =>
      e.unit === 'now'
        ? 'adesso'
        : e.unit === 'min'
          ? `${e.n} min fa`
          : e.unit === 'h'
            ? `${e.n} h fa`
            : e.unit === 'yesterday'
              ? 'ieri'
              : `${e.n} giorni fa`,
    vs: (opponent: string | null) => (opponent ? `vs. ${opponent}` : 'Ranked'),
    times: (n: number) => `Sbagliata ${n} volte`,
    inBattles: (n: number) => `in ${n} partite`,
    lockedRow: 'Testo bloccato',
    lockedMore: (n: number) =>
      n === 1
        ? '1 errore con il testo bloccato: lo vedi con Plus'
        : `${n} errori con il testo bloccato: li vedi con Plus`,
    seeAll: 'Vedi tutti con Plus',
    start: 'Allena i miei errori',
    startSub: (n: number) => (n === 1 ? '1 esercizio' : `${n} esercizi`),
    freeNote: 'Con Plus, allenamento illimitato',
    plusNote: 'Illimitato con il tuo Plus',
    emptyTitle: 'Nessun errore da allenare!',
    emptyBody: 'Gioca in Ranked: quello che sbagli appare qui per allenarlo.',
    playRanked: 'Gioca in Ranked',
    resultTitle: 'Allenamento completato!',
    mastered: 'errori superati',
    leftPending: (n: number) => (n === 1 ? 'Te ne resta 1 da allenare' : `Te ne restano ${n}`),
    allDone: 'Niente da allenare 🎉',
    again: 'Continua ad allenarti',
    done: 'Fatto',
    back: 'Indietro',
  },
  fr: {
    mistakesWord: (n: number) => (n === 1 ? 'erreur' : 'erreurs'),
    against: (opponent: string | null) => (opponent ? `contre ${opponent}` : 'dans cette partie'),
    heroCoach: (n: number) =>
      n === 1 ? 'Entraîne-toi avec le Coach' : 'Entraîne-les toutes avec le Coach',
    heroCoachSub: 'Une leçon faite de tes erreurs, avec correction',
    whereTitle: 'Où tu as raté',
    practiceCta: 'Travailler mes erreurs',
    practiceSub: (n: number) =>
      n <= 1 ? 'Une leçon faite de tes erreurs' : `Une leçon avec tes ${n} erreurs de Ranked`,
    trainingTitle: 'Travaille tes erreurs',
    trainingSub: 'Tout ce que tu as raté en Ranked, une par une',
    statPending: 'à travailler',
    statBattles: 'parties',
    statRivals: 'rivaux',
    statTrained: 'travaillées',
    whereMost: 'Où tu rates le plus',
    listTitle: 'Tes erreurs, une par une',
    ago: (e: Elapsed) =>
      e.unit === 'now'
        ? "à l'instant"
        : e.unit === 'min'
          ? `il y a ${e.n} min`
          : e.unit === 'h'
            ? `il y a ${e.n} h`
            : e.unit === 'yesterday'
              ? 'hier'
              : `il y a ${e.n} jours`,
    vs: (opponent: string | null) => (opponent ? `vs. ${opponent}` : 'Ranked'),
    times: (n: number) => `Ratée ${n} fois`,
    inBattles: (n: number) => `en ${n} parties`,
    lockedRow: 'Texte verrouillé',
    lockedMore: (n: number) =>
      n === 1
        ? '1 erreur au texte verrouillé : vois-la avec Plus'
        : `${n} erreurs au texte verrouillé : vois-les avec Plus`,
    seeAll: 'Tout voir avec Plus',
    start: 'Travailler mes erreurs',
    startSub: (n: number) => (n === 1 ? '1 exercice' : `${n} exercices`),
    freeNote: 'Avec Plus, entraînement illimité',
    plusNote: 'Illimité avec ton Plus',
    emptyTitle: 'Aucune erreur à travailler !',
    emptyBody: 'Joue en Ranked : ce que tu rates apparaît ici pour le travailler.',
    playRanked: 'Jouer en Ranked',
    resultTitle: 'Entraînement terminé !',
    mastered: 'erreurs maîtrisées',
    leftPending: (n: number) =>
      n === 1 ? 'Il t’en reste 1 à travailler' : `Il t’en reste ${n} à travailler`,
    allDone: 'Plus rien à travailler 🎉',
    again: 'Continuer',
    done: 'Terminé',
    back: 'Retour',
  },
});

/** Emoji de cada formato de Ranked (para las etiquetas y el desglose). */
export const KIND_EMOJI = {
  swipe: '👆',
  audio: '🎧',
  connect: '🔗',
  sentence: '🧩',
  picture: '🖼️',
} as const;
