/**
 * Kit del Coach para español de angloparlantes (es<en): textos de sus patrones EN INGLÉS (la persona
 * habla inglés), banco de ejercicios A1–A2 escrito a mano (cada frase practica UN patrón de
 * errorPatternsEsEn.ts) y diagnóstico exprés. Se registra solo al importarse.
 *
 * Las frases en español siguen el estilo del curso (content/es: español neutro de Latinoamérica con
 * tú y ustedes, ¿? y ¡!). Las frases para armar no llevan ¿ ni ¡: el reproductor sólo separa . , ! ?
 * y el signo de apertura quedaría pegado a una ficha.
 */
import { duel, registerCoachKit, type CoachKit, type DrillSet } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { esConjugationOf, falseFriendOf } from './errorPatternsEsEn';

const { q } = coachText('en');

/** Lo que significa cada expresión del curso (para «You mix up “gracias” and “por favor”»). */
const EXPRESSION_MEANING: Record<string, string> = {
  hola: 'hello',
  adiós: 'goodbye',
  'buenos días': 'good morning',
  'buenas tardes': 'good afternoon',
  'buenas noches': 'good evening or good night',
  gracias: 'thank you',
  'muchas gracias': 'thank you very much',
  'por favor': 'please',
  'de nada': 'you’re welcome',
  perdón: 'sorry or excuse me',
  'lo siento': 'I’m sorry',
  'con permiso': 'excuse me, to get past',
  disculpe: 'excuse me, to get someone’s attention',
  'mucho gusto': 'nice to meet you',
  encantado: 'nice to meet you',
  encantada: 'nice to meet you',
  'hasta luego': 'see you later',
  'hasta mañana': 'see you tomorrow',
  'hasta pronto': 'see you soon',
  bienvenido: 'welcome',
  bienvenida: 'welcome',
};

const same = (title: (g: string, e: string) => string, explain: string): Copy => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};

/** ¿Los ejemplos del patrón son distintos entre sí? (el título pasa a ser general) */
const varied = (s: Parameters<Copy>[0]) => new Set(s.examples.map((x) => x.expected)).size > 1;

const CATALOG: Record<string, Copy> = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING[a];
    const mb = EXPRESSION_MEANING[b];
    if (ma && mb) {
      return {
        title: `You mix up ${q(a)} and ${q(b)}`,
        explain: `${q(a)} means ${ma}; ${q(b)} means ${mb}.`,
      };
    }
    return coachText('en').generic.confusion!(s, target);
  },
  'es.ser_estar': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? 'You mix up ser and estar' : `You use ${q(g)} instead of ${q(e)}`,
      explain:
        'Both mean “to be”. Ser is for what something is: who you are, where you’re from, your job, what it’s like (soy de México, es alta). Estar is for where something is and how it is right now (estoy en casa, está cansada).',
    };
  },
  'es.gender': same(
    (g, e) => `Gender: ${q(g)} instead of ${q(e)}`,
    'Every Spanish noun is masculine or feminine, and the words around it agree: el libro rojo, la casa roja. Most nouns ending in -o are masculine and most ending in -a are feminine, but not all: el problema, la mano.',
  ),
  'es.por_para': same(
    (g, e) => `You use ${q(g)} instead of ${q(e)}`,
    'Para points to a goal, a person or a deadline: para ti, para aprender, para el lunes. Por is the reason, the way or the time of day: gracias por todo, por teléfono, por la mañana.',
  ),
  'es.subjunctive': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? 'You skip the subjunctive' : `Subjunctive: ${q(e)}, not ${q(g)}`,
      explain:
        'When you want, hope or need someone else to do something, the second verb goes in the subjunctive: quiero que vengas, espero que estés bien, ojalá haga sol. The vowel flips: habla → hable, come → coma.',
    };
  },
  'es.past_aspect': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? 'Preterite or imperfect' : `You use ${q(g)} instead of ${q(e)}`,
      explain:
        'Both are past tenses. The preterite tells what happened once and is finished: ayer fui al cine, anoche comí pizza. The imperfect tells what used to happen: de niño iba al parque todos los días.',
    };
  },
  'es.verb_person': (s) => {
    const [g, e] = pairOf(s);
    const table = esConjugationOf(g, e);
    const explain = table
      ? `Each person has its own form: ${table}.`
      : 'Each person has its own ending: yo hablo, tú hablas, él/ella habla, nosotros hablamos, ellos/ellas hablan.';
    return {
      title: varied(s)
        ? 'You mix up the verb forms'
        : `Wrong verb form: ${q(g)} instead of ${q(e)}`,
      explain,
    };
  },
  'es.gustar': same(
    (g, e) => `“Gustar” works backwards: ${q(e)}, not ${q(g)}`,
    'Gustar works like “to please”: the thing you like is the subject. Me gusta el café (coffee pleases me), me gustan los perros (dogs please me), ¿te gusta bailar? Never “yo gusto”.',
  ),
  'es.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: g ? `No ${q(g)} here` : `You leave out ${q(e)}`,
      explain:
        'Spanish uses “the” where English doesn’t: me gusta el café, el español es fácil, la señora López. But no “un/una” with a job after ser: soy profesor, es médica.',
    };
  },
  'es.false_friend': (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = falseFriendOf(word);
    if (!ff) {
      return {
        title: `False friend: ${q(word)}`,
        explain: `${q(word)} looks like English, but it means something else.`,
      };
    }
    return {
      title: `False friend: ${q(ff.word)} means ${q(ff.means)}`,
      explain: `It looks like ${q(ff.looksLike)}, but it isn’t. For ${q(ff.looksLike)}, say ${q(ff.rightShow)}.`,
    };
  },
  'es.english_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `English slips in: ${q(g)} instead of ${q(e)}` : `English slips in: ${q(g)}`,
      explain:
        'It happens when you type fast and think in English: “and” is “y”, “very” is “muy”, “but” is “pero”, “the” is “el” or “la”. Read the sentence back before you send it.',
    };
  },
  'es.accent': same(
    (g, e) => `The accent: ${q(g)} instead of ${q(e)}`,
    'In Spanish the written accent can change the word: si (if) and sí (yes), tu (your) and tú (you), el (the) and él (he), esta (this) and está (is), mi (my) and mí (me).',
  ),
  'es.spelling_english': same(
    (g, e) => `You write ${q(g)} instead of ${q(e)}`,
    'You spell it the English way. Spanish writes f for ph (foto), t for th (teatro), rarely doubles a consonant (profesor, clase) and turns -tion into -ción (información).',
  ),
};

const SHORT: Record<string, string> = {
  'es.ser_estar': 'ser / estar',
  'es.gender': 'Gender',
  'es.por_para': 'por / para',
  'es.subjunctive': 'Subjunctive',
  'es.past_aspect': 'Preterite / imperfect',
  'es.verb_person': 'Verb forms',
  'es.gustar': 'gustar',
  'es.article': 'Articles',
  'es.false_friend': 'False friend',
  'es.english_leak': 'No English',
  'es.accent': 'Accents',
  'es.spelling_english': 'Spanish spelling',
};

const DRILLS: Record<string, DrillSet> = {
  'es.ser_estar': {
    duels: [
      duel('Mi madre ___ médica.', 'es', ['está'], 'My mother is a doctor.'),
      duel('Hoy ___ muy cansado.', 'estoy', ['soy'], 'I’m very tired today.'),
      duel('Lima ___ en Perú.', 'está', ['es'], 'Lima is in Peru.'),
      duel('Nosotros ___ de Colombia.', 'somos', ['estamos'], 'We’re from Colombia.'),
      duel('¿Dónde ___ el baño?', 'está', ['es'], 'Where is the bathroom?'),
      duel('Ana ___ alta y simpática.', 'es', ['está'], 'Ana is tall and nice.'),
    ],
    builds: [
      { sentence: 'Mi hermano es profesor.', help: 'My brother is a teacher.' },
      { sentence: 'Estoy en casa con mi familia.', help: 'I’m at home with my family.' },
    ],
  },
  'es.gender': {
    duels: [
      duel('___ casa es grande.', 'La', ['El'], 'The house is big.'),
      duel('Mi hermana es muy ___.', 'alta', ['alto'], 'My sister is very tall.'),
      duel('Tengo ___ perro negro.', 'un', ['una'], 'I have a black dog.'),
      duel('La sopa está ___.', 'fría', ['frío'], 'The soup is cold.'),
      duel('Es ___ problema difícil.', 'un', ['una'], 'It’s a hard problem.'),
      duel('Las flores son ___.', 'bonitas', ['bonitos'], 'The flowers are pretty.'),
    ],
    builds: [
      { sentence: 'La casa es blanca.', help: 'The house is white.' },
      { sentence: 'Tengo una amiga mexicana.', help: 'I have a Mexican friend.' },
    ],
  },
  'es.por_para': {
    duels: [
      duel('Este regalo es ___ ti.', 'para', ['por'], 'This present is for you.'),
      duel('Gracias ___ tu ayuda.', 'por', ['para'], 'Thanks for your help.'),
      duel('Estudio español ___ viajar.', 'para', ['por'], 'I study Spanish to travel.'),
      duel(
        'Hablo con mi madre ___ teléfono.',
        'por',
        ['para'],
        'I talk to my mother on the phone.',
      ),
      duel('Trabajo ___ la mañana.', 'por', ['para'], 'I work in the morning.'),
      duel('Necesito el informe ___ el lunes.', 'para', ['por'], 'I need the report by Monday.'),
    ],
    builds: [
      { sentence: 'Este café es para ti.', help: 'This coffee is for you.' },
      { sentence: 'Gracias por la invitación.', help: 'Thanks for the invitation.' },
    ],
  },
  'es.subjunctive': {
    duels: [
      duel(
        'Quiero que tú ___ a mi fiesta.',
        'vengas',
        ['vienes'],
        'I want you to come to my party.',
      ),
      duel('Espero que ___ bien.', 'estés', ['estás'], 'I hope you’re well.'),
      duel('Ojalá ___ sol mañana.', 'haga', ['hace'], 'I hope it’s sunny tomorrow.'),
      duel(
        'Mi madre quiere que yo ___ más.',
        'estudie',
        ['estudio'],
        'My mother wants me to study more.',
      ),
      duel('Necesito que me ___.', 'ayudes', ['ayudas'], 'I need you to help me.'),
      duel(
        'Te llamo para que ___ la noticia.',
        'sepas',
        ['sabes'],
        'I’m calling so you know the news.',
      ),
    ],
    builds: [
      { sentence: 'Quiero que vengas mañana.', help: 'I want you to come tomorrow.' },
      { sentence: 'Espero que tengas un buen día.', help: 'I hope you have a good day.' },
    ],
  },
  'es.past_aspect': {
    duels: [
      duel('Ayer ___ al cine con Ana.', 'fui', ['iba'], 'Yesterday I went to the movies with Ana.'),
      duel(
        'De niño, ___ al parque todos los días.',
        'iba',
        ['fui'],
        'As a child, I went to the park every day.',
      ),
      duel('Anoche ___ una pizza.', 'comí', ['comía'], 'Last night I ate a pizza.'),
      duel(
        'De niña, ___ con mi abuela todos los domingos.',
        'cocinaba',
        ['cociné'],
        'As a girl, I cooked with my grandmother every Sunday.',
      ),
      duel('De repente, ___ el teléfono.', 'sonó', ['sonaba'], 'Suddenly, the phone rang.'),
      duel(
        'Normalmente ___ a las siete.',
        'desayunábamos',
        ['desayunamos'],
        'We usually had breakfast at seven.',
      ),
    ],
    builds: [
      { sentence: 'Ayer compré un libro.', help: 'Yesterday I bought a book.' },
      {
        sentence: 'De niño jugaba al fútbol todos los días.',
        help: 'As a child, I played soccer every day.',
      },
    ],
  },
  'es.verb_person': {
    duels: [
      duel('Tú ___ de Chile, ¿verdad?', 'eres', ['es', 'soy'], 'You’re from Chile, right?'),
      duel('Nosotros ___ dos hijos.', 'tenemos', ['tienen'], 'We have two children.'),
      duel('Mis padres ___ en Bogotá.', 'viven', ['vive'], 'My parents live in Bogotá.'),
      duel(
        'Yo ___ español en la universidad.',
        'estudio',
        ['estudia'],
        'I study Spanish at college.',
      ),
      duel(
        '¿Ustedes ___ a la playa mañana?',
        'van',
        ['vamos'],
        'Are you going to the beach tomorrow?',
      ),
      duel('Ella no ___ nadar.', 'sabe', ['sé'], 'She can’t swim.'),
    ],
    builds: [
      { sentence: 'Nosotros vivimos en Quito.', help: 'We live in Quito.' },
      { sentence: 'Tú tienes un gato negro.', help: 'You have a black cat.' },
    ],
  },
  'es.gustar': {
    duels: [
      duel('A Ana le ___ los perros.', 'gustan', ['gusta'], 'Ana likes dogs.'),
      duel('___ gusta el chocolate.', 'Me', ['Yo'], 'I like chocolate.'),
      duel('¿Te ___ bailar?', 'gusta', ['gustas'], 'Do you like dancing?'),
      duel('A nosotros nos ___ la música.', 'gusta', ['gustamos'], 'We like music.'),
      duel('Me ___ las películas de terror.', 'encantan', ['encanta'], 'I love horror movies.'),
    ],
    builds: [
      { sentence: 'Me gusta el café.', help: 'I like coffee.' },
      { sentence: 'A mi hermano le gustan los gatos.', help: 'My brother likes cats.' },
    ],
  },
  'es.article': {
    duels: [
      duel('___ es fácil.', 'El español', ['Español'], 'Spanish is easy.'),
      duel('Me gusta ___.', 'el café', ['café'], 'I like coffee.'),
      duel('Mi padre es ___.', 'profesor', ['un profesor'], 'My father is a teacher.'),
      duel('Ana es ___.', 'médica', ['una médica'], 'Ana is a doctor.'),
      duel('___ vive aquí.', 'La señora López', ['Señora López'], 'Mrs. López lives here.'),
      duel('Odio ___.', 'el frío', ['frío'], 'I hate the cold.'),
    ],
    builds: [
      { sentence: 'Me gusta el chocolate.', help: 'I like chocolate.' },
      { sentence: 'Mi madre es enfermera.', help: 'My mother is a nurse.' },
    ],
  },
  'es.false_friend': {
    duels: [
      duel(
        'Estoy muy ___, no sé qué decir.',
        'avergonzado',
        ['embarazado'],
        'I’m so embarrassed, I don’t know what to say.',
      ),
      duel(
        'Pido libros prestados en la ___.',
        'biblioteca',
        ['librería'],
        'I borrow books at the library.',
      ),
      duel(
        '¿Me puedes ___ con la tarea?',
        'ayudar',
        ['asistir'],
        'Can you help me with my homework?',
      ),
      duel(
        '¿Dónde está la ___? Me quiero ir.',
        'salida',
        ['éxito'],
        'Where’s the exit? I want to leave.',
      ),
      duel(
        'Necesito ___ para lavarme las manos.',
        'jabón',
        ['sopa'],
        'I need soap to wash my hands.',
      ),
      duel(
        'La casa es muy ___: tiene seis cuartos.',
        'grande',
        ['larga'],
        'The house is very large: it has six rooms.',
      ),
    ],
    builds: [
      { sentence: 'Estudio en la biblioteca.', help: 'I study at the library.' },
      { sentence: 'Quiero ayudar a mi amigo.', help: 'I want to help my friend.' },
    ],
  },
  'es.english_leak': {
    duels: [
      duel('Ana ___ Luis son amigos.', 'y', ['and'], 'Ana and Luis are friends.'),
      duel('La casa es ___ grande.', 'muy', ['very'], 'The house is very big.'),
      duel('Quiero té, ___ no café.', 'pero', ['but'], 'I want tea, but not coffee.'),
      duel(
        'Voy al cine ___ mis amigos.',
        'con',
        ['with'],
        'I’m going to the movies with my friends.',
      ),
      duel('___ libro es mío.', 'El', ['The'], 'The book is mine.'),
      duel('Mi hermano ___ alto.', 'es', ['is'], 'My brother is tall.'),
    ],
    builds: [
      { sentence: 'Pedro y Ana son muy simpáticos.', help: 'Pedro and Ana are very nice.' },
      { sentence: 'Quiero agua con hielo.', help: 'I want water with ice.' },
    ],
  },
  'es.accent': {
    duels: [
      duel('___ es mi amigo Pedro.', 'Él', ['El'], 'He’s my friend Pedro.'),
      duel('¿Dónde ___ tu hermano?', 'está', ['esta'], 'Where’s your brother?'),
      duel('___ casa es mía.', 'Esta', ['Está'], 'This house is mine.'),
      duel('¿Quieres café? ___, gracias.', 'Sí', ['Si'], 'Do you want coffee? Yes, please.'),
      duel('___ eres mi mejor amiga.', 'Tú', ['Tu'], 'You’re my best friend.'),
      duel('Este regalo es para ___.', 'mí', ['mi'], 'This present is for me.'),
    ],
    builds: [
      { sentence: 'Él está en su casa.', help: 'He’s at his house.' },
      { sentence: 'Tú tienes mi libro.', help: 'You have my book.' },
    ],
  },
  'es.spelling_english': {
    duels: [
      duel('Me gusta la ___.', 'fotografía', ['photografía'], 'I like photography.'),
      duel(
        'Mi ___ de español es muy bueno.',
        'profesor',
        ['professor'],
        'My Spanish teacher is very good.',
      ),
      duel('Necesito más ___.', 'información', ['information'], 'I need more information.'),
      duel(
        'Vamos al ___ esta noche.',
        'teatro',
        ['theatro'],
        'We’re going to the theater tonight.',
      ),
      duel('Hoy es un día ___.', 'especial', ['special'], 'Today is a special day.'),
      duel('La ___ empieza a las ocho.', 'clase', ['class'], 'The class starts at eight.'),
    ],
    builds: [
      { sentence: 'El profesor tiene una foto.', help: 'The teacher has a photo.' },
      { sentence: 'La información es importante.', help: 'The information is important.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: los primeros tropiezos de un angloparlante.
  basic: [
    {
      kind: 'choice',
      pattern: 'es.ser_estar',
      sentence: 'Hoy mi hermana ___ enferma.',
      answer: 'está',
      wrong: ['es'],
      help: 'My sister is sick today.',
    },
    {
      kind: 'choice',
      pattern: 'es.gender',
      sentence: 'Mi casa es muy ___.',
      answer: 'bonita',
      wrong: ['bonito'],
      help: 'My house is very pretty.',
    },
    {
      kind: 'choice',
      pattern: 'es.gustar',
      sentence: 'A mí me ___ los gatos.',
      answer: 'gustan',
      wrong: ['gusta'],
      help: 'I like cats.',
    },
    {
      kind: 'choice',
      pattern: 'es.verb_person',
      sentence: 'Nosotros ___ estudiantes.',
      answer: 'somos',
      wrong: ['son'],
      help: 'We’re students.',
    },
    {
      kind: 'choice',
      pattern: 'es.accent',
      sentence: '¿Dónde ___ el baño?',
      answer: 'está',
      wrong: ['esta'],
      help: 'Where’s the bathroom?',
    },
    {
      kind: 'write',
      source: 'My sister is a doctor and she is tired.',
      answer: 'Mi hermana es médica y está cansada.',
      accepted: [
        'Mi hermana es doctora y está cansada.',
        'Mi hermana es médica y ella está cansada.',
        'Mi hermana es doctora y ella está cansada.',
      ],
    },
  ],
  // A2 en adelante: por / para, el subjuntivo, el pasado y los falsos amigos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'es.por_para',
      sentence: 'Estudio mucho ___ aprobar el examen.',
      answer: 'para',
      wrong: ['por'],
      help: 'I study a lot to pass the exam.',
    },
    {
      kind: 'choice',
      pattern: 'es.subjunctive',
      sentence: 'Espero que tú ___ a la fiesta.',
      answer: 'vengas',
      wrong: ['vienes'],
      help: 'I hope you come to the party.',
    },
    {
      kind: 'choice',
      pattern: 'es.past_aspect',
      sentence: 'De niño, ___ al fútbol todos los días.',
      answer: 'jugaba',
      wrong: ['jugué'],
      help: 'As a child, I played soccer every day.',
    },
    {
      kind: 'choice',
      pattern: 'es.false_friend',
      sentence: 'Me caí en la calle. ¡Qué ___!',
      answer: 'vergüenza',
      wrong: ['embarazada'],
      help: 'I fell in the street. How embarrassing!',
    },
    {
      kind: 'choice',
      pattern: 'es.article',
      sentence: 'Me encanta ___.',
      answer: 'el chocolate',
      wrong: ['chocolate'],
      help: 'I love chocolate.',
    },
    {
      kind: 'write',
      source: 'Yesterday I went to the library with my friends.',
      answer: 'Ayer fui a la biblioteca con mis amigos.',
      accepted: [
        'Ayer fui a la biblioteca con mis amigas.',
        'Fui a la biblioteca con mis amigos ayer.',
        'Fui a la biblioteca con mis amigas ayer.',
        'Ayer yo fui a la biblioteca con mis amigos.',
      ],
    },
  ],
};

registerCoachKit('es', 'en', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
