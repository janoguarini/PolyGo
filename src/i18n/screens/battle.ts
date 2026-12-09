import { languageConfig } from '@shared/languages';

import { defineStrings } from '..';
import { languageName } from '../languages';

/** Nombres de los idiomas en portugués e italiano, por código del curso. */
const PT_LANGUAGE_NAMES: Record<string, string> = {
  en: 'inglês',
  it: 'italiano',
  pt: 'português',
  zh: 'chinês (mandarim)',
  de: 'alemão',
  ja: 'japonês',
  fr: 'francês',
  es: 'espanhol',
};
const IT_LANGUAGE_NAMES: Record<string, string> = {
  en: 'inglese',
  it: 'italiano',
  pt: 'portoghese',
  zh: 'cinese (mandarino)',
  de: 'tedesco',
  ja: 'giapponese',
  fr: 'francese',
  es: 'spagnolo',
};
const ptLanguage = (code: string | null | undefined) => {
  const config = languageConfig(code);
  return PT_LANGUAGE_NAMES[config.code] ?? config.name;
};
const itLanguage = (code: string | null | undefined) => {
  const config = languageConfig(code);
  return IT_LANGUAGE_NAMES[config.code] ?? config.name;
};

/** Pantalla de partida (src/app/battle.tsx). */
export const battleScreenStrings = defineStrings({
  es: {
    noMatchesIn: (code: string | null | undefined) =>
      `Todavía no hay partidas en ${languageName(code, 'es').toLowerCase()}`,
    noMatchesBody:
      'Las partidas se habilitan cuando el nivel A1 de este idioma esté completo. Para jugar, cambia a otro idioma desde tu perfil.',
    back: 'Volver',
    serverMissingDev:
      'Falta o es inválida EXPO_PUBLIC_BATTLE_SERVER_URL (en desarrollo puede ser http). Los desafíos con amigos siguen funcionando.',
    serverMissing:
      'No pudimos conectar esta versión de PolyGo con el servidor de partidas. Puedes seguir desafiando a tus amigos.',
    leaveTitle: '¿Abandonar la partida?',
    leaveFriendly: 'Abandonar cuenta como derrota en el desafío (no mueve el ELO).',
    leaveRanked: 'Abandonar cuenta como derrota y te baja el ELO.',
    keepPlaying: 'Seguir jugando',
    forfeit: 'Abandonar',
    exit: 'Salir',
    forfeitHint: 'Abandonar cuenta como derrota',
    exitHint: 'Vuelve a la pantalla anterior',
    labelFriendly: 'DESAFÍO · SIN ELO',
    labelPractice: 'WORD RUSH · PRÁCTICA',
    labelUnrated: 'WORD RUSH · SIN ELO',
    labelCalibration: (used: number, limit: number) => `RANKED · CALIBRACIÓN ${used}/${limit}`,
    labelRanked: 'RANKED · WORD RUSH',
    noteUnrated: 'Partida sin ELO: ganes o pierdas, tu ELO no cambia.',
    noteCalibration: (used: number, limit: number) =>
      `Partida de calibración ${used} de ${limit}: mueve tu ELO.`,
    noteCompetitive: 'Partida clasificatoria: mueve tu ELO.',
    preparing: 'Preparando la partida…',
    declinedTitle: (name: string | undefined) =>
      name ? `@${name} no puede ahora` : 'Tu amigo no puede ahora',
    challengeFailedTitle: 'No se pudo entrar al desafío',
    createOwnChallenge: 'Crear mi propio desafío',
    searching: 'Buscando rival…',
    waitingA11y: (mm: number, ss: string) => `Esperando ${mm} minutos ${ss} segundos`,
    searchingSub: (language: string | null) =>
      language ? `Buscando a alguien de tu nivel en ${language}` : 'Buscando a alguien de tu nivel',
    cancelSearch: 'Cancelar búsqueda',
    opponentFound: '¡Rival encontrado!',
    you: 'Tú',
    rules:
      '75 segundos, las mismas preguntas para los dos. Correcta +100 (+50 por rapidez), incorrecta −50. Encadena aciertos: la racha suma hasta +30.',
    waitingOpponent: 'Esperando a tu rival…',
    ready: '¡Listo!',
    confirmIn: (s: number) => `Confirma en ${s} s o la partida se cancela.`,
    go: '¡Ya!',
    timeUp: '¡Tiempo! Calculando el resultado…',
    allAnswered: 'Respondiste todas. Esperando el final…',
    cancelledTitle: 'Partida cancelada',
    missedEndTitle: 'Te perdiste el final',
    missedEndBody:
      'La partida terminó mientras estabas desconectado. Mira el resultado en tu historial.',
    newChallenge: 'Nuevo desafío',
    practiceAgain: 'Practicar de nuevo',
    findAnother: 'Buscar otra partida',
    shareMessage: (code: string, language: string, link: string) =>
      `¡Te desafío en PolyGo! 60 segundos de duelo ${languageConfig(language).inName}, tú contra mí. Entra con el código ${code} (Amigos → ¡Desafiar! → Tengo un código) o toca: ${link}`,
    waitingFor: (name: string) => `Esperando a @${name}`,
    inviteSent: 'Le llegó tu invitación en la app. Cuando la acepte, la partida empieza sola.',
    inviteNote:
      'Amistoso: no mueve el ELO. Deja esta pantalla abierta: si la cierras, la invitación se cancela.',
    cancelInvite: 'Cancelar invitación',
    inviteSentShort: 'Invitación enviada',
    challengeCreated: 'Desafío creado',
    passCode: 'Pásale este código a tu amigo. Cuando entre, la partida empieza sola.',
    codeA11y: (spelled: string) => `Código ${spelled}`,
    shareChallenge: 'Compartir desafío',
    codeNote:
      'Amistoso: no mueve el ELO. Deja esta pantalla abierta mientras esperas; el código vence en 15 minutos.',
    cancelChallenge: 'Cancelar desafío',
    waitingRival: 'Esperando rival…',
    codeLanguage: 'IDIOMA',
    codeDifficulty: 'DIFICULTAD',
    yourCode: 'TU CÓDIGO',
    startMatch: 'Empezar',
    waitingFriend: 'Esperando a tu amigo…',
    waitingHostStart: (name: string) => `Esperando que ${name} empiece…`,
    leaveRoom: 'Salir de la sala',
    backToRoom: 'Volver a la sala',
    roomNote:
      'Amistoso: no mueve el ELO. El código es siempre el mismo mientras tengas esta sala abierta.',
    playerA11y: (name: string, elo: string | null) =>
      `${name}, ${elo !== null ? `${elo} ELO` : 'sin posicionar'}`,
  },
  en: {
    noMatchesIn: (code: string | null | undefined) =>
      `No matches in ${languageName(code, 'en')} yet`,
    noMatchesBody:
      'Matches open up once the A1 level for this language is complete. To play, switch to another language from your profile.',
    back: 'Back',
    serverMissingDev:
      'EXPO_PUBLIC_BATTLE_SERVER_URL is missing or invalid (in development it can be http). Friend challenges still work.',
    serverMissing:
      'We couldn’t connect this version of PolyGo to the match server. You can still challenge your friends.',
    leaveTitle: 'Leave the match?',
    leaveFriendly: 'Leaving counts as a loss in the challenge (ELO doesn’t change).',
    leaveRanked: 'Leaving counts as a loss and lowers your ELO.',
    keepPlaying: 'Keep playing',
    forfeit: 'Leave',
    exit: 'Exit',
    forfeitHint: 'Leaving counts as a loss',
    exitHint: 'Goes back to the previous screen',
    labelFriendly: 'CHALLENGE · NO ELO',
    labelPractice: 'WORD RUSH · PRACTICE',
    labelUnrated: 'WORD RUSH · NO ELO',
    labelCalibration: (used: number, limit: number) => `RANKED · CALIBRATION ${used}/${limit}`,
    labelRanked: 'RANKED · WORD RUSH',
    noteUnrated: 'No-ELO match: win or lose, your ELO stays the same.',
    noteCalibration: (used: number, limit: number) =>
      `Calibration match ${used} of ${limit}: it changes your ELO.`,
    noteCompetitive: 'Ranked match: it changes your ELO.',
    preparing: 'Getting the match ready…',
    declinedTitle: (name: string | undefined) =>
      name ? `@${name} can’t play right now` : 'Your friend can’t play right now',
    challengeFailedTitle: 'Couldn’t join the challenge',
    createOwnChallenge: 'Create my own challenge',
    searching: 'Looking for an opponent…',
    waitingA11y: (mm: number, ss: string) => `Waiting ${mm} minutes ${ss} seconds`,
    searchingSub: (language: string | null) =>
      language
        ? `Looking for someone at your level in ${language}`
        : 'Looking for someone at your level',
    cancelSearch: 'Cancel search',
    opponentFound: 'Opponent found!',
    you: 'You',
    rules:
      '75 seconds, the same questions for both of you. Correct +100 (+50 for speed), wrong −50. Chain correct answers: your streak adds up to +30.',
    waitingOpponent: 'Waiting for your opponent…',
    ready: 'Ready!',
    confirmIn: (s: number) => `Confirm within ${s} s or the match is canceled.`,
    go: 'Go!',
    timeUp: 'Time’s up! Calculating the result…',
    allAnswered: 'You answered them all. Waiting for the end…',
    cancelledTitle: 'Match canceled',
    missedEndTitle: 'You missed the ending',
    missedEndBody:
      'The match ended while you were disconnected. Check the result in your match history.',
    newChallenge: 'New challenge',
    practiceAgain: 'Practice again',
    findAnother: 'Find another match',
    shareMessage: (code: string, language: string, link: string) =>
      `I challenge you on PolyGo! A 60-second ${languageName(language, 'en')} duel, you vs. me. Join with the code ${code} (Friends → Challenge! → I have a code) or tap: ${link}`,
    waitingFor: (name: string) => `Waiting for @${name}`,
    inviteSent:
      'Your invite reached them in the app. Once they accept, the match starts on its own.',
    inviteNote:
      'Friendly: ELO doesn’t change. Keep this screen open: if you close it, the invite is canceled.',
    cancelInvite: 'Cancel invite',
    inviteSentShort: 'Invite sent',
    challengeCreated: 'Challenge created',
    passCode: 'Give this code to your friend. Once they join, the match starts on its own.',
    codeA11y: (spelled: string) => `Code ${spelled}`,
    shareChallenge: 'Share challenge',
    codeNote:
      'Friendly: ELO doesn’t change. Keep this screen open while you wait; the code expires in 15 minutes.',
    cancelChallenge: 'Cancel challenge',
    waitingRival: 'Waiting for a rival…',
    codeLanguage: 'LANGUAGE',
    codeDifficulty: 'DIFFICULTY',
    yourCode: 'YOUR CODE',
    startMatch: 'Start',
    waitingFriend: 'Waiting for your friend…',
    waitingHostStart: (name: string) => `Waiting for ${name} to start…`,
    leaveRoom: 'Leave room',
    backToRoom: 'Back to the room',
    roomNote: 'Friendly: no ELO change. The code stays the same while this room is open.',
    playerA11y: (name: string, elo: string | null) =>
      `${name}, ${elo !== null ? `${elo} ELO` : 'unranked'}`,
  },
  'pt-BR': {
    noMatchesIn: (code: string | null | undefined) =>
      `Ainda não há partidas em ${ptLanguage(code)}`,
    noMatchesBody:
      'As partidas são liberadas quando o nível A1 deste idioma estiver completo. Para jogar, mude para outro idioma no seu perfil.',
    back: 'Voltar',
    serverMissingDev:
      'EXPO_PUBLIC_BATTLE_SERVER_URL está faltando ou é inválida (em desenvolvimento pode ser http). Os desafios com amigos continuam funcionando.',
    serverMissing:
      'Não conseguimos conectar esta versão do PolyGo ao servidor de partidas. Você ainda pode desafiar seus amigos.',
    leaveTitle: 'Abandonar a partida?',
    leaveFriendly: 'Abandonar conta como derrota no desafio (não mexe no ELO).',
    leaveRanked: 'Abandonar conta como derrota e diminui seu ELO.',
    keepPlaying: 'Continuar jogando',
    forfeit: 'Abandonar',
    exit: 'Sair',
    forfeitHint: 'Abandonar conta como derrota',
    exitHint: 'Volta para a tela anterior',
    labelFriendly: 'DESAFIO · SEM ELO',
    labelPractice: 'WORD RUSH · TREINO',
    labelUnrated: 'WORD RUSH · SEM ELO',
    labelCalibration: (used: number, limit: number) => `RANKED · CALIBRAÇÃO ${used}/${limit}`,
    labelRanked: 'RANKED · WORD RUSH',
    noteUnrated: 'Partida sem ELO: ganhando ou perdendo, seu ELO não muda.',
    noteCalibration: (used: number, limit: number) =>
      `Partida de calibração ${used} de ${limit}: mexe no seu ELO.`,
    noteCompetitive: 'Partida ranqueada: mexe no seu ELO.',
    preparing: 'Preparando a partida…',
    declinedTitle: (name: string | undefined) =>
      name ? `@${name} não pode agora` : 'Seu amigo não pode agora',
    challengeFailedTitle: 'Não foi possível entrar no desafio',
    createOwnChallenge: 'Criar meu próprio desafio',
    searching: 'Procurando rival…',
    waitingA11y: (mm: number, ss: string) => `Esperando ${mm} minutos ${ss} segundos`,
    searchingSub: (language: string | null) =>
      language ? `Procurando alguém do seu nível em ${language}` : 'Procurando alguém do seu nível',
    cancelSearch: 'Cancelar busca',
    opponentFound: 'Rival encontrado!',
    you: 'Você',
    rules:
      '75 segundos, as mesmas perguntas para os dois. Certa +100 (+50 por rapidez), errada −50. Emende acertos: a sequência soma até +30.',
    waitingOpponent: 'Esperando seu rival…',
    ready: 'Pronto!',
    confirmIn: (s: number) => `Confirme em ${s} s ou a partida será cancelada.`,
    go: 'Valendo!',
    timeUp: 'Tempo! Calculando o resultado…',
    allAnswered: 'Você respondeu todas. Esperando o final…',
    cancelledTitle: 'Partida cancelada',
    missedEndTitle: 'Você perdeu o final',
    missedEndBody:
      'A partida terminou enquanto você estava desconectado. Veja o resultado no seu histórico.',
    newChallenge: 'Novo desafio',
    practiceAgain: 'Treinar de novo',
    findAnother: 'Buscar outra partida',
    shareMessage: (code: string, language: string, link: string) =>
      `Te desafio no PolyGo! Um duelo de 60 segundos em ${ptLanguage(language)}, você contra mim. Entre com o código ${code} (Amigos → Desafiar! → Tenho um código) ou toque: ${link}`,
    waitingFor: (name: string) => `Esperando @${name}`,
    inviteSent: 'Seu convite chegou no app. Quando aceitarem, a partida começa sozinha.',
    inviteNote:
      'Amistoso: não mexe no ELO. Deixe esta tela aberta: se você fechar, o convite é cancelado.',
    cancelInvite: 'Cancelar convite',
    inviteSentShort: 'Convite enviado',
    challengeCreated: 'Desafio criado',
    passCode: 'Passe este código para seu amigo. Quando ele entrar, a partida começa sozinha.',
    codeA11y: (spelled: string) => `Código ${spelled}`,
    shareChallenge: 'Compartilhar desafio',
    codeNote:
      'Amistoso: não mexe no ELO. Deixe esta tela aberta enquanto espera; o código expira em 15 minutos.',
    cancelChallenge: 'Cancelar desafio',
    waitingRival: 'Esperando rival…',
    codeLanguage: 'IDIOMA',
    codeDifficulty: 'DIFICULDADE',
    yourCode: 'SEU CÓDIGO',
    startMatch: 'Começar',
    waitingFriend: 'Esperando seu amigo…',
    waitingHostStart: (name: string) => `Esperando ${name} começar…`,
    leaveRoom: 'Sair da sala',
    backToRoom: 'Voltar para a sala',
    roomNote:
      'Amistoso: não mexe no ELO. O código é sempre o mesmo enquanto esta sala estiver aberta.',
    playerA11y: (name: string, elo: string | null) =>
      `${name}, ${elo !== null ? `${elo} ELO` : 'sem classificação'}`,
  },
  it: {
    noMatchesIn: (code: string | null | undefined) =>
      `Non ci sono ancora partite in ${itLanguage(code)}`,
    noMatchesBody:
      'Le partite si sbloccano quando il livello A1 di questa lingua è completo. Per giocare, passa a un’altra lingua dal tuo profilo.',
    back: 'Indietro',
    serverMissingDev:
      'EXPO_PUBLIC_BATTLE_SERVER_URL manca o non è valida (in sviluppo può essere http). Le sfide con gli amici continuano a funzionare.',
    serverMissing:
      'Non siamo riusciti a collegare questa versione di PolyGo al server delle partite. Puoi comunque sfidare i tuoi amici.',
    leaveTitle: 'Abbandonare la partita?',
    leaveFriendly: 'Abbandonare conta come sconfitta nella sfida (l’ELO non cambia).',
    leaveRanked: 'Abbandonare conta come sconfitta e ti fa perdere ELO.',
    keepPlaying: 'Continua a giocare',
    forfeit: 'Abbandona',
    exit: 'Esci',
    forfeitHint: 'Abbandonare conta come sconfitta',
    exitHint: 'Torna alla schermata precedente',
    labelFriendly: 'SFIDA · SENZA ELO',
    labelPractice: 'WORD RUSH · ALLENAMENTO',
    labelUnrated: 'WORD RUSH · SENZA ELO',
    labelCalibration: (used: number, limit: number) => `RANKED · CALIBRAZIONE ${used}/${limit}`,
    labelRanked: 'RANKED · WORD RUSH',
    noteUnrated: 'Partita senza ELO: che tu vinca o perda, il tuo ELO non cambia.',
    noteCalibration: (used: number, limit: number) =>
      `Partita di calibrazione ${used} di ${limit}: cambia il tuo ELO.`,
    noteCompetitive: 'Partita classificata: cambia il tuo ELO.',
    preparing: 'Stiamo preparando la partita…',
    declinedTitle: (name: string | undefined) =>
      name ? `@${name} non può ora` : 'Il tuo amico non può ora',
    challengeFailedTitle: 'Impossibile entrare nella sfida',
    createOwnChallenge: 'Crea la mia sfida',
    searching: 'Ricerca avversario…',
    waitingA11y: (mm: number, ss: string) => `In attesa da ${mm} minuti ${ss} secondi`,
    searchingSub: (language: string | null) =>
      language
        ? `Cerchiamo qualcuno del tuo livello in ${language}`
        : 'Cerchiamo qualcuno del tuo livello',
    cancelSearch: 'Annulla ricerca',
    opponentFound: 'Avversario trovato!',
    you: 'Tu',
    rules:
      '75 secondi, le stesse domande per entrambi. Giusta +100 (+50 per la velocità), sbagliata −50. Concatena risposte giuste: la serie aggiunge fino a +30.',
    waitingOpponent: 'In attesa del tuo avversario…',
    ready: 'Pronto!',
    confirmIn: (s: number) => `Conferma entro ${s} s o la partita viene annullata.`,
    go: 'Via!',
    timeUp: 'Tempo scaduto! Calcolo del risultato…',
    allAnswered: 'Hai risposto a tutte. In attesa della fine…',
    cancelledTitle: 'Partita annullata',
    missedEndTitle: 'Ti sei perso il finale',
    missedEndBody:
      'La partita è finita mentre eri disconnesso. Guarda il risultato nella tua cronologia.',
    newChallenge: 'Nuova sfida',
    practiceAgain: 'Allenati di nuovo',
    findAnother: 'Cerca un’altra partita',
    shareMessage: (code: string, language: string, link: string) =>
      `Ti sfido su PolyGo! Un duello di 60 secondi in ${itLanguage(language)}, tu contro me. Entra con il codice ${code} (Amici → Sfida! → Ho un codice) o tocca: ${link}`,
    waitingFor: (name: string) => `In attesa di @${name}`,
    inviteSent: 'Il tuo invito è arrivato nell’app. Quando lo accetta, la partita parte da sola.',
    inviteNote:
      'Amichevole: l’ELO non cambia. Tieni aperta questa schermata: se la chiudi, l’invito viene annullato.',
    cancelInvite: 'Annulla invito',
    inviteSentShort: 'Invito inviato',
    challengeCreated: 'Sfida creata',
    passCode: 'Passa questo codice al tuo amico. Quando entra, la partita parte da sola.',
    codeA11y: (spelled: string) => `Codice ${spelled}`,
    shareChallenge: 'Condividi la sfida',
    codeNote:
      'Amichevole: l’ELO non cambia. Tieni aperta questa schermata mentre aspetti; il codice scade tra 15 minuti.',
    cancelChallenge: 'Annulla sfida',
    waitingRival: 'In attesa di un rivale…',
    codeLanguage: 'LINGUA',
    codeDifficulty: 'DIFFICOLTÀ',
    yourCode: 'IL TUO CODICE',
    startMatch: 'Inizia',
    waitingFriend: 'In attesa del tuo amico…',
    waitingHostStart: (name: string) => `In attesa che ${name} inizi…`,
    leaveRoom: 'Esci dalla stanza',
    backToRoom: 'Torna alla stanza',
    roomNote: 'Amichevole: non cambia l’ELO. Il codice resta lo stesso finché la stanza è aperta.',
    playerA11y: (name: string, elo: string | null) =>
      `${name}, ${elo !== null ? `${elo} ELO` : 'non classificato'}`,
  },
  fr: {
    noMatchesIn: (code: string | null | undefined) =>
      `Pas encore de matchs en ${languageName(code, 'fr').toLowerCase()}`,
    noMatchesBody:
      'Les matchs s’ouvrent quand le niveau A1 de cette langue est complet. Pour jouer, passe à une autre langue depuis ton profil.',
    back: 'Retour',
    serverMissingDev:
      'EXPO_PUBLIC_BATTLE_SERVER_URL manque ou est invalide (en développement, ça peut être http). Les défis entre amis marchent toujours.',
    serverMissing:
      'Impossible de connecter cette version de PolyGo au serveur de matchs. Tu peux toujours défier tes amis.',
    leaveTitle: 'Abandonner le match ?',
    leaveFriendly: 'Abandonner compte comme une défaite dans le défi (l’ELO ne bouge pas).',
    leaveRanked: 'Abandonner compte comme une défaite et te fait perdre de l’ELO.',
    keepPlaying: 'Continuer à jouer',
    forfeit: 'Abandonner',
    exit: 'Quitter',
    forfeitHint: 'Abandonner compte comme une défaite',
    exitHint: 'Revient à l’écran précédent',
    labelFriendly: 'DÉFI · SANS ELO',
    labelPractice: 'WORD RUSH · ENTRAÎNEMENT',
    labelUnrated: 'WORD RUSH · SANS ELO',
    labelCalibration: (used: number, limit: number) => `RANKED · CALIBRAGE ${used}/${limit}`,
    labelRanked: 'RANKED · WORD RUSH',
    noteUnrated: 'Match sans ELO : que tu gagnes ou que tu perdes, ton ELO ne change pas.',
    noteCalibration: (used: number, limit: number) =>
      `Match de calibrage ${used} sur ${limit} : il fait bouger ton ELO.`,
    noteCompetitive: 'Match classé : il fait bouger ton ELO.',
    preparing: 'Préparation du match…',
    declinedTitle: (name: string | undefined) =>
      name ? `@${name} ne peut pas jouer maintenant` : 'Ton ami ne peut pas jouer maintenant',
    challengeFailedTitle: 'Impossible de rejoindre le défi',
    createOwnChallenge: 'Créer mon propre défi',
    searching: 'Recherche d’un adversaire…',
    waitingA11y: (mm: number, ss: string) => `En attente depuis ${mm} minutes ${ss} secondes`,
    searchingSub: (language: string | null) =>
      language
        ? `On cherche quelqu’un de ton niveau en ${language}`
        : 'On cherche quelqu’un de ton niveau',
    cancelSearch: 'Annuler la recherche',
    opponentFound: 'Adversaire trouvé !',
    you: 'Toi',
    rules:
      '75 secondes, les mêmes questions pour vous deux. Bonne réponse +100 (+50 pour la rapidité), mauvaise −50. Enchaîne les bonnes réponses : la série rapporte jusqu’à +30.',
    waitingOpponent: 'En attente de ton adversaire…',
    ready: 'Prêt !',
    confirmIn: (s: number) => `Confirme d’ici ${s} s ou le match est annulé.`,
    go: 'Go !',
    timeUp: 'Temps écoulé ! Calcul du résultat…',
    allAnswered: 'Tu as tout répondu. En attente de la fin…',
    cancelledTitle: 'Match annulé',
    missedEndTitle: 'Tu as raté la fin',
    missedEndBody:
      'Le match s’est terminé pendant que tu étais déconnecté. Regarde le résultat dans ton historique.',
    newChallenge: 'Nouveau défi',
    practiceAgain: 'S’entraîner encore',
    findAnother: 'Chercher un autre match',
    shareMessage: (code: string, language: string, link: string) =>
      `Je te défie sur PolyGo ! Un duel de 60 secondes en ${languageName(language, 'fr').toLowerCase()}, toi contre moi. Entre le code ${code} (Amis → Défier ! → J’ai un code) ou touche : ${link}`,
    waitingFor: (name: string) => `En attente de @${name}`,
    inviteSent:
      'Ton invitation est arrivée dans l’app. Dès qu’elle est acceptée, le match démarre tout seul.',
    inviteNote:
      'Match amical : l’ELO ne bouge pas. Garde cet écran ouvert : si tu le fermes, l’invitation est annulée.',
    cancelInvite: 'Annuler l’invitation',
    inviteSentShort: 'Invitation envoyée',
    challengeCreated: 'Défi créé',
    passCode: 'Donne ce code à ton ami. Dès qu’il entre, le match démarre tout seul.',
    codeA11y: (spelled: string) => `Code ${spelled}`,
    shareChallenge: 'Partager le défi',
    codeNote:
      'Match amical : l’ELO ne bouge pas. Garde cet écran ouvert pendant que tu attends ; le code expire dans 15 minutes.',
    cancelChallenge: 'Annuler le défi',
    waitingRival: 'En attente d’un rival…',
    codeLanguage: 'LANGUE',
    codeDifficulty: 'DIFFICULTÉ',
    yourCode: 'TON CODE',
    startMatch: 'Commencer',
    waitingFriend: 'En attente de ton ami…',
    waitingHostStart: (name: string) => `En attente que ${name} commence…`,
    leaveRoom: 'Quitter le salon',
    backToRoom: 'Retour au salon',
    roomNote: 'Amical : ne change pas l’ELO. Le code reste le même tant que ce salon est ouvert.',
    playerA11y: (name: string, elo: string | null) =>
      `${name}, ${elo !== null ? `${elo} ELO` : 'non classé'}`,
  },
});
