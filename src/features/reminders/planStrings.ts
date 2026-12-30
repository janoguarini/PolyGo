import { defineStrings } from '@/i18n';

/**
 * Textos del calendario nuevo (plan.ts). Dos versiones por aviso; lo que va entre llaves lo completa la
 * app. `titleOne` reemplaza al título cuando el número es 1.
 */
export const planStrings = defineStrings({
  es: {
    first_lesson: {
      a: {
        title: '🦊 Te registraste… ¿y?',
        body: 'Tu primera lección dura unos 2 minutos. Menos que elegir qué ver.',
      },
      b: {
        title: '👀 Tu primera lección sigue sin estrenar',
        body: 'Son unos 2 minutos. Después me dices si valió la pena.',
      },
    },
    second_day: {
      a: {
        title: '🔥 Ayer empezaste una racha',
        body: 'Hoy se ve si iba en serio. Una lección y son 2 días.',
      },
      b: {
        title: '👀 ¿Un día y ya está?',
        body: 'Haz el segundo. Unos 2 minutos y tu racha sigue viva.',
      },
    },
    streak: {
      a: {
        title: '🔥 {días} días seguidos. ¿Hoy la cortas?',
        body: 'A mí no me mires, la racha es tuya.',
      },
      b: {
        title: '😤 {días} días no se hacen solos',
        body: 'Falta el de hoy. Una lección corta y listo.',
      },
    },
    last_call: {
      a: {
        title: '🚨 Quedan 3 horas: {días} días en juego',
        body: 'Una lección o una Ranked de 60 segundos y la salvas.',
        titleOne: '🚨 Quedan 3 horas: 1 día en juego',
      },
      b: {
        title: '⏳ Tu racha de {días} días termina a medianoche',
        body: 'Todavía llegas. Después no hay excusa que valga.',
        titleOne: '⏳ Tu racha de 1 día termina a medianoche',
      },
    },
    streak_lost: {
      a: {
        title: '💔 Se cortó tu racha de {días} días',
        body: 'Duele, pero ya sabes el camino. Hoy empieza otra.',
      },
      b: {
        title: '🧊 Racha: cero',
        body: 'Ya llegaste a {días} una vez. ¿Cuánto tardas en superarlo?',
      },
    },
    rank_near: {
      a: {
        title: '⚔️ Te faltan {puntos} de ELO para {rango}',
        body: '60 segundos. ¿Te animas o lo dejas para otro día?',
      },
      b: {
        title: '👑 {rango} está a {puntos} puntos',
        body: 'Tan cerca y sin jugar. Qué calma la tuya.',
      },
    },
    last_ranked_lost: {
      a: {
        title: '😤 Tu última Ranked fue derrota',
        body: '¿Se queda así? 60 segundos para cambiarlo.',
      },
      b: { title: '🥊 La última la perdiste', body: 'Yo jugaría otra. Una partida, 60 segundos.' },
    },
    energy_full: {
      a: {
        title: '⚡ Energía a tope: 5 de 5',
        body: 'La última vez te quedaste sin. Hoy no tienes excusa.',
      },
      b: { title: '🔋 Energía llena. ¿Y tus ganas?', body: 'Te alcanza para 5 lecciones.' },
    },
    word: {
      a: { title: '{bandera} ¿Qué significa «{palabra}»?', body: 'Si dudaste, toca y averígualo.' },
      b: { title: '🤔 «{palabra}»: ¿la sabes o la adivinas?', body: 'Compruébalo en 10 segundos.' },
    },
    comeback: {
      a: {
        title: '🦊 Tu {idioma} pregunta por ti',
        body: 'Yo también, pero él insiste más. Una lección y retomas.',
      },
      b: {
        title: '👀 {días} días sin verte por aquí',
        body: '¿Nos ponemos al día? Con unos 2 minutos alcanza.',
      },
    },
    goodbye: {
      a: {
        title: '🦊 Último recordatorio, lo prometo',
        body: 'No insisto más. Tu progreso queda guardado para cuando quieras.',
      },
      b: {
        title: '👋 Me callo, pero no me voy',
        body: 'Cuando quieras, seguimos donde lo dejaste.',
      },
    },
    last_moment_ios: {
      many: {
        title: '🔥 Tu racha de {días} días muere en 40 minutos',
        body: 'Una Ranked dura 60 segundos. Te sobra tiempo.',
      },
      one: {
        title: '⏳ 40 minutos para tu segundo día',
        body: 'Una Ranked dura 60 segundos. Si no, vuelves a cero.',
      },
    },
    last_moment_android: {
      many: {
        title: '🔥 Tu racha de {días} días muere a medianoche',
        body: 'Una Ranked dura 60 segundos. Te sobra tiempo.',
      },
      one: {
        title: '⏳ Tu segundo día se juega antes de medianoche',
        body: 'Una Ranked dura 60 segundos. Si no, vuelves a cero.',
      },
    },
    savedTitle: '🧊 Un protector cuida tu racha hoy',
  },
  en: {
    first_lesson: {
      a: {
        title: '🦊 You signed up… and?',
        body: 'Your first lesson takes about 2 minutes. Less than picking a show.',
      },
      b: {
        title: '👀 Your first lesson is still unopened',
        body: 'About 2 minutes. Then tell me if it was worth it.',
      },
    },
    second_day: {
      a: {
        title: '🔥 You started a streak yesterday',
        body: 'Today we find out if you meant it. One lesson makes it 2 days.',
      },
      b: {
        title: '👀 One day and done?',
        body: 'Do day two. About 2 minutes and your streak lives on.',
      },
    },
    streak: {
      a: {
        title: '🔥 {días} days in a row. Stopping today?',
        body: 'Don’t look at me, it’s your streak.',
      },
      b: {
        title: '😤 {días} days don’t build themselves',
        body: 'Today’s is missing. One short lesson and you’re set.',
      },
    },
    last_call: {
      a: {
        title: '🚨 3 hours left: {días} days on the line',
        body: 'One lesson or a 60-second Ranked match saves it.',
        titleOne: '🚨 3 hours left: 1 day on the line',
      },
      b: {
        title: '⏳ Your {días}-day streak ends at midnight',
        body: 'You can still make it. After that, no excuses.',
        titleOne: '⏳ Your 1-day streak ends at midnight',
      },
    },
    streak_lost: {
      a: {
        title: '💔 Your {días}-day streak broke',
        body: 'It stings, but you know the way. Start another one today.',
      },
      b: { title: '🧊 Streak: zero', body: 'You reached {días} once. How long to beat it?' },
    },
    rank_near: {
      a: {
        title: '⚔️ {puntos} ELO to {rango}',
        body: '60 seconds. Up for it, or saving it for another day?',
      },
      b: {
        title: '👑 {rango} is {puntos} points away',
        body: 'So close and not playing. Very calm of you.',
      },
    },
    last_ranked_lost: {
      a: {
        title: '😤 You lost your last Ranked match',
        body: 'Leaving it like that? 60 seconds to change it.',
      },
      b: { title: '🥊 Your last one was a loss', body: 'I’d go again. One match, 60 seconds.' },
    },
    energy_full: {
      a: { title: '⚡ Full energy: 5 out of 5', body: 'Last time you ran out. No excuse today.' },
      b: { title: '🔋 Energy’s full. Are you in?', body: 'You’ve got enough for 5 lessons.' },
    },
    word: {
      a: {
        title: '{bandera} What does “{palabra}” mean?',
        body: 'If you hesitated, tap and find out.',
      },
      b: {
        title: '🤔 “{palabra}”: do you know it or are you guessing?',
        body: 'Check in 10 seconds.',
      },
    },
    comeback: {
      a: {
        title: '🦊 Your {idioma} is asking about you',
        body: 'So am I, but it’s louder. One lesson and you’re back.',
      },
      b: {
        title: '👀 {días} days without you',
        body: 'Shall we catch up? About 2 minutes will do.',
      },
    },
    goodbye: {
      a: {
        title: '🦊 Last reminder, I promise',
        body: 'I’ll stop nagging. Your progress is saved for whenever you want.',
      },
      b: {
        title: '👋 I’ll be quiet, but I’m not leaving',
        body: 'Whenever you want, we pick up where you left off.',
      },
    },
    last_moment_ios: {
      many: {
        title: '🔥 Your {días}-day streak dies in 40 minutes',
        body: 'A Ranked match takes 60 seconds. You’ve got time.',
      },
      one: {
        title: '⏳ 40 minutes left to make it 2 days',
        body: 'A Ranked match takes 60 seconds. Skip it and you’re back to zero.',
      },
    },
    last_moment_android: {
      many: {
        title: '🔥 Your {días}-day streak dies at midnight',
        body: 'A Ranked match takes 60 seconds. You’ve got time.',
      },
      one: {
        title: '⏳ Midnight is the deadline for day 2',
        body: 'A Ranked match takes 60 seconds. Skip it and you’re back to zero.',
      },
    },
    savedTitle: '🧊 A streak freeze has you covered today',
  },
  'pt-BR': {
    first_lesson: {
      a: {
        title: '🦊 Você se cadastrou… e aí?',
        body: 'Sua primeira lição leva uns 2 minutos. Menos que escolher uma série.',
      },
      b: {
        title: '👀 Sua primeira lição continua sem estrear',
        body: 'São uns 2 minutos. Depois me conta se valeu a pena.',
      },
    },
    second_day: {
      a: {
        title: '🔥 Ontem você começou uma sequência',
        body: 'Hoje a gente vê se era sério. Uma lição e são 2 dias.',
      },
      b: {
        title: '👀 Um dia e acabou?',
        body: 'Faça o segundo. Uns 2 minutos e sua sequência continua viva.',
      },
    },
    streak: {
      a: {
        title: '🔥 {días} dias seguidos. Vai parar hoje?',
        body: 'Não olhe pra mim, a sequência é sua.',
      },
      b: {
        title: '😤 {días} dias não se fazem sozinhos',
        body: 'Falta o de hoje. Uma lição curta e pronto.',
      },
    },
    last_call: {
      a: {
        title: '🚨 Faltam 3 horas: {días} dias em jogo',
        body: 'Uma lição ou uma Ranked de 60 segundos e você salva.',
        titleOne: '🚨 Faltam 3 horas: 1 dia em jogo',
      },
      b: {
        title: '⏳ Sua sequência de {días} dias acaba à meia-noite',
        body: 'Ainda dá tempo. Depois não tem desculpa.',
        titleOne: '⏳ Sua sequência de 1 dia acaba à meia-noite',
      },
    },
    streak_lost: {
      a: {
        title: '💔 Sua sequência de {días} dias acabou',
        body: 'Dói, mas você já sabe o caminho. Comece outra hoje.',
      },
      b: {
        title: '🧊 Sequência: zero',
        body: 'Você já chegou a {días}. Quanto tempo até bater isso?',
      },
    },
    rank_near: {
      a: {
        title: '⚔️ Faltam {puntos} de ELO para {rango}',
        body: '60 segundos. Encara ou deixa pra outro dia?',
      },
      b: {
        title: '👑 {rango} está a {puntos} pontos',
        body: 'Tão perto e sem jogar. Que calma a sua.',
      },
    },
    last_ranked_lost: {
      a: {
        title: '😤 Você perdeu sua última Ranked',
        body: 'Vai ficar assim? 60 segundos para mudar isso.',
      },
      b: { title: '🥊 A última foi derrota', body: 'Eu jogaria outra. Uma partida, 60 segundos.' },
    },
    energy_full: {
      a: {
        title: '⚡ Energia no máximo: 5 de 5',
        body: 'Da última vez ela acabou. Hoje não tem desculpa.',
      },
      b: { title: '🔋 Energia cheia. E a vontade?', body: 'Dá para 5 lições.' },
    },
    word: {
      a: {
        title: '{bandera} O que significa «{palabra}»?',
        body: 'Se ficou na dúvida, toque e descubra.',
      },
      b: { title: '🤔 «{palabra}»: você sabe ou está chutando?', body: 'Confira em 10 segundos.' },
    },
    comeback: {
      a: {
        title: '🦊 Seu {idioma} perguntou por você',
        body: 'Eu também, mas ele insiste mais. Uma lição e você retoma.',
      },
      b: {
        title: '👀 {días} dias sem te ver por aqui',
        body: 'Vamos colocar em dia? Uns 2 minutos bastam.',
      },
    },
    goodbye: {
      a: {
        title: '🦊 Último lembrete, prometo',
        body: 'Não insisto mais. Seu progresso fica salvo para quando quiser.',
      },
      b: {
        title: '👋 Fico em silêncio, mas não vou embora',
        body: 'Quando quiser, a gente continua de onde você parou.',
      },
    },
    last_moment_ios: {
      many: {
        title: '🔥 Sua sequência de {días} dias morre em 40 minutos',
        body: 'Uma Ranked dura 60 segundos. Dá tempo de sobra.',
      },
      one: {
        title: '⏳ 40 minutos para o seu segundo dia',
        body: 'Uma Ranked dura 60 segundos. Sem ela, você volta a zero.',
      },
    },
    last_moment_android: {
      many: {
        title: '🔥 Sua sequência de {días} dias morre à meia-noite',
        body: 'Uma Ranked dura 60 segundos. Dá tempo de sobra.',
      },
      one: {
        title: '⏳ Seu segundo dia vale até a meia-noite',
        body: 'Uma Ranked dura 60 segundos. Sem ela, você volta a zero.',
      },
    },
    savedTitle: '🧊 Um protetor cuida da sua sequência hoje',
  },
  it: {
    first_lesson: {
      a: {
        title: '🦊 Registrazione fatta… e poi?',
        body: 'La prima lezione dura circa 2 minuti. Meno che scegliere una serie.',
      },
      b: {
        title: '👀 La tua prima lezione è ancora lì',
        body: 'Circa 2 minuti. Poi mi dici se ne valeva la pena.',
      },
    },
    second_day: {
      a: {
        title: '🔥 Ieri hai iniziato una serie',
        body: 'Oggi si vede se facevi sul serio. Una lezione e sono 2 giorni.',
      },
      b: {
        title: '👀 Un giorno e basta?',
        body: 'Fai il secondo. Circa 2 minuti e la tua serie resta viva.',
      },
    },
    streak: {
      a: {
        title: '🔥 {días} giorni di fila. Oggi ti fermi?',
        body: 'Non guardare me, la serie è tua.',
      },
      b: {
        title: '😤 {días} giorni non si fanno da soli',
        body: 'Manca quello di oggi. Una lezione breve e via.',
      },
    },
    last_call: {
      a: {
        title: '🚨 Restano 3 ore: {días} giorni in gioco',
        body: 'Una lezione o una Ranked da 60 secondi e la salvi.',
        titleOne: '🚨 Restano 3 ore: 1 giorno in gioco',
      },
      b: {
        title: '⏳ La tua serie di {días} giorni finisce a mezzanotte',
        body: 'Fai ancora in tempo. Dopo, niente scuse.',
        titleOne: '⏳ La tua serie di 1 giorno finisce a mezzanotte',
      },
    },
    streak_lost: {
      a: {
        title: '💔 La tua serie di {días} giorni si è interrotta',
        body: 'Brucia, ma la strada la conosci. Oggi ne inizi un’altra.',
      },
      b: {
        title: '🧊 Serie: zero',
        body: 'Hai già toccato {días} giorni. Quanto ci metti a superarli?',
      },
    },
    rank_near: {
      a: {
        title: '⚔️ Ti mancano {puntos} ELO per {rango}',
        body: '60 secondi. Ci stai o rimandi?',
      },
      b: { title: '👑 {rango} è a {puntos} punti', body: 'Così vicino e non giochi. Che calma.' },
    },
    last_ranked_lost: {
      a: {
        title: '😤 Hai perso l’ultima Ranked',
        body: 'La lasci così? 60 secondi per cambiare le cose.',
      },
      b: {
        title: '🥊 L’ultima è stata una sconfitta',
        body: 'Io ne giocherei un’altra. Una partita, 60 secondi.',
      },
    },
    energy_full: {
      a: {
        title: '⚡ Energia al massimo: 5 su 5',
        body: 'L’ultima volta l’avevi finita. Oggi niente scuse.',
      },
      b: { title: '🔋 Energia piena. E la voglia?', body: 'Ti basta per 5 lezioni.' },
    },
    word: {
      a: {
        title: '{bandera} Cosa significa «{palabra}»?',
        body: 'Se hai esitato, tocca e scoprilo.',
      },
      b: {
        title: '🤔 «{palabra}»: la sai o tiri a indovinare?',
        body: 'Verificalo in 10 secondi.',
      },
    },
    comeback: {
      a: {
        title: '🦊 {idioma} chiede di te',
        body: 'Anch’io, ma insiste di più. Una lezione e riparti.',
      },
      b: { title: '👀 {días} giorni senza vederti', body: 'Recuperiamo? Bastano circa 2 minuti.' },
    },
    goodbye: {
      a: {
        title: '🦊 Ultimo promemoria, promesso',
        body: 'Non insisto più. I tuoi progressi restano salvati per quando vuoi.',
      },
      b: {
        title: '👋 Sto zitto, ma non me ne vado',
        body: 'Quando vuoi, ripartiamo da dove avevi lasciato.',
      },
    },
    last_moment_ios: {
      many: {
        title: '🔥 La tua serie di {días} giorni muore tra 40 minuti',
        body: 'Una Ranked dura 60 secondi. Hai tutto il tempo.',
      },
      one: {
        title: '⏳ 40 minuti per il tuo secondo giorno',
        body: 'Una Ranked dura 60 secondi. Altrimenti torni a zero.',
      },
    },
    last_moment_android: {
      many: {
        title: '🔥 La tua serie di {días} giorni muore a mezzanotte',
        body: 'Una Ranked dura 60 secondi. Hai tutto il tempo.',
      },
      one: {
        title: '⏳ Hai fino a mezzanotte per il secondo giorno',
        body: 'Una Ranked dura 60 secondi. Altrimenti torni a zero.',
      },
    },
    savedTitle: '🧊 Una protezione copre la tua serie oggi',
  },
  fr: {
    first_lesson: {
      a: {
        title: '🦊 Inscription faite… et après ?',
        body: 'Ta première leçon dure environ 2 minutes. Moins que choisir une série.',
      },
      b: {
        title: '👀 Ta première leçon t’attend toujours',
        body: 'Environ 2 minutes. Après, dis-moi si ça valait le coup.',
      },
    },
    second_day: {
      a: {
        title: '🔥 Hier, tu as commencé une série',
        body: 'Aujourd’hui, on voit si c’était sérieux. Une leçon et ça fait 2 jours.',
      },
      b: {
        title: '👀 Un jour et c’est tout ?',
        body: 'Fais le deuxième. Environ 2 minutes et ta série reste en vie.',
      },
    },
    streak: {
      a: {
        title: '🔥 {días} jours d’affilée. Tu t’arrêtes ?',
        body: 'Ne me regarde pas, c’est ta série.',
      },
      b: {
        title: '😤 {días} jours, ça ne se fait pas tout seul',
        body: 'Il manque celui d’aujourd’hui. Une petite leçon et c’est bon.',
      },
    },
    last_call: {
      a: {
        title: '🚨 Plus que 3 heures : {días} jours en jeu',
        body: 'Une leçon ou une Ranked de 60 secondes et tu la sauves.',
        titleOne: '🚨 Plus que 3 heures : 1 jour en jeu',
      },
      b: {
        title: '⏳ Ta série de {días} jours finit à minuit',
        body: 'Tu as encore le temps. Après, plus d’excuse.',
        titleOne: '⏳ Ta série de 1 jour finit à minuit',
      },
    },
    streak_lost: {
      a: {
        title: '💔 Ta série de {días} jours s’est arrêtée',
        body: 'Ça pique, mais tu connais le chemin. Commence-en une autre aujourd’hui.',
      },
      b: {
        title: '🧊 Série : zéro',
        body: 'Tu as déjà atteint {días} jours. Combien de temps pour faire mieux ?',
      },
    },
    rank_near: {
      a: {
        title: '⚔️ Plus que {puntos} ELO avant {rango}',
        body: '60 secondes. Tu te lances ou tu remets à plus tard ?',
      },
      b: {
        title: '👑 {rango} est à {puntos} points',
        body: 'Si près et tu ne joues pas. Quel calme.',
      },
    },
    last_ranked_lost: {
      a: {
        title: '😤 Tu as perdu ta dernière Ranked',
        body: 'Tu en restes là ? 60 secondes pour changer ça.',
      },
      b: {
        title: '🥊 La dernière, c’était une défaite',
        body: 'Moi, j’en rejouerais une. Une partie, 60 secondes.',
      },
    },
    energy_full: {
      a: {
        title: '⚡ Énergie au max : 5 sur 5',
        body: 'La dernière fois, tu n’en avais plus. Pas d’excuse aujourd’hui.',
      },
      b: { title: '🔋 Énergie pleine. Et l’envie ?', body: 'Tu as de quoi faire 5 leçons.' },
    },
    word: {
      a: {
        title: '{bandera} Que veut dire « {palabra} » ?',
        body: 'Si tu as hésité, touche et découvre.',
      },
      b: { title: '🤔 « {palabra} » : tu sais ou tu devines ?', body: 'Vérifie en 10 secondes.' },
    },
    comeback: {
      a: {
        title: '🦊 Ton {idioma} te réclame',
        body: 'Moi aussi, mais il insiste plus. Une leçon et c’est reparti.',
      },
      b: {
        title: '👀 {días} jours sans te voir',
        body: 'On rattrape ça ? Environ 2 minutes suffisent.',
      },
    },
    goodbye: {
      a: {
        title: '🦊 Dernier rappel, promis',
        body: 'Je n’insiste plus. Tes progrès restent enregistrés pour quand tu veux.',
      },
      b: {
        title: '👋 Je me tais, mais je reste là',
        body: 'Quand tu veux, on reprend où tu en étais.',
      },
    },
    last_moment_ios: {
      many: {
        title: '🔥 Ta série de {días} jours meurt dans 40 minutes',
        body: 'Une Ranked dure 60 secondes. Tu as largement le temps.',
      },
      one: {
        title: '⏳ 40 minutes pour ton deuxième jour',
        body: 'Une Ranked dure 60 secondes. Sinon, tu repars à zéro.',
      },
    },
    last_moment_android: {
      many: {
        title: '🔥 Ta série de {días} jours meurt à minuit',
        body: 'Une Ranked dure 60 secondes. Tu as largement le temps.',
      },
      one: {
        title: '⏳ Tu as jusqu’à minuit pour ton deuxième jour',
        body: 'Une Ranked dure 60 secondes. Sinon, tu repars à zéro.',
      },
    },
    savedTitle: '🧊 Un protecteur couvre ta série aujourd’hui',
  },
});
