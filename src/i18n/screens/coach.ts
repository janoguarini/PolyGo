import { defineStrings } from '..';

const list = (items: string[], and: string) =>
  items.length <= 1
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`;

/** Coach de PolyGo (src/app/coach.tsx). Sólo afirma lo que muestran los datos. */
export const coachStrings = defineStrings({
  es: {
    title: 'Coach',
    back: 'Volver',
    loadError: 'No pudimos cargar tu diagnóstico.',
    overline: 'TU COACH POLYGO',
    badgeError: (n: number): string =>
      n === 1 ? '🎯 Tu error · la fallaste 1 vez' : `🎯 Tu error · la fallaste ${n} veces`,
    badgeCheck: (step: number): string => `📅 Control ${step} de 3 · si la aciertas, avanza`,
    journeyTitle: 'TU RUTA PARA MEJORAR TUS ERRORES',
    stageToFix: 'Por mejorar',
    stageInCheck: 'En control',
    stageEliminated: 'Mejorados',
    eliminatedProgress: (done: number, total: number): string =>
      `${done} de ${total} errores mejorados`,
    checksDueNow: (n: number): string =>
      n === 1 ? '1 control te espera hoy' : `${n} controles te esperan hoy`,
    nextCheckIn: (days: number, n: number): string =>
      `Próximo control ${days === 1 ? 'mañana' : `en ${days} días`}: ${n === 1 ? '1 palabra' : `${n} palabras`}`,
    bubbleWord: (name: string, word: string, times: number): string =>
      times >= 2
        ? `${name}, «${word}» ya te costó ${times} veces. Hoy la atacamos primero.`
        : `${name}, empecemos por «${word}»: hoy la dejamos lista.`,
    bubbleChecks: (name: string, n: number): string =>
      `${name}, tienes ${n === 1 ? '1 error' : `${n} errores`} en control. Si los aciertas, avanzan.`,
    mixErrors: (n: number): string => (n === 1 ? '1 error' : `${n} errores`),
    mixChecks: (n: number): string => (n === 1 ? '1 control' : `${n} controles`),
    mixBoost: (n: number): string => `${n} de refuerzo`,
    resultFixed: (n: number): string =>
      n === 1 ? '¡Corregiste 1 error!' : `¡Corregiste ${n} errores!`,
    resultNoFix: 'Sesión de refuerzo completa',
    resultPending: 'Siguen en entrenamiento',
    resultCheckTomorrow: 'Mañana te tomo el primer control de lo que corregiste.',
    resultEliminatedTotal: (n: number): string =>
      n === 1 ? '1 error mejorado en total' : `${n} errores mejorados en total`,
    monthImproved: (n: number): string => `${n} este mes`,
    resultMonth: (n: number): string =>
      n === 1 ? 'Este mes mejoraste 1 error' : `Este mes mejoraste ${n} errores`,
    errorsNone: '¡Ningún error frecuente!',
    errorsNoneBody: 'Cuando te equivoques en una palabra, aparece aquí para entrenarla.',
    lockTitle: 'Desbloquea tu Coach',
    lockBody:
      'Completa tu primera unidad: así tu Coach conoce tus errores y te arma un entrenamiento de verdad.',
    lockProgress: (unit: string, done: number, total: number) =>
      `${unit}: ${done} de ${total} lecciones`,
    bubbleLocked:
      'Primero quiero conocerte. Completa una unidad y te armo un plan con tus errores.',
    sessionErrors: 'Entrenamiento de errores',
    bubbleTraining: (errors: number, total: number) =>
      errors === 0
        ? `Te armé ${total} ejercicios con las palabras que más te cuestan.`
        : `Te armé ${total} ejercicios: primero ${errors === 1 ? 'tu error' : `tus ${errors} errores`}, después lo que todavía está flojo.`,
    bubbleFocus: (topics: string[]) =>
      topics.length === 1
        ? `Te está costando ${topics[0]}. Armé una sesión para reforzarlo.`
        : `Te están costando ${topics.slice(0, -1).join(', ')} y ${topics[topics.length - 1]}. Armé una sesión para reforzarlos.`,
    bubbleClean:
      'Sin errores para entrenar. Sigue con tus lecciones y repasos: te aviso si algo te cuesta.',
    bubbleNew: (studied: number, needed: number) =>
      `Te estoy conociendo: llevas ${studied} de ${needed} palabras. Con un poco más de práctica te armo tu plan.`,
    sessionFocus: 'Tu sesión personalizada',
    unitN: (n: number) => `Unidad ${n}`,
    sourceLessons: '📚 Lecciones',
    sourceRanked: '⚔️ Ranked',
    rankedOverline: 'Tus errores de Ranked',
    rankedFromBattle: (opponent: string) => `Repaso de tu partida contra ${opponent}`,
    rankedFromMany: (n: number): string =>
      n === 1 ? 'Te confundiste esta palabra en Ranked' : 'Te confundiste estas palabras en Ranked',
    rankedRivals: (names: string[], more: number) =>
      `Contra ${names.join(', ')}${more > 0 ? ` y ${more} más` : ''}`,
    rankedMore: (n: number) => (n === 1 ? '+1 error más' : `+${n} errores más`),
    rankedLocked: 'Texto bloqueado',
    rankedCta: 'Entrenar mis errores de Ranked',
    rankedCtaBattle: (opponent: string) => `Repasar mi partida contra ${opponent}`,
    rankedCtaSub: (n: number) =>
      n === 1 ? '1 error con de dónde salió' : `${n} errores con de dónde salieron`,
    // Estado
    unlimited: 'Ilimitado',
    freeLeft: (n: number) => `${n} gratis`,
    unlimitedA11y: 'Sesiones ilimitadas con PolyGo Plus',
    freeLeftA11y: (n: number, limit: number) => `Te quedan ${n} de ${limit} sesiones gratis`,
    // Encabezado según el diagnóstico
    headlineOk: (n: number) =>
      n === 1 ? 'Encontré 1 tema para mejorar' : `Encontré ${n} temas para mejorar`,
    headlineGood: '¡Vas impecable!',
    headlineNew: 'Te estoy conociendo',
    found: (topics: string[]) =>
      `Te están costando ${list(topics, 'y')}. Armé una sesión corta para reforzar${topics.length === 1 ? 'lo' : 'los'}.`,
    allGoodBody:
      'No encontré temas con errores repetidos. Sigue practicando: si algo empieza a costarte, te aviso.',
    newBody: (studied: number, needed: number) =>
      `Necesito un poco más de práctica tuya para recomendarte algo preciso: llevas ${studied} de ${needed} palabras.`,
    goLearn: 'Seguir aprendiendo',
    // Números
    struggle: (n: number): string => (n === 1 ? 'palabra te cuesta' : 'palabras te cuestan'),
    studied: (n: number): string => (n === 1 ? 'palabra estudiada' : 'palabras estudiadas'),
    toImprove: (n: number): string => (n === 1 ? 'tema a mejorar' : 'temas a mejorar'),
    // Plan
    plan: 'Tu plan de mejora',
    priority: (i: number): string =>
      i === 0 ? 'Prioridad alta' : i === 1 ? 'Prioridad media' : 'Reforzar',
    accuracy: (p: number) => `${p} % de aciertos`,
    struggling: (n: number) => (n === 1 ? '1 palabra te cuesta' : `${n} palabras te cuestan`),
    areaA11y: (i: number, title: string, accuracy: string, struggling: string, priority: string) =>
      `${i}. ${title}. ${accuracy}. ${struggling}. ${priority}.`,
    words: 'Palabras que vamos a entrenar',
    strengths: 'Tus fortalezas',
    // Sesión
    session: 'Tu sesión personalizada',
    minutes: (low: number, high: number) => (low === high ? `~${low} min` : `${low}–${high} min`),
    exercises: (n: number) => `${n} ${n === 1 ? 'ejercicio' : 'ejercicios'}`,
    focusOn: 'Enfocada en tus errores reales',
    start: 'Empezar mi sesión',
    startSubPlus: 'Sesiones ilimitadas con Plus',
    startSubTrial: (n: number, limit: number) =>
      n === 1 ? `Tu última sesión gratis de ${limit}` : `Gratis · te quedan ${n} de ${limit}`,
    trialNote: 'La sesión gratis se descuenta recién cuando empieza.',
    lockedTitle: 'Tu plan ya está listo',
    lockedBody: (limit: number) =>
      `Usaste tus ${limit} sesiones gratis. Con Plus entrenas tus puntos débiles todos los días, sin límite.`,
    unlock: 'Desbloquear Coach ilimitado',
    unlockSub: 'Además: energía ilimitada y sin anuncios',
    // Progreso
    progress: 'Tu progreso con el Coach',
    lastSession: 'Última sesión',
    delta: (d: number) =>
      d >= 0 ? `+${d} pts desde tu primera sesión` : `${d} pts desde tu primera sesión`,
    sessionsDone: (n: number) => (n === 1 ? '1 sesión completada' : `${n} sesiones completadas`),
    notFinished: 'Sin terminar',
    trialTag: 'Gratis',
    // Tarjeta al terminar una sesión
    resultGreat: '¡Sesión brillante!',
    resultGood: '¡Buen avance!',
    resultTough: 'Cada error cuenta',
    resultBody: (p: number): string =>
      p >= 85
        ? `Acertaste el ${p} % al primer intento. Tu Coach ya actualizó tu plan con este resultado.`
        : p >= 60
          ? `Acertaste el ${p} %. Tu Coach ya sabe qué reforzar en la próxima sesión.`
          : `Acertaste el ${p} %. Esas palabras vuelven en tu próxima sesión hasta que te salgan.`,
    resultLeft: (n: number): string =>
      n === 1 ? 'Te queda 1 sesión gratis' : `Te quedan ${n} sesiones gratis`,
    resultLast: 'Usaste tus sesiones gratis',
    resultLastBody:
      'Tu plan sigue guardado. Con Plus sigues entrenando tus puntos débiles cuando quieras.',
    resultPlus: 'Sesiones ilimitadas con Plus',
    seePlan: 'Ver mi plan',
    fairPlay:
      'El Coach usa tus lecciones y repasos. Ranked no cambia: pagar nunca da ventajas en las partidas.',
  },
  en: {
    title: 'Coach',
    back: 'Back',
    loadError: 'We couldn’t load your diagnosis.',
    overline: 'YOUR POLYGO COACH',
    badgeError: (n: number): string =>
      n === 1 ? '🎯 Your mistake · missed it once' : `🎯 Your mistake · missed it ${n} times`,
    badgeCheck: (step: number): string => `📅 Check ${step} of 3 · get it right to move on`,
    journeyTitle: 'YOUR PATH TO IMPROVE YOUR MISTAKES',
    stageToFix: 'To fix',
    stageInCheck: 'In check',
    stageEliminated: 'Improved',
    eliminatedProgress: (done: number, total: number): string =>
      `${done} of ${total} mistakes improved`,
    checksDueNow: (n: number): string =>
      n === 1 ? '1 check is waiting today' : `${n} checks are waiting today`,
    nextCheckIn: (days: number, n: number): string =>
      `Next check ${days === 1 ? 'tomorrow' : `in ${days} days`}: ${n === 1 ? '1 word' : `${n} words`}`,
    bubbleWord: (name: string, word: string, times: number): string =>
      times >= 2
        ? `${name}, “${word}” has tripped you up ${times} times. Today we tackle it first.`
        : `${name}, let’s start with “${word}”: today we nail it.`,
    bubbleChecks: (name: string, n: number): string =>
      `${name}, you have ${n === 1 ? '1 mistake' : `${n} mistakes`} in check. Get them right and they move ahead.`,
    mixErrors: (n: number): string => (n === 1 ? '1 mistake' : `${n} mistakes`),
    mixChecks: (n: number): string => (n === 1 ? '1 check' : `${n} checks`),
    mixBoost: (n: number): string => `${n} boost`,
    resultFixed: (n: number): string =>
      n === 1 ? 'You fixed 1 mistake!' : `You fixed ${n} mistakes!`,
    resultNoFix: 'Boost session complete',
    resultPending: 'Still in training',
    resultCheckTomorrow: 'Tomorrow I’ll give you the first check on what you fixed.',
    resultEliminatedTotal: (n: number): string =>
      n === 1 ? '1 mistake improved so far' : `${n} mistakes improved so far`,
    monthImproved: (n: number): string => `${n} this month`,
    resultMonth: (n: number): string =>
      n === 1 ? 'You improved 1 mistake this month' : `You improved ${n} mistakes this month`,
    errorsNone: 'No frequent mistakes!',
    errorsNoneBody: 'When you miss a word, it shows up here so you can train it.',
    lockTitle: 'Unlock your Coach',
    lockBody:
      'Finish your first unit so your Coach learns your mistakes and builds you a real workout.',
    lockProgress: (unit: string, done: number, total: number) =>
      `${unit}: ${done} of ${total} lessons`,
    bubbleLocked:
      'First I want to get to know you. Finish a unit and I’ll build a plan from your mistakes.',
    sessionErrors: 'Mistake workout',
    bubbleTraining: (errors: number, total: number) =>
      errors === 0
        ? `I built ${total} exercises with the words you struggle with most.`
        : `I built ${total} exercises: first ${errors === 1 ? 'your mistake' : `your ${errors} mistakes`}, then what’s still shaky.`,
    bubbleFocus: (topics: string[]) =>
      topics.length === 1
        ? `You’re struggling with ${topics[0]}. I built a session to reinforce it.`
        : `You’re struggling with ${topics.slice(0, -1).join(', ')} and ${topics[topics.length - 1]}. I built a session to reinforce them.`,
    bubbleClean:
      'No mistakes to train. Keep up your lessons and reviews: I’ll let you know if something gets hard.',
    bubbleNew: (studied: number, needed: number) =>
      `Getting to know you: ${studied} of ${needed} words so far. A bit more practice and I’ll build your plan.`,
    sessionFocus: 'Your personalized session',
    unitN: (n: number) => `Unit ${n}`,
    sourceLessons: '📚 Lessons',
    sourceRanked: '⚔️ Ranked',
    rankedOverline: 'Your Ranked mistakes',
    rankedFromBattle: (opponent: string) => `Review of your match against ${opponent}`,
    rankedFromMany: (n: number) =>
      n === 1 ? 'You mixed up this word in Ranked' : 'You mixed up these words in Ranked',
    rankedRivals: (names: string[], more: number) =>
      `Against ${names.join(', ')}${more > 0 ? ` and ${more} more` : ''}`,
    rankedMore: (n: number) => (n === 1 ? '+1 more mistake' : `+${n} more mistakes`),
    rankedLocked: 'Text locked',
    rankedCta: 'Train my Ranked mistakes',
    rankedCtaBattle: (opponent: string) => `Review my match against ${opponent}`,
    rankedCtaSub: (n: number) =>
      n === 1 ? '1 mistake and where it came from' : `${n} mistakes and where they came from`,
    unlimited: 'Unlimited',
    freeLeft: (n: number) => `${n} free`,
    unlimitedA11y: 'Unlimited sessions with PolyGo Plus',
    freeLeftA11y: (n: number, limit: number) => `${n} of ${limit} free sessions left`,
    headlineOk: (n: number) =>
      n === 1 ? 'I found 1 topic to improve' : `I found ${n} topics to improve`,
    headlineGood: 'You’re doing great!',
    headlineNew: 'Getting to know you',
    found: (topics: string[]) =>
      `You’re struggling with ${list(topics, 'and')}. I put together a short session to reinforce ${topics.length === 1 ? 'it' : 'them'}.`,
    allGoodBody:
      'I didn’t find topics with repeated mistakes. Keep practicing: if something gets harder, I’ll let you know.',
    newBody: (studied: number, needed: number) =>
      `I need a bit more practice from you to recommend something precise: you’ve studied ${studied} of ${needed} words.`,
    goLearn: 'Keep learning',
    struggle: (n: number): string =>
      n === 1 ? 'word you struggle with' : 'words you struggle with',
    studied: (n: number): string => (n === 1 ? 'word studied' : 'words studied'),
    toImprove: (n: number): string => (n === 1 ? 'topic to improve' : 'topics to improve'),
    plan: 'Your improvement plan',
    priority: (i: number): string =>
      i === 0 ? 'High priority' : i === 1 ? 'Medium priority' : 'Reinforce',
    accuracy: (p: number) => `${p}% correct`,
    struggling: (n: number) => (n === 1 ? '1 word is hard' : `${n} words are hard`),
    areaA11y: (i: number, title: string, accuracy: string, struggling: string, priority: string) =>
      `${i}. ${title}. ${accuracy}. ${struggling}. ${priority}.`,
    words: 'Words we’ll train',
    strengths: 'Your strengths',
    session: 'Your personalized session',
    minutes: (low: number, high: number) => (low === high ? `~${low} min` : `${low}–${high} min`),
    exercises: (n: number) => `${n} ${n === 1 ? 'exercise' : 'exercises'}`,
    focusOn: 'Focused on your real mistakes',
    start: 'Start my session',
    startSubPlus: 'Unlimited sessions with Plus',
    startSubTrial: (n: number, limit: number) =>
      n === 1 ? `Your last free session of ${limit}` : `Free · ${n} of ${limit} left`,
    trialNote: 'A free session is only used once it actually starts.',
    lockedTitle: 'Your plan is ready',
    lockedBody: (limit: number) =>
      `You’ve used your ${limit} free sessions. With Plus you train your weak spots every day, without limits.`,
    unlock: 'Unlock unlimited Coach',
    unlockSub: 'Plus: unlimited energy and no ads',
    progress: 'Your progress with the Coach',
    lastSession: 'Last session',
    delta: (d: number) =>
      d >= 0 ? `+${d} pts since your first session` : `${d} pts since your first session`,
    sessionsDone: (n: number) => (n === 1 ? '1 session completed' : `${n} sessions completed`),
    notFinished: 'Not finished',
    trialTag: 'Free',
    resultGreat: 'Brilliant session!',
    resultGood: 'Nice progress!',
    resultTough: 'Every mistake counts',
    resultBody: (p: number): string =>
      p >= 85
        ? `You got ${p}% right on the first try. Your Coach already updated your plan.`
        : p >= 60
          ? `You got ${p}% right. Your Coach knows what to reinforce next time.`
          : `You got ${p}% right. Those words come back in your next session until you nail them.`,
    resultLeft: (n: number): string =>
      n === 1 ? '1 free session left' : `${n} free sessions left`,
    resultLast: 'You’ve used your free sessions',
    resultLastBody:
      'Your plan stays saved. With Plus you keep training your weak spots whenever you want.',
    resultPlus: 'Unlimited sessions with Plus',
    seePlan: 'See my plan',
    fairPlay:
      'The Coach uses your lessons and reviews. Ranked doesn’t change: paying never gives an edge in matches.',
  },
  'pt-BR': {
    title: 'Coach',
    back: 'Voltar',
    loadError: 'Não conseguimos carregar seu diagnóstico.',
    overline: 'SEU COACH POLYGO',
    badgeError: (n: number): string =>
      n === 1 ? '🎯 Seu erro · errou 1 vez' : `🎯 Seu erro · errou ${n} vezes`,
    badgeCheck: (step: number): string => `📅 Controle ${step} de 3 · se acertar, avança`,
    journeyTitle: 'SEU CAMINHO PARA MELHORAR SEUS ERROS',
    stageToFix: 'A melhorar',
    stageInCheck: 'Em controle',
    stageEliminated: 'Melhorados',
    eliminatedProgress: (done: number, total: number): string =>
      `${done} de ${total} erros melhorados`,
    checksDueNow: (n: number): string =>
      n === 1 ? '1 controle te espera hoje' : `${n} controles te esperam hoje`,
    nextCheckIn: (days: number, n: number): string =>
      `Próximo controle ${days === 1 ? 'amanhã' : `em ${days} dias`}: ${n === 1 ? '1 palavra' : `${n} palavras`}`,
    bubbleWord: (name: string, word: string, times: number): string =>
      times >= 2
        ? `${name}, «${word}» já te custou ${times} vezes. Hoje a atacamos primeiro.`
        : `${name}, vamos começar por «${word}»: hoje a deixamos pronta.`,
    bubbleChecks: (name: string, n: number): string =>
      `${name}, você tem ${n === 1 ? '1 erro' : `${n} erros`} em controle. Se acertar, eles avançam.`,
    mixErrors: (n: number): string => (n === 1 ? '1 erro' : `${n} erros`),
    mixChecks: (n: number): string => (n === 1 ? '1 controle' : `${n} controles`),
    mixBoost: (n: number): string => `${n} de reforço`,
    resultFixed: (n: number): string =>
      n === 1 ? 'Você corrigiu 1 erro!' : `Você corrigiu ${n} erros!`,
    resultNoFix: 'Sessão de reforço completa',
    resultPending: 'Ainda em treino',
    resultCheckTomorrow: 'Amanhã te faço o primeiro controle do que você corrigiu.',
    resultEliminatedTotal: (n: number): string =>
      n === 1 ? '1 erro melhorado no total' : `${n} erros melhorados no total`,
    monthImproved: (n: number): string => `${n} este mês`,
    resultMonth: (n: number): string =>
      n === 1 ? 'Este mês você melhorou 1 erro' : `Este mês você melhorou ${n} erros`,
    errorsNone: 'Nenhum erro frequente!',
    errorsNoneBody: 'Quando você errar uma palavra, ela aparece aqui para treinar.',
    lockTitle: 'Desbloqueie seu Coach',
    lockBody:
      'Complete sua primeira unidade: assim seu Coach conhece seus erros e monta um treino de verdade.',
    lockProgress: (unit: string, done: number, total: number) =>
      `${unit}: ${done} de ${total} lições`,
    bubbleLocked:
      'Primeiro quero te conhecer. Complete uma unidade e eu monto um plano com seus erros.',
    sessionErrors: 'Treino de erros',
    bubbleTraining: (errors: number, total: number) =>
      errors === 0
        ? `Montei ${total} exercícios com as palavras que mais te custam.`
        : `Montei ${total} exercícios: primeiro ${errors === 1 ? 'seu erro' : `seus ${errors} erros`}, depois o que ainda está fraco.`,
    bubbleFocus: (topics: string[]) =>
      topics.length === 1
        ? `${topics[0]} está sendo difícil para você. Montei uma sessão para reforçar.`
        : `${topics.slice(0, -1).join(', ')} e ${topics[topics.length - 1]} estão sendo difíceis para você. Montei uma sessão para reforçar.`,
    bubbleClean:
      'Sem erros para treinar. Continue com suas lições e revisões: eu aviso se algo ficar difícil.',
    bubbleNew: (studied: number, needed: number) =>
      `Estou te conhecendo: você já tem ${studied} de ${needed} palavras. Com um pouco mais de prática, eu monto seu plano.`,
    sessionFocus: 'Sua sessão personalizada',
    unitN: (n: number) => `Unidade ${n}`,
    sourceLessons: '📚 Lições',
    sourceRanked: '⚔️ Ranked',
    rankedOverline: 'Seus erros do Ranked',
    rankedFromBattle: (opponent: string) => `Revisão da sua partida contra ${opponent}`,
    rankedFromMany: (n: number) =>
      n === 1 ? 'Você confundiu esta palavra no Ranked' : 'Você confundiu estas palavras no Ranked',
    rankedRivals: (names: string[], more: number) =>
      `Contra ${names.join(', ')}${more > 0 ? ` e mais ${more}` : ''}`,
    rankedMore: (n: number) => (n === 1 ? '+1 erro' : `+${n} erros`),
    rankedLocked: 'Texto bloqueado',
    rankedCta: 'Treinar meus erros do Ranked',
    rankedCtaBattle: (opponent: string) => `Revisar minha partida contra ${opponent}`,
    rankedCtaSub: (n: number) =>
      n === 1 ? '1 erro e de onde ele veio' : `${n} erros e de onde vieram`,
    unlimited: 'Ilimitado',
    freeLeft: (n: number) => `${n} grátis`,
    unlimitedA11y: 'Sessões ilimitadas com o PolyGo Plus',
    freeLeftA11y: (n: number, limit: number) => `Restam ${n} de ${limit} sessões grátis`,
    headlineOk: (n: number) =>
      n === 1 ? 'Encontrei 1 tema para melhorar' : `Encontrei ${n} temas para melhorar`,
    headlineGood: 'Você está mandando muito bem!',
    headlineNew: 'Estou te conhecendo',
    found: (topics: string[]) =>
      `${list(topics, 'e')} ${topics.length === 1 ? 'está sendo difícil' : 'estão sendo difíceis'} para você. Montei uma sessão curta para reforçar.`,
    allGoodBody:
      'Não encontrei temas com erros repetidos. Continue praticando: se algo começar a ficar difícil, eu aviso.',
    newBody: (studied: number, needed: number) =>
      `Preciso de um pouco mais de prática sua para recomendar algo certeiro: você já estudou ${studied} de ${needed} palavras.`,
    goLearn: 'Continuar aprendendo',
    struggle: (n: number): string => (n === 1 ? 'palavra difícil' : 'palavras difíceis'),
    studied: (n: number): string => (n === 1 ? 'palavra estudada' : 'palavras estudadas'),
    toImprove: (n: number): string => (n === 1 ? 'tema para melhorar' : 'temas para melhorar'),
    plan: 'Seu plano de melhoria',
    priority: (i: number): string =>
      i === 0 ? 'Prioridade alta' : i === 1 ? 'Prioridade média' : 'Reforçar',
    accuracy: (p: number) => `${p}% de acertos`,
    struggling: (n: number) => (n === 1 ? '1 palavra difícil' : `${n} palavras difíceis`),
    areaA11y: (i: number, title: string, accuracy: string, struggling: string, priority: string) =>
      `${i}. ${title}. ${accuracy}. ${struggling}. ${priority}.`,
    words: 'Palavras que vamos treinar',
    strengths: 'Seus pontos fortes',
    session: 'Sua sessão personalizada',
    minutes: (low: number, high: number) => (low === high ? `~${low} min` : `${low}–${high} min`),
    exercises: (n: number) => `${n} ${n === 1 ? 'exercício' : 'exercícios'}`,
    focusOn: 'Focada nos seus erros reais',
    start: 'Começar minha sessão',
    startSubPlus: 'Sessões ilimitadas com o Plus',
    startSubTrial: (n: number, limit: number) =>
      n === 1 ? `Sua última sessão grátis de ${limit}` : `Grátis · restam ${n} de ${limit}`,
    trialNote: 'A sessão grátis só é descontada quando ela começa.',
    lockedTitle: 'Seu plano já está pronto',
    lockedBody: (limit: number) =>
      `Você usou suas ${limit} sessões grátis. Com o Plus, você treina seus pontos fracos todos os dias, sem limite.`,
    unlock: 'Desbloquear Coach ilimitado',
    unlockSub: 'E mais: energia ilimitada e sem anúncios',
    progress: 'Seu progresso com o Coach',
    lastSession: 'Última sessão',
    delta: (d: number) =>
      d >= 0 ? `+${d} pts desde sua primeira sessão` : `${d} pts desde sua primeira sessão`,
    sessionsDone: (n: number) => (n === 1 ? '1 sessão concluída' : `${n} sessões concluídas`),
    notFinished: 'Não concluída',
    trialTag: 'Grátis',
    resultGreat: 'Sessão brilhante!',
    resultGood: 'Bom progresso!',
    resultTough: 'Cada erro conta',
    resultBody: (p: number): string =>
      p >= 85
        ? `Você acertou ${p}% na primeira tentativa. Seu Coach já atualizou seu plano com esse resultado.`
        : p >= 60
          ? `Você acertou ${p}%. Seu Coach já sabe o que reforçar na próxima sessão.`
          : `Você acertou ${p}%. Essas palavras voltam na sua próxima sessão até você pegar o jeito.`,
    resultLeft: (n: number): string =>
      n === 1 ? 'Resta 1 sessão grátis' : `Restam ${n} sessões grátis`,
    resultLast: 'Você usou suas sessões grátis',
    resultLastBody:
      'Seu plano continua salvo. Com o Plus, você continua treinando seus pontos fracos quando quiser.',
    resultPlus: 'Sessões ilimitadas com o Plus',
    seePlan: 'Ver meu plano',
    fairPlay:
      'O Coach usa suas lições e revisões. O Ranked não muda: pagar nunca dá vantagem nas partidas.',
  },
  it: {
    title: 'Coach',
    back: 'Indietro',
    loadError: 'Non siamo riusciti a caricare la tua diagnosi.',
    overline: 'IL TUO COACH POLYGO',
    badgeError: (n: number): string =>
      n === 1 ? '🎯 Il tuo errore · sbagliata 1 volta' : `🎯 Il tuo errore · sbagliata ${n} volte`,
    badgeCheck: (step: number): string => `📅 Verifica ${step} di 3 · se la indovini, avanza`,
    journeyTitle: 'IL TUO PERCORSO PER MIGLIORARE I TUOI ERRORI',
    stageToFix: 'Da migliorare',
    stageInCheck: 'In verifica',
    stageEliminated: 'Migliorati',
    eliminatedProgress: (done: number, total: number): string =>
      `${done} errori migliorati su ${total}`,
    checksDueNow: (n: number): string =>
      n === 1 ? '1 verifica ti aspetta oggi' : `${n} verifiche ti aspettano oggi`,
    nextCheckIn: (days: number, n: number): string =>
      `Prossima verifica ${days === 1 ? 'domani' : `tra ${days} giorni`}: ${n === 1 ? '1 parola' : `${n} parole`}`,
    bubbleWord: (name: string, word: string, times: number): string =>
      times >= 2
        ? `${name}, «${word}» ti è costata già ${times} volte. Oggi la affrontiamo per prima.`
        : `${name}, partiamo da «${word}»: oggi la sistemiamo.`,
    bubbleChecks: (name: string, n: number): string =>
      `${name}, hai ${n === 1 ? '1 errore' : `${n} errori`} in verifica. Se li indovini, vanno avanti.`,
    mixErrors: (n: number): string => (n === 1 ? '1 errore' : `${n} errori`),
    mixChecks: (n: number): string => (n === 1 ? '1 verifica' : `${n} verifiche`),
    mixBoost: (n: number): string => `${n} di rinforzo`,
    resultFixed: (n: number): string =>
      n === 1 ? 'Hai corretto 1 errore!' : `Hai corretto ${n} errori!`,
    resultNoFix: 'Sessione di rinforzo completata',
    resultPending: 'Ancora in allenamento',
    resultCheckTomorrow: 'Domani ti faccio la prima verifica di ciò che hai corretto.',
    resultEliminatedTotal: (n: number): string =>
      n === 1 ? '1 errore migliorato in totale' : `${n} errori migliorati in totale`,
    monthImproved: (n: number): string => `${n} questo mese`,
    resultMonth: (n: number): string =>
      n === 1 ? 'Questo mese hai migliorato 1 errore' : `Questo mese hai migliorato ${n} errori`,
    errorsNone: 'Nessun errore frequente!',
    errorsNoneBody: 'Quando sbagli una parola, compare qui per allenarla.',
    lockTitle: 'Sblocca il tuo Coach',
    lockBody:
      'Completa la tua prima unità: così il Coach conosce i tuoi errori e ti prepara un vero allenamento.',
    lockProgress: (unit: string, done: number, total: number) =>
      `${unit}: ${done} di ${total} lezioni`,
    bubbleLocked:
      'Prima voglio conoscerti. Completa un’unità e ti preparo un piano con i tuoi errori.',
    sessionErrors: 'Allenamento sugli errori',
    bubbleTraining: (errors: number, total: number) =>
      errors === 0
        ? `Ho preparato ${total} esercizi con le parole che ti costano di più.`
        : `Ho preparato ${total} esercizi: prima ${errors === 1 ? 'il tuo errore' : `i tuoi ${errors} errori`}, poi ciò che è ancora debole.`,
    bubbleFocus: (topics: string[]) =>
      topics.length === 1
        ? `${topics[0]} ti sta dando filo da torcere. Ho preparato una sessione per rinforzarlo.`
        : `${topics.slice(0, -1).join(', ')} e ${topics[topics.length - 1]} ti stanno dando filo da torcere. Ho preparato una sessione per rinforzarli.`,
    bubbleClean:
      'Nessun errore da allenare. Continua con lezioni e ripassi: ti avviso se qualcosa diventa difficile.',
    bubbleNew: (studied: number, needed: number) =>
      `Ti sto conoscendo: sei a ${studied} parole su ${needed}. Con un po’ più di pratica preparo il tuo piano.`,
    sessionFocus: 'La tua sessione personalizzata',
    unitN: (n: number) => `Unità ${n}`,
    sourceLessons: '📚 Lezioni',
    sourceRanked: '⚔️ Ranked',
    rankedOverline: 'I tuoi errori in Ranked',
    rankedFromBattle: (opponent: string) => `Ripasso della tua partita contro ${opponent}`,
    rankedFromMany: (n: number) =>
      n === 1 ? 'Hai confuso questa parola in Ranked' : 'Hai confuso queste parole in Ranked',
    rankedRivals: (names: string[], more: number) =>
      `Contro ${names.join(', ')}${more > 0 ? ` e altri ${more}` : ''}`,
    rankedMore: (n: number) => (n === 1 ? '+1 altro errore' : `+${n} altri errori`),
    rankedLocked: 'Testo bloccato',
    rankedCta: 'Allena i miei errori di Ranked',
    rankedCtaBattle: (opponent: string) => `Ripassa la mia partita contro ${opponent}`,
    rankedCtaSub: (n: number) =>
      n === 1 ? '1 errore e da dove viene' : `${n} errori e da dove vengono`,
    unlimited: 'Illimitato',
    freeLeft: (n: number) => `${n} gratis`,
    unlimitedA11y: 'Sessioni illimitate con PolyGo Plus',
    freeLeftA11y: (n: number, limit: number) => `Ti restano ${n} sessioni gratis su ${limit}`,
    headlineOk: (n: number) =>
      n === 1 ? 'Ho trovato 1 argomento da migliorare' : `Ho trovato ${n} argomenti da migliorare`,
    headlineGood: 'Stai andando alla grande!',
    headlineNew: 'Ti sto conoscendo',
    found: (topics: string[]) =>
      `${list(topics, 'e')} ${topics.length === 1 ? 'ti sta' : 'ti stanno'} dando filo da torcere. Ho preparato una sessione breve per rinforzar${topics.length === 1 ? 'lo' : 'li'}.`,
    allGoodBody:
      'Non ho trovato argomenti con errori ripetuti. Continua a esercitarti: se qualcosa inizia a diventare difficile, ti avviso.',
    newBody: (studied: number, needed: number) =>
      `Mi serve un po’ più di pratica da parte tua per consigliarti qualcosa di preciso: sei a ${studied} parole su ${needed}.`,
    goLearn: 'Continua a imparare',
    struggle: (n: number): string => (n === 1 ? 'parola difficile' : 'parole difficili'),
    studied: (n: number): string => (n === 1 ? 'parola studiata' : 'parole studiate'),
    toImprove: (n: number): string =>
      n === 1 ? 'argomento da migliorare' : 'argomenti da migliorare',
    plan: 'Il tuo piano di miglioramento',
    priority: (i: number): string =>
      i === 0 ? 'Priorità alta' : i === 1 ? 'Priorità media' : 'Da rinforzare',
    accuracy: (p: number) => `${p}% di risposte giuste`,
    struggling: (n: number) => (n === 1 ? '1 parola difficile' : `${n} parole difficili`),
    areaA11y: (i: number, title: string, accuracy: string, struggling: string, priority: string) =>
      `${i}. ${title}. ${accuracy}. ${struggling}. ${priority}.`,
    words: 'Parole che alleneremo',
    strengths: 'I tuoi punti di forza',
    session: 'La tua sessione personalizzata',
    minutes: (low: number, high: number) => (low === high ? `~${low} min` : `${low}–${high} min`),
    exercises: (n: number) => `${n} ${n === 1 ? 'esercizio' : 'esercizi'}`,
    focusOn: 'Concentrata sui tuoi errori reali',
    start: 'Inizia la mia sessione',
    startSubPlus: 'Sessioni illimitate con Plus',
    startSubTrial: (n: number, limit: number) =>
      n === 1
        ? `La tua ultima sessione gratis su ${limit}`
        : `Gratis · te ne restano ${n} su ${limit}`,
    trialNote: 'La sessione gratis viene scalata solo quando inizia.',
    lockedTitle: 'Il tuo piano è pronto',
    lockedBody: (limit: number) =>
      `Hai usato le tue ${limit} sessioni gratis. Con Plus alleni i tuoi punti deboli ogni giorno, senza limiti.`,
    unlock: 'Sblocca il Coach illimitato',
    unlockSub: 'In più: energia illimitata e senza pubblicità',
    progress: 'I tuoi progressi con il Coach',
    lastSession: 'Ultima sessione',
    delta: (d: number) =>
      d >= 0 ? `+${d} pt dalla tua prima sessione` : `${d} pt dalla tua prima sessione`,
    sessionsDone: (n: number) => (n === 1 ? '1 sessione completata' : `${n} sessioni completate`),
    notFinished: 'Non completata',
    trialTag: 'Gratis',
    resultGreat: 'Sessione brillante!',
    resultGood: 'Bei progressi!',
    resultTough: 'Ogni errore conta',
    resultBody: (p: number): string =>
      p >= 85
        ? `Risposte giuste al primo tentativo: ${p}%. Il tuo Coach ha già aggiornato il piano con questo risultato.`
        : p >= 60
          ? `Risposte giuste: ${p}%. Il tuo Coach sa già cosa rinforzare nella prossima sessione.`
          : `Risposte giuste: ${p}%. Quelle parole tornano nella prossima sessione finché non ti vengono.`,
    resultLeft: (n: number): string =>
      n === 1 ? 'Ti resta 1 sessione gratis' : `Ti restano ${n} sessioni gratis`,
    resultLast: 'Hai usato le tue sessioni gratis',
    resultLastBody:
      'Il tuo piano resta salvato. Con Plus continui ad allenare i tuoi punti deboli quando vuoi.',
    resultPlus: 'Sessioni illimitate con Plus',
    seePlan: 'Vedi il mio piano',
    fairPlay:
      'Il Coach usa le tue lezioni e i tuoi ripassi. Il Ranked non cambia: pagare non dà mai vantaggi nelle partite.',
  },
  fr: {
    title: 'Coach',
    back: 'Retour',
    loadError: 'Impossible de charger ton diagnostic.',
    overline: 'TON COACH POLYGO',
    badgeError: (n: number): string =>
      n === 1 ? '🎯 Ton erreur · ratée 1 fois' : `🎯 Ton erreur · ratée ${n} fois`,
    badgeCheck: (step: number): string => `📅 Contrôle ${step} sur 3 · réussis-la pour avancer`,
    journeyTitle: 'TON PARCOURS POUR AMÉLIORER TES ERREURS',
    stageToFix: 'À améliorer',
    stageInCheck: 'En contrôle',
    stageEliminated: 'Améliorées',
    eliminatedProgress: (done: number, total: number): string =>
      `${done} erreur${done > 1 ? 's' : ''} améliorée${done > 1 ? 's' : ''} sur ${total}`,
    checksDueNow: (n: number): string =>
      n === 1 ? '1 contrôle t’attend aujourd’hui' : `${n} contrôles t’attendent aujourd’hui`,
    nextCheckIn: (days: number, n: number): string =>
      `Prochain contrôle ${days === 1 ? 'demain' : `dans ${days} jours`} : ${n === 1 ? '1 mot' : `${n} mots`}`,
    bubbleWord: (name: string, word: string, times: number): string =>
      times >= 2
        ? `${name}, « ${word} » t’a déjà coûté ${times} fois. Aujourd’hui, on l’attaque en premier.`
        : `${name}, commençons par « ${word} » : aujourd’hui, on la maîtrise.`,
    bubbleChecks: (name: string, n: number): string =>
      `${name}, tu as ${n === 1 ? '1 erreur' : `${n} erreurs`} en contrôle. Si tu les réussis, elles avancent.`,
    mixErrors: (n: number): string => (n <= 1 ? `${n} erreur` : `${n} erreurs`),
    mixChecks: (n: number): string => (n <= 1 ? `${n} contrôle` : `${n} contrôles`),
    mixBoost: (n: number): string => `${n} de renfort`,
    resultFixed: (n: number): string =>
      n === 1 ? 'Tu as corrigé 1 erreur !' : `Tu as corrigé ${n} erreurs !`,
    resultNoFix: 'Séance de renfort terminée',
    resultPending: 'Encore à l’entraînement',
    resultCheckTomorrow: 'Demain, je te fais passer le premier contrôle de ce que tu as corrigé.',
    resultEliminatedTotal: (n: number): string =>
      n <= 1 ? `${n} erreur améliorée au total` : `${n} erreurs améliorées au total`,
    monthImproved: (n: number): string => `${n} ce mois-ci`,
    resultMonth: (n: number): string =>
      n <= 1 ? `Ce mois-ci, tu as amélioré ${n} erreur` : `Ce mois-ci, tu as amélioré ${n} erreurs`,
    errorsNone: 'Aucune erreur fréquente !',
    errorsNoneBody: 'Quand tu te trompes sur un mot, il apparaît ici pour l’entraîner.',
    lockTitle: 'Débloque ton Coach',
    lockBody:
      'Termine ta première unité : ton Coach connaîtra tes erreurs et te préparera un vrai entraînement.',
    lockProgress: (unit: string, done: number, total: number) =>
      `${unit} : ${done} sur ${total} leçons`,
    bubbleLocked:
      'D’abord, je veux te connaître. Termine une unité et je te prépare un plan avec tes erreurs.',
    sessionErrors: 'Entraînement sur les erreurs',
    bubbleTraining: (errors: number, total: number) =>
      errors === 0
        ? `J’ai préparé ${total} exercices avec les mots qui te posent le plus de problèmes.`
        : `J’ai préparé ${total} exercices : d’abord ${errors === 1 ? 'ton erreur' : `tes ${errors} erreurs`}, puis ce qui est encore fragile.`,
    bubbleFocus: (topics: string[]) =>
      topics.length === 1
        ? `Tu as du mal avec ${topics[0]}. J’ai préparé une session pour le renforcer.`
        : `Tu as du mal avec ${topics.slice(0, -1).join(', ')} et ${topics[topics.length - 1]}. J’ai préparé une session pour les renforcer.`,
    bubbleClean:
      'Aucune erreur à entraîner. Continue tes leçons et tes révisions : je te préviens si quelque chose coince.',
    bubbleNew: (studied: number, needed: number) =>
      `J’apprends à te connaître : tu en es à ${studied} mots sur ${needed}. Encore un peu de pratique et je te prépare ton plan.`,
    sessionFocus: 'Ta session personnalisée',
    unitN: (n: number) => `Unité ${n}`,
    sourceLessons: '📚 Leçons',
    sourceRanked: '⚔️ Ranked',
    rankedOverline: 'Tes erreurs de Ranked',
    rankedFromBattle: (opponent: string) => `Révision de ton match contre ${opponent}`,
    rankedFromMany: (n: number) =>
      n === 1 ? 'Tu as confondu ce mot en Ranked' : 'Tu as confondu ces mots en Ranked',
    rankedRivals: (names: string[], more: number) =>
      `Contre ${names.join(', ')}${more > 0 ? ` et ${more} autre${more > 1 ? 's' : ''}` : ''}`,
    rankedMore: (n: number) => (n === 1 ? '+1 autre erreur' : `+${n} autres erreurs`),
    rankedLocked: 'Texte bloqué',
    rankedCta: 'Travailler mes erreurs de Ranked',
    rankedCtaBattle: (opponent: string) => `Réviser mon match contre ${opponent}`,
    rankedCtaSub: (n: number) =>
      n === 1 ? '1 erreur et d’où elle vient' : `${n} erreurs et d’où elles viennent`,
    unlimited: 'Illimité',
    freeLeft: (n: number) => `${n} gratuites`,
    unlimitedA11y: 'Sessions illimitées avec PolyGo Plus',
    freeLeftA11y: (n: number, limit: number) => `Il te reste ${n} sessions gratuites sur ${limit}`,
    headlineOk: (n: number) =>
      n === 1 ? 'J’ai trouvé 1 thème à améliorer' : `J’ai trouvé ${n} thèmes à améliorer`,
    headlineGood: 'Un sans-faute !',
    headlineNew: 'J’apprends à te connaître',
    found: (topics: string[]) =>
      `Tu as du mal avec ${list(topics, 'et')}. J’ai préparé une petite session pour ${topics.length === 1 ? 'le' : 'les'} renforcer.`,
    allGoodBody:
      'Je n’ai pas trouvé de thèmes avec des erreurs répétées. Continue de pratiquer : si quelque chose devient difficile, je te préviens.',
    newBody: (studied: number, needed: number) =>
      `J’ai besoin d’un peu plus de pratique de ta part pour te conseiller quelque chose de précis : tu en es à ${studied} mots sur ${needed}.`,
    goLearn: 'Continuer à apprendre',
    struggle: (n: number): string => (n === 1 ? 'mot difficile' : 'mots difficiles'),
    studied: (n: number): string => (n === 1 ? 'mot étudié' : 'mots étudiés'),
    toImprove: (n: number): string => (n === 1 ? 'thème à améliorer' : 'thèmes à améliorer'),
    plan: 'Ton plan de progression',
    priority: (i: number): string =>
      i === 0 ? 'Priorité haute' : i === 1 ? 'Priorité moyenne' : 'À renforcer',
    accuracy: (p: number) => `${p} % de bonnes réponses`,
    struggling: (n: number) => (n === 1 ? '1 mot difficile' : `${n} mots difficiles`),
    areaA11y: (i: number, title: string, accuracy: string, struggling: string, priority: string) =>
      `${i}. ${title}. ${accuracy}. ${struggling}. ${priority}.`,
    words: 'Les mots qu’on va entraîner',
    strengths: 'Tes points forts',
    session: 'Ta session personnalisée',
    minutes: (low: number, high: number) => (low === high ? `~${low} min` : `${low}–${high} min`),
    exercises: (n: number) => `${n} ${n === 1 ? 'exercice' : 'exercices'}`,
    focusOn: 'Centrée sur tes vraies erreurs',
    start: 'Commencer ma session',
    startSubPlus: 'Sessions illimitées avec Plus',
    startSubTrial: (n: number, limit: number) =>
      n === 1
        ? `Ta dernière session gratuite sur ${limit}`
        : `Gratuit · il t’en reste ${n} sur ${limit}`,
    trialNote: 'La session gratuite n’est décomptée qu’au moment où elle commence.',
    lockedTitle: 'Ton plan est prêt',
    lockedBody: (limit: number) =>
      `Tu as utilisé tes ${limit} sessions gratuites. Avec Plus, tu entraînes tes points faibles tous les jours, sans limite.`,
    unlock: 'Débloquer le Coach illimité',
    unlockSub: 'En plus : énergie illimitée et sans pubs',
    progress: 'Tes progrès avec le Coach',
    lastSession: 'Dernière session',
    delta: (d: number) =>
      d >= 0 ? `+${d} pts depuis ta première session` : `${d} pts depuis ta première session`,
    sessionsDone: (n: number) => (n === 1 ? '1 session terminée' : `${n} sessions terminées`),
    notFinished: 'Pas terminée',
    trialTag: 'Gratuit',
    resultGreat: 'Session brillante !',
    resultGood: 'Beaux progrès !',
    resultTough: 'Chaque erreur compte',
    resultBody: (p: number): string =>
      p >= 85
        ? `${p} % de bonnes réponses du premier coup. Ton Coach a déjà mis à jour ton plan avec ce résultat.`
        : p >= 60
          ? `${p} % de bonnes réponses. Ton Coach sait déjà quoi renforcer à la prochaine session.`
          : `${p} % de bonnes réponses. Ces mots reviendront à ta prochaine session jusqu’à ce que tu les maîtrises.`,
    resultLeft: (n: number): string =>
      n === 1 ? 'Il te reste 1 session gratuite' : `Il te reste ${n} sessions gratuites`,
    resultLast: 'Tu as utilisé tes sessions gratuites',
    resultLastBody:
      'Ton plan reste enregistré. Avec Plus, tu continues d’entraîner tes points faibles quand tu veux.',
    resultPlus: 'Sessions illimitées avec Plus',
    seePlan: 'Voir mon plan',
    fairPlay:
      'Le Coach utilise tes leçons et tes révisions. Ranked ne change pas : payer ne donne jamais d’avantage en partie.',
  },
});
