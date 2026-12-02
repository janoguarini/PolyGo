/**
 * Kit del Coach para inglés de quien habla italiano (en<it): textos de sus patrones en italiano con
 * «tu», banco de ejercicios A1–B1 escrito a mano (cada frase practica UN patrón de
 * errorPatternsEnglish.ts; las frases en inglés son las de en<es salvo falsos amigos e italiano
 * colado) y diagnóstico exprés. Se registra solo al importarse.
 *
 * en.twice y en.too aplican igual que en español: «due volte» se calca como «two times» y
 * «piacere anche mio» empuja a «also» en lugar de «too».
 */
import { registerCoachKit, duel, type DrillSet, type CoachKit } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { falseFriendSourceIt } from './errorPatternsEnIt';

const { q } = coachText('it');

const CATALOG: Record<string, Copy> = {
  'en.perfect_participle': (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Con have/has non usi il participio'
        : g
          ? `Con have/has usi ${q(g)} invece di ${q(e)}`
          : 'Ti manca il have/has del present perfect',
      explain:
        'Dopo have, has o had va il participio: «has gone», «have taken», «have written». Non il passato («went») né la forma in -ing.',
    };
  },
  'en.perfect_time': (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title:
        g && !verb
          ? `Usi ${q(g)} con il present perfect`
          : 'Mescoli il present perfect con un tempo concluso',
      explain:
        'In italiano «sono andato ieri» va bene, in inglese no: con «ago», «yesterday» o «last year» si usa il past simple («I went… two years ago»), non «I have gone».',
    };
  },
  'en.past_tense': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Resti al presente: ${q(g)} invece di ${q(e)}`,
      explain:
        'Se in italiano dici «ho scritto», «sono andato», «ho preso», in inglese il verbo va al passato: wrote, went, took.',
    };
  },
  'en.verb_form': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Cambi la forma del verbo: ${q(g)} invece di ${q(e)}`,
      explain:
        'È il verbo giusto, ma non nella forma che chiede la frase. Guarda cosa c’è prima (he/she, have, to…).',
    };
  },
  'en.was_were': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confondi ${q(g)} con ${q(e)}`,
      explain: 'I/he/she/it → was. You/we/they → were. «She was happy», «They were happy».',
    };
  },
  'en.be_agreement': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confondi ${q(g)} con ${q(e)}`,
      explain: 'I → am. He/she/it → is. You/we/they → are.',
    };
  },
  'en.third_person_s': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Ti sfugge la -s: ${q(g)} invece di ${q(e)}`,
      explain:
        'Con he, she o it il verbo al presente prende la -s: «she plays», «he works», «it rains».',
    };
  },
  'en.false_friend': (s) => {
    const [g, e] = pairOf(s);
    const italian = falseFriendSourceIt(g);
    return {
      // «camera» se escribe igual en inglés y en italiano: «camera non è camera» no se entiende.
      title:
        italian === g
          ? `Falso amico: in inglese ${q(g)} è un’altra cosa`
          : `Falso amico: ${q(g)} non è ${italian ? q(italian) : 'quello che sembra'}`,
      explain:
        italian === g
          ? `In inglese ${q(g)} non ha il significato italiano. Quello che cercavi è ${q(e)}.`
          : `${q(g)} somiglia all’italiano, ma vuol dire un’altra cosa. Quello che cercavi è ${q(e)}.`,
    };
  },
  'en.l1_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Ti scappa l’italiano: ${q(g)} invece di ${q(e)}`
        : `Ti scappa l’italiano: ${q(g)}`,
      explain:
        'Succede quando scrivi in fretta pensando in italiano. Rileggi la frase a bassa voce prima di inviarla.',
    };
  },
  'en.twice': () => ({
    title: 'Traduci «due volte» parola per parola',
    explain:
      'In inglese si dice «once» (una volta) e «twice» (due volte). Da tre in poi: «three times».',
  }),
  'en.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Ti manca l’articolo ${q(e)}` : `Metti l’articolo ${q(g)} di troppo`,
      explain:
        'L’articolo inglese non coincide sempre con l’italiano: «I am a teacher» (con «a», anche se dici «sono insegnante»), ma «I like music» (senza «the», anche se dici «mi piace la musica»).',
    };
  },
  'en.a_an': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Usi ${q(g)} invece di ${q(e)}`,
      explain:
        '«An» va prima di un suono vocalico: «an apple», «an hour». Altrimenti «a»: «a car», «a university».',
    };
  },
  'en.too': () => ({
    title: 'Ti manca il «too» quando ricambi un saluto',
    explain: 'Per ricambiare si aggiunge «too» alla fine: «Nice to meet you too», «You too».',
  }),
  word_order: () => ({
    title: 'L’ordine delle parole',
    explain:
      'In inglese l’ordine base è chi + verbo + il resto: «I play the guitar every day». L’aggettivo va prima del nome: «a red car».',
  }),
};

const SHORT: Record<string, string> = {
  'en.perfect_participle': 'have + participio',
  'en.perfect_time': 'Present perfect',
  'en.past_tense': 'Passato',
  'en.verb_form': 'Forma del verbo',
  'en.was_were': 'was / were',
  'en.be_agreement': 'am / is / are',
  'en.third_person_s': 'La -s di he/she',
  'en.false_friend': 'Falso amico',
  'en.l1_leak': 'Niente italiano',
  'en.twice': 'once / twice',
  'en.article': 'Articoli',
  'en.a_an': 'a / an',
  'en.too': 'too',
};

const DRILLS: Record<string, DrillSet> = {
  'en.perfect_participle': {
    duels: [
      duel('She has ___ to the supermarket.', 'gone', ['went', 'go'], 'È andata al supermercato.'),
      duel(
        'I have ___ three emails today.',
        'written',
        ['wrote', 'write'],
        'Oggi ho scritto tre email.',
      ),
      duel(
        'We have ___ a lot of photos.',
        'taken',
        ['took', 'taking'],
        'Abbiamo fatto tante foto.',
      ),
      duel(
        'Have you ever ___ to a famous person?',
        'spoken',
        ['spoke', 'speak'],
        'Hai mai parlato con una persona famosa?',
      ),
      duel(
        'He has ___ his keys again.',
        'lost',
        ['lose', 'losing'],
        'Ha perso di nuovo le chiavi.',
      ),
      duel(
        'They have ___ that movie twice.',
        'seen',
        ['saw', 'see'],
        'Hanno visto quel film due volte.',
      ),
      duel('I have never ___ sushi.', 'eaten', ['ate', 'eat'], 'Non ho mai mangiato sushi.'),
      duel('She has ___ the book already.', 'read', ['reading', 'reads'], 'Ha già letto il libro.'),
    ],
    builds: [
      { sentence: 'She has gone to work.', help: 'È andata al lavoro.' },
      { sentence: 'I have written a long email.', help: 'Ho scritto un’email lunga.' },
      { sentence: 'We have never seen snow.', help: 'Non abbiamo mai visto la neve.' },
    ],
  },
  'en.perfect_time': {
    duels: [
      duel(
        'I ___ to Paris two years ago.',
        'went',
        ['have gone'],
        'Sono andato a Parigi due anni fa.',
      ),
      duel(
        'I have visited five countries ___.',
        'so far',
        ['ago', 'yesterday'],
        'Finora ho visitato cinque paesi.',
      ),
      duel('She ___ me yesterday.', 'called', ['has called'], 'Mi ha chiamato ieri.'),
      duel('We have lived here ___ 2020.', 'since', ['ago', 'last year'], 'Viviamo qui dal 2020.'),
      duel(
        'They ___ the house last year.',
        'bought',
        ['have bought'],
        'Hanno comprato la casa l’anno scorso.',
      ),
      duel('Have you finished ___?', 'yet', ['yesterday', 'ago'], 'Hai già finito?'),
    ],
    builds: [
      { sentence: 'I saw her two days ago.', help: 'L’ho vista due giorni fa.' },
      { sentence: 'We have been here since Monday.', help: 'Siamo qui da lunedì.' },
    ],
  },
  'en.past_tense': {
    duels: [
      duel('Yesterday I ___ a long email.', 'wrote', ['write'], 'Ieri ho scritto un’email lunga.'),
      duel(
        'Last week we ___ to the beach.',
        'went',
        ['go'],
        'La settimana scorsa siamo andati al mare.',
      ),
      duel(
        'She ___ a new phone on Monday.',
        'bought',
        ['buys', 'buy'],
        'Lunedì si è comprata un telefono nuovo.',
      ),
      duel('I ___ the train this morning.', 'took', ['take'], 'Stamattina ho preso il treno.'),
      duel(
        'He ___ me the truth last night.',
        'told',
        ['tells', 'tell'],
        'Ieri sera mi ha detto la verità.',
      ),
      duel(
        'We ___ pizza for dinner yesterday.',
        'ate',
        ['eat'],
        'Ieri a cena abbiamo mangiato la pizza.',
      ),
    ],
    builds: [
      { sentence: 'I wrote a letter yesterday.', help: 'Ieri ho scritto una lettera.' },
      { sentence: 'We went to the cinema last night.', help: 'Ieri sera siamo andati al cinema.' },
    ],
  },
  'en.was_were': {
    duels: [
      duel('She ___ very happy.', 'was', ['were'], 'Era molto felice.'),
      duel('They ___ at home last night.', 'were', ['was'], 'Ieri sera erano a casa.'),
      duel('I ___ tired after work.', 'was', ['were'], 'Ero stanco dopo il lavoro.'),
      duel('You ___ right!', 'were', ['was'], 'Avevi ragione!'),
      duel('The children ___ in the garden.', 'were', ['was'], 'I bambini erano in giardino.'),
      duel(
        'My brother ___ a student last year.',
        'was',
        ['were'],
        'L’anno scorso mio fratello era studente.',
      ),
      duel('We ___ late for the class.', 'were', ['was'], 'Eravamo in ritardo per la lezione.'),
    ],
    builds: [
      { sentence: 'They were very happy.', help: 'Erano molto felici.' },
      { sentence: 'I was a student last year.', help: 'L’anno scorso ero studente.' },
    ],
  },
  'en.be_agreement': {
    duels: [
      duel('I ___ a teacher.', 'am', ['is', 'are'], 'Sono insegnante.'),
      duel('They ___ tired.', 'are', ['is', 'am'], 'Sono stanchi.'),
      duel('She ___ my sister.', 'is', ['are', 'am'], 'Lei è mia sorella.'),
      duel('We ___ from Italy.', 'are', ['is', 'am'], 'Siamo italiani.'),
      duel('It ___ cold today.', 'is', ['are', 'am'], 'Oggi fa freddo.'),
      duel('You ___ very kind.', 'are', ['is', 'am'], 'Sei molto gentile.'),
    ],
    builds: [
      { sentence: 'We are from Italy.', help: 'Siamo italiani.' },
      { sentence: 'She is my best friend.', help: 'Lei è la mia migliore amica.' },
    ],
  },
  'en.third_person_s': {
    duels: [
      duel('She ___ tennis on Sundays.', 'plays', ['play'], 'La domenica gioca a tennis.'),
      duel('He ___ in a bank.', 'works', ['work'], 'Lavora in banca.'),
      duel(
        'My mother ___ coffee every morning.',
        'drinks',
        ['drink'],
        'Mia madre beve il caffè ogni mattina.',
      ),
      duel('It ___ a lot in April.', 'rains', ['rain'], 'Ad aprile piove molto.'),
      duel('They ___ English at school.', 'study', ['studies'], 'Studiano inglese a scuola.'),
      duel(
        'Tom ___ to music every day.',
        'listens',
        ['listen'],
        'Tom ascolta musica tutti i giorni.',
      ),
      duel('She ___ TV at night.', 'watches', ['watch'], 'La sera guarda la TV.'),
    ],
    builds: [
      { sentence: 'He plays the guitar every day.', help: 'Suona la chitarra tutti i giorni.' },
      { sentence: 'She lives in London.', help: 'Abita a Londra.' },
    ],
  },
  'en.false_friend': {
    duels: [
      duel('I ___ live in Rome.', 'currently', ['actually'], 'Attualmente vivo a Roma.'),
      duel(
        'I bought a novel at the ___.',
        'bookstore',
        ['library'],
        'Ho comprato un romanzo in libreria.',
      ),
      duel('My ___ has a big window.', 'room', ['camera'], 'La mia camera ha una finestra grande.'),
      duel(
        'Football is my favorite ___ of conversation.',
        'topic',
        ['argument'],
        'Il calcio è il mio argomento di conversazione preferito.',
      ),
      duel(
        'He is very ___: he cries at every movie.',
        'sensitive',
        ['sensible'],
        'È molto sensibile: piange a ogni film.',
      ),
      duel(
        'My cousins and uncles are my ___.',
        'relatives',
        ['parents'],
        'I miei cugini e i miei zii sono i miei parenti.',
      ),
      duel('This bed is very ___.', 'soft', ['morbid'], 'Questo letto è molto morbido.'),
      duel(
        'The ___ is full of boxes.',
        'warehouse',
        ['magazine'],
        'Il magazzino è pieno di scatole.',
      ),
    ],
    builds: [
      { sentence: 'I currently work from home.', help: 'Attualmente lavoro da casa.' },
      { sentence: 'My room is very small.', help: 'La mia camera è molto piccola.' },
    ],
  },
  'en.l1_leak': {
    duels: [
      duel('___ name is Marco.', 'My', ['Mio'], 'Mi chiamo Marco.'),
      duel('Coffee ___ milk, please.', 'with', ['con'], 'Un caffè con latte, per favore.'),
      duel('I am ___ tired.', 'very', ['molto'], 'Sono molto stanco.'),
      duel('This is ___ brother.', 'my', ['mio'], 'Questo è mio fratello.'),
      duel('I do ___ eat meat.', 'not', ['non'], 'Non mangio carne.'),
      duel('___ live in Milan.', 'We', ['Noi'], 'Noi abitiamo a Milano.'),
    ],
    builds: [
      { sentence: 'My name is Marco.', help: 'Mi chiamo Marco.' },
      { sentence: 'I like coffee with milk.', help: 'Mi piace il caffè con il latte.' },
    ],
  },
  'en.twice': {
    duels: [
      duel(
        'I have been to England ___.',
        'twice',
        ['two times'],
        'Sono stato in Inghilterra due volte.',
      ),
      duel(
        'I go to the gym ___ a week.',
        'twice',
        ['two times'],
        'Vado in palestra due volte a settimana.',
      ),
      duel('I only saw him ___.', 'once', ['one time'], 'L’ho visto solo una volta.'),
      duel('We meet ___ a month.', 'once', ['one time'], 'Ci vediamo una volta al mese.'),
    ],
    builds: [
      { sentence: 'I have been there twice.', help: 'Ci sono stato due volte.' },
      { sentence: 'We eat out once a week.', help: 'Mangiamo fuori una volta a settimana.' },
    ],
  },
  'en.article': {
    duels: [
      duel('I am ___ teacher.', 'a', ['(niente)'], 'Sono insegnante.'),
      duel('I like ___ music.', '(niente)', ['the'], 'Mi piace la musica.'),
      duel('She is ___ engineer.', 'an', ['(niente)'], 'Fa l’ingegnere.'),
      duel('___ life is beautiful.', '(niente)', ['The'], 'La vita è bella.'),
      duel('He has ___ car.', 'a', ['(niente)'], 'Ha la macchina.'),
      duel('I play ___ guitar.', 'the', ['(niente)'], 'Suono la chitarra.'),
    ],
    builds: [
      { sentence: 'I am a doctor.', help: 'Sono medico.' },
      { sentence: 'I love music.', help: 'Amo la musica.' },
    ],
  },
  'en.a_an': {
    duels: [
      duel('I eat ___ apple every day.', 'an', ['a'], 'Mangio una mela tutti i giorni.'),
      duel('She has ___ car.', 'a', ['an'], 'Ha una macchina.'),
      duel('It takes ___ hour.', 'an', ['a'], 'Ci vuole un’ora.'),
      duel('He goes to ___ university in Spain.', 'a', ['an'], 'Va in un’università in Spagna.'),
      duel('I need ___ umbrella.', 'an', ['a'], 'Mi serve un ombrello.'),
      duel('This is ___ easy question.', 'an', ['a'], 'Questa è una domanda facile.'),
    ],
    builds: [
      { sentence: 'I have an orange and a banana.', help: 'Ho un’arancia e una banana.' },
      { sentence: 'She is an English teacher.', help: 'È un’insegnante di inglese.' },
    ],
  },
  'en.too': {
    duels: [
      duel(
        '— Nice to meet you. — Nice to meet you ___.',
        'too',
        ['also'],
        '— Piacere. — Piacere mio.',
      ),
      duel('— Have a nice day! — You ___!', 'too', ['also'], '— Buona giornata! — Anche a te!'),
      duel('— I love you. — I love you ___.', 'too', ['also'], '— Ti amo. — Anch’io ti amo.'),
      duel('— I am hungry. — Me ___!', 'too', ['also'], '— Ho fame. — Anch’io!'),
    ],
    builds: [
      { sentence: 'Nice to meet you too.', help: 'Piacere mio.' },
      { sentence: 'I love you too.', help: 'Anch’io ti amo.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: lo primero que se le escapa a quien habla italiano.
  basic: [
    {
      kind: 'choice',
      pattern: 'en.be_agreement',
      sentence: 'They ___ tired.',
      answer: 'are',
      wrong: ['is'],
      help: 'Sono stanchi.',
    },
    {
      kind: 'choice',
      pattern: 'en.third_person_s',
      sentence: 'She ___ tennis on Sundays.',
      answer: 'plays',
      wrong: ['play'],
      help: 'La domenica gioca a tennis.',
    },
    {
      kind: 'choice',
      pattern: 'en.a_an',
      sentence: 'I eat ___ apple every day.',
      answer: 'an',
      wrong: ['a'],
      help: 'Mangio una mela tutti i giorni.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'My ___ has a big window.',
      answer: 'room',
      wrong: ['camera'],
      help: 'La mia camera ha una finestra grande.',
    },
    {
      kind: 'choice',
      pattern: 'en.too',
      sentence: '— Nice to meet you. — Nice to meet you ___.',
      answer: 'too',
      wrong: ['also'],
      help: '— Piacere. — Piacere mio.',
    },
    { kind: 'write', source: 'Mio fratello è alto.', answer: 'My brother is tall.', accepted: [] },
  ],
  // A2 en adelante: tiempos verbales y calcos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'en.was_were',
      sentence: 'They ___ at home last night.',
      answer: 'were',
      wrong: ['was'],
      help: 'Ieri sera erano a casa.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_participle',
      sentence: 'She has ___ to the supermarket.',
      answer: 'gone',
      wrong: ['went', 'go'],
      help: 'È andata al supermercato.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_time',
      sentence: 'I ___ to Paris two years ago.',
      answer: 'went',
      wrong: ['have gone'],
      help: 'Sono andato a Parigi due anni fa.',
    },
    {
      kind: 'choice',
      pattern: 'en.twice',
      sentence: 'I have been to England ___.',
      answer: 'twice',
      wrong: ['two times'],
      help: 'Sono stato in Inghilterra due volte.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I ___ live in Rome.',
      answer: 'currently',
      wrong: ['actually'],
      help: 'Attualmente vivo a Roma.',
    },
    {
      kind: 'write',
      source: 'Ieri ho scritto un’email lunga.',
      answer: 'Yesterday I wrote a long email.',
      accepted: ['I wrote a long email yesterday.'],
    },
  ],
};

registerCoachKit('en', 'it', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
