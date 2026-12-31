import { defineStrings } from '..';

/** Lo que trae un cofre. «unknown»: un premio que esta versión de la app todavía no conoce. */
export type PrizeKind = 'frame' | 'background' | 'skin' | 'unknown';

/** La semana del Coach: el camino, el cofre y el informe (src/features/coach/plan/WeekPath, WeekEnd, WeekFinal). */
export const coachWeekStrings = defineStrings({
  es: {
    plusToday: 'Seguir hoy con Plus',
    more: 'Seguir entrenando',
    extra: 'Sesión extra',
    allDone: 'Ya repasaste bastante por hoy',
    allDoneBody: 'Con una lección nueva sigues avanzando, y el Coach mira lo que se te escape.',
    nextLesson: 'Sigue con tu próxima lección',
    done: 'Hecho',
    today: 'Hoy',
    tomorrow: 'Mañana',
    fromDay: (n: number) => `Desde el día ${n}, con Plus`,
    chestDay: 'Día 7: tu cofre',
    chestFrame: 'Tu informe y un marco que solo sale aquí',
    chestPolys: (n: number) => `Tu informe y ${n} Polys`,
    pendingTitle: 'Tienes un cofre sin abrir',
    pendingBody: (week: number) => `Es el de tu semana ${week}. Te espera aquí.`,
    pendingCta: 'Abrir mi cofre',
    finished: 'Terminaste tu semana',
    tap: 'Toca el cofre',
    open: 'Abrir el cofre',
    saving: 'Guardando tu día…',
    error: 'No pudimos abrir tu cofre. Sigue guardado: puedes abrirlo ahora o más tarde.',
    waits: 'Tu cofre se abre cuando vuelva internet. Te espera en la pestaña Coach.',

    /** El próximo cofre, en el camino de la semana. */
    chestBrings: (kind: PrizeKind) =>
      ({
        frame: 'Tu informe y un marco que solo sale aquí',
        background: 'Tu informe y un fondo que solo sale aquí',
        skin: 'Tu informe y un personaje que solo sale aquí',
        unknown: 'Tu informe y un premio exclusivo',
      })[kind],
    /** Hay uno de antes sin abrir: ese se lleva el premio que sigue. */
    chestAfter: 'Tu informe y otro cofre',
    finishedWeek: (n: number) => `Terminaste tu semana ${n}`,
    brings: (kind: PrizeKind, polys: number) =>
      `${{ frame: 'Trae un marco que solo sale aquí', background: 'Trae un fondo que solo sale aquí', skin: 'Trae un personaje que solo sale aquí', unknown: 'Trae un premio exclusivo' }[kind]} y ${polys} Polys`,
    bringsPolys: (n: number) => `Trae ${n} Polys`,
    /** Un cofre de sólo Polys, y en cuántas semanas llega el exclusivo. */
    soon: (weeks: number, kind: PrizeKind) => {
      const prize = {
        frame: 'un marco exclusivo',
        background: 'un fondo exclusivo',
        skin: 'un personaje exclusivo',
        unknown: 'un premio exclusivo',
      }[kind];
      return weeks === 1 ? `El próximo trae ${prize}` : `En ${weeks} semanas, ${prize}`;
    },
    month: 'Tu mes con el Coach',
    weekNumber: (n: number) => `Semana ${n}`,
    opened: 'Abierto',
    current: 'El de ahora',
    kind: { frame: 'Marco', background: 'Fondo', skin: 'Poly', unknown: 'Premio' } as Record<
      PrizeKind,
      string
    >,
    prizeTitle: (kind: Exclude<PrizeKind, 'unknown'>, name: string) =>
      ({ frame: `Marco ${name}`, background: `Fondo ${name}`, skin: `Poly ${name}` })[kind],
    exclusive: 'Exclusivo del Coach',
    /** De quién es, por número de cofre. */
    prizeBody: (n: number) => {
      if (n === 1)
        return 'No está en la tienda. Solo lo tiene quien termina su semana con el Coach.';
      if (n === 4)
        return 'No está en la tienda. Es de quienes completan su primer mes con el Coach.';
      const m = n / 4;
      return Number.isInteger(m)
        ? `No está en la tienda. Es de quienes completan ${['dos', 'tres', 'cuatro', 'cinco', 'seis'][m - 2] ?? m} meses con el Coach.`
        : `No está en la tienda. Es de quienes completan ${n} semanas con el Coach.`;
    },
    unknown: 'Un premio exclusivo',
    unknownBody: 'Ya es tuyo. Actualiza la app para verlo.',
    use: 'Usarlo ahora',
    used: 'Ya lo tienes puesto',
    useError: 'No pudimos ponértelo. El premio ya es tuyo: puedes intentarlo otra vez.',
    polys: (n: number) => `+${n} Polys`,
    polysBody: (week: number) => `Por terminar tu semana ${week}.`,
    report: 'Ver mi informe',
    tag: (language: string, week: number) => `${language}, semana ${week}`,
    beaten: (n: number): string =>
      n === 1 ? 'error superado esta semana' : 'errores superados esta semana',
    noneBeaten: 'Esta semana todavía no superaste ninguno',
    wereLeft: (were: number, left: number) =>
      `Eran ${were}, ${left === 1 ? 'queda' : 'quedan'} ${left}`,
    same: 'Todavía te cuesta. Lo seguimos practicando.',
    next: (n: number) =>
      n === 0
        ? 'No te queda ninguno por entrenar. Sumo lo que falles en tus lecciones y Rankeds.'
        : `${n === 1 ? 'Seguimos con el que queda' : `Seguimos con los ${n} que quedan`}, y sumo lo que falles en tus lecciones y Rankeds.`,
  },
  en: {
    plusToday: 'Keep going today with Plus',
    more: 'Keep training',
    extra: 'Extra session',
    allDone: 'You’ve reviewed plenty for today',
    allDoneBody:
      'A new lesson keeps you moving, and your Coach will watch for anything that gets away.',
    nextLesson: 'Continue with your next lesson',
    done: 'Done',
    today: 'Today',
    tomorrow: 'Tomorrow',
    fromDay: (n: number) => `From day ${n}, with Plus`,
    chestDay: 'Day 7: your chest',
    chestFrame: 'Your report and a frame you can only get here',
    chestPolys: (n: number) => `Your report and ${n} Polys`,
    pendingTitle: 'You have an unopened chest',
    pendingBody: (week: number) => `It’s from your week ${week}. It’s waiting for you here.`,
    pendingCta: 'Open my chest',
    finished: 'You finished your week',
    tap: 'Tap the chest',
    open: 'Open the chest',
    saving: 'Saving your day…',
    error: 'We couldn’t open your chest. It’s safe: you can open it now or later.',
    waits: 'Your chest opens once you’re back online. It’s waiting in the Coach tab.',

    /** El próximo cofre, en el camino de la semana. */
    chestBrings: (kind: PrizeKind) =>
      ({
        frame: 'Your report and a frame you can only get here',
        background: 'Your report and a background you can only get here',
        skin: 'Your report and a character you can only get here',
        unknown: 'Your report and an exclusive prize',
      })[kind],
    /** Hay uno de antes sin abrir: ese se lleva el premio que sigue. */
    chestAfter: 'Your report and another chest',
    finishedWeek: (n: number) => `You finished your week ${n}`,
    brings: (kind: PrizeKind, polys: number) =>
      `${{ frame: 'It has a frame you can only get here', background: 'It has a background you can only get here', skin: 'It has a character you can only get here', unknown: 'It has an exclusive prize' }[kind]} and ${polys} Polys`,
    bringsPolys: (n: number) => `It has ${n} Polys`,
    /** Un cofre de sólo Polys, y en cuántas semanas llega el exclusivo. */
    soon: (weeks: number, kind: PrizeKind) => {
      const prize = {
        frame: 'an exclusive frame',
        background: 'an exclusive background',
        skin: 'an exclusive character',
        unknown: 'an exclusive prize',
      }[kind];
      return weeks === 1 ? `The next one has ${prize}` : `In ${weeks} weeks, ${prize}`;
    },
    month: 'Your month with the Coach',
    weekNumber: (n: number) => `Week ${n}`,
    opened: 'Opened',
    current: 'This one',
    kind: { frame: 'Frame', background: 'Background', skin: 'Poly', unknown: 'Prize' } as Record<
      PrizeKind,
      string
    >,
    prizeTitle: (kind: Exclude<PrizeKind, 'unknown'>, name: string) =>
      ({ frame: `${name} frame`, background: `${name} background`, skin: `${name} Poly` })[kind],
    exclusive: 'Coach exclusive',
    /** De quién es, por número de cofre. */
    prizeBody: (n: number) => {
      if (n === 1)
        return 'It’s not in the shop. Only people who finish their week with the Coach have it.';
      if (n === 4)
        return 'It’s not in the shop. It’s for people who complete their first month with the Coach.';
      const m = n / 4;
      return Number.isInteger(m)
        ? `It’s not in the shop. It’s for people who complete ${['two', 'three', 'four', 'five', 'six'][m - 2] ?? m} months with the Coach.`
        : `It’s not in the shop. It’s for people who complete ${n} weeks with the Coach.`;
    },
    unknown: 'An exclusive prize',
    unknownBody: 'It’s already yours. Update the app to see it.',
    use: 'Use it now',
    used: 'You’re using it',
    useError: 'We couldn’t put it on. The prize is already yours: you can try again.',
    polys: (n: number) => `+${n} Polys`,
    polysBody: (week: number) => `For finishing your week ${week}.`,
    report: 'See my report',
    tag: (language: string, week: number) => `${language}, week ${week}`,
    beaten: (n: number) => (n === 1 ? 'mistake beaten this week' : 'mistakes beaten this week'),
    noneBeaten: 'You haven’t beaten any this week yet',
    wereLeft: (were: number, left: number) => `${were} before, ${left} left`,
    same: 'Still tricky. We’ll keep practicing it.',
    next: (n: number) =>
      n === 0
        ? 'You have none left to train. I’ll add whatever you miss in your lessons and Ranked.'
        : `We keep going with the ${n === 1 ? 'one' : n} you have left, and I’ll add whatever you miss in your lessons and Ranked.`,
  },
  'pt-BR': {
    plusToday: 'Continuar hoje com o Plus',
    more: 'Continuar treinando',
    extra: 'Sessão extra',
    allDone: 'Você já revisou bastante por hoje',
    allDoneBody: 'Com uma lição nova você continua avançando, e o Coach observa o que escapar.',
    nextLesson: 'Continue com sua próxima lição',
    done: 'Feito',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    fromDay: (n: number) => `A partir do dia ${n}, com o Plus`,
    chestDay: 'Dia 7: seu baú',
    chestFrame: 'Seu relatório e uma moldura que só sai aqui',
    chestPolys: (n: number) => `Seu relatório e ${n} Polys`,
    pendingTitle: 'Você tem um baú sem abrir',
    pendingBody: (week: number) => `É o da sua semana ${week}. Ele te espera aqui.`,
    pendingCta: 'Abrir meu baú',
    finished: 'Você terminou sua semana',
    tap: 'Toque no baú',
    open: 'Abrir o baú',
    saving: 'Salvando seu dia…',
    error: 'Não conseguimos abrir seu baú. Ele continua guardado: abra agora ou mais tarde.',
    waits: 'Seu baú abre quando a internet voltar. Ele te espera na aba Coach.',

    /** El próximo cofre, en el camino de la semana. */
    chestBrings: (kind: PrizeKind) =>
      ({
        frame: 'Seu relatório e uma moldura que só sai aqui',
        background: 'Seu relatório e um fundo que só sai aqui',
        skin: 'Seu relatório e um personagem que só sai aqui',
        unknown: 'Seu relatório e um prêmio exclusivo',
      })[kind],
    /** Hay uno de antes sin abrir: ese se lleva el premio que sigue. */
    chestAfter: 'Seu relatório e outro baú',
    finishedWeek: (n: number) => `Você terminou sua semana ${n}`,
    brings: (kind: PrizeKind, polys: number) =>
      `${{ frame: 'Traz uma moldura que só sai aqui', background: 'Traz um fundo que só sai aqui', skin: 'Traz um personagem que só sai aqui', unknown: 'Traz um prêmio exclusivo' }[kind]} e ${polys} Polys`,
    bringsPolys: (n: number) => `Traz ${n} Polys`,
    /** Un cofre de sólo Polys, y en cuántas semanas llega el exclusivo. */
    soon: (weeks: number, kind: PrizeKind) => {
      const prize = {
        frame: 'uma moldura exclusiva',
        background: 'um fundo exclusivo',
        skin: 'um personagem exclusivo',
        unknown: 'um prêmio exclusivo',
      }[kind];
      return weeks === 1 ? `O próximo traz ${prize}` : `Em ${weeks} semanas, ${prize}`;
    },
    month: 'Seu mês com o Coach',
    weekNumber: (n: number) => `Semana ${n}`,
    opened: 'Aberto',
    current: 'O de agora',
    kind: { frame: 'Moldura', background: 'Fundo', skin: 'Poly', unknown: 'Prêmio' } as Record<
      PrizeKind,
      string
    >,
    prizeTitle: (kind: Exclude<PrizeKind, 'unknown'>, name: string) =>
      ({ frame: `Moldura ${name}`, background: `Fundo ${name}`, skin: `Poly ${name}` })[kind],
    exclusive: 'Exclusivo do Coach',
    /** De quién es, por número de cofre. */
    prizeBody: (n: number) => {
      if (n === 1) return 'Não está na loja. Só tem quem termina sua semana com o Coach.';
      if (n === 4) return 'Não está na loja. É de quem completa seu primeiro mês com o Coach.';
      const m = n / 4;
      return Number.isInteger(m)
        ? `Não está na loja. É de quem completa ${['dois', 'três', 'quatro', 'cinco', 'seis'][m - 2] ?? m} meses com o Coach.`
        : `Não está na loja. É de quem completa ${n} semanas com o Coach.`;
    },
    unknown: 'Um prêmio exclusivo',
    unknownBody: 'Já é seu. Atualize o app para ver.',
    use: 'Usar agora',
    used: 'Você já está usando',
    useError: 'Não conseguimos colocar. O prêmio já é seu: você pode tentar de novo.',
    polys: (n: number) => `+${n} Polys`,
    polysBody: (week: number) => `Por terminar sua semana ${week}.`,
    report: 'Ver meu relatório',
    tag: (language: string, week: number) => `${language}, semana ${week}`,
    beaten: (n: number) => (n === 1 ? 'erro superado esta semana' : 'erros superados esta semana'),
    noneBeaten: 'Esta semana você ainda não superou nenhum',
    wereLeft: (were: number, left: number) =>
      `Eram ${were}, ${left === 1 ? 'falta' : 'faltam'} ${left}`,
    same: 'Ainda é difícil. Vamos continuar praticando.',
    next: (n: number) =>
      n === 0
        ? 'Não falta treinar nenhum. Eu somo o que você errar nas lições e nas Ranked.'
        : `${n === 1 ? 'Seguimos com o que falta' : `Seguimos com os ${n} que faltam`}, e eu somo o que você errar nas lições e nas Ranked.`,
  },
  it: {
    plusToday: 'Continua oggi con Plus',
    more: 'Continua ad allenarti',
    extra: 'Sessione extra',
    allDone: 'Per oggi hai ripassato abbastanza',
    allDoneBody: 'Con una nuova lezione vai avanti, e il Coach guarda cosa ti sfugge.',
    nextLesson: 'Continua con la tua prossima lezione',
    done: 'Fatto',
    today: 'Oggi',
    tomorrow: 'Domani',
    fromDay: (n: number) => `Dal giorno ${n}, con Plus`,
    chestDay: 'Giorno 7: il tuo forziere',
    chestFrame: 'Il tuo resoconto e una cornice che trovi solo qui',
    chestPolys: (n: number) => `Il tuo resoconto e ${n} Polys`,
    pendingTitle: 'Hai un forziere da aprire',
    pendingBody: (week: number) => `È quello della tua settimana ${week}. Ti aspetta qui.`,
    pendingCta: 'Apri il mio forziere',
    finished: 'Hai finito la tua settimana',
    tap: 'Tocca il forziere',
    open: 'Apri il forziere',
    saving: 'Salvo la tua giornata…',
    error: 'Non siamo riusciti ad aprire il forziere. È al sicuro: puoi aprirlo ora o più tardi.',
    waits: 'Il forziere si apre quando torna internet. Ti aspetta nella scheda Coach.',

    /** El próximo cofre, en el camino de la semana. */
    chestBrings: (kind: PrizeKind) =>
      ({
        frame: 'Il tuo resoconto e una cornice che trovi solo qui',
        background: 'Il tuo resoconto e uno sfondo che trovi solo qui',
        skin: 'Il tuo resoconto e un personaggio che trovi solo qui',
        unknown: 'Il tuo resoconto e un premio esclusivo',
      })[kind],
    /** Hay uno de antes sin abrir: ese se lleva el premio que sigue. */
    chestAfter: 'Il tuo resoconto e un altro forziere',
    finishedWeek: (n: number) => `Hai finito la tua settimana ${n}`,
    brings: (kind: PrizeKind, polys: number) =>
      `${{ frame: 'Contiene una cornice che trovi solo qui', background: 'Contiene uno sfondo che trovi solo qui', skin: 'Contiene un personaggio che trovi solo qui', unknown: 'Contiene un premio esclusivo' }[kind]} e ${polys} Polys`,
    bringsPolys: (n: number) => `Contiene ${n} Polys`,
    /** Un cofre de sólo Polys, y en cuántas semanas llega el exclusivo. */
    soon: (weeks: number, kind: PrizeKind) => {
      const prize = {
        frame: 'una cornice esclusiva',
        background: 'uno sfondo esclusivo',
        skin: 'un personaggio esclusivo',
        unknown: 'un premio esclusivo',
      }[kind];
      return weeks === 1 ? `Il prossimo contiene ${prize}` : `Tra ${weeks} settimane, ${prize}`;
    },
    month: 'Il tuo mese con il Coach',
    weekNumber: (n: number) => `Settimana ${n}`,
    opened: 'Aperto',
    current: 'Quello di adesso',
    kind: { frame: 'Cornice', background: 'Sfondo', skin: 'Poly', unknown: 'Premio' } as Record<
      PrizeKind,
      string
    >,
    prizeTitle: (kind: Exclude<PrizeKind, 'unknown'>, name: string) =>
      ({ frame: `Cornice ${name}`, background: `Sfondo ${name}`, skin: `Poly ${name}` })[kind],
    exclusive: 'Esclusiva del Coach',
    /** De quién es, por número de cofre. */
    prizeBody: (n: number) => {
      if (n === 1)
        return 'Non è nel negozio. Ce l’ha solo chi finisce la sua settimana con il Coach.';
      if (n === 4) return 'Non è nel negozio. È di chi completa il suo primo mese con il Coach.';
      const m = n / 4;
      return Number.isInteger(m)
        ? `Non è nel negozio. È di chi completa ${['due', 'tre', 'quattro', 'cinque', 'sei'][m - 2] ?? m} mesi con il Coach.`
        : `Non è nel negozio. È di chi completa ${n} settimane con il Coach.`;
    },
    unknown: 'Un premio esclusivo',
    unknownBody: 'È già tuo. Aggiorna l’app per vederlo.',
    use: 'Usalo ora',
    used: 'Lo stai già usando',
    useError: 'Non siamo riusciti a mettertelo. Il premio è già tuo: puoi riprovare.',
    polys: (n: number) => `+${n} Polys`,
    polysBody: (week: number) => `Per aver finito la tua settimana ${week}.`,
    report: 'Vedi il mio resoconto',
    tag: (language: string, week: number) => `${language}, settimana ${week}`,
    beaten: (n: number) =>
      n === 1 ? 'errore superato questa settimana' : 'errori superati questa settimana',
    noneBeaten: 'Questa settimana non ne hai ancora superato nessuno',
    wereLeft: (were: number, left: number) =>
      `Erano ${were}, ${left === 1 ? 'ne resta' : 'ne restano'} ${left}`,
    same: 'Ti riesce ancora difficile. Continuiamo a praticarlo.',
    next: (n: number) =>
      n === 0
        ? 'Non te ne resta nessuno da allenare. Aggiungo quello che sbagli nelle lezioni e in Ranked.'
        : `${n === 1 ? 'Continuiamo con quello che resta' : `Continuiamo con i ${n} che restano`}, e aggiungo quello che sbagli nelle lezioni e in Ranked.`,
  },
  fr: {
    plusToday: 'Continuer aujourd’hui avec Plus',
    more: 'Continuer à m’entraîner',
    extra: 'Séance bonus',
    allDone: 'Tu as assez révisé pour aujourd’hui',
    allDoneBody:
      'Avec une nouvelle leçon, tu continues d’avancer, et le Coach repère ce qui t’échappe.',
    nextLesson: 'Continue avec ta prochaine leçon',
    done: 'Fait',
    today: 'Aujourd’hui',
    tomorrow: 'Demain',
    fromDay: (n: number) => `Dès le jour ${n}, avec Plus`,
    chestDay: 'Jour 7 : ton coffre',
    chestFrame: 'Ton bilan et un cadre qu’on ne trouve qu’ici',
    chestPolys: (n: number) => `Ton bilan et ${n} Polys`,
    pendingTitle: 'Tu as un coffre à ouvrir',
    pendingBody: (week: number) => `C’est celui de ta semaine ${week}. Il t’attend ici.`,
    pendingCta: 'Ouvrir mon coffre',
    finished: 'Tu as terminé ta semaine',
    tap: 'Touche le coffre',
    open: 'Ouvrir le coffre',
    saving: 'Enregistrement de ta journée…',
    error: 'Impossible d’ouvrir ton coffre. Il est gardé : ouvre-le maintenant ou plus tard.',
    waits: 'Ton coffre s’ouvrira au retour d’internet. Il t’attend dans l’onglet Coach.',

    /** El próximo cofre, en el camino de la semana. */
    chestBrings: (kind: PrizeKind) =>
      ({
        frame: 'Ton bilan et un cadre qu’on ne trouve qu’ici',
        background: 'Ton bilan et un fond qu’on ne trouve qu’ici',
        skin: 'Ton bilan et un personnage qu’on ne trouve qu’ici',
        unknown: 'Ton bilan et un prix exclusif',
      })[kind],
    /** Hay uno de antes sin abrir: ese se lleva el premio que sigue. */
    chestAfter: 'Ton bilan et un autre coffre',
    finishedWeek: (n: number) => `Tu as terminé ta semaine ${n}`,
    brings: (kind: PrizeKind, polys: number) =>
      `${{ frame: 'Il contient un cadre qu’on ne trouve qu’ici', background: 'Il contient un fond qu’on ne trouve qu’ici', skin: 'Il contient un personnage qu’on ne trouve qu’ici', unknown: 'Il contient un prix exclusif' }[kind]} et ${polys} Polys`,
    bringsPolys: (n: number) => `Il contient ${n} Polys`,
    /** Un cofre de sólo Polys, y en cuántas semanas llega el exclusivo. */
    soon: (weeks: number, kind: PrizeKind) => {
      const prize = {
        frame: 'un cadre exclusif',
        background: 'un fond exclusif',
        skin: 'un personnage exclusif',
        unknown: 'un prix exclusif',
      }[kind];
      return weeks === 1 ? `Le prochain contient ${prize}` : `Dans ${weeks} semaines, ${prize}`;
    },
    month: 'Ton mois avec le Coach',
    weekNumber: (n: number) => `Semaine ${n}`,
    opened: 'Ouvert',
    current: 'Celui de maintenant',
    kind: { frame: 'Cadre', background: 'Fond', skin: 'Poly', unknown: 'Prix' } as Record<
      PrizeKind,
      string
    >,
    prizeTitle: (kind: Exclude<PrizeKind, 'unknown'>, name: string) =>
      ({ frame: `Cadre ${name}`, background: `Fond ${name}`, skin: `Poly ${name}` })[kind],
    exclusive: 'Exclusivité du Coach',
    /** De quién es, por número de cofre. */
    prizeBody: (n: number) => {
      if (n === 1)
        return 'Il n’est pas en boutique. Seuls ceux qui terminent leur semaine avec le Coach l’ont.';
      if (n === 4)
        return 'Pas en boutique. C’est pour ceux qui terminent leur premier mois avec le Coach.';
      const m = n / 4;
      return Number.isInteger(m)
        ? `Pas en boutique. C’est pour ceux qui terminent ${['deux', 'trois', 'quatre', 'cinq', 'six'][m - 2] ?? m} mois avec le Coach.`
        : `Pas en boutique. C’est pour ceux qui terminent ${n} semaines avec le Coach.`;
    },
    unknown: 'Un prix exclusif',
    unknownBody: 'Il est déjà à toi. Mets l’app à jour pour le voir.',
    use: 'L’utiliser maintenant',
    used: 'Tu l’utilises déjà',
    useError: 'Impossible de l’équiper. Le prix est déjà à toi : tu peux réessayer.',
    polys: (n: number) => `+${n} Polys`,
    polysBody: (week: number) => `Pour avoir terminé ta semaine ${week}.`,
    report: 'Voir mon bilan',
    tag: (language: string, week: number) => `${language}, semaine ${week}`,
    beaten: (n: number) =>
      n === 1 ? 'erreur surmontée cette semaine' : 'erreurs surmontées cette semaine',
    noneBeaten: 'Cette semaine, tu n’en as pas encore surmonté',
    wereLeft: (were: number, left: number) => `${were} au départ, il en reste ${left}`,
    same: 'C’est encore difficile. On continue à le pratiquer.',
    next: (n: number) =>
      n === 0
        ? 'Il ne t’en reste aucune à travailler. J’ajoute ce que tu rates dans tes leçons et en Ranked.'
        : `On continue avec ${n === 1 ? 'celle qui reste' : `les ${n} qui restent`}, et j’ajoute ce que tu rates dans tes leçons et en Ranked.`,
  },
});
