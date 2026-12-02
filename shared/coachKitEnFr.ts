/**
 * Kit del Coach para inglés de quien habla francés (en<fr): textos de sus patrones en francés con
 * «tu» (espacio fino U+202F antes de : ! ? ; y dentro de « »), banco de ejercicios A1–B1 escrito a
 * mano (cada frase practica UN patrón de errorPatternsEnglish.ts; las frases en inglés son las de
 * en<es salvo falsos amigos y francés colado) y diagnóstico exprés. Se registra solo al importarse.
 *
 * en.twice y en.too aplican: «deux fois» se calca como «two times» y «moi aussi» / «enchanté
 * aussi» empujan a «also» en lugar de «too».
 */
import { registerCoachKit, duel, type DrillSet, type CoachKit } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { falseFriendSourceFr } from './errorPatternsEnFr';

const { q } = coachText('fr');

const CATALOG: Record<string, Copy> = {
  'en.perfect_participle': (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Avec have/has, tu n’utilises pas le participe'
        : g
          ? `Avec have/has, tu mets ${q(g)} au lieu de ${q(e)}`
          : 'Il te manque le have/has du present perfect',
      explain:
        'Après have, has ou had vient le participe passé : « has gone », « have taken », « have written ». Pas le prétérit (« went ») ni la forme en -ing.',
    };
  },
  'en.perfect_time': (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title:
        g && !verb
          ? `Tu utilises ${q(g)} avec le present perfect`
          : 'Tu mélanges le present perfect et un moment terminé',
      explain:
        'En français, « je suis allé hier » passe très bien, en anglais non : avec « ago », « yesterday » ou « last year », on utilise le prétérit (« I went… two years ago »), pas « I have gone ».',
    };
  },
  'en.past_tense': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu restes au présent : ${q(g)} au lieu de ${q(e)}`,
      explain:
        'Quand tu dis « j’ai écrit », « je suis allé », « j’ai pris », en anglais le verbe passe au prétérit : wrote, went, took.',
    };
  },
  'en.verb_form': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu changes la forme du verbe : ${q(g)} au lieu de ${q(e)}`,
      explain:
        'C’est le bon verbe, mais pas à la forme que demande la phrase. Regarde ce qui vient avant (he/she, have, to…).',
    };
  },
  'en.was_were': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu confonds ${q(g)} et ${q(e)}`,
      explain: 'I/he/she/it → was. You/we/they → were. « She was happy », « They were happy ».',
    };
  },
  'en.be_agreement': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu confonds ${q(g)} et ${q(e)}`,
      explain: 'I → am. He/she/it → is. You/we/they → are.',
    };
  },
  'en.third_person_s': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu oublies le -s : ${q(g)} au lieu de ${q(e)}`,
      explain:
        'Avec he, she ou it, le verbe prend un -s au présent : « she plays », « he works », « it rains ».',
    };
  },
  'en.false_friend': (s) => {
    const [g, e] = pairOf(s);
    const french = falseFriendSourceFr(g);
    return {
      // «coin» se escribe igual en inglés y en francés: «coin ne veut pas dire coin» no se entiende.
      title:
        french === g
          ? `Faux ami : en anglais, ${q(g)}, c’est autre chose`
          : `Faux ami : ${q(g)} ne veut pas dire ${french ? q(french) : 'ce que tu crois'}`,
      explain:
        french === g
          ? `En anglais, ${q(g)} n’a pas le sens du français. Le mot que tu cherchais, c’est ${q(e)}.`
          : `${q(g)} ressemble au français, mais veut dire autre chose. Le mot que tu cherchais, c’est ${q(e)}.`,
    };
  },
  'en.l1_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Le français s’invite : ${q(g)} au lieu de ${q(e)}`
        : `Le français s’invite : ${q(g)}`,
      explain:
        'Ça arrive quand tu écris vite en pensant en français. Relis la phrase à voix basse avant de l’envoyer.',
    };
  },
  'en.twice': () => ({
    title: 'Tu traduis « deux fois » mot à mot',
    explain:
      'En anglais on dit « once » (une fois) et « twice » (deux fois). À partir de trois : « three times ».',
  }),
  'en.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Il te manque l’article ${q(e)}` : `Tu ajoutes l’article ${q(g)} en trop`,
      explain:
        'L’article anglais ne suit pas toujours le français : « I am a teacher » (avec « a », même si tu dis « je suis professeur »), mais « I like music » (sans « the », même si tu dis « j’aime la musique »).',
    };
  },
  'en.a_an': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu mets ${q(g)} au lieu de ${q(e)}`,
      explain:
        '« An » se met devant un son de voyelle : « an apple », « an hour ». Sinon « a » : « a car », « a university ».',
    };
  },
  'en.too': () => ({
    title: 'Il te manque le « too » pour retourner une formule',
    explain:
      'Pour retourner la même chose, on ajoute « too » à la fin : « Nice to meet you too », « You too ».',
  }),
  word_order: () => ({
    title: 'L’ordre des mots',
    explain:
      'En anglais, l’ordre de base est qui + verbe + le reste : « I play the guitar every day ». L’adjectif se place avant le nom : « a red car ».',
  }),
};

const SHORT: Record<string, string> = {
  'en.perfect_participle': 'have + participe',
  'en.perfect_time': 'Present perfect',
  'en.past_tense': 'Prétérit',
  'en.verb_form': 'Forme du verbe',
  'en.was_were': 'was / were',
  'en.be_agreement': 'am / is / are',
  'en.third_person_s': 'Le -s de he/she',
  'en.false_friend': 'Faux ami',
  'en.l1_leak': 'Sans français',
  'en.twice': 'once / twice',
  'en.article': 'Articles',
  'en.a_an': 'a / an',
  'en.too': 'too',
};

const DRILLS: Record<string, DrillSet> = {
  'en.perfect_participle': {
    duels: [
      duel(
        'She has ___ to the supermarket.',
        'gone',
        ['went', 'go'],
        'Elle est allée au supermarché.',
      ),
      duel(
        'I have ___ three emails today.',
        'written',
        ['wrote', 'write'],
        'J’ai écrit trois e-mails aujourd’hui.',
      ),
      duel(
        'We have ___ a lot of photos.',
        'taken',
        ['took', 'taking'],
        'On a pris beaucoup de photos.',
      ),
      duel(
        'Have you ever ___ to a famous person?',
        'spoken',
        ['spoke', 'speak'],
        'Tu as déjà parlé à une célébrité ?',
      ),
      duel('He has ___ his keys again.', 'lost', ['lose', 'losing'], 'Il a encore perdu ses clés.'),
      duel(
        'They have ___ that movie twice.',
        'seen',
        ['saw', 'see'],
        'Ils ont vu ce film deux fois.',
      ),
      duel('I have never ___ sushi.', 'eaten', ['ate', 'eat'], 'Je n’ai jamais mangé de sushis.'),
      duel(
        'She has ___ the book already.',
        'read',
        ['reading', 'reads'],
        'Elle a déjà lu le livre.',
      ),
    ],
    builds: [
      { sentence: 'She has gone to work.', help: 'Elle est partie au travail.' },
      { sentence: 'I have written a long email.', help: 'J’ai écrit un long e-mail.' },
      { sentence: 'We have never seen snow.', help: 'Nous n’avons jamais vu la neige.' },
    ],
  },
  'en.perfect_time': {
    duels: [
      duel(
        'I ___ to Paris two years ago.',
        'went',
        ['have gone'],
        'Je suis allé à Paris il y a deux ans.',
      ),
      duel(
        'I have visited five countries ___.',
        'so far',
        ['ago', 'yesterday'],
        'J’ai visité cinq pays jusqu’ici.',
      ),
      duel('She ___ me yesterday.', 'called', ['has called'], 'Elle m’a appelé hier.'),
      duel(
        'We have lived here ___ 2020.',
        'since',
        ['ago', 'last year'],
        'Nous habitons ici depuis 2020.',
      ),
      duel(
        'They ___ the house last year.',
        'bought',
        ['have bought'],
        'Ils ont acheté la maison l’année dernière.',
      ),
      duel('Have you finished ___?', 'yet', ['yesterday', 'ago'], 'Tu as déjà fini ?'),
    ],
    builds: [
      { sentence: 'I saw her two days ago.', help: 'Je l’ai vue il y a deux jours.' },
      { sentence: 'We have been here since Monday.', help: 'Nous sommes ici depuis lundi.' },
    ],
  },
  'en.past_tense': {
    duels: [
      duel('Yesterday I ___ a long email.', 'wrote', ['write'], 'Hier, j’ai écrit un long e-mail.'),
      duel(
        'Last week we ___ to the beach.',
        'went',
        ['go'],
        'La semaine dernière, on est allés à la plage.',
      ),
      duel(
        'She ___ a new phone on Monday.',
        'bought',
        ['buys', 'buy'],
        'Lundi, elle s’est acheté un nouveau téléphone.',
      ),
      duel('I ___ the train this morning.', 'took', ['take'], 'Ce matin, j’ai pris le train.'),
      duel(
        'He ___ me the truth last night.',
        'told',
        ['tells', 'tell'],
        'Hier soir, il m’a dit la vérité.',
      ),
      duel(
        'We ___ pizza for dinner yesterday.',
        'ate',
        ['eat'],
        'Hier soir, on a mangé une pizza.',
      ),
    ],
    builds: [
      { sentence: 'I wrote a letter yesterday.', help: 'Hier, j’ai écrit une lettre.' },
      { sentence: 'We went to the cinema last night.', help: 'Hier soir, on est allés au cinéma.' },
    ],
  },
  'en.was_were': {
    duels: [
      duel('She ___ very happy.', 'was', ['were'], 'Elle était très heureuse.'),
      duel('They ___ at home last night.', 'were', ['was'], 'Hier soir, ils étaient à la maison.'),
      duel('I ___ tired after work.', 'was', ['were'], 'J’étais fatigué après le travail.'),
      duel('You ___ right!', 'were', ['was'], 'Tu avais raison !'),
      duel(
        'The children ___ in the garden.',
        'were',
        ['was'],
        'Les enfants étaient dans le jardin.',
      ),
      duel(
        'My brother ___ a student last year.',
        'was',
        ['were'],
        'L’année dernière, mon frère était étudiant.',
      ),
      duel('We ___ late for the class.', 'were', ['was'], 'Nous étions en retard pour le cours.'),
    ],
    builds: [
      { sentence: 'They were very happy.', help: 'Ils étaient très heureux.' },
      { sentence: 'I was a student last year.', help: 'L’année dernière, j’étais étudiant.' },
    ],
  },
  'en.be_agreement': {
    duels: [
      duel('I ___ a teacher.', 'am', ['is', 'are'], 'Je suis professeur.'),
      duel('They ___ tired.', 'are', ['is', 'am'], 'Ils sont fatigués.'),
      duel('She ___ my sister.', 'is', ['are', 'am'], 'C’est ma sœur.'),
      duel('We ___ from France.', 'are', ['is', 'am'], 'Nous sommes français.'),
      duel('It ___ cold today.', 'is', ['are', 'am'], 'Il fait froid aujourd’hui.'),
      duel('You ___ very kind.', 'are', ['is', 'am'], 'Tu es très gentil.'),
    ],
    builds: [
      { sentence: 'We are from France.', help: 'Nous sommes français.' },
      { sentence: 'She is my best friend.', help: 'C’est ma meilleure amie.' },
    ],
  },
  'en.third_person_s': {
    duels: [
      duel('She ___ tennis on Sundays.', 'plays', ['play'], 'Elle joue au tennis le dimanche.'),
      duel('He ___ in a bank.', 'works', ['work'], 'Il travaille dans une banque.'),
      duel(
        'My mother ___ coffee every morning.',
        'drinks',
        ['drink'],
        'Ma mère boit du café tous les matins.',
      ),
      duel('It ___ a lot in April.', 'rains', ['rain'], 'Il pleut beaucoup en avril.'),
      duel(
        'They ___ English at school.',
        'study',
        ['studies'],
        'Ils étudient l’anglais à l’école.',
      ),
      duel(
        'Tom ___ to music every day.',
        'listens',
        ['listen'],
        'Tom écoute de la musique tous les jours.',
      ),
      duel('She ___ TV at night.', 'watches', ['watch'], 'Elle regarde la télé le soir.'),
    ],
    builds: [
      { sentence: 'He plays the guitar every day.', help: 'Il joue de la guitare tous les jours.' },
      { sentence: 'She lives in London.', help: 'Elle habite à Londres.' },
    ],
  },
  'en.false_friend': {
    duels: [
      duel('I ___ live in Lyon.', 'currently', ['actually'], 'Actuellement, j’habite à Lyon.'),
      duel(
        'I bought a novel at the ___.',
        'bookstore',
        ['library'],
        'J’ai acheté un roman à la librairie.',
      ),
      duel(
        'He is very ___: he cries at every movie.',
        'sensitive',
        ['sensible'],
        'Il est très sensible : il pleure à chaque film.',
      ),
      duel(
        'Wait for me at the ___ of the street.',
        'corner',
        ['coin'],
        'Attends-moi au coin de la rue.',
      ),
      duel(
        'The movie was a big ___: it was so boring.',
        'disappointment',
        ['deception'],
        'Le film a été une grosse déception : il était tellement ennuyeux.',
      ),
      duel('We keep the wine in the ___.', 'cellar', ['cave'], 'On garde le vin à la cave.'),
      duel(
        'I have a ___ at ten with my boss.',
        'meeting',
        ['reunion'],
        'J’ai une réunion à dix heures avec mon chef.',
      ),
      duel('Good ___ with your exam!', 'luck', ['chance'], 'Bonne chance pour ton examen !'),
    ],
    builds: [
      { sentence: 'I currently work from home.', help: 'Actuellement, je travaille à la maison.' },
      { sentence: 'The meeting is at ten.', help: 'La réunion est à dix heures.' },
    ],
  },
  'en.l1_leak': {
    duels: [
      duel('___ name is Julie.', 'My', ['Mon'], 'Je m’appelle Julie.'),
      duel('Bread ___ cheese, please.', 'and', ['et'], 'Du pain et du fromage, s’il vous plaît.'),
      duel('I am ___ tired.', 'very', ['très'], 'Je suis très fatigué.'),
      duel('Coffee ___ milk, please.', 'with', ['avec'], 'Un café avec du lait, s’il vous plaît.'),
      duel('___ live in Paris.', 'We', ['Nous'], 'Nous habitons à Paris.'),
      duel('___, I am ready.', 'Yes', ['Oui'], 'Oui, je suis prêt.'),
    ],
    builds: [
      { sentence: 'My name is Julie.', help: 'Je m’appelle Julie.' },
      { sentence: 'I like bread and cheese.', help: 'J’aime le pain et le fromage.' },
    ],
  },
  'en.twice': {
    duels: [
      duel(
        'I have been to England ___.',
        'twice',
        ['two times'],
        'Je suis allé en Angleterre deux fois.',
      ),
      duel(
        'I go to the gym ___ a week.',
        'twice',
        ['two times'],
        'Je vais à la salle deux fois par semaine.',
      ),
      duel('I only saw him ___.', 'once', ['one time'], 'Je ne l’ai vu qu’une fois.'),
      duel('We meet ___ a month.', 'once', ['one time'], 'On se voit une fois par mois.'),
    ],
    builds: [
      { sentence: 'I have been there twice.', help: 'J’y suis allé deux fois.' },
      { sentence: 'We eat out once a week.', help: 'On mange dehors une fois par semaine.' },
    ],
  },
  'en.article': {
    duels: [
      duel('I am ___ teacher.', 'a', ['(rien)'], 'Je suis professeur.'),
      duel('I like ___ music.', '(rien)', ['the'], 'J’aime la musique.'),
      duel('She is ___ engineer.', 'an', ['(rien)'], 'Elle est ingénieure.'),
      duel('___ life is beautiful.', '(rien)', ['The'], 'La vie est belle.'),
      duel('He is ___ doctor.', 'a', ['(rien)'], 'Il est médecin.'),
      duel('I play ___ guitar.', 'the', ['(rien)'], 'Je joue de la guitare.'),
    ],
    builds: [
      { sentence: 'I am a doctor.', help: 'Je suis médecin.' },
      { sentence: 'I love music.', help: 'J’adore la musique.' },
    ],
  },
  'en.a_an': {
    duels: [
      duel('I eat ___ apple every day.', 'an', ['a'], 'Je mange une pomme tous les jours.'),
      duel('She has ___ car.', 'a', ['an'], 'Elle a une voiture.'),
      duel('It takes ___ hour.', 'an', ['a'], 'Ça prend une heure.'),
      duel(
        'He goes to ___ university in Spain.',
        'a',
        ['an'],
        'Il va dans une université en Espagne.',
      ),
      duel('I need ___ umbrella.', 'an', ['a'], 'J’ai besoin d’un parapluie.'),
      duel('This is ___ easy question.', 'an', ['a'], 'C’est une question facile.'),
    ],
    builds: [
      { sentence: 'I have an orange and a banana.', help: 'J’ai une orange et une banane.' },
      { sentence: 'She is an English teacher.', help: 'Elle est professeure d’anglais.' },
    ],
  },
  'en.too': {
    duels: [
      duel(
        '— Nice to meet you. — Nice to meet you ___.',
        'too',
        ['also'],
        '— Enchanté. — Enchanté aussi.',
      ),
      duel('— Have a nice day! — You ___!', 'too', ['also'], '— Bonne journée ! — Toi aussi !'),
      duel(
        '— I love you. — I love you ___.',
        'too',
        ['also'],
        '— Je t’aime. — Moi aussi, je t’aime.',
      ),
      duel('— I am hungry. — Me ___!', 'too', ['also'], '— J’ai faim. — Moi aussi !'),
    ],
    builds: [
      { sentence: 'Nice to meet you too.', help: 'Enchanté aussi.' },
      { sentence: 'I love you too.', help: 'Moi aussi, je t’aime.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1 : ce qui échappe d’abord à un francophone.
  basic: [
    {
      kind: 'choice',
      pattern: 'en.be_agreement',
      sentence: 'They ___ tired.',
      answer: 'are',
      wrong: ['is'],
      help: 'Ils sont fatigués.',
    },
    {
      kind: 'choice',
      pattern: 'en.third_person_s',
      sentence: 'She ___ tennis on Sundays.',
      answer: 'plays',
      wrong: ['play'],
      help: 'Elle joue au tennis le dimanche.',
    },
    {
      kind: 'choice',
      pattern: 'en.a_an',
      sentence: 'I eat ___ apple every day.',
      answer: 'an',
      wrong: ['a'],
      help: 'Je mange une pomme tous les jours.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'Good ___ with your exam!',
      answer: 'luck',
      wrong: ['chance'],
      help: 'Bonne chance pour ton examen !',
    },
    {
      kind: 'choice',
      pattern: 'en.too',
      sentence: '— Nice to meet you. — Nice to meet you ___.',
      answer: 'too',
      wrong: ['also'],
      help: '— Enchanté. — Enchanté aussi.',
    },
    { kind: 'write', source: 'Mon frère est grand.', answer: 'My brother is tall.', accepted: [] },
  ],
  // A2 et plus : temps verbaux et calques.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'en.was_were',
      sentence: 'They ___ at home last night.',
      answer: 'were',
      wrong: ['was'],
      help: 'Hier soir, ils étaient à la maison.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_participle',
      sentence: 'She has ___ to the supermarket.',
      answer: 'gone',
      wrong: ['went', 'go'],
      help: 'Elle est allée au supermarché.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_time',
      sentence: 'I ___ to Paris two years ago.',
      answer: 'went',
      wrong: ['have gone'],
      help: 'Je suis allé à Paris il y a deux ans.',
    },
    {
      kind: 'choice',
      pattern: 'en.twice',
      sentence: 'I have been to England ___.',
      answer: 'twice',
      wrong: ['two times'],
      help: 'Je suis allé en Angleterre deux fois.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I ___ live in Lyon.',
      answer: 'currently',
      wrong: ['actually'],
      help: 'Actuellement, j’habite à Lyon.',
    },
    {
      kind: 'write',
      source: 'Hier, j’ai écrit un long e-mail.',
      answer: 'Yesterday I wrote a long email.',
      accepted: ['I wrote a long email yesterday.'],
    },
  ],
};

registerCoachKit('en', 'fr', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
