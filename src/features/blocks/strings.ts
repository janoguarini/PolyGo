import { defineStrings } from '@/i18n';

/** Bloquear y desbloquear jugadores (perfil de otro jugador y Ajustes). */
export const blockStrings = defineStrings({
  es: {
    blockA11y: (username: string) => `Bloquear a ${username}`,
    block: 'Bloquear',
    confirmTitle: (username: string) => `¿Bloquear a @${username}?`,
    effectRanked: '• No van a volver a cruzarse en ranked.',
    effectChallenges: '• No va a poder entrar a tus desafíos.',
    effectVisibility:
      '• Ninguno de los dos va a poder ver el perfil del otro (en la clasificación siguen apareciendo).',
    noNotice: 'No le avisamos. Puedes desbloquearlo cuando quieras desde Ajustes.',
    confirm: 'Sí, bloquear',
    cancel: 'Cancelar',
    loadError: 'No pudimos cargar los usuarios bloqueados.',
    empty: 'No bloqueaste a nadie. Para bloquear a alguien, abre su perfil desde la clasificación.',
    unblock: 'Desbloquear',
  },
  en: {
    blockA11y: (username: string) => `Block ${username}`,
    block: 'Block',
    confirmTitle: (username: string) => `Block @${username}?`,
    effectRanked: '• You won’t be matched in Ranked again.',
    effectChallenges: '• They won’t be able to join your challenges.',
    effectVisibility:
      '• Neither of you will be able to see the other’s profile (you both still appear on the leaderboard).',
    noNotice: 'We won’t notify them. You can unblock them anytime in Settings.',
    confirm: 'Yes, block',
    cancel: 'Cancel',
    loadError: 'We couldn’t load your blocked users.',
    empty: 'You haven’t blocked anyone. To block someone, open their profile from the leaderboard.',
    unblock: 'Unblock',
  },
  'pt-BR': {
    blockA11y: (username: string) => `Bloquear ${username}`,
    block: 'Bloquear',
    confirmTitle: (username: string) => `Bloquear @${username}?`,
    effectRanked: '• Vocês não vão mais se enfrentar no Ranked.',
    effectChallenges: '• Essa pessoa não vai poder entrar nos seus desafios.',
    effectVisibility:
      '• Nenhum dos dois vai poder ver o perfil do outro (na classificação continuam aparecendo).',
    noNotice: 'Não avisamos a pessoa. Você pode desbloquear quando quiser em Ajustes.',
    confirm: 'Sim, bloquear',
    cancel: 'Cancelar',
    loadError: 'Não conseguimos carregar os usuários bloqueados.',
    empty:
      'Você não bloqueou ninguém. Para bloquear alguém, abra o perfil da pessoa na classificação.',
    unblock: 'Desbloquear',
  },
  it: {
    blockA11y: (username: string) => `Blocca ${username}`,
    block: 'Blocca',
    confirmTitle: (username: string) => `Bloccare @${username}?`,
    effectRanked: '• Non vi incontrerete più in Ranked.',
    effectChallenges: '• Non potrà entrare nelle tue sfide.',
    effectVisibility:
      '• Nessuno dei due potrà vedere il profilo dell’altro (in classifica restate visibili).',
    noNotice: 'Non lo avvisiamo. Puoi sbloccarlo quando vuoi dalle Impostazioni.',
    confirm: 'Sì, blocca',
    cancel: 'Annulla',
    loadError: 'Non siamo riusciti a caricare gli utenti bloccati.',
    empty: 'Non hai bloccato nessuno. Per bloccare qualcuno, apri il suo profilo dalla classifica.',
    unblock: 'Sblocca',
  },
  fr: {
    blockA11y: (username: string) => `Bloquer ${username}`,
    block: 'Bloquer',
    confirmTitle: (username: string) => `Bloquer @${username} ?`,
    effectRanked: '• Vous ne vous affronterez plus en Ranked.',
    effectChallenges: '• Il ne pourra plus rejoindre tes défis.',
    effectVisibility:
      '• Aucun de vous deux ne pourra voir le profil de l’autre (vous restez visibles dans le classement).',
    noNotice: 'On ne le prévient pas. Tu peux le débloquer quand tu veux dans les Réglages.',
    confirm: 'Oui, bloquer',
    cancel: 'Annuler',
    loadError: 'Impossible de charger les utilisateurs bloqués.',
    empty:
      'Tu n’as bloqué personne. Pour bloquer quelqu’un, ouvre son profil depuis le classement.',
    unblock: 'Débloquer',
  },
});
