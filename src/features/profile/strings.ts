import {
  ACHIEVEMENT_FAMILIES,
  type AchievementFamilyDef,
  type AchievementTier,
} from '@shared/achievements';
import type { TierId } from '@shared/ranking';
import type { BadgeId } from '@shared/referrals';

import { tierName } from '@/features/ranked/rankNames';
import { defineStrings, useInterfaceLanguage, type InterfaceLanguage } from '@/i18n';

import type { ReportReason } from './api';
import type { MatchResult } from './stats';

// --- Logros. shared/achievements.ts genera la migración del catálogo (en español): no se toca. Para
// la interfaz en inglés se mapea por métrica (familia) y umbral (nivel).

const EN_FAMILY_TITLES: Record<string, string> = {
  best_streak_days: 'On fire',
  goal_days: 'Goal getter',
  lessons_completed: 'Scholar',
  perfect_lessons: 'Perfectionist',
  stars_earned: 'Collector',
  fast_answers: 'Lightning',
  words_seen: 'Explorer',
  words_mastered: 'Elephant memory',
  reviews_completed: 'Reviewer',
  games_played: 'Gladiator',
  wins: 'Champion',
  best_win_streak: 'Unstoppable',
  peak_rating: 'Climber',
};

const PT_FAMILY_TITLES: Record<string, string> = {
  best_streak_days: 'Pegando fogo',
  goal_days: 'Focado na meta',
  lessons_completed: 'Erudito',
  perfect_lessons: 'Perfeccionista',
  stars_earned: 'Colecionador',
  fast_answers: 'Relâmpago',
  words_seen: 'Explorador',
  words_mastered: 'Memória de elefante',
  reviews_completed: 'Revisor',
  games_played: 'Gladiador',
  wins: 'Campeão',
  best_win_streak: 'Imparável',
  peak_rating: 'Alpinista',
};

const IT_FAMILY_TITLES: Record<string, string> = {
  best_streak_days: 'In fiamme',
  goal_days: 'Obiettivo centrato',
  lessons_completed: 'Erudito',
  perfect_lessons: 'Perfezionista',
  stars_earned: 'Collezionista',
  fast_answers: 'Fulmine',
  words_seen: 'Esploratore',
  words_mastered: 'Memoria di ferro',
  reviews_completed: 'Ripassatore',
  games_played: 'Gladiatore',
  wins: 'Campione',
  best_win_streak: 'Inarrestabile',
  peak_rating: 'Scalatore',
};

const FR_FAMILY_TITLES: Record<string, string> = {
  best_streak_days: 'En feu',
  goal_days: 'Objectif atteint',
  lessons_completed: 'Érudit',
  perfect_lessons: 'Perfectionniste',
  stars_earned: 'Collectionneur',
  fast_answers: 'Éclair',
  words_seen: 'Explorateur',
  words_mastered: 'Mémoire d’éléphant',
  reviews_completed: 'Réviseur',
  games_played: 'Gladiateur',
  wins: 'Champion',
  best_win_streak: 'Inarrêtable',
  peak_rating: 'Grimpeur',
};

const FAMILY_TITLES: Partial<Record<InterfaceLanguage, Record<string, string>>> = {
  en: EN_FAMILY_TITLES,
  'pt-BR': PT_FAMILY_TITLES,
  it: IT_FAMILY_TITLES,
  fr: FR_FAMILY_TITLES,
};

const LEVEL_WORD: Partial<Record<InterfaceLanguage, string>> = {
  en: 'Level',
  'pt-BR': 'Nível',
  it: 'Livello',
  fr: 'Niveau',
};

type Family = Pick<AchievementFamilyDef, 'metric' | 'title'>;

export const achievementStrings = defineStrings({
  es: {
    familyTitle: (family: Family) => family.title,
    loadError: 'No pudimos cargar tus logros.',
    loading: 'Cargando logros…',
    seeAll: 'Ver todos',
  },
  en: {
    familyTitle: (family: Family) => EN_FAMILY_TITLES[family.metric] ?? family.title,
    loadError: 'We couldn’t load your achievements.',
    loading: 'Loading achievements…',
    seeAll: 'See all',
  },
  'pt-BR': {
    familyTitle: (family: Family) => PT_FAMILY_TITLES[family.metric] ?? family.title,
    loadError: 'Não conseguimos carregar suas conquistas.',
    loading: 'Carregando conquistas…',
    seeAll: 'Ver todas',
  },
  it: {
    familyTitle: (family: Family) => IT_FAMILY_TITLES[family.metric] ?? family.title,
    loadError: 'Non siamo riusciti a caricare i tuoi traguardi.',
    loading: 'Caricamento traguardi…',
    seeAll: 'Vedi tutti',
  },
  fr: {
    familyTitle: (family: Family) => FR_FAMILY_TITLES[family.metric] ?? family.title,
    loadError: 'Impossible de charger tes succès.',
    loading: 'Chargement des succès…',
    seeAll: 'Voir tout',
  },
});

// --- Insignias de invitaciones y de temporada (shared/referrals.ts, en español): por id.

const BADGE_NAMES_EN: Record<BadgeId, string> = {
  recruiter: 'Recruiter',
  ambassador: 'PolyGo Ambassador',
  elite_inviter: 'Elite Inviter',
  season_1_gold: 'Season 1 · Gold',
  season_1_diamond: 'Season 1 · Diamond',
  season_1_grandmaster: 'Season 1 · Grandmaster',
};

const BADGE_NAMES_PT: Record<BadgeId, string> = {
  recruiter: 'Recrutador',
  ambassador: 'Embaixador PolyGo',
  elite_inviter: 'Convidador de elite',
  season_1_gold: 'Temporada 1 · Ouro',
  season_1_diamond: 'Temporada 1 · Diamante',
  season_1_grandmaster: 'Temporada 1 · Grão-Mestre',
};

const BADGE_NAMES_IT: Record<BadgeId, string> = {
  recruiter: 'Reclutatore',
  ambassador: 'Ambasciatore PolyGo',
  elite_inviter: 'Invitatore d’élite',
  season_1_gold: 'Stagione 1 · Oro',
  season_1_diamond: 'Stagione 1 · Diamante',
  season_1_grandmaster: 'Stagione 1 · Gran Maestro',
};

const BADGE_NAMES_FR: Record<BadgeId, string> = {
  recruiter: 'Recruteur',
  ambassador: 'Ambassadeur PolyGo',
  elite_inviter: 'Parrain d’élite',
  season_1_gold: 'Saison 1 · Or',
  season_1_diamond: 'Saison 1 · Diamant',
  season_1_grandmaster: 'Saison 1 · Grand Maître',
};

/** Tarjeta del jugador y tarjeta de rango (ProfileHeader). */
export const headerStrings = defineStrings({
  es: {
    customizeA11y: 'Personalizar avatar, marco y fondo',
    countryA11y: (region: string) => `País: ${region}`,
    editProfile: 'Editar perfil',
    badgeName: (_id: BadgeId, fallback: string) => fallback,
    badgeA11y: (name: string) => `Insignia: ${name}`,
    plusSubscriber: 'Suscriptor PolyGo Plus',
    unplacedA11y: 'Sin posicionar: gana una partida ranked para entrar al ranking',
    rankA11y: (rank: string, rating: number, next: string | null, toNext: number) =>
      `${rank}, liga actual, ${rating} ELO.${next ? ` Faltan ${toNext} ELO para ${next}.` : ''} Ver clasificación`,
    unplaced: 'Sin posicionar',
    winARanked: 'Gana una ranked',
    toNext: (toNext: number, next: string) => `Faltan ${toNext} ELO para ${next}`,
    maxRank: 'Rango máximo',
    rankProgress: 'Progreso al siguiente rango',
  },
  en: {
    customizeA11y: 'Customize avatar, frame and background',
    countryA11y: (region: string) => `Country: ${region}`,
    editProfile: 'Edit profile',
    badgeName: (id: BadgeId, fallback: string) => BADGE_NAMES_EN[id] ?? fallback,
    badgeA11y: (name: string) => `Badge: ${name}`,
    plusSubscriber: 'PolyGo Plus subscriber',
    unplacedA11y: 'Unranked: win a ranked match to join the rankings',
    rankA11y: (rank: string, rating: number, next: string | null, toNext: number) =>
      `${rank}, current league, ${rating} ELO.${next ? ` ${toNext} ELO to ${next}.` : ''} See leaderboard`,
    unplaced: 'Unranked',
    winARanked: 'Win a ranked match',
    toNext: (toNext: number, next: string) => `${toNext} ELO to ${next}`,
    maxRank: 'Top rank',
    rankProgress: 'Progress to next rank',
  },
  'pt-BR': {
    customizeA11y: 'Personalizar avatar, moldura e fundo',
    countryA11y: (region: string) => `País: ${region}`,
    editProfile: 'Editar perfil',
    badgeName: (id: BadgeId, fallback: string) => BADGE_NAMES_PT[id] ?? fallback,
    badgeA11y: (name: string) => `Insígnia: ${name}`,
    plusSubscriber: 'Assinante PolyGo Plus',
    unplacedA11y: 'Sem classificação: vença uma partida ranked para entrar no ranking',
    rankA11y: (rank: string, rating: number, next: string | null, toNext: number) =>
      `${rank}, rank atual, ${rating} ELO.${next ? ` ${toNext === 1 ? 'Falta' : 'Faltam'} ${toNext} ELO para ${next}.` : ''} Ver classificação`,
    unplaced: 'Sem classificação',
    winARanked: 'Vença uma ranked',
    toNext: (toNext: number, next: string) =>
      `${toNext === 1 ? 'Falta' : 'Faltam'} ${toNext} ELO para ${next}`,
    maxRank: 'Rank máximo',
    rankProgress: 'Progresso até o próximo rank',
  },
  it: {
    customizeA11y: 'Personalizza avatar, cornice e sfondo',
    countryA11y: (region: string) => `Paese: ${region}`,
    editProfile: 'Modifica profilo',
    badgeName: (id: BadgeId, fallback: string) => BADGE_NAMES_IT[id] ?? fallback,
    badgeA11y: (name: string) => `Distintivo: ${name}`,
    plusSubscriber: 'Abbonato PolyGo Plus',
    unplacedA11y: 'Non classificato: vinci una partita ranked per entrare in classifica',
    rankA11y: (rank: string, rating: number, next: string | null, toNext: number) =>
      `${rank}, rango attuale, ${rating} ELO.${next ? ` ${toNext === 1 ? 'Manca' : 'Mancano'} ${toNext} ELO per ${next}.` : ''} Vedi classifica`,
    unplaced: 'Non classificato',
    winARanked: 'Vinci una ranked',
    toNext: (toNext: number, next: string) =>
      `${toNext === 1 ? 'Manca' : 'Mancano'} ${toNext} ELO per ${next}`,
    maxRank: 'Rango massimo',
    rankProgress: 'Progresso verso il rango successivo',
  },
  fr: {
    customizeA11y: 'Personnaliser l’avatar, le cadre et le fond',
    countryA11y: (region: string) => `Pays : ${region}`,
    editProfile: 'Modifier le profil',
    badgeName: (id: BadgeId, fallback: string) => BADGE_NAMES_FR[id] ?? fallback,
    badgeA11y: (name: string) => `Badge : ${name}`,
    plusSubscriber: 'Abonné PolyGo Plus',
    unplacedA11y: 'Non classé : gagne une partie Ranked pour entrer au classement',
    rankA11y: (rank: string, rating: number, next: string | null, toNext: number) =>
      `${rank}, rang actuel, ${rating} ELO.${next ? ` Encore ${toNext} ELO avant ${next}.` : ''} Voir le classement`,
    unplaced: 'Non classé',
    winARanked: 'Gagne une Ranked',
    toNext: (toNext: number, next: string) => `Encore ${toNext} ELO avant ${next}`,
    maxRank: 'Rang max',
    rankProgress: 'Progression vers le rang suivant',
  },
});

/** Secciones del perfil propio (ProfileSections). */
export const sectionsStrings = defineStrings({
  es: {
    streak: 'Racha',
    streakA11y: (days: number) => `Racha de ${days} días`,
    settings: 'Ajustes',
    wins: 'Victorias',
    games: 'Partidas',
    winRate: 'Win rate',
    myLanguages: 'Mis idiomas',
    nowStudying: 'Estudiando ahora',
    done: 'Listo',
    manage: 'Gestionar',
    previewTitle: 'PREVIEW',
    previewLanguage: 'Cambiar de idioma está deshabilitado en la vista previa de QA.',
    switchErrorTitle: 'No pudimos cambiar el idioma',
    switchErrorMessage: 'Inténtalo de nuevo en un rato.',
    progressError: 'No pudimos cargar tu progreso. Toca para reintentar.',
    loadingLanguages: 'Cargando tus idiomas…',
    languageA11y: (name: string, level: string | null, percent: number, current: boolean) =>
      `${name}${level ? `, nivel ${level}, ${percent} por ciento` : ''}${
        current ? ', idioma actual' : '. Toca para estudiarlo'
      }`,
    studying: 'Estudiando',
    levelProgress: (level: string) => `Progreso de ${level}`,
    reachLevel: (level: number) => `Llegar al nivel ${level}`,
    xpLeft: (xp: number) => `Faltan ${xp} XP`,
    enterRanking: 'Entrar al ranking',
    winARanked: 'Gana una ranked',
    climbTo: (rank: string) => `Subir a ${rank}`,
    eloLeft: (elo: number) => `Faltan ${elo} ELO`,
    nextGoals: 'Próximos objetivos',
    goalA11y: (title: string, detail: string, percent: number) =>
      `${title}. ${detail}. ${percent} por ciento`,
    plusLearnA11y: 'Conocer PolyGo Plus',
    plusPitch: 'Coach personal ilimitado, energía ilimitada, sin anuncios y más.',
    theirLanguages: 'Idiomas',
  },
  en: {
    streak: 'Streak',
    streakA11y: (days: number) => `${days}-day streak`,
    settings: 'Settings',
    wins: 'Wins',
    games: 'Matches',
    winRate: 'Win rate',
    myLanguages: 'My languages',
    nowStudying: 'Studying now',
    done: 'Done',
    manage: 'Manage',
    previewTitle: 'PREVIEW',
    previewLanguage: 'Switching languages is disabled in the QA preview.',
    switchErrorTitle: 'We couldn’t switch the language',
    switchErrorMessage: 'Try again in a bit.',
    progressError: 'We couldn’t load your progress. Tap to retry.',
    loadingLanguages: 'Loading your languages…',
    languageA11y: (name: string, level: string | null, percent: number, current: boolean) =>
      `${name}${level ? `, level ${level}, ${percent} percent` : ''}${
        current ? ', current language' : '. Tap to study it'
      }`,
    studying: 'Studying',
    levelProgress: (level: string) => `${level} progress`,
    reachLevel: (level: number) => `Reach level ${level}`,
    xpLeft: (xp: number) => `${xp} XP to go`,
    enterRanking: 'Join the rankings',
    winARanked: 'Win a ranked match',
    climbTo: (rank: string) => `Climb to ${rank}`,
    eloLeft: (elo: number) => `${elo} ELO to go`,
    nextGoals: 'Next goals',
    goalA11y: (title: string, detail: string, percent: number) =>
      `${title}. ${detail}. ${percent} percent`,
    plusLearnA11y: 'Learn about PolyGo Plus',
    plusPitch: 'Unlimited personal Coach, unlimited energy, no ads and more.',
    theirLanguages: 'Languages',
  },
  'pt-BR': {
    streak: 'Sequência',
    streakA11y: (days: number) => `Sequência de ${days} ${days === 1 ? 'dia' : 'dias'}`,
    settings: 'Configurações',
    wins: 'Vitórias',
    games: 'Partidas',
    winRate: 'Taxa de vitória',
    myLanguages: 'Meus idiomas',
    nowStudying: 'Estudando agora',
    done: 'Pronto',
    manage: 'Gerenciar',
    previewTitle: 'PREVIEW',
    previewLanguage: 'Trocar de idioma está desativado na prévia de QA.',
    switchErrorTitle: 'Não conseguimos trocar o idioma',
    switchErrorMessage: 'Tente de novo daqui a pouco.',
    progressError: 'Não conseguimos carregar seu progresso. Toque para tentar de novo.',
    loadingLanguages: 'Carregando seus idiomas…',
    languageA11y: (name: string, level: string | null, percent: number, current: boolean) =>
      `${name}${level ? `, nível ${level}, ${percent} por cento` : ''}${
        current ? ', idioma atual' : '. Toque para estudar'
      }`,
    studying: 'Estudando',
    levelProgress: (level: string) => `Progresso do ${level}`,
    reachLevel: (level: number) => `Chegar ao nível ${level}`,
    xpLeft: (xp: number) => `Faltam ${xp} XP`,
    enterRanking: 'Entrar no ranking',
    winARanked: 'Vença uma ranked',
    climbTo: (rank: string) => `Subir para ${rank}`,
    eloLeft: (elo: number) => `${elo === 1 ? 'Falta' : 'Faltam'} ${elo} ELO`,
    nextGoals: 'Próximos objetivos',
    goalA11y: (title: string, detail: string, percent: number) =>
      `${title}. ${detail}. ${percent} por cento`,
    plusLearnA11y: 'Conhecer o PolyGo Plus',
    plusPitch: 'Coach pessoal ilimitado, energia ilimitada, sem anúncios e mais.',
    theirLanguages: 'Idiomas',
  },
  it: {
    streak: 'Serie',
    streakA11y: (days: number) => `Serie di ${days} ${days === 1 ? 'giorno' : 'giorni'}`,
    settings: 'Impostazioni',
    wins: 'Vittorie',
    games: 'Partite',
    winRate: 'Win rate',
    myLanguages: 'Le mie lingue',
    nowStudying: 'Sta studiando',
    done: 'Fatto',
    manage: 'Gestisci',
    previewTitle: 'PREVIEW',
    previewLanguage: 'Il cambio di lingua è disattivato nell’anteprima di QA.',
    switchErrorTitle: 'Non siamo riusciti a cambiare la lingua',
    switchErrorMessage: 'Riprova tra poco.',
    progressError: 'Non siamo riusciti a caricare i tuoi progressi. Tocca per riprovare.',
    loadingLanguages: 'Caricamento delle tue lingue…',
    languageA11y: (name: string, level: string | null, percent: number, current: boolean) =>
      `${name}${level ? `, livello ${level}, ${percent} per cento` : ''}${
        current ? ', lingua attuale' : '. Tocca per studiarla'
      }`,
    studying: 'Stai studiando',
    levelProgress: (level: string) => `Progresso di ${level}`,
    reachLevel: (level: number) => `Raggiungi il livello ${level}`,
    xpLeft: (xp: number) => `Mancano ${xp} XP`,
    enterRanking: 'Entra in classifica',
    winARanked: 'Vinci una ranked',
    climbTo: (rank: string) => `Sali a ${rank}`,
    eloLeft: (elo: number) => `${elo === 1 ? 'Manca' : 'Mancano'} ${elo} ELO`,
    nextGoals: 'Prossimi obiettivi',
    goalA11y: (title: string, detail: string, percent: number) =>
      `${title}. ${detail}. ${percent} per cento`,
    plusLearnA11y: 'Scopri PolyGo Plus',
    plusPitch: 'Coach personale illimitato, energia illimitata, niente pubblicità e altro.',
    theirLanguages: 'Lingue',
  },
  fr: {
    streak: 'Série',
    streakA11y: (days: number) => `Série de ${days} ${days <= 1 ? 'jour' : 'jours'}`,
    settings: 'Réglages',
    wins: 'Victoires',
    games: 'Parties',
    winRate: 'Win rate',
    myLanguages: 'Mes langues',
    nowStudying: 'En ce moment',
    done: 'OK',
    manage: 'Gérer',
    previewTitle: 'PREVIEW',
    previewLanguage: 'Le changement de langue est désactivé dans l’aperçu QA.',
    switchErrorTitle: 'Impossible de changer de langue',
    switchErrorMessage: 'Réessaie dans un moment.',
    progressError: 'Impossible de charger ta progression. Touche pour réessayer.',
    loadingLanguages: 'Chargement de tes langues…',
    languageA11y: (name: string, level: string | null, percent: number, current: boolean) =>
      `${name}${level ? `, niveau ${level}, ${percent} pour cent` : ''}${
        current ? ', langue actuelle' : '. Touche pour l’étudier'
      }`,
    studying: 'En cours',
    levelProgress: (level: string) => `Progression ${level}`,
    reachLevel: (level: number) => `Atteindre le niveau ${level}`,
    xpLeft: (xp: number) => `Encore ${xp} XP`,
    enterRanking: 'Entrer au classement',
    winARanked: 'Gagne une Ranked',
    climbTo: (rank: string) => `Monter en ${rank}`,
    eloLeft: (elo: number) => `Encore ${elo} ELO`,
    nextGoals: 'Prochains objectifs',
    goalA11y: (title: string, detail: string, percent: number) =>
      `${title}. ${detail}. ${percent} pour cent`,
    plusLearnA11y: 'Découvrir PolyGo Plus',
    plusPitch: 'Coach personnel illimité, énergie illimitée, zéro pub et plus encore.',
    theirLanguages: 'Langues',
  },
});

/** Selector de idiomas (LanguagesRow). */
export const languagesRowStrings = defineStrings({
  es: {
    switchErrorTitle: 'No pudimos cambiar el idioma',
    switchErrorMessage: 'Inténtalo de nuevo en un rato.',
    soon: 'Próximamente',
    beta: 'Beta',
    noRanked: 'Sin ranked aún',
    currentSuffix: ', idioma actual',
    hint: 'Cambia el idioma que estudias',
  },
  en: {
    switchErrorTitle: 'We couldn’t switch the language',
    switchErrorMessage: 'Try again in a bit.',
    soon: 'Coming soon',
    beta: 'Beta',
    noRanked: 'No ranked yet',
    currentSuffix: ', current language',
    hint: 'Changes the language you study',
  },
  'pt-BR': {
    switchErrorTitle: 'Não conseguimos trocar o idioma',
    switchErrorMessage: 'Tente de novo daqui a pouco.',
    soon: 'Em breve',
    beta: 'Beta',
    noRanked: 'Sem ranked ainda',
    currentSuffix: ', idioma atual',
    hint: 'Troca o idioma que você estuda',
  },
  it: {
    switchErrorTitle: 'Non siamo riusciti a cambiare la lingua',
    switchErrorMessage: 'Riprova tra poco.',
    soon: 'Prossimamente',
    beta: 'Beta',
    noRanked: 'Ranked non ancora disponibile',
    currentSuffix: ', lingua attuale',
    hint: 'Cambia la lingua che studi',
  },
  fr: {
    switchErrorTitle: 'Impossible de changer de langue',
    switchErrorMessage: 'Réessaie dans un moment.',
    soon: 'Bientôt',
    beta: 'Bêta',
    noRanked: 'Pas encore de Ranked',
    currentSuffix: ', langue actuelle',
    hint: 'Change la langue que tu étudies',
  },
});

const RESULTS_ES: Record<MatchResult, string> = {
  win: 'Victoria',
  loss: 'Derrota',
  draw: 'Empate',
};
const RESULTS_EN: Record<MatchResult, string> = { win: 'Win', loss: 'Loss', draw: 'Draw' };
const RESULTS_PT: Record<MatchResult, string> = { win: 'Vitória', loss: 'Derrota', draw: 'Empate' };
const RESULTS_IT: Record<MatchResult, string> = {
  win: 'Vittoria',
  loss: 'Sconfitta',
  draw: 'Pareggio',
};
const RESULTS_FR: Record<MatchResult, string> = {
  win: 'Victoire',
  loss: 'Défaite',
  draw: 'Match nul',
};

/** Historial competitivo, partidas y gráfico de ELO. */
export const historyStrings = defineStrings({
  es: {
    result: (r: MatchResult | null) => (r ? RESULTS_ES[r] : 'Sin resultado'),
    deletedPlayer: 'Jugador eliminado',
    matchA11y: (
      result: string,
      forfeited: boolean,
      opponent: string,
      score: number,
      opponentScore: number,
      delta: string | null,
    ) =>
      `${result}${forfeited ? ' por abandono' : ''} contra ${opponent}, ${score} a ${opponentScore}${delta ? `, ${delta} ELO` : ''}`,
    /** Partida guardada sin ELO (contra un rival de práctica fuera del cupo de calibración). */
    noElo: ' · sin ELO',
    noEloA11y: ', sin ELO',
    evolutionError: 'No pudimos cargar tu evolución.',
    loading: 'Cargando…',
    evolutionEmpty: 'Tu evolución aparece después de tu primera partida ranked.',
    matchesError: 'No pudimos cargar tus partidas.',
    matchesEmpty: 'Todavía no jugaste partidas. Las verás aquí cuando abra Ranked.',
    start: (date: string) => `Inicio · ${date}`,
    chartA11y: (games: number, from: number, to: number, total: string) =>
      `Evolución del ELO en ${games} partidas: de ${from} a ${to}, ${total}.`,
    chartFooter: (games: number, total: string) =>
      `${games} ${games === 1 ? 'partida' : 'partidas'} · ${total} en total · toca el gráfico para ver cada una`,
    bestElo: 'Récord',
    formLetter: { win: 'V', loss: 'D', draw: 'E' } as Record<MatchResult, string>,
    ofTotal: (total: number) => `de ${total.toLocaleString()}`,
    title: 'Competitivo',
    history: 'Historial',
    position: 'Puesto',
    inARow: 'Seguidas',
    inARowA11y: 'Victorias seguidas',
    recentForm: 'Tus últimas partidas',
  },
  en: {
    result: (r: MatchResult | null) => (r ? RESULTS_EN[r] : 'No result'),
    deletedPlayer: 'Deleted player',
    matchA11y: (
      result: string,
      forfeited: boolean,
      opponent: string,
      score: number,
      opponentScore: number,
      delta: string | null,
    ) =>
      `${result}${forfeited ? ' by forfeit' : ''} against ${opponent}, ${score} to ${opponentScore}${delta ? `, ${delta} ELO` : ''}`,
    noElo: ' · no ELO',
    noEloA11y: ', no ELO',
    evolutionError: 'We couldn’t load your ELO history.',
    loading: 'Loading…',
    evolutionEmpty: 'Your ELO history shows up after your first ranked match.',
    matchesError: 'We couldn’t load your matches.',
    matchesEmpty: 'You haven’t played any matches yet. You’ll see them here once Ranked opens.',
    start: (date: string) => `Start · ${date}`,
    chartA11y: (games: number, from: number, to: number, total: string) =>
      `ELO over ${games} matches: from ${from} to ${to}, ${total}.`,
    chartFooter: (games: number, total: string) =>
      `${games} ${games === 1 ? 'match' : 'matches'} · ${total} overall · tap the chart to see each one`,
    bestElo: 'Best',
    formLetter: { win: 'W', loss: 'L', draw: 'D' } as Record<MatchResult, string>,
    ofTotal: (total: number) => `of ${total.toLocaleString()}`,
    title: 'Competitive',
    history: 'History',
    position: 'Position',
    inARow: 'In a row',
    inARowA11y: 'Wins in a row',
    recentForm: 'Your latest matches',
  },
  'pt-BR': {
    result: (r: MatchResult | null) => (r ? RESULTS_PT[r] : 'Sem resultado'),
    deletedPlayer: 'Jogador excluído',
    matchA11y: (
      result: string,
      forfeited: boolean,
      opponent: string,
      score: number,
      opponentScore: number,
      delta: string | null,
    ) =>
      `${result}${forfeited ? ' por abandono' : ''} contra ${opponent}, ${score} a ${opponentScore}${delta ? `, ${delta} ELO` : ''}`,
    noElo: ' · sem ELO',
    noEloA11y: ', sem ELO',
    evolutionError: 'Não conseguimos carregar sua evolução.',
    loading: 'Carregando…',
    evolutionEmpty: 'Sua evolução aparece depois da sua primeira partida ranked.',
    matchesError: 'Não conseguimos carregar suas partidas.',
    matchesEmpty:
      'Você ainda não jogou nenhuma partida. Elas vão aparecer aqui quando o Ranked abrir.',
    start: (date: string) => `Início · ${date}`,
    chartA11y: (games: number, from: number, to: number, total: string) =>
      `Evolução do ELO em ${games} ${games === 1 ? 'partida' : 'partidas'}: de ${from} a ${to}, ${total}.`,
    chartFooter: (games: number, total: string) =>
      `${games} ${games === 1 ? 'partida' : 'partidas'} · ${total} no total · toque no gráfico para ver cada uma`,
    bestElo: 'Recorde',
    formLetter: { win: 'V', loss: 'D', draw: 'E' } as Record<MatchResult, string>,
    ofTotal: (total: number) => `de ${total.toLocaleString()}`,
    title: 'Competitivo',
    history: 'Histórico',
    position: 'Posição',
    inARow: 'Seguidas',
    inARowA11y: 'Vitórias seguidas',
    recentForm: 'Suas últimas partidas',
  },
  it: {
    result: (r: MatchResult | null) => (r ? RESULTS_IT[r] : 'Nessun risultato'),
    deletedPlayer: 'Giocatore eliminato',
    matchA11y: (
      result: string,
      forfeited: boolean,
      opponent: string,
      score: number,
      opponentScore: number,
      delta: string | null,
    ) =>
      `${result}${forfeited ? ' per abbandono' : ''} contro ${opponent}, ${score} a ${opponentScore}${delta ? `, ${delta} ELO` : ''}`,
    noElo: ' · senza ELO',
    noEloA11y: ', senza ELO',
    evolutionError: 'Non siamo riusciti a caricare il tuo andamento.',
    loading: 'Caricamento…',
    evolutionEmpty: 'Il tuo andamento compare dopo la tua prima partita ranked.',
    matchesError: 'Non siamo riusciti a caricare le tue partite.',
    matchesEmpty: 'Non hai ancora giocato partite. Le vedrai qui quando aprirà il Ranked.',
    start: (date: string) => `Inizio · ${date}`,
    chartA11y: (games: number, from: number, to: number, total: string) =>
      `Andamento dell’ELO in ${games} ${games === 1 ? 'partita' : 'partite'}: da ${from} a ${to}, ${total}.`,
    chartFooter: (games: number, total: string) =>
      `${games} ${games === 1 ? 'partita' : 'partite'} · ${total} in totale · tocca il grafico per vederle una per una`,
    bestElo: 'Record',
    formLetter: { win: 'V', loss: 'S', draw: 'P' } as Record<MatchResult, string>,
    ofTotal: (total: number) => `su ${total.toLocaleString()}`,
    title: 'Competitivo',
    history: 'Storico',
    position: 'Posizione',
    inARow: 'Di fila',
    inARowA11y: 'Vittorie di fila',
    recentForm: 'Le tue ultime partite',
  },
  fr: {
    result: (r: MatchResult | null) => (r ? RESULTS_FR[r] : 'Aucun résultat'),
    deletedPlayer: 'Joueur supprimé',
    matchA11y: (
      result: string,
      forfeited: boolean,
      opponent: string,
      score: number,
      opponentScore: number,
      delta: string | null,
    ) =>
      `${result}${forfeited ? ' par abandon' : ''} contre ${opponent}, ${score} à ${opponentScore}${delta ? `, ${delta} ELO` : ''}`,
    noElo: ' · sans ELO',
    noEloA11y: ', sans ELO',
    evolutionError: 'Impossible de charger ton évolution.',
    loading: 'Chargement…',
    evolutionEmpty: 'Ton évolution apparaît après ta première partie Ranked.',
    matchesError: 'Impossible de charger tes parties.',
    matchesEmpty: 'Tu n’as pas encore joué de partie. Tu les verras ici à l’ouverture du Ranked.',
    start: (date: string) => `Début · ${date}`,
    chartA11y: (games: number, from: number, to: number, total: string) =>
      `Évolution de l’ELO sur ${games} ${games <= 1 ? 'partie' : 'parties'} : de ${from} à ${to}, ${total}.`,
    chartFooter: (games: number, total: string) =>
      `${games} ${games <= 1 ? 'partie' : 'parties'} · ${total} au total · touche le graphique pour voir chaque partie`,
    bestElo: 'Record',
    formLetter: { win: 'V', loss: 'D', draw: 'N' } as Record<MatchResult, string>,
    ofTotal: (total: number) => `sur ${total.toLocaleString()}`,
    title: 'Compétitif',
    history: 'Historique',
    position: 'Position',
    inARow: 'De suite',
    inARowA11y: 'Victoires d’affilée',
    recentForm: 'Tes dernières parties',
  },
});

const REASONS_ES: Record<ReportReason, string> = {
  sexual: 'Contenido sexual',
  violent: 'Violencia',
  hateful: 'Ofensiva o discriminatoria',
  impersonation: 'Se hace pasar por otra persona',
  other: 'Otro motivo',
};
const REASONS_EN: Record<ReportReason, string> = {
  sexual: 'Sexual content',
  violent: 'Violence',
  hateful: 'Offensive or hateful',
  impersonation: 'Pretending to be someone else',
  other: 'Something else',
};
const REASONS_PT: Record<ReportReason, string> = {
  sexual: 'Conteúdo sexual',
  violent: 'Violência',
  hateful: 'Ofensiva ou discriminatória',
  impersonation: 'Está se passando por outra pessoa',
  other: 'Outro motivo',
};
const REASONS_IT: Record<ReportReason, string> = {
  sexual: 'Contenuti sessuali',
  violent: 'Violenza',
  hateful: 'Offensiva o discriminatoria',
  impersonation: 'Si spaccia per un’altra persona',
  other: 'Altro motivo',
};
const REASONS_FR: Record<ReportReason, string> = {
  sexual: 'Contenu sexuel',
  violent: 'Violence',
  hateful: 'Offensante ou discriminatoire',
  impersonation: 'Se fait passer pour quelqu’un d’autre',
  other: 'Autre raison',
};

/** Reportar la foto de otro jugador (ReportPhotoButton). */
export const reportStrings = defineStrings({
  es: {
    reason: (r: ReportReason) => REASONS_ES[r],
    hidden: 'Gracias por avisar. La foto se ocultó.',
    review: 'Gracias por avisar. Vamos a revisar la foto.',
    triggerA11y: (username: string) => `Reportar la foto de perfil de ${username}`,
    trigger: 'Reportar foto',
    title: 'Reportar foto de perfil',
    body: (username: string) =>
      `¿Por qué no debería verse la foto de @${username}? Tu reporte es anónimo.`,
    send: 'Enviar reporte',
    cancel: 'Cancelar',
  },
  en: {
    reason: (r: ReportReason) => REASONS_EN[r],
    hidden: 'Thanks for letting us know. The photo is now hidden.',
    review: 'Thanks for letting us know. We’ll review the photo.',
    triggerA11y: (username: string) => `Report ${username}’s profile photo`,
    trigger: 'Report photo',
    title: 'Report profile photo',
    body: (username: string) =>
      `Why shouldn’t @${username}’s photo be shown? Your report is anonymous.`,
    send: 'Send report',
    cancel: 'Cancel',
  },
  'pt-BR': {
    reason: (r: ReportReason) => REASONS_PT[r],
    hidden: 'Obrigado por avisar. A foto foi ocultada.',
    review: 'Obrigado por avisar. Vamos analisar a foto.',
    triggerA11y: (username: string) => `Denunciar a foto de perfil de ${username}`,
    trigger: 'Denunciar foto',
    title: 'Denunciar foto de perfil',
    body: (username: string) =>
      `Por que a foto de @${username} não deveria aparecer? Sua denúncia é anônima.`,
    send: 'Enviar denúncia',
    cancel: 'Cancelar',
  },
  it: {
    reason: (r: ReportReason) => REASONS_IT[r],
    hidden: 'Grazie per la segnalazione. La foto è stata nascosta.',
    review: 'Grazie per la segnalazione. Controlleremo la foto.',
    triggerA11y: (username: string) => `Segnala la foto profilo di ${username}`,
    trigger: 'Segnala foto',
    title: 'Segnala foto profilo',
    body: (username: string) =>
      `Perché la foto di @${username} non dovrebbe essere visibile? La tua segnalazione è anonima.`,
    send: 'Invia segnalazione',
    cancel: 'Annulla',
  },
  fr: {
    reason: (r: ReportReason) => REASONS_FR[r],
    hidden: 'Merci pour ton signalement. La photo a été masquée.',
    review: 'Merci pour ton signalement. On va vérifier la photo.',
    triggerA11y: (username: string) => `Signaler la photo de profil de ${username}`,
    trigger: 'Signaler la photo',
    title: 'Signaler une photo de profil',
    body: (username: string) =>
      `Pourquoi la photo de @${username} ne devrait-elle pas être visible ? Ton signalement est anonyme.`,
    send: 'Envoyer le signalement',
    cancel: 'Annuler',
  },
});

// --- Títulos de logro que llegan del servidor (title_es = «Erudito · Nivel 2»): por id de nivel.

/**
 * «Erudito · Nivel 2» / «Scholar · Level 2» / «Erudito · Nível 2» / «Erudito · Livello 2». Sin
 * coincidencia, el título que mandó el servidor.
 */
export function achievementTitleById(id: string, fallback: string, ui: InterfaceLanguage): string {
  const titles = FAMILY_TITLES[ui];
  const levelWord = LEVEL_WORD[ui];
  if (!titles || !levelWord) return fallback;
  for (const family of ACHIEVEMENT_FAMILIES) {
    const i = family.tiers.findIndex((t) => t.id === id);
    if (i >= 0) return `${titles[family.metric] ?? family.title} · ${levelWord} ${i + 1}`;
  }
  return fallback;
}

/**
 * Título de logro que llega sólo como texto en español («Erudito · Nivel 2», el title_es de
 * shared/achievements.ts `tierTitle`), sin id: p. ej. el feed de amigos. Se reconoce la familia y el
 * nivel y se traduce; si no coincide, queda el texto del servidor.
 */
export function achievementTitleFromEs(title: string, ui: InterfaceLanguage): string {
  if (ui === 'es') return title;
  const match = /^(.*) · Nivel (\d+)$/.exec(title);
  if (!match) return title;
  const family = ACHIEVEMENT_FAMILIES.find((f) => f.title === match[1]);
  const tier = family?.tiers[Number(match[2]) - 1];
  return tier ? achievementTitleById(tier.id, title, ui) : title;
}

export function useAchievementTitle() {
  const ui = useInterfaceLanguage();
  return (id: string, fallback: string) => achievementTitleById(id, fallback, ui);
}
