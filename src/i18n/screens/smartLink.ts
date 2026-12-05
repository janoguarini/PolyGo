import { defineStrings } from '..';

/** Enlaces compartidos que abren la app (src/app/enlace.tsx) y el botón «Compartir victoria». */
export const smartLinkStrings = defineStrings({
  es: {
    notFoundTitle: 'No encontramos este contenido',
    notFoundBody: 'Puede que el enlace esté incompleto o que la cuenta ya no exista.',
    goHome: 'Ir al inicio',
    shareVictory: 'Compartir victoria',
    victoryMessage: (link: string) =>
      `¡Acabo de ganar una partida en PolyGo! 🏆 ¿Crees que puedes superarme? Descarga la app y desafíame:\n${link}`,
  },
  en: {
    notFoundTitle: 'We couldn’t find this',
    notFoundBody: 'The link may be incomplete, or the account no longer exists.',
    goHome: 'Go home',
    shareVictory: 'Share victory',
    victoryMessage: (link: string) =>
      `I just won a match on PolyGo! 🏆 Think you can beat me? Get the app and challenge me:\n${link}`,
  },
  'pt-BR': {
    notFoundTitle: 'Não encontramos este conteúdo',
    notFoundBody: 'O link pode estar incompleto ou a conta não existe mais.',
    goHome: 'Ir para o início',
    shareVictory: 'Compartilhar vitória',
    victoryMessage: (link: string) =>
      `Acabei de ganhar uma partida no PolyGo! 🏆 Acha que consegue me superar? Baixe o app e me desafie:\n${link}`,
  },
  it: {
    notFoundTitle: 'Non abbiamo trovato questo contenuto',
    notFoundBody: 'Il link potrebbe essere incompleto o l’account non esiste più.',
    goHome: 'Vai all’inizio',
    shareVictory: 'Condividi la vittoria',
    victoryMessage: (link: string) =>
      `Ho appena vinto una partita su PolyGo! 🏆 Pensi di potermi battere? Scarica l’app e sfidami:\n${link}`,
  },
  fr: {
    notFoundTitle: 'Contenu introuvable',
    notFoundBody: 'Le lien est peut-être incomplet, ou le compte n’existe plus.',
    goHome: 'Aller à l’accueil',
    shareVictory: 'Partager la victoire',
    victoryMessage: (link: string) =>
      `Je viens de gagner une partie sur PolyGo ! 🏆 Tu crois pouvoir me battre ? Télécharge l’app et défie-moi :\n${link}`,
  },
});
