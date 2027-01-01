import { defineStrings } from '..';

/** Enlaces compartidos que abren la app (src/app/enlace.tsx). */
export const smartLinkStrings = defineStrings({
  es: {
    notFoundTitle: 'No encontramos este contenido',
    notFoundBody: 'Puede que el enlace esté incompleto o que la cuenta ya no exista.',
    goHome: 'Ir al inicio',
  },
  en: {
    notFoundTitle: 'We couldn’t find this',
    notFoundBody: 'The link may be incomplete, or the account no longer exists.',
    goHome: 'Go home',
  },
  'pt-BR': {
    notFoundTitle: 'Não encontramos este conteúdo',
    notFoundBody: 'O link pode estar incompleto ou a conta não existe mais.',
    goHome: 'Ir para o início',
  },
  it: {
    notFoundTitle: 'Non abbiamo trovato questo contenuto',
    notFoundBody: 'Il link potrebbe essere incompleto o l’account non esiste più.',
    goHome: 'Vai all’inizio',
  },
  fr: {
    notFoundTitle: 'Contenu introuvable',
    notFoundBody: 'Le lien est peut-être incomplet, ou le compte n’existe plus.',
    goHome: 'Aller à l’accueil',
  },
});
