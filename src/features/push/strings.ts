import { defineStrings } from '@/i18n';

/** Los pedidos de permiso de la prueba «permiso-al-registro»: el registro, la racha perdida y el rango. */
export const pushAskStrings = defineStrings({
  es: {
    signupTitle: '¿A qué hora vas a defender tu racha?',
    signupBody: 'Te avisamos solo si ese día todavía no practicaste.',
    hours: { 12: 'Mediodía', 18: 'Tarde', 21: 'Noche' },
    signupNote: 'Al elegir, tu teléfono te pedirá permiso. Puedes cambiar la hora en tu perfil.',
    signupDone: (hour: string) => `Listo. Nos vemos a las ${hour} 🦊`,
    lostTitle: (days: number) => `Tu racha de ${days} días se apagó 💔`,
    lostTitleOne: 'Tu racha se apagó 💔',
    lostBody: 'Activa los avisos y la próxima vez te escribimos antes de que se apague.',
    rankTitle: (rank: string) => `¡Llegaste a ${rank}! 🏆`,
    rankBody:
      'Activa los avisos para seguir subiendo: te decimos cuando te falte poco para el próximo rango.',
    accept: 'Activar avisos',
    later: 'Ahora no',
    done: 'Listo, te avisamos 🦊',
  },
  en: {
    signupTitle: 'What time will you defend your streak?',
    signupBody: 'We’ll only remind you if you haven’t practiced that day.',
    hours: { 12: 'Noon', 18: 'Evening', 21: 'Night' },
    signupNote:
      'Once you choose, your phone will ask for permission. You can change the time in your profile.',
    signupDone: (hour: string) => `All set. See you at ${hour} 🦊`,
    lostTitle: (days: number) => `You lost a streak of ${days} days 💔`,
    lostTitleOne: 'You lost your streak 💔',
    lostBody: 'Turn on reminders and next time we’ll warn you before it happens.',
    rankTitle: (rank: string) => `You reached ${rank}! 🏆`,
    rankBody:
      'Turn on reminders to keep climbing: we’ll tell you when you’re close to the next rank.',
    accept: 'Turn on reminders',
    later: 'Not now',
    done: 'Done, we’ll let you know 🦊',
  },
  'pt-BR': {
    signupTitle: 'A que horas você vai defender sua sequência?',
    signupBody: 'A gente só avisa se você ainda não praticou no dia.',
    hours: { 12: 'Meio-dia', 18: 'Fim de tarde', 21: 'Noite' },
    signupNote:
      'Depois de escolher, seu celular vai pedir permissão. Dá para mudar o horário no seu perfil.',
    signupDone: (hour: string) => `Combinado. Até as ${hour} 🦊`,
    lostTitle: (days: number) => `Você perdeu sua sequência de ${days} dias 💔`,
    lostTitleOne: 'Você perdeu sua sequência 💔',
    lostBody: 'Ative os avisos e da próxima vez a gente te chama antes de perder.',
    rankTitle: (rank: string) => `Você chegou a ${rank}! 🏆`,
    rankBody:
      'Ative os avisos para continuar subindo: a gente fala quando faltar pouco para o próximo rank.',
    accept: 'Ativar avisos',
    later: 'Agora não',
    done: 'Pronto, a gente te avisa 🦊',
  },
  it: {
    signupTitle: 'A che ora difenderai la tua serie?',
    signupBody: 'Ti avvisiamo solo se quel giorno non hai ancora fatto pratica.',
    hours: { 12: 'Mezzogiorno', 18: 'Tardo pomeriggio', 21: 'Sera' },
    signupNote:
      'Dopo la scelta, il telefono ti chiederà il permesso. Puoi cambiare l’orario nel tuo profilo.',
    signupDone: (hour: string) => `Fatto. Ci vediamo alle ${hour} 🦊`,
    lostTitle: (days: number) => `Hai perso la tua serie di ${days} giorni 💔`,
    lostTitleOne: 'Hai perso la tua serie 💔',
    lostBody: 'Attiva gli avvisi e la prossima volta ti scriviamo prima che succeda.',
    rankTitle: (rank: string) => `Hai raggiunto ${rank}! 🏆`,
    rankBody:
      'Attiva gli avvisi per continuare a salire: ti diciamo quando manca poco al prossimo rango.',
    accept: 'Attiva gli avvisi',
    later: 'Non ora',
    done: 'Fatto, ti avvisiamo noi 🦊',
  },
  fr: {
    signupTitle: 'À quelle heure vas-tu défendre ta série ?',
    signupBody: 'On te prévient seulement si tu n’as pas encore pratiqué ce jour-là.',
    hours: { 12: 'Midi', 18: 'Fin de journée', 21: 'Soir' },
    signupNote:
      'Après ton choix, ton téléphone te demandera l’autorisation. Tu peux changer l’heure dans ton profil.',
    signupDone: (hour: string) => `C’est noté. À ${hour} 🦊`,
    lostTitle: (days: number) => `Tu as perdu ta série de ${days} jours 💔`,
    lostTitleOne: 'Tu as perdu ta série 💔',
    lostBody: 'Active les rappels et la prochaine fois, on t’écrit avant que ça arrive.',
    rankTitle: (rank: string) => `Tu as atteint ${rank} ! 🏆`,
    rankBody:
      'Active les rappels pour continuer à monter : on te dit quand tu es près du prochain rang.',
    accept: 'Activer les rappels',
    later: 'Pas maintenant',
    done: 'C’est noté, on te prévient 🦊',
  },
});
