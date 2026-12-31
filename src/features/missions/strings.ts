import { missionTitle, type MissionId } from '@shared/missions';
import type { MissionMetric, MissionSlot } from '@shared/polysDaily';

import { defineStrings } from '@/i18n';

const s = (n: number, one: string, many: string) => (n === 1 ? one : many);

/** Títulos en inglés por id de misión (shared/missions.ts queda en español: lo replica la base). */
function missionTitleEn(id: MissionId, target: number): string {
  switch (id) {
    case 'lessons':
      return `Complete ${target} ${s(target, 'lesson', 'lessons')}`;
    case 'minutes':
      return `Study for ${target} minutes`;
    case 'correct':
      return `Get ${target} answers right`;
    case 'perfect':
      return 'Finish a lesson with no mistakes';
    case 'ranked_play':
      return `Play ${target} ranked ${s(target, 'match', 'matches')}`;
    case 'ranked_win':
      return 'Win a ranked match';
  }
}

/** Títulos en portugués (Brasil) por id de misión. */
function missionTitlePt(id: MissionId, target: number): string {
  switch (id) {
    case 'lessons':
      return `Complete ${target} ${s(target, 'lição', 'lições')}`;
    case 'minutes':
      return `Estude por ${target} minutos`;
    case 'correct':
      return `Acerte ${target} respostas`;
    case 'perfect':
      return 'Termine uma lição sem erros';
    case 'ranked_play':
      return `Jogue ${target} ${s(target, 'partida', 'partidas')} Ranked`;
    case 'ranked_win':
      return 'Vença uma partida Ranked';
  }
}

/** Títulos en italiano por id de misión. */
function missionTitleIt(id: MissionId, target: number): string {
  switch (id) {
    case 'lessons':
      return `Completa ${target} ${s(target, 'lezione', 'lezioni')}`;
    case 'minutes':
      return `Studia per ${target} minuti`;
    case 'correct':
      return `Dai ${target} risposte corrette`;
    case 'perfect':
      return 'Finisci una lezione senza errori';
    case 'ranked_play':
      return `Gioca ${target} ${s(target, 'partita', 'partite')} Ranked`;
    case 'ranked_win':
      return 'Vinci una partita Ranked';
  }
}

/** Títulos en francés por id de misión. */
function missionTitleFr(id: MissionId, target: number): string {
  switch (id) {
    case 'lessons':
      return `Termine ${target} ${s(target, 'leçon', 'leçons')}`;
    case 'minutes':
      return `Étudie pendant ${target} minutes`;
    case 'correct':
      return `Donne ${target} bonnes réponses`;
    case 'perfect':
      return 'Termine une leçon sans faute';
    case 'ranked_play':
      return `Joue ${target} ${s(target, 'partie', 'parties')} Ranked`;
    case 'ranked_win':
      return 'Gagne une partie Ranked';
  }
}

export const missionStrings = defineStrings({
  es: {
    title: (id: MissionId, target: number) => missionTitle(id, target),
    /** Una meta de misión v2 (shared/polysDaily.ts). */
    goal: (metric: MissionMetric, n: number) =>
      metric === 'review' ? `Haz ${n} ${s(n, 'repaso', 'repasos')}` : missionTitle(metric, n),
    slot: {
      learn: 'Aprender',
      compete: 'Competir',
      combo: 'Misión combinada',
    } satisfies Record<MissionSlot, string>,
  },
  en: {
    title: (id: MissionId, target: number) => missionTitleEn(id, target),
    goal: (metric: MissionMetric, n: number) =>
      metric === 'review' ? `Do ${n} ${s(n, 'review', 'reviews')}` : missionTitleEn(metric, n),
    slot: { learn: 'Learn', compete: 'Compete', combo: 'Combo mission' },
  },
  'pt-BR': {
    title: (id: MissionId, target: number) => missionTitlePt(id, target),
    goal: (metric: MissionMetric, n: number) =>
      metric === 'review' ? `Faça ${n} ${s(n, 'revisão', 'revisões')}` : missionTitlePt(metric, n),
    slot: { learn: 'Aprender', compete: 'Competir', combo: 'Missão combinada' },
  },
  it: {
    title: (id: MissionId, target: number) => missionTitleIt(id, target),
    goal: (metric: MissionMetric, n: number) =>
      metric === 'review' ? `Fai ${n} ${s(n, 'ripasso', 'ripassi')}` : missionTitleIt(metric, n),
    slot: { learn: 'Imparare', compete: 'Competere', combo: 'Missione combinata' },
  },
  fr: {
    title: (id: MissionId, target: number) => missionTitleFr(id, target),
    goal: (metric: MissionMetric, n: number) =>
      metric === 'review'
        ? `Fais ${n} ${s(n, 'révision', 'révisions')}`
        : missionTitleFr(metric, n),
    slot: { learn: 'Apprendre', compete: 'Rivaliser', combo: 'Mission combinée' },
  },
});

/** Cofre del día y semana (DailyRewardCard). Los días van de lunes a domingo. */
export const dailyRewardStrings = defineStrings({
  es: {
    days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    intro: (total: number, days: number, bonus: number) =>
      `Completa las ${total} misiones y abre el cofre del día.\nÁbrelo ${days} días de la semana y gana ${bonus} Polys extra.`,
    weekA11y: (opened: number) => `Cofres de esta semana: ${opened} abiertos`,
    dayA11y: (day: string, today: boolean, open: boolean, polys: number | null, past: boolean) =>
      `${day}${today ? ', hoy' : ''}: ${
        open ? `cofre abierto, ${polys} Polys` : past ? 'sin abrir' : 'cofre de 10 a 20 Polys'
      }`,
    weekError: 'No pudimos cargar tu semana. El cofre de hoy se puede abrir igual.',
    weeklyClaimed: (bonus: number) => `Bonus semanal cobrado: +${bonus} Polys`,
    weeklyProgress: (opened: number, days: number) => `Bonus semanal: ${opened}/${days} cofres`,
    weeklyA11y: 'Progreso del bonus semanal',
    jackpot: '¡Cofre de la suerte!',
    includesWeekly: (bonus: number) => `Incluye el bonus semanal (+${bonus})`,
    // Economía v2: el 5.º cofre de la semana da un protector de racha.
    introFreeze: (total: number, days: number) =>
      `Completa las ${total} misiones y abre el cofre del día.\nÁbrelo ${days} días de la semana y gana un protector de racha.`,
    weeklyFreezeProgress: (opened: number, days: number) =>
      `Protector semanal: ${opened}/${days} cofres`,
    weeklyFreezeClaimed: 'Protector semanal cobrado',
    includesFreeze: 'Incluye un protector de racha',
    opened: '¡Cofre abierto!',
    alreadyOpened: 'Ya abriste el cofre de hoy. ¡Mañana hay misiones nuevas!',
    claim: 'Reclamar recompensa',
    completeMissions: (done: number, total: number) => `Completa las misiones · ${done}/${total}`,
  },
  en: {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    intro: (total: number, days: number, bonus: number) =>
      `Complete all ${total} missions and open today’s chest.\nOpen it ${days} days this week to earn ${bonus} extra Polys.`,
    weekA11y: (opened: number) => `Chests this week: ${opened} opened`,
    dayA11y: (day: string, today: boolean, open: boolean, polys: number | null, past: boolean) =>
      `${day}${today ? ', today' : ''}: ${
        open ? `chest opened, ${polys} Polys` : past ? 'not opened' : '10 to 20 Polys chest'
      }`,
    weekError: 'We couldn’t load your week. You can still open today’s chest.',
    weeklyClaimed: (bonus: number) => `Weekly bonus claimed: +${bonus} Polys`,
    weeklyProgress: (opened: number, days: number) => `Weekly bonus: ${opened}/${days} chests`,
    weeklyA11y: 'Weekly bonus progress',
    jackpot: 'Lucky chest!',
    includesWeekly: (bonus: number) => `Includes the weekly bonus (+${bonus})`,
    introFreeze: (total: number, days: number) =>
      `Complete all ${total} missions and open today’s chest.\nOpen it ${days} days this week to earn a streak freeze.`,
    weeklyFreezeProgress: (opened: number, days: number) =>
      `Weekly freeze: ${opened}/${days} chests`,
    weeklyFreezeClaimed: 'Weekly freeze claimed',
    includesFreeze: 'Includes a streak freeze',
    opened: 'Chest opened!',
    alreadyOpened: 'You already opened today’s chest. New missions tomorrow!',
    claim: 'Claim reward',
    completeMissions: (done: number, total: number) => `Complete the missions · ${done}/${total}`,
  },
  'pt-BR': {
    days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    intro: (total: number, days: number, bonus: number) =>
      `Complete as ${total} missões e abra o baú do dia.\nAbra ${days} dias na semana e ganhe ${bonus} Polys extras.`,
    weekA11y: (opened: number) => `Baús desta semana: ${opened} abertos`,
    dayA11y: (day: string, today: boolean, open: boolean, polys: number | null, past: boolean) =>
      `${day}${today ? ', hoje' : ''}: ${
        open ? `baú aberto, ${polys} Polys` : past ? 'não aberto' : 'baú de 10 a 20 Polys'
      }`,
    weekError: 'Não conseguimos carregar sua semana. Você ainda pode abrir o baú de hoje.',
    weeklyClaimed: (bonus: number) => `Bônus semanal resgatado: +${bonus} Polys`,
    weeklyProgress: (opened: number, days: number) => `Bônus semanal: ${opened}/${days} baús`,
    weeklyA11y: 'Progresso do bônus semanal',
    jackpot: 'Baú da sorte!',
    includesWeekly: (bonus: number) => `Inclui o bônus semanal (+${bonus})`,
    introFreeze: (total: number, days: number) =>
      `Complete as ${total} missões e abra o baú do dia.\nAbra ${days} dias na semana e ganhe um protetor de sequência.`,
    weeklyFreezeProgress: (opened: number, days: number) =>
      `Protetor semanal: ${opened}/${days} baús`,
    weeklyFreezeClaimed: 'Protetor semanal resgatado',
    includesFreeze: 'Inclui um protetor de sequência',
    opened: 'Baú aberto!',
    alreadyOpened: 'Você já abriu o baú de hoje. Amanhã tem missões novas!',
    claim: 'Resgatar recompensa',
    completeMissions: (done: number, total: number) => `Complete as missões · ${done}/${total}`,
  },
  it: {
    days: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
    intro: (total: number, days: number, bonus: number) =>
      `Completa tutte le ${total} missioni e apri il forziere del giorno.\nAprilo ${days} giorni a settimana e ottieni ${bonus} Polys extra.`,
    weekA11y: (opened: number) => `Forzieri di questa settimana: ${opened} aperti`,
    dayA11y: (day: string, today: boolean, open: boolean, polys: number | null, past: boolean) =>
      `${day}${today ? ', oggi' : ''}: ${
        open ? `forziere aperto, ${polys} Polys` : past ? 'non aperto' : 'forziere da 10 a 20 Polys'
      }`,
    weekError:
      'Non siamo riusciti a caricare la tua settimana. Puoi comunque aprire il forziere di oggi.',
    weeklyClaimed: (bonus: number) => `Bonus settimanale riscattato: +${bonus} Polys`,
    weeklyProgress: (opened: number, days: number) =>
      `Bonus settimanale: ${opened}/${days} forzieri`,
    weeklyA11y: 'Progressi del bonus settimanale',
    jackpot: 'Forziere fortunato!',
    includesWeekly: (bonus: number) => `Include il bonus settimanale (+${bonus})`,
    introFreeze: (total: number, days: number) =>
      `Completa tutte le ${total} missioni e apri il forziere del giorno.\nAprilo ${days} giorni a settimana e ottieni una protezione serie.`,
    weeklyFreezeProgress: (opened: number, days: number) =>
      `Protezione settimanale: ${opened}/${days} forzieri`,
    weeklyFreezeClaimed: 'Protezione settimanale riscattata',
    includesFreeze: 'Include una protezione serie',
    opened: 'Forziere aperto!',
    alreadyOpened: 'Hai già aperto il forziere di oggi. Domani ci sono nuove missioni!',
    claim: 'Riscatta ricompensa',
    completeMissions: (done: number, total: number) => `Completa le missioni · ${done}/${total}`,
  },
  fr: {
    days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    intro: (total: number, days: number, bonus: number) =>
      `Termine les ${total} missions et ouvre le coffre du jour.\nOuvre-le ${days} jours dans la semaine et gagne ${bonus} Polys en plus.`,
    weekA11y: (opened: number) => `Coffres de la semaine : ${opened} ouverts`,
    dayA11y: (day: string, today: boolean, open: boolean, polys: number | null, past: boolean) =>
      `${day}${today ? ', aujourd’hui' : ''} : ${
        open ? `coffre ouvert, ${polys} Polys` : past ? 'pas ouvert' : 'coffre de 10 à 20 Polys'
      }`,
    weekError: 'Impossible de charger ta semaine. Tu peux quand même ouvrir le coffre du jour.',
    weeklyClaimed: (bonus: number) => `Bonus de la semaine récupéré : +${bonus} Polys`,
    weeklyProgress: (opened: number, days: number) =>
      `Bonus de la semaine : ${opened}/${days} coffres`,
    weeklyA11y: 'Progression du bonus de la semaine',
    jackpot: 'Coffre chanceux !',
    includesWeekly: (bonus: number) => `Inclut le bonus de la semaine (+${bonus})`,
    introFreeze: (total: number, days: number) =>
      `Termine les ${total} missions et ouvre le coffre du jour.\nOuvre-le ${days} jours dans la semaine et gagne une protection de série.`,
    weeklyFreezeProgress: (opened: number, days: number) =>
      `Protection de la semaine : ${opened}/${days} coffres`,
    weeklyFreezeClaimed: 'Protection de la semaine récupérée',
    includesFreeze: 'Inclut une protection de série',
    opened: 'Coffre ouvert !',
    alreadyOpened: 'Tu as déjà ouvert le coffre du jour. Nouvelles missions demain !',
    claim: 'Récupérer la récompense',
    completeMissions: (done: number, total: number) => `Termine les missions · ${done}/${total}`,
  },
});
