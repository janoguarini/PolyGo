import { defineStrings } from '@/i18n';

import type { WidgetContent, WordCardKind } from './content';

/**
 * Textos de los widgets y de su tarjeta en Repaso. El widget corre aislado (sin imports ni estado de
 * la app): todo lo que muestra viaja en sus props, así que los textos se eligen con getStrings al
 * sincronizar. En la tarjeta, lo justo: la imagen explica más que el texto.
 *
 * Los nombres de la galería de widgets («Racha», «Palabra») son fijos en app.json (expo-widgets no los
 * traduce): la guía los cita tal cual en todos los idiomas.
 */
export const widgetStrings = defineStrings({
  es: {
    /** Widget «Racha»: texto bajo el número. */
    streakDays: (n: number): string => (n === 1 ? 'día de racha' : 'días de racha'),
    labels: {
      daily: 'PALABRA DEL DÍA',
      review: 'PARA REPASAR',
      mistake: 'TE COSTÓ',
      new: 'PALABRA NUEVA',
      studied: 'TU PALABRA',
    } satisfies Record<WordCardKind, string>,
    emptyText: 'Abre PolyGo',
    emptyTranslation: 'para cargar tus palabras',
    /** Textos fijos del widget «Pregunta rápida» (QuizProps.ui). */
    quiz: {
      empty: 'Abre PolyGo para cargar preguntas',
      done: 'RONDA TERMINADA',
      again: 'Otra ronda',
      question: 'PREGUNTA',
      correct: '¡Correcto!',
      was: 'Era:',
      result: 'Ver resultado',
      next: 'Siguiente',
    },
    /** Qué palabras muestra «Palabra» (elegir es de Plus). */
    options: {
      mixed: { title: 'Variado', caption: 'Del día, repaso y nuevas' },
      studied: { title: 'Ya estudiadas', caption: 'Las que ya aprendiste' },
      new: { title: 'Nuevas', caption: 'Las que todavía no viste' },
      review: { title: 'Para repasar', caption: 'Vencidas y las que te cuestan' },
    } satisfies Record<WidgetContent, { title: string; caption: string }>,
    // Tarjeta de widgets (pestaña Repaso)
    cardTitle: 'Widgets',
    cardSubtitle: 'Tu racha y tus palabras, sin abrir la app',
    streakName: 'Racha',
    wordName: 'Palabra',
    placeHome: 'Inicio',
    placeLock: 'Bloqueo',
    wordFree: '1 por día',
    wordPlus: 'Cada hora',
    previewDaily: 'PALABRA DEL DÍA',
    plusPitch: 'Con Plus: una palabra nueva cada hora y eliges cuáles',
    pickerTitle: 'Palabras del widget',
    add: 'Agregar widgets',
    unavailable: 'Hace falta la app instalada (no funciona en Expo Go)',
    guideTitle: 'Agrega tus widgets',
    guide: {
      /** iOS: la racha va en inicio y la palabra en la pantalla bloqueada. */
      ios: {
        streak: [
          'Mantén presionada la pantalla de inicio y toca «Editar»',
          '«Agregar widget» → PolyGo → «Racha»',
        ],
        word: [
          'Mantén presionada la pantalla bloqueada y toca «Personalizar»',
          'Toca los widgets → PolyGo → «Palabra»',
        ],
      },
      /** Android: los dos en inicio (no hay widgets de pantalla bloqueada en teléfonos). */
      android: [
        'Mantén presionado un espacio vacío de la pantalla de inicio',
        '«Widgets» → PolyGo → arrastra «Racha» o «Palabra»',
      ],
    },
    guideDone: 'Entendido',
    /** Aviso en inicio (una vez, tras 3 lecciones): que agregue el widget de la racha. */
    prompt: {
      title: (days: number): string =>
        days >= 2 ? `¡Protege tus ${days} días de racha!` : '¡Que no se apague tu racha!',
      body: 'Pon el widget en tu pantalla de inicio: tu zorro te recuerda estudiar cada vez que mires el celular.',
      add: 'Agregar widget',
      later: 'Ahora no',
      stepsTitle: 'Así de fácil',
      done: '¡Listo!',
    },
  },
  en: {
    // En inglés se dice «5 day streak» en singular, también con varios días.
    streakDays: (_days: number) => 'day streak',
    labels: {
      daily: 'WORD OF THE DAY',
      review: 'TO REVIEW',
      mistake: 'TRICKY ONE',
      new: 'NEW WORD',
      studied: 'YOUR WORD',
    },
    emptyText: 'Open PolyGo',
    emptyTranslation: 'to load your words',
    quiz: {
      empty: 'Open PolyGo to load questions',
      done: 'ROUND COMPLETE',
      again: 'Play again',
      question: 'QUESTION',
      correct: 'Correct!',
      was: 'Answer:',
      result: 'See results',
      next: 'Next',
    },
    options: {
      mixed: { title: 'Mixed', caption: 'Daily, review and new' },
      studied: { title: 'Learned', caption: 'The ones you already learned' },
      new: { title: 'New', caption: 'The ones you haven’t seen yet' },
      review: { title: 'To review', caption: 'Overdue and the tricky ones' },
    },
    cardTitle: 'Widgets',
    cardSubtitle: 'Your streak and your words, without opening the app',
    streakName: 'Streak',
    wordName: 'Word',
    placeHome: 'Home',
    placeLock: 'Lock screen',
    wordFree: '1 a day',
    wordPlus: 'Every hour',
    previewDaily: 'WORD OF THE DAY',
    plusPitch: 'With Plus: a new word every hour, and you choose which',
    pickerTitle: 'Widget words',
    add: 'Add widgets',
    unavailable: 'Needs the installed app (doesn’t work in Expo Go)',
    guideTitle: 'Add your widgets',
    guide: {
      ios: {
        streak: [
          'Touch and hold your Home Screen, then tap “Edit”',
          '“Add Widget” → PolyGo → “Racha” (streak)',
        ],
        word: [
          'Touch and hold your Lock Screen, then tap “Customize”',
          'Tap the widgets area → PolyGo → “Palabra” (word)',
        ],
      },
      android: [
        'Touch and hold an empty spot on your Home Screen',
        '“Widgets” → PolyGo → drag “Racha” or “Palabra”',
      ],
    },
    guideDone: 'Got it',
    prompt: {
      title: (days: number) =>
        days >= 2 ? `Protect your ${days}-day streak!` : 'Don’t let your streak go out!',
      body: 'Add the widget to your Home Screen: your fox reminds you to study every time you check your phone.',
      add: 'Add widget',
      later: 'Not now',
      stepsTitle: 'It’s this easy',
      done: 'Done!',
    },
  },
  'pt-BR': {
    streakDays: (n: number) => (n === 1 ? 'dia de ofensiva' : 'dias de ofensiva'),
    labels: {
      daily: 'PALAVRA DO DIA',
      review: 'PARA REVISAR',
      mistake: 'FOI DIFÍCIL',
      new: 'PALAVRA NOVA',
      studied: 'SUA PALAVRA',
    },
    emptyText: 'Abra o PolyGo',
    emptyTranslation: 'para carregar suas palavras',
    quiz: {
      empty: 'Abra o PolyGo para carregar perguntas',
      done: 'RODADA CONCLUÍDA',
      again: 'Outra rodada',
      question: 'PERGUNTA',
      correct: 'Correto!',
      was: 'Era:',
      result: 'Ver resultado',
      next: 'Próxima',
    },
    options: {
      mixed: { title: 'Variado', caption: 'Do dia, revisão e novas' },
      studied: { title: 'Já estudadas', caption: 'As que você já aprendeu' },
      new: { title: 'Novas', caption: 'As que você ainda não viu' },
      review: { title: 'Para revisar', caption: 'Vencidas e as mais difíceis' },
    },
    cardTitle: 'Widgets',
    cardSubtitle: 'Sua ofensiva e suas palavras, sem abrir o app',
    streakName: 'Ofensiva',
    wordName: 'Palavra',
    placeHome: 'Início',
    placeLock: 'Bloqueio',
    wordFree: '1 por dia',
    wordPlus: 'A cada hora',
    previewDaily: 'PALAVRA DO DIA',
    plusPitch: 'Com o Plus: uma palavra nova a cada hora, e você escolhe quais',
    pickerTitle: 'Palavras do widget',
    add: 'Adicionar widgets',
    unavailable: 'Precisa do app instalado (não funciona no Expo Go)',
    guideTitle: 'Adicione seus widgets',
    guide: {
      ios: {
        streak: [
          'Toque e segure a tela de início e toque em «Editar»',
          '«Adicionar widget» → PolyGo → «Racha» (ofensiva)',
        ],
        word: [
          'Toque e segure a tela bloqueada e toque em «Personalizar»',
          'Toque nos widgets → PolyGo → «Palabra» (palavra)',
        ],
      },
      android: [
        'Toque e segure um espaço vazio da tela inicial',
        '«Widgets» → PolyGo → arraste «Racha» ou «Palabra»',
      ],
    },
    guideDone: 'Entendi',
    prompt: {
      title: (days: number) =>
        days >= 2 ? `Proteja seus ${days} dias de ofensiva!` : 'Não deixe sua ofensiva apagar!',
      body: 'Coloque o widget na tela de início: sua raposa lembra você de estudar toda vez que olhar o celular.',
      add: 'Adicionar widget',
      later: 'Agora não',
      stepsTitle: 'Simples assim',
      done: 'Pronto!',
    },
  },
  it: {
    streakDays: (n: number) => (n === 1 ? 'giorno di fila' : 'giorni di fila'),
    labels: {
      daily: 'PAROLA DEL GIORNO',
      review: 'DA RIPASSARE',
      mistake: 'PAROLA OSTICA',
      new: 'PAROLA NUOVA',
      studied: 'LA TUA PAROLA',
    },
    emptyText: 'Apri PolyGo',
    emptyTranslation: 'per caricare le tue parole',
    quiz: {
      empty: 'Apri PolyGo per caricare le domande',
      done: 'ROUND FINITO',
      again: 'Un altro round',
      question: 'DOMANDA',
      correct: 'Esatto!',
      was: 'Era:',
      result: 'Vedi il risultato',
      next: 'Avanti',
    },
    options: {
      mixed: { title: 'Misto', caption: 'Del giorno, ripasso e nuove' },
      studied: { title: 'Già studiate', caption: 'Quelle che hai già imparato' },
      new: { title: 'Nuove', caption: 'Quelle che non hai ancora visto' },
      review: { title: 'Da ripassare', caption: 'Scadute e quelle più ostiche' },
    },
    cardTitle: 'Widget',
    cardSubtitle: 'La tua serie e le tue parole, senza aprire l’app',
    streakName: 'Serie',
    wordName: 'Parola',
    placeHome: 'Home',
    placeLock: 'Blocco',
    wordFree: '1 al giorno',
    wordPlus: 'Ogni ora',
    previewDaily: 'PAROLA DEL GIORNO',
    plusPitch: 'Con Plus: una parola nuova ogni ora, e scegli quali',
    pickerTitle: 'Parole del widget',
    add: 'Aggiungi widget',
    unavailable: 'Serve l’app installata (non funziona su Expo Go)',
    guideTitle: 'Aggiungi i tuoi widget',
    guide: {
      ios: {
        streak: [
          'Tieni premuto sulla schermata Home e tocca «Modifica»',
          '«Aggiungi widget» → PolyGo → «Racha» (serie)',
        ],
        word: [
          'Tieni premuto sulla schermata bloccata e tocca «Personalizza»',
          'Tocca i widget → PolyGo → «Palabra» (parola)',
        ],
      },
      android: [
        'Tieni premuto su uno spazio vuoto della schermata Home',
        '«Widget» → PolyGo → trascina «Racha» o «Palabra»',
      ],
    },
    guideDone: 'Ho capito',
    prompt: {
      title: (days: number) =>
        days >= 2 ? `Proteggi la tua serie di ${days} giorni!` : 'Non far spegnere la tua serie!',
      body: 'Metti il widget nella schermata Home: la tua volpe ti ricorda di studiare ogni volta che guardi il telefono.',
      add: 'Aggiungi widget',
      later: 'Non ora',
      stepsTitle: 'È facilissimo',
      done: 'Fatto!',
    },
  },
  fr: {
    streakDays: (n: number) => (n === 1 ? 'jour de série' : 'jours de série'),
    labels: {
      daily: 'MOT DU JOUR',
      review: 'À RÉVISER',
      mistake: 'MOT DIFFICILE',
      new: 'NOUVEAU MOT',
      studied: 'TON MOT',
    },
    emptyText: 'Ouvre PolyGo',
    emptyTranslation: 'pour charger tes mots',
    quiz: {
      empty: 'Ouvre PolyGo pour charger des questions',
      done: 'MANCHE TERMINÉE',
      again: 'Encore une manche',
      question: 'QUESTION',
      correct: 'Bravo !',
      was: 'Réponse :',
      result: 'Voir le résultat',
      next: 'Suivant',
    },
    options: {
      mixed: { title: 'Varié', caption: 'Du jour, révision et nouveaux' },
      studied: { title: 'Déjà appris', caption: 'Ceux que tu as déjà appris' },
      new: { title: 'Nouveaux', caption: 'Ceux que tu n’as pas encore vus' },
      review: { title: 'À réviser', caption: 'En retard et les plus difficiles' },
    },
    cardTitle: 'Widgets',
    cardSubtitle: 'Ta série et tes mots, sans ouvrir l’app',
    streakName: 'Série',
    wordName: 'Mot',
    placeHome: 'Accueil',
    placeLock: 'Verrouillage',
    wordFree: '1 par jour',
    wordPlus: 'Chaque heure',
    previewDaily: 'MOT DU JOUR',
    plusPitch: 'Avec Plus : un nouveau mot chaque heure, et tu choisis lesquels',
    pickerTitle: 'Mots du widget',
    add: 'Ajouter des widgets',
    unavailable: 'Il faut l’app installée (ne marche pas dans Expo Go)',
    guideTitle: 'Ajoute tes widgets',
    guide: {
      ios: {
        streak: [
          'Appuie longuement sur l’écran d’accueil, puis touche « Modifier »',
          '« Ajouter un widget » → PolyGo → « Racha » (série)',
        ],
        word: [
          'Appuie longuement sur l’écran verrouillé, puis touche « Personnaliser »',
          'Touche les widgets → PolyGo → « Palabra » (mot)',
        ],
      },
      android: [
        'Appuie longuement sur un espace vide de l’écran d’accueil',
        '« Widgets » → PolyGo → fais glisser « Racha » ou « Palabra »',
      ],
    },
    guideDone: 'Compris',
    prompt: {
      title: (days: number) =>
        days >= 2 ? `Protège ta série de ${days} jours !` : 'Ne laisse pas ta série s’éteindre !',
      body: 'Ajoute le widget sur ton écran d’accueil : ton renard te rappelle d’étudier chaque fois que tu regardes ton téléphone.',
      add: 'Ajouter le widget',
      later: 'Pas maintenant',
      stepsTitle: 'C’est tout simple',
      done: 'C’est fait !',
    },
  },
});
