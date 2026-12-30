import { defineStrings } from '@/i18n';

/** Tarjetas de logros para compartir (src/features/share). */
export const shareStrings = defineStrings({
  es: {
    // Encabezado de la tarjeta
    levelOverline: 'NIVEL COMPLETO',
    // Frase grande de la tarjeta (language = nombre del idioma en minúscula)
    levelHeadline: (level: string) => `¡Terminé el nivel ${level}!`,
    levelSub: (language: string) => `de ${language}`,
    // Pie de la tarjeta
    joinWithCode: (code: string) => `Súmate con mi código ${code}`,
    // Pantalla para compartir
    shareTitle: '¡Cuéntale a tus amigos!',
    shareBody: (polys: number) => `Comparte tu logro y gana ${polys} Polys.`,
    shareBodyDone: 'Comparte tu logro con tus amigos.',
    shareButton: (polys: number) => `Compartir · +${polys}`,
    shareButtonDone: 'Compartir',
    instagram: 'Compartir en Instagram',
    moreOptions: 'Otras opciones',
    copyLink: 'Copiar mi link',
    linkCopied: '¡Link copiado!',
    notNow: 'Ahora no',
    shareError: 'No se pudo compartir. Inténtalo de nuevo.',
    shareDialogTitle: 'Compartir logro',
    shareMessage: (code: string | null, link: string) =>
      code
        ? `¡Mira mi logro en PolyGo! Súmate con mi código ${code} 👉 ${link}`
        : `¡Mira mi logro en PolyGo! 👉 ${link}`,
    cardA11y: (headline: string, sub: string) => `Tarjeta para compartir: ${headline} ${sub}`,
    // Festejos que abren la tarjeta
    shareAchievement: 'Compartir logro',
    levelDoneTitle: (level: string) => `¡Terminaste ${level}!`,
    streakMilestone: (days: number) => `¡Hito de ${days} días!`,
  },
  en: {
    levelOverline: 'LEVEL COMPLETE',
    levelHeadline: (level: string) => `I finished level ${level}!`,
    levelSub: (language: string) => `in ${language}`,
    joinWithCode: (code: string) => `Join with my code ${code}`,
    shareTitle: 'Tell your friends!',
    shareBody: (polys: number) => `Share your achievement and earn ${polys} Polys.`,
    shareBodyDone: 'Share your achievement with your friends.',
    shareButton: (polys: number) => `Share · +${polys}`,
    shareButtonDone: 'Share',
    instagram: 'Share to Instagram',
    moreOptions: 'More options',
    copyLink: 'Copy my link',
    linkCopied: 'Link copied!',
    notNow: 'Not now',
    shareError: "Couldn't share. Try again.",
    shareDialogTitle: 'Share achievement',
    shareMessage: (code: string | null, link: string) =>
      code
        ? `Check out my achievement on PolyGo! Join with my code ${code} 👉 ${link}`
        : `Check out my achievement on PolyGo! 👉 ${link}`,
    cardA11y: (headline: string, sub: string) => `Share card: ${headline} ${sub}`,
    shareAchievement: 'Share achievement',
    levelDoneTitle: (level: string) => `You finished ${level}!`,
    streakMilestone: (days: number) => `${days}-day milestone!`,
  },
  'pt-BR': {
    levelOverline: 'NÍVEL CONCLUÍDO',
    levelHeadline: (level: string) => `Terminei o nível ${level}!`,
    levelSub: (language: string) => `de ${language}`,
    joinWithCode: (code: string) => `Entre com meu código ${code}`,
    shareTitle: 'Conte para seus amigos!',
    shareBody: (polys: number) => `Compartilhe sua conquista e ganhe ${polys} Polys.`,
    shareBodyDone: 'Compartilhe sua conquista com seus amigos.',
    shareButton: (polys: number) => `Compartilhar · +${polys}`,
    shareButtonDone: 'Compartilhar',
    instagram: 'Compartilhar no Instagram',
    moreOptions: 'Outras opções',
    copyLink: 'Copiar meu link',
    linkCopied: 'Link copiado!',
    notNow: 'Agora não',
    shareError: 'Não foi possível compartilhar. Tente de novo.',
    shareDialogTitle: 'Compartilhar conquista',
    shareMessage: (code: string | null, link: string) =>
      code
        ? `Olha minha conquista no PolyGo! Entre com meu código ${code} 👉 ${link}`
        : `Olha minha conquista no PolyGo! 👉 ${link}`,
    cardA11y: (headline: string, sub: string) => `Cartão para compartilhar: ${headline} ${sub}`,
    shareAchievement: 'Compartilhar conquista',
    levelDoneTitle: (level: string) => `Você terminou o ${level}!`,
    streakMilestone: (days: number) => `Marco de ${days} dias!`,
  },
  it: {
    levelOverline: 'LIVELLO COMPLETATO',
    levelHeadline: (level: string) => `Ho finito il livello ${level}!`,
    levelSub: (language: string) => `di ${language}`,
    joinWithCode: (code: string) => `Unisciti con il mio codice ${code}`,
    shareTitle: 'Dillo ai tuoi amici!',
    shareBody: (polys: number) => `Condividi il tuo traguardo e ottieni ${polys} Polys.`,
    shareBodyDone: 'Condividi il tuo traguardo con i tuoi amici.',
    shareButton: (polys: number) => `Condividi · +${polys}`,
    shareButtonDone: 'Condividi',
    instagram: 'Condividi su Instagram',
    moreOptions: 'Altre opzioni',
    copyLink: 'Copia il mio link',
    linkCopied: 'Link copiato!',
    notNow: 'Non ora',
    shareError: 'Non è stato possibile condividere. Riprova.',
    shareDialogTitle: 'Condividi traguardo',
    shareMessage: (code: string | null, link: string) =>
      code
        ? `Guarda il mio traguardo su PolyGo! Unisciti con il mio codice ${code} 👉 ${link}`
        : `Guarda il mio traguardo su PolyGo! 👉 ${link}`,
    cardA11y: (headline: string, sub: string) => `Scheda da condividere: ${headline} ${sub}`,
    shareAchievement: 'Condividi traguardo',
    levelDoneTitle: (level: string) => `Hai finito ${level}!`,
    streakMilestone: (days: number) => `Traguardo di ${days} giorni!`,
  },
  fr: {
    levelOverline: 'NIVEAU TERMINÉ',
    levelHeadline: (level: string) => `J’ai terminé le niveau ${level} !`,
    levelSub: (language: string) => `en ${language}`,
    joinWithCode: (code: string) => `Rejoins-moi avec mon code ${code}`,
    shareTitle: 'Dis-le à tes amis !',
    shareBody: (polys: number) => `Partage ton succès et gagne ${polys} Polys.`,
    shareBodyDone: 'Partage ton succès avec tes amis.',
    shareButton: (polys: number) => `Partager · +${polys}`,
    shareButtonDone: 'Partager',
    instagram: 'Partager sur Instagram',
    moreOptions: 'Autres options',
    copyLink: 'Copier mon lien',
    linkCopied: 'Lien copié !',
    notNow: 'Pas maintenant',
    shareError: 'Impossible de partager. Réessaie.',
    shareDialogTitle: 'Partager un succès',
    shareMessage: (code: string | null, link: string) =>
      code
        ? `Regarde mon succès sur PolyGo ! Rejoins-moi avec mon code ${code} 👉 ${link}`
        : `Regarde mon succès sur PolyGo ! 👉 ${link}`,
    cardA11y: (headline: string, sub: string) => `Carte à partager : ${headline} ${sub}`,
    shareAchievement: 'Partager le succès',
    levelDoneTitle: (level: string) => `Tu as terminé ${level} !`,
    streakMilestone: (days: number) => `Cap des ${days} jours !`,
  },
});
