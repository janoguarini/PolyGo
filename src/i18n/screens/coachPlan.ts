import { defineStrings } from '..';

/** El Coach nuevo: la semana, la sesión del día y sus finales (src/features/coach/plan). */
export const coachPlanStrings = defineStrings({
  es: {
    title: 'Coach',
    today: (day: number, min: number) => `Hoy, día ${day}, unos ${min} min`,
    day: (n: number) => `Día ${n}`,
    check: (topic: string) => `¿Se quedó? ${topic}`,
    checkOpen: '¿Se quedó lo que practicaste?',
    mistakes: 'Lo que falles esta semana',
    beforeAfter: 'Antes y ahora',
    open: 'Se decide con lo que falles',
    quiz: '6 preguntas para conocerte',
    whyQuiz: 'Con ellas encuentro qué te conviene practicar.',
    whyOpen: 'Practicas lo que ya viste, y lo que falles arma los próximos días.',
    whyLessons: (n: number) =>
      n === 1 ? 'Lo fallaste en una lección.' : `Lo fallaste ${n} veces en tus lecciones.`,
    whyRanked: (n: number, rival: string | null) =>
      `Lo fallaste ${n === 1 ? '1 vez' : `${n} veces`} en Ranked${rival ? `, la última contra ${rival}` : ''}.`,
    whyBoth: (n: number) => `Lo fallaste ${n} veces entre lecciones y Ranked.`,
    whyCheck: 'Ya lo practicaste. Vemos si todavía te sale.',
    whyMistakes: 'Tus errores más nuevos, para arreglarlos antes de que se queden.',
    whyBefore: 'Las frases que fallaste esta semana, otra vez.',
    start: 'Empezar',
    advance: (n: number) => `Adelantar el día ${n}`,
    free: (i: number, n: number) => `Gratis, ${i} de ${n}`,
    done: 'Listo por hoy',
    tomorrow: (topic: string) => `Mañana: ${topic}`,
    lockedWhy: 'Usaste tus días gratis. Tu plan te espera donde quedó.',
    lockedCta: 'Seguir con Plus',
    dayLocked: (n: number) => `Día ${n}, con Plus`,
    dayDone: (n: number) => `Día ${n}, hecho`,
    week: 'Tu semana',
    mastered: (n: number) => (n === 1 ? '1 error superado' : `${n} errores superados`),
    toTrain: (n: number) => (n === 1 ? 'Te queda 1 por entrenar' : `Te quedan ${n} por entrenar`),
    noneToTrain: 'No te queda ninguno por entrenar',
    progressSub: 'Un error queda superado cuando te sale en dos días distintos.',
    allErrors: 'Todos tus errores',
    freeReview: 'Repaso libre',
    freePractice: 'Práctica libre',
    freePracticeSub: 'Tu unidad actual',
    topicReview: 'Repaso por tema',
    topicReviewSub: 'Elige qué practicar',
    noLessons: 'Completa tu primera lección y tu Coach arma tu semana',
    noLessonsCta: 'Ir a mi primera lección',
    classicTitle: 'Tu sesión de hoy',
    classicBody: 'Practica lo que más te cuesta en este curso.',
    states: ['Por entrenar', 'Te salió', 'Superado'],
    where: 'Dónde lo fallaste',
    how: 'Cómo te va',
    noDays: 'Todavía no lo practicaste. Aquí vas a ver cada día.',
    youPut: 'Pusiste',
    itWas: 'Era',
    inLesson: (title: string | null) => (title ? `Lección «${title}»` : 'En una lección'),
    vs: (rival: string | null) => (rival ? `Ranked contra ${rival}` : 'En una Ranked'),
    lockedItem: (rival: string | null) =>
      rival ? `Un error de tu Ranked contra ${rival}` : 'Un error de tu Ranked',
    score: (right: number, total: number) => `${right} de ${total}`,
    errorsEmpty: 'Todavía no tienes errores guardados. Cuando falles algo, lo encuentras aquí.',
    trainErrors: 'Entrenar mis errores',
    goToday: 'Ir al día de hoy',
    introTitle: (n: number) => (n === 1 ? 'Miré tu error' : `Miré tus ${n} errores`),
    introFrom: (lessons: number, ranked: number) =>
      ranked === 0
        ? 'Salen de tus lecciones.'
        : lessons === 0
          ? 'Salen de tus Ranked.'
          : `${lessons} de tus lecciones y ${ranked} de Ranked.`,
    introTopics: (n: number) =>
      n === 0
        ? 'Armé tu semana para que los superes.'
        : n === 1
          ? 'Armé tu semana con el tema que más te cuesta.'
          : `Armé tu semana con los ${n} temas que más te cuestan.`,
    introCta: 'Ver mi semana',
    // De dónde salió cada ejercicio
    fromRanked: (rival: string | null) =>
      rival ? `De tu Ranked contra ${rival}` : 'De una Ranked',
    fromLesson: (given: string | null) =>
      given ? `En una lección pusiste «${given}»` : 'La fallaste en una lección',
    fromQuiz: (given: string) => `Recién pusiste «${given}»`,
    fromTopic: (topic: string) => `Para practicar: ${topic}`,
    fromWord: 'Una palabra que ya estudiaste',
    again: (days: number) =>
      days <= 1
        ? 'La arreglaste ayer. ¿Todavía te sale?'
        : `La arreglaste hace ${days} días. ¿Todavía te sale?`,
    againMissed: 'Se te escapó la última vez. ¿Ahora te sale?',
    nowYes: 'Ahora sí',
    // Final del día
    before: (given: string) => `Antes te quedabas en «${given}»`,
    beforeWord: (given: string) => `Antes elegiste «${given}»`,
    nowTitle: 'Hoy te salió',
    practiced: 'Práctica hecha',
    practicedBody: 'Lo que falló hoy vuelve en tu próxima sesión.',
    clean: 'No fallaste ninguna',
    cleanBody: (usesFree: boolean) =>
      `${usesFree ? 'Este día no gastó tus gratis. ' : ''}Lo que falles desde ahora arma tu semana.`,
    firstTry: (right: number, total: number) => `${right} de ${total} a la primera`,
    masteredTitle: 'Superado',
    storyRanked: (rival: string | null) =>
      rival ? `La fallaste contra ${rival}` : 'La fallaste en Ranked',
    storyLesson: 'La fallaste en una lección',
    storyCoach: 'La fallaste con tu Coach',
    storyThen: (days: number) => (days <= 1 ? 'Te salió ayer' : `Te salió hace ${days} días`),
    storyToday: 'Te salió otra vez hoy',
    total: 'errores superados',
    escaped: 'Todavía no se queda. Vuelve en tu próxima sesión.',
    finish: 'Listo',
    exitTitle: '¿Salir de la sesión?',
    exitBody: (usesFree: boolean) =>
      `Si vuelves hoy, sigue la misma sesión.${usesFree ? ' No gastas otra gratis.' : ''}`,
    stay: 'Seguir',
    leave: 'Salir',
    preparing: 'Preparando tu sesión…',
    startError: 'No pudimos preparar tu sesión. Revisa tu conexión.',
    // Final de la semana
    weekTitle: 'Mira cómo escribías hace una semana',
    toggleBefore: 'Antes',
    toggleNow: 'Ahora',
    weekNoPhrases: 'Esta semana practicaste esto con tu Coach',
    topicScore: (state: number, right: number, total: number) =>
      `${state === 2 ? 'Superado' : state === 1 ? 'Te salió' : 'Todavía te cuesta'}, ${right} de ${total}`,
    nextWeek: 'Ver mi próxima semana',
    plusA11y: 'Con PolyGo Plus',
  },
  en: {
    title: 'Coach',
    today: (day: number, min: number) => `Today, day ${day}, about ${min} min`,
    day: (n: number) => `Day ${n}`,
    check: (topic: string) => `Did it stick? ${topic}`,
    checkOpen: 'Did your practice stick?',
    mistakes: 'Whatever you miss this week',
    beforeAfter: 'Before and now',
    open: 'Decided by what you miss',
    quiz: '6 questions to get to know you',
    whyQuiz: 'They show me what’s worth practicing.',
    whyOpen: 'You practice what you’ve seen, and what you miss shapes the next days.',
    whyLessons: (n: number) =>
      n === 1 ? 'You missed it in a lesson.' : `You missed it ${n} times in your lessons.`,
    whyRanked: (n: number, rival: string | null) =>
      `You missed it ${n === 1 ? 'once' : `${n} times`} in Ranked${rival ? `, most recently against ${rival}` : ''}.`,
    whyBoth: (n: number) => `You missed it ${n} times across lessons and Ranked.`,
    whyCheck: 'You’ve practiced it. Let’s see if you still get it.',
    whyMistakes: 'Your newest mistakes, fixed before they stick.',
    whyBefore: 'The sentences you missed this week, once more.',
    start: 'Start',
    advance: (n: number) => `Do day ${n} early`,
    free: (i: number, n: number) => `Free, ${i} of ${n}`,
    done: 'Done for today',
    tomorrow: (topic: string) => `Tomorrow: ${topic}`,
    lockedWhy: 'You’ve used your free days. Your plan is waiting right where you left it.',
    lockedCta: 'Continue with Plus',
    dayLocked: (n: number) => `Day ${n}, with Plus`,
    dayDone: (n: number) => `Day ${n}, done`,
    week: 'Your week',
    mastered: (n: number) => (n === 1 ? '1 mistake beaten' : `${n} mistakes beaten`),
    toTrain: (n: number) => (n === 1 ? '1 left to train' : `${n} left to train`),
    noneToTrain: 'Nothing left to train',
    progressSub: 'A mistake is beaten when you get it right on two different days.',
    allErrors: 'All your mistakes',
    freeReview: 'Free review',
    freePractice: 'Free practice',
    freePracticeSub: 'Your current unit',
    topicReview: 'Review by topic',
    topicReviewSub: 'Pick what to practice',
    noLessons: 'Finish your first lesson and your Coach will build your week',
    noLessonsCta: 'Go to my first lesson',
    classicTitle: 'Today’s session',
    classicBody: 'Practice what you find hardest in this course.',
    states: ['To train', 'Got it once', 'Beaten'],
    where: 'Where you missed it',
    how: 'How it’s going',
    noDays: 'You haven’t practiced this yet. Each day will show up here.',
    youPut: 'You put',
    itWas: 'It was',
    inLesson: (title: string | null) => (title ? `Lesson “${title}”` : 'In a lesson'),
    vs: (rival: string | null) => (rival ? `Ranked against ${rival}` : 'In a Ranked match'),
    lockedItem: (rival: string | null) =>
      rival ? `A mistake from your Ranked against ${rival}` : 'A mistake from your Ranked',
    score: (right: number, total: number) => `${right} of ${total}`,
    errorsEmpty: 'No saved mistakes yet. When you miss something, you’ll find it here.',
    trainErrors: 'Train my mistakes',
    goToday: 'Go to today’s session',
    introTitle: (n: number) =>
      n === 1 ? 'I looked at your mistake' : `I looked at your ${n} mistakes`,
    introFrom: (lessons: number, ranked: number) =>
      ranked === 0
        ? 'They come from your lessons.'
        : lessons === 0
          ? 'They come from your Ranked matches.'
          : `${lessons} from your lessons and ${ranked} from Ranked.`,
    introTopics: (n: number) =>
      n === 0
        ? 'I built your week so you can beat them.'
        : n === 1
          ? 'I built your week around your hardest topic.'
          : `I built your week around your ${n} hardest topics.`,
    introCta: 'See my week',
    fromRanked: (rival: string | null) =>
      rival ? `From your Ranked against ${rival}` : 'From a Ranked match',
    fromLesson: (given: string | null) =>
      given ? `In a lesson you put “${given}”` : 'You missed this in a lesson',
    fromQuiz: (given: string) => `You just put “${given}”`,
    fromTopic: (topic: string) => `Practicing: ${topic}`,
    fromWord: 'A word you’ve already studied',
    again: (days: number) =>
      days <= 1
        ? 'You fixed this yesterday. Still got it?'
        : `You fixed this ${days} days ago. Still got it?`,
    againMissed: 'This one slipped last time. Got it now?',
    nowYes: 'Now you’ve got it',
    before: (given: string) => `You used to stop at “${given}”`,
    beforeWord: (given: string) => `Before, you picked “${given}”`,
    nowTitle: 'You got it today',
    practiced: 'Practice done',
    practicedBody: 'What you missed today comes back next session.',
    clean: 'You didn’t miss a single one',
    cleanBody: (usesFree: boolean) =>
      `${usesFree ? 'This day didn’t use a free session. ' : ''}What you miss from now on shapes your week.`,
    firstTry: (right: number, total: number) => `${right} of ${total} on the first try`,
    masteredTitle: 'Beaten',
    storyRanked: (rival: string | null) =>
      rival ? `You missed it against ${rival}` : 'You missed it in Ranked',
    storyLesson: 'You missed it in a lesson',
    storyCoach: 'You missed it with your Coach',
    storyThen: (days: number) =>
      days <= 1 ? 'You got it yesterday' : `You got it ${days} days ago`,
    storyToday: 'You got it again today',
    total: 'mistakes beaten',
    escaped: 'It hasn’t stuck yet. It’ll be back next session.',
    finish: 'Done',
    exitTitle: 'Leave the session?',
    exitBody: (usesFree: boolean) =>
      `Come back today and the same session continues.${usesFree ? ' It won’t use another free one.' : ''}`,
    stay: 'Stay',
    leave: 'Leave',
    preparing: 'Getting your session ready…',
    startError: 'We couldn’t get your session ready. Check your connection.',
    weekTitle: 'Look how you were writing a week ago',
    toggleBefore: 'Before',
    toggleNow: 'Now',
    weekNoPhrases: 'This week you practiced this with your Coach',
    topicScore: (state: number, right: number, total: number) =>
      `${state === 2 ? 'Beaten' : state === 1 ? 'Got it once' : 'Still tricky'}, ${right} of ${total}`,
    nextWeek: 'See my next week',
    plusA11y: 'With PolyGo Plus',
  },
  'pt-BR': {
    title: 'Coach',
    today: (day: number, min: number) => `Hoje, dia ${day}, uns ${min} min`,
    day: (n: number) => `Dia ${n}`,
    check: (topic: string) => `Fixou? ${topic}`,
    checkOpen: 'Fixou o que você praticou?',
    mistakes: 'O que você errar esta semana',
    beforeAfter: 'Antes e agora',
    open: 'Depende do que você errar',
    quiz: '6 perguntas para te conhecer',
    whyQuiz: 'Com elas eu descubro o que vale a pena praticar.',
    whyOpen: 'Você pratica o que já viu, e o que errar monta os próximos dias.',
    whyLessons: (n: number) =>
      n === 1 ? 'Você errou isso em uma lição.' : `Você errou isso ${n} vezes nas suas lições.`,
    whyRanked: (n: number, rival: string | null) =>
      `Você errou isso ${n === 1 ? '1 vez' : `${n} vezes`} na Ranked${rival ? `, a última contra ${rival}` : ''}.`,
    whyBoth: (n: number) => `Você errou isso ${n} vezes entre lições e Ranked.`,
    whyCheck: 'Você já praticou. Vamos ver se ainda acerta.',
    whyMistakes: 'Seus erros mais novos, para corrigir antes que fiquem.',
    whyBefore: 'As frases que você errou esta semana, de novo.',
    start: 'Começar',
    advance: (n: number) => `Adiantar o dia ${n}`,
    free: (i: number, n: number) => `Grátis, ${i} de ${n}`,
    done: 'Pronto por hoje',
    tomorrow: (topic: string) => `Amanhã: ${topic}`,
    lockedWhy: 'Você usou seus dias grátis. Seu plano te espera onde parou.',
    lockedCta: 'Continuar com o Plus',
    dayLocked: (n: number) => `Dia ${n}, com o Plus`,
    dayDone: (n: number) => `Dia ${n}, feito`,
    week: 'Sua semana',
    mastered: (n: number) => (n === 1 ? '1 erro superado' : `${n} erros superados`),
    toTrain: (n: number) => (n === 1 ? 'Falta 1 para treinar' : `Faltam ${n} para treinar`),
    noneToTrain: 'Não falta treinar nenhum',
    progressSub: 'Um erro fica superado quando você acerta em dois dias diferentes.',
    allErrors: 'Todos os seus erros',
    freeReview: 'Revisão livre',
    freePractice: 'Prática livre',
    freePracticeSub: 'Sua unidade atual',
    topicReview: 'Revisão por tema',
    topicReviewSub: 'Escolha o que praticar',
    noLessons: 'Conclua sua primeira lição e seu Coach monta sua semana',
    noLessonsCta: 'Ir para minha primeira lição',
    classicTitle: 'Sua sessão de hoje',
    classicBody: 'Pratique o que é mais difícil para você neste curso.',
    states: ['Para treinar', 'Você acertou', 'Superado'],
    where: 'Onde você errou',
    how: 'Como você está indo',
    noDays: 'Você ainda não praticou isso. Aqui vai aparecer cada dia.',
    youPut: 'Você colocou',
    itWas: 'Era',
    inLesson: (title: string | null) => (title ? `Lição “${title}”` : 'Em uma lição'),
    vs: (rival: string | null) => (rival ? `Ranked contra ${rival}` : 'Em uma Ranked'),
    lockedItem: (rival: string | null) =>
      rival ? `Um erro da sua Ranked contra ${rival}` : 'Um erro da sua Ranked',
    score: (right: number, total: number) => `${right} de ${total}`,
    errorsEmpty: 'Você ainda não tem erros salvos. Quando errar algo, vai encontrar aqui.',
    trainErrors: 'Treinar meus erros',
    goToday: 'Ir para o dia de hoje',
    introTitle: (n: number) => (n === 1 ? 'Olhei seu erro' : `Olhei seus ${n} erros`),
    introFrom: (lessons: number, ranked: number) =>
      ranked === 0
        ? 'Eles vêm das suas lições.'
        : lessons === 0
          ? 'Eles vêm das suas Ranked.'
          : `${lessons} das suas lições e ${ranked} da Ranked.`,
    introTopics: (n: number) =>
      n === 0
        ? 'Montei sua semana para você superar todos.'
        : n === 1
          ? 'Montei sua semana com o tema mais difícil para você.'
          : `Montei sua semana com os ${n} temas mais difíceis para você.`,
    introCta: 'Ver minha semana',
    fromRanked: (rival: string | null) =>
      rival ? `Da sua Ranked contra ${rival}` : 'De uma Ranked',
    fromLesson: (given: string | null) =>
      given ? `Em uma lição você colocou “${given}”` : 'Você errou esta em uma lição',
    fromQuiz: (given: string) => `Agora há pouco você colocou “${given}”`,
    fromTopic: (topic: string) => `Para praticar: ${topic}`,
    fromWord: 'Uma palavra que você já estudou',
    again: (days: number) =>
      days <= 1
        ? 'Você corrigiu esta ontem. Ainda acerta?'
        : `Você corrigiu esta há ${days} dias. Ainda acerta?`,
    againMissed: 'Esta escapou da última vez. E agora?',
    nowYes: 'Agora sim',
    before: (given: string) => `Antes você parava em “${given}”`,
    beforeWord: (given: string) => `Antes você escolheu “${given}”`,
    nowTitle: 'Hoje você acertou',
    practiced: 'Prática feita',
    practicedBody: 'O que você errou hoje volta na próxima sessão.',
    clean: 'Você não errou nenhuma',
    cleanBody: (usesFree: boolean) =>
      `${usesFree ? 'Este dia não gastou suas grátis. ' : ''}O que você errar daqui em diante monta sua semana.`,
    firstTry: (right: number, total: number) => `${right} de ${total} de primeira`,
    masteredTitle: 'Superado',
    storyRanked: (rival: string | null) =>
      rival ? `Você errou contra ${rival}` : 'Você errou na Ranked',
    storyLesson: 'Você errou em uma lição',
    storyCoach: 'Você errou com seu Coach',
    storyThen: (days: number) =>
      days <= 1 ? 'Você acertou ontem' : `Você acertou há ${days} dias`,
    storyToday: 'Você acertou de novo hoje',
    total: 'erros superados',
    escaped: 'Ainda não fixou. Volta na próxima sessão.',
    finish: 'Pronto',
    exitTitle: 'Sair da sessão?',
    exitBody: (usesFree: boolean) =>
      `Se você voltar hoje, a mesma sessão continua.${usesFree ? ' Não gasta outra grátis.' : ''}`,
    stay: 'Continuar',
    leave: 'Sair',
    preparing: 'Preparando sua sessão…',
    startError: 'Não conseguimos preparar sua sessão. Verifique sua conexão.',
    weekTitle: 'Veja como você escrevia há uma semana',
    toggleBefore: 'Antes',
    toggleNow: 'Agora',
    weekNoPhrases: 'Esta semana você praticou isto com seu Coach',
    topicScore: (state: number, right: number, total: number) =>
      `${state === 2 ? 'Superado' : state === 1 ? 'Você acertou' : 'Ainda é difícil'}, ${right} de ${total}`,
    nextWeek: 'Ver minha próxima semana',
    plusA11y: 'Com o PolyGo Plus',
  },
  it: {
    title: 'Coach',
    today: (day: number, min: number) => `Oggi, giorno ${day}, circa ${min} min`,
    day: (n: number) => `Giorno ${n}`,
    check: (topic: string) => `Ti è rimasto? ${topic}`,
    checkOpen: 'Ti è rimasto quello che hai praticato?',
    mistakes: 'Quello che sbagli questa settimana',
    beforeAfter: 'Prima e adesso',
    open: 'Dipende da quello che sbagli',
    quiz: '6 domande per conoscerti',
    whyQuiz: 'Così scopro cosa ti conviene praticare.',
    whyOpen: 'Pratichi quello che hai già visto, e quello che sbagli prepara i prossimi giorni.',
    whyLessons: (n: number) =>
      n === 1 ? 'L’hai sbagliato in una lezione.' : `L’hai sbagliato ${n} volte nelle tue lezioni.`,
    whyRanked: (n: number, rival: string | null) =>
      `L’hai sbagliato ${n === 1 ? '1 volta' : `${n} volte`} in Ranked${rival ? `, l’ultima contro ${rival}` : ''}.`,
    whyBoth: (n: number) => `L’hai sbagliato ${n} volte tra lezioni e Ranked.`,
    whyCheck: 'L’hai già praticato. Vediamo se ti riesce ancora.',
    whyMistakes: 'I tuoi errori più recenti, da correggere prima che restino.',
    whyBefore: 'Le frasi che hai sbagliato questa settimana, di nuovo.',
    start: 'Inizia',
    advance: (n: number) => `Anticipa il giorno ${n}`,
    free: (i: number, n: number) => `Gratis, ${i} di ${n}`,
    done: 'Fatto per oggi',
    tomorrow: (topic: string) => `Domani: ${topic}`,
    lockedWhy: 'Hai usato i tuoi giorni gratis. Il tuo piano ti aspetta dove l’hai lasciato.',
    lockedCta: 'Continua con Plus',
    dayLocked: (n: number) => `Giorno ${n}, con Plus`,
    dayDone: (n: number) => `Giorno ${n}, fatto`,
    week: 'La tua settimana',
    mastered: (n: number) => (n === 1 ? '1 errore superato' : `${n} errori superati`),
    toTrain: (n: number) =>
      n === 1 ? 'Te ne resta 1 da allenare' : `Te ne restano ${n} da allenare`,
    noneToTrain: 'Non te ne resta nessuno da allenare',
    progressSub: 'Un errore è superato quando ti riesce in due giorni diversi.',
    allErrors: 'Tutti i tuoi errori',
    freeReview: 'Ripasso libero',
    freePractice: 'Pratica libera',
    freePracticeSub: 'La tua unità attuale',
    topicReview: 'Ripasso per argomento',
    topicReviewSub: 'Scegli cosa praticare',
    noLessons: 'Completa la tua prima lezione e il tuo Coach prepara la tua settimana',
    noLessonsCta: 'Vai alla mia prima lezione',
    classicTitle: 'La tua sessione di oggi',
    classicBody: 'Pratica quello che ti riesce più difficile in questo corso.',
    states: ['Da allenare', 'Ti è riuscito', 'Superato'],
    where: 'Dove l’hai sbagliato',
    how: 'Come stai andando',
    noDays: 'Non l’hai ancora praticato. Qui vedrai ogni giorno.',
    youPut: 'Hai messo',
    itWas: 'Era',
    inLesson: (title: string | null) => (title ? `Lezione «${title}»` : 'In una lezione'),
    vs: (rival: string | null) => (rival ? `Ranked contro ${rival}` : 'In una Ranked'),
    lockedItem: (rival: string | null) =>
      rival ? `Un errore della tua Ranked contro ${rival}` : 'Un errore della tua Ranked',
    score: (right: number, total: number) => `${right} su ${total}`,
    errorsEmpty: 'Non hai ancora errori salvati. Quando sbagli qualcosa, lo trovi qui.',
    trainErrors: 'Allena i miei errori',
    goToday: 'Vai al giorno di oggi',
    introTitle: (n: number) =>
      n === 1 ? 'Ho guardato il tuo errore' : `Ho guardato i tuoi ${n} errori`,
    introFrom: (lessons: number, ranked: number) =>
      ranked === 0
        ? 'Vengono dalle tue lezioni.'
        : lessons === 0
          ? 'Vengono dalle tue Ranked.'
          : `${lessons} dalle tue lezioni e ${ranked} da Ranked.`,
    introTopics: (n: number) =>
      n === 0
        ? 'Ho preparato la tua settimana per superarli.'
        : n === 1
          ? 'Ho preparato la tua settimana sull’argomento più difficile per te.'
          : `Ho preparato la tua settimana con i ${n} argomenti più difficili per te.`,
    introCta: 'Vedi la mia settimana',
    fromRanked: (rival: string | null) =>
      rival ? `Dalla tua Ranked contro ${rival}` : 'Da una Ranked',
    fromLesson: (given: string | null) =>
      given ? `In una lezione hai messo «${given}»` : 'L’hai sbagliata in una lezione',
    fromQuiz: (given: string) => `Poco fa hai messo «${given}»`,
    fromTopic: (topic: string) => `Per praticare: ${topic}`,
    fromWord: 'Una parola che hai già studiato',
    again: (days: number) =>
      days <= 1
        ? 'L’hai corretta ieri. Ti riesce ancora?'
        : `L’hai corretta ${days} giorni fa. Ti riesce ancora?`,
    againMissed: 'L’ultima volta ti è sfuggita. E adesso?',
    nowYes: 'Adesso sì',
    before: (given: string) => `Prima ti fermavi a «${given}»`,
    beforeWord: (given: string) => `Prima avevi scelto «${given}»`,
    nowTitle: 'Oggi ti è riuscita',
    practiced: 'Pratica fatta',
    practicedBody: 'Quello che hai sbagliato oggi torna nella prossima sessione.',
    clean: 'Non ne hai sbagliata nessuna',
    cleanBody: (usesFree: boolean) =>
      `${usesFree ? 'Questo giorno non ha usato le tue gratis. ' : ''}Quello che sbagli da ora prepara la tua settimana.`,
    firstTry: (right: number, total: number) => `${right} su ${total} al primo colpo`,
    masteredTitle: 'Superato',
    storyRanked: (rival: string | null) =>
      rival ? `L’hai sbagliata contro ${rival}` : 'L’hai sbagliata in Ranked',
    storyLesson: 'L’hai sbagliata in una lezione',
    storyCoach: 'L’hai sbagliata con il tuo Coach',
    storyThen: (days: number) =>
      days <= 1 ? 'Ti è riuscita ieri' : `Ti è riuscita ${days} giorni fa`,
    storyToday: 'Ti è riuscita di nuovo oggi',
    total: 'errori superati',
    escaped: 'Non ti è ancora rimasta. Torna nella prossima sessione.',
    finish: 'Fatto',
    exitTitle: 'Uscire dalla sessione?',
    exitBody: (usesFree: boolean) =>
      `Se torni oggi, continua la stessa sessione.${usesFree ? ' Non ne usi un’altra gratis.' : ''}`,
    stay: 'Continua',
    leave: 'Esci',
    preparing: 'Preparo la tua sessione…',
    startError: 'Non siamo riusciti a preparare la tua sessione. Controlla la connessione.',
    weekTitle: 'Guarda come scrivevi una settimana fa',
    toggleBefore: 'Prima',
    toggleNow: 'Adesso',
    weekNoPhrases: 'Questa settimana hai praticato questo con il tuo Coach',
    topicScore: (state: number, right: number, total: number) =>
      `${state === 2 ? 'Superato' : state === 1 ? 'Ti è riuscito' : 'Ancora difficile'}, ${right} su ${total}`,
    nextWeek: 'Vedi la mia prossima settimana',
    plusA11y: 'Con PolyGo Plus',
  },
  fr: {
    title: 'Coach',
    today: (day: number, min: number) => `Aujourd’hui, jour ${day}, environ ${min} min`,
    day: (n: number) => `Jour ${n}`,
    check: (topic: string) => `C’est resté ? ${topic}`,
    checkOpen: 'Ce que tu as pratiqué est resté ?',
    mistakes: 'Ce que tu rates cette semaine',
    beforeAfter: 'Avant et maintenant',
    open: 'Ça dépend de ce que tu rates',
    quiz: '6 questions pour te connaître',
    whyQuiz: 'Elles me montrent ce qu’il te faut pratiquer.',
    whyOpen: 'Tu pratiques ce que tu as déjà vu, et ce que tu rates prépare les prochains jours.',
    whyLessons: (n: number) =>
      n === 1 ? 'Tu l’as raté dans une leçon.' : `Tu l’as raté ${n} fois dans tes leçons.`,
    whyRanked: (n: number, rival: string | null) =>
      `Tu l’as raté ${n} fois en Ranked${rival ? `, la dernière contre ${rival}` : ''}.`,
    whyBoth: (n: number) => `Tu l’as raté ${n} fois entre les leçons et Ranked.`,
    whyCheck: 'Tu l’as déjà pratiqué. Voyons si tu y arrives encore.',
    whyMistakes: 'Tes erreurs les plus récentes, à corriger avant qu’elles restent.',
    whyBefore: 'Les phrases que tu as ratées cette semaine, encore une fois.',
    start: 'Commencer',
    advance: (n: number) => `Avancer le jour ${n}`,
    free: (i: number, n: number) => `Gratuit, ${i} sur ${n}`,
    done: 'C’est fait pour aujourd’hui',
    tomorrow: (topic: string) => `Demain : ${topic}`,
    lockedWhy: 'Tu as utilisé tes jours gratuits. Ton plan t’attend là où tu l’as laissé.',
    lockedCta: 'Continuer avec Plus',
    dayLocked: (n: number) => `Jour ${n}, avec Plus`,
    dayDone: (n: number) => `Jour ${n}, fait`,
    week: 'Ta semaine',
    mastered: (n: number) => (n === 1 ? '1 erreur surmontée' : `${n} erreurs surmontées`),
    toTrain: (n: number) =>
      n === 1 ? 'Il t’en reste 1 à travailler' : `Il t’en reste ${n} à travailler`,
    noneToTrain: 'Il ne t’en reste aucune à travailler',
    progressSub: 'Une erreur est surmontée quand tu réussis deux jours différents.',
    allErrors: 'Toutes tes erreurs',
    freeReview: 'Révision libre',
    freePractice: 'Pratique libre',
    freePracticeSub: 'Ton unité actuelle',
    topicReview: 'Révision par thème',
    topicReviewSub: 'Choisis quoi pratiquer',
    noLessons: 'Termine ta première leçon et ton Coach prépare ta semaine',
    noLessonsCta: 'Aller à ma première leçon',
    classicTitle: 'Ta séance du jour',
    classicBody: 'Pratique ce qui te coûte le plus dans ce cours.',
    states: ['À travailler', 'Tu as réussi', 'Surmonté'],
    where: 'Où tu l’as raté',
    how: 'Comment ça se passe',
    noDays: 'Tu ne l’as pas encore pratiqué. Chaque jour s’affichera ici.',
    youPut: 'Tu as mis',
    itWas: 'C’était',
    inLesson: (title: string | null) => (title ? `Leçon « ${title} »` : 'Dans une leçon'),
    vs: (rival: string | null) => (rival ? `Ranked contre ${rival}` : 'Dans une Ranked'),
    lockedItem: (rival: string | null) =>
      rival ? `Une erreur de ta Ranked contre ${rival}` : 'Une erreur de ta Ranked',
    score: (right: number, total: number) => `${right} sur ${total}`,
    errorsEmpty:
      'Tu n’as pas encore d’erreurs enregistrées. Quand tu rates quelque chose, tu le retrouves ici.',
    trainErrors: 'Travailler mes erreurs',
    goToday: 'Aller à la séance du jour',
    introTitle: (n: number) =>
      n === 1 ? 'J’ai regardé ton erreur' : `J’ai regardé tes ${n} erreurs`,
    introFrom: (lessons: number, ranked: number) =>
      ranked === 0
        ? 'Elles viennent de tes leçons.'
        : lessons === 0
          ? 'Elles viennent de tes Ranked.'
          : `${lessons} de tes leçons et ${ranked} de Ranked.`,
    introTopics: (n: number) =>
      n === 0
        ? 'J’ai préparé ta semaine pour que tu les surmontes.'
        : n === 1
          ? 'J’ai préparé ta semaine autour du thème le plus difficile pour toi.'
          : `J’ai préparé ta semaine avec les ${n} thèmes les plus difficiles pour toi.`,
    introCta: 'Voir ma semaine',
    fromRanked: (rival: string | null) => (rival ? `De ta Ranked contre ${rival}` : 'D’une Ranked'),
    fromLesson: (given: string | null) =>
      given ? `Dans une leçon tu as mis « ${given} »` : 'Tu l’as ratée dans une leçon',
    fromQuiz: (given: string) => `Tu viens de mettre « ${given} »`,
    fromTopic: (topic: string) => `Pour pratiquer : ${topic}`,
    fromWord: 'Un mot que tu as déjà étudié',
    again: (days: number) =>
      days <= 1
        ? 'Tu l’as corrigée hier. Tu y arrives encore ?'
        : `Tu l’as corrigée il y a ${days} jours. Tu y arrives encore ?`,
    againMissed: 'Elle t’a échappé la dernière fois. Et maintenant ?',
    nowYes: 'Cette fois, oui',
    before: (given: string) => `Avant, tu t’arrêtais à « ${given} »`,
    beforeWord: (given: string) => `Avant, tu avais choisi « ${given} »`,
    nowTitle: 'Aujourd’hui, tu as réussi',
    practiced: 'Séance terminée',
    practicedBody: 'Ce que tu as raté aujourd’hui revient à la prochaine séance.',
    clean: 'Tu n’en as raté aucune',
    cleanBody: (usesFree: boolean) =>
      `${usesFree ? 'Ce jour n’a pas utilisé tes séances gratuites. ' : ''}Ce que tu rates à partir de maintenant prépare ta semaine.`,
    firstTry: (right: number, total: number) => `${right} sur ${total} du premier coup`,
    masteredTitle: 'Surmonté',
    storyRanked: (rival: string | null) =>
      rival ? `Tu l’as ratée contre ${rival}` : 'Tu l’as ratée en Ranked',
    storyLesson: 'Tu l’as ratée dans une leçon',
    storyCoach: 'Tu l’as ratée avec ton Coach',
    storyThen: (days: number) =>
      days <= 1 ? 'Tu as réussi hier' : `Tu as réussi il y a ${days} jours`,
    storyToday: 'Tu as encore réussi aujourd’hui',
    total: 'erreurs surmontées',
    escaped: 'Ce n’est pas encore acquis. Elle revient à la prochaine séance.',
    finish: 'Terminé',
    exitTitle: 'Quitter la séance ?',
    exitBody: (usesFree: boolean) =>
      `Si tu reviens aujourd’hui, la même séance continue.${usesFree ? ' Tu n’en utilises pas une autre gratuite.' : ''}`,
    stay: 'Continuer',
    leave: 'Quitter',
    preparing: 'Je prépare ta séance…',
    startError: 'Nous n’avons pas pu préparer ta séance. Vérifie ta connexion.',
    weekTitle: 'Regarde comment tu écrivais il y a une semaine',
    toggleBefore: 'Avant',
    toggleNow: 'Maintenant',
    weekNoPhrases: 'Cette semaine, tu as pratiqué ceci avec ton Coach',
    topicScore: (state: number, right: number, total: number) =>
      `${state === 2 ? 'Surmonté' : state === 1 ? 'Tu as réussi' : 'Encore difficile'}, ${right} sur ${total}`,
    nextWeek: 'Voir ma prochaine semaine',
    plusA11y: 'Avec PolyGo Plus',
  },
});
