/**
 * Kit del Coach para inglés de hispanohablantes (en<es): textos de sus patrones en español neutro
 * con «tú», banco de ejercicios A1–B1 escrito a mano (cada frase practica UN patrón de
 * errorPatternsEnglish.ts) y diagnóstico exprés. Se registra solo al importarse.
 */
import { registerCoachKit, duel, type DrillSet, type CoachKit } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { falseFriendSource } from './errorPatternsEnEs';

const { q } = coachText('es');

const CATALOG: Record<string, Copy> = {
  'en.perfect_participle': (s) => {
    const [g, e] = pairOf(s);
    // Con verbos distintos («has went», «have taking») el título es la regla, no un solo caso.
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Con have/has no usas el participio'
        : g
          ? `Con have/has usas ${q(g)} en lugar de ${q(e)}`
          : 'Te falta el have/has del present perfect',
      explain:
        'Después de have, has o had va el participio: «has gone», «have taken», «have written». No el pasado («went») ni la forma con -ing.',
    };
  },
  'en.perfect_time': (s) => {
    const [g] = pairOf(s);
    // Eligió la expresión de tiempo («ago») o el verbo en present perfect («have gone… ago»).
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title:
        g && !verb
          ? `Usas ${q(g)} con el present perfect`
          : 'Mezclas el present perfect con un tiempo terminado',
      explain:
        'El present perfect («I have visited») habla de algo sin un momento terminado. Con «ago», «yesterday» o «last year» va el pasado simple: «I visited… two years ago».',
    };
  },
  'en.past_tense': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Te quedas en presente: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Si en español dices «escribí», «fui», «tomé», en inglés el verbo cambia a pasado: wrote, went, took.',
    };
  },
  'en.verb_form': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Cambias la forma del verbo: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Es el verbo correcto, pero no en la forma que pide la frase. Fíjate en lo que va antes (he/she, have, to…).',
    };
  },
  'en.was_were': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: 'I/he/she/it → was. You/we/they → were. «She was happy», «They were happy».',
    };
  },
  'en.be_agreement': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: 'I → am. He/she/it → is. You/we/they → are.',
    };
  },
  'en.third_person_s': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Se te escapa la -s: ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Con he, she o it el verbo lleva -s en presente: «she plays», «he works», «it rains».',
    };
  },
  'en.false_friend': (s) => {
    const [g, e] = pairOf(s);
    const spanish = falseFriendSource(g);
    return {
      title: `Falso amigo: ${q(g)} no es ${spanish ? q(spanish) : 'lo que parece'}`,
      explain: `${q(g)} se parece al español, pero significa otra cosa. Lo que buscabas es ${q(e)}.`,
    };
  },
  'en.l1_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español. Lee la frase en voz baja antes de enviarla.',
    };
  },
  'en.twice': () => ({
    title: 'Traduces «dos veces» palabra por palabra',
    explain: 'En inglés se dice «once» (una vez) y «twice» (dos veces). Desde tres: «three times».',
  }),
  'en.article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Te falta el artículo ${q(e)}` : `Pones el artículo ${q(g)} de más`,
      explain:
        'En inglés el artículo no siempre coincide con el español: «I am a teacher» (lleva «a»), pero «I like music» (sin «the»).',
    };
  },
  'en.a_an': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Usas ${q(g)} en lugar de ${q(e)}`,
      explain:
        '«An» va antes de un sonido de vocal: «an apple», «an hour». Si no, «a»: «a car», «a university».',
    };
  },
  'en.too': () => ({
    title: 'Te falta el «too» al devolver un saludo',
    explain: 'Para devolver lo mismo se agrega «too»: «Nice to meet you too», «You too».',
  }),
  // El orden base del inglés (reemplaza al genérico).
  word_order: () => ({
    title: 'El orden de las palabras',
    explain: 'En inglés el orden base es quién + verbo + lo demás: «I play the guitar every day».',
  }),
};

/** Nombre corto de cada patrón, para la etiqueta. */
const SHORT: Record<string, string> = {
  'en.perfect_participle': 'have + participio',
  'en.perfect_time': 'Present perfect',
  'en.past_tense': 'Pasado',
  'en.verb_form': 'Forma del verbo',
  'en.was_were': 'was / were',
  'en.be_agreement': 'am / is / are',
  'en.third_person_s': 'La -s de he/she',
  'en.false_friend': 'Falso amigo',
  'en.l1_leak': 'Sin español',
  'en.twice': 'once / twice',
  'en.article': 'Artículos',
  'en.a_an': 'a / an',
  'en.too': 'too',
};

const DRILLS: Record<string, DrillSet> = {
  'en.perfect_participle': {
    duels: [
      duel('She has ___ to the supermarket.', 'gone', ['went', 'go'], 'Se fue al supermercado.'),
      duel(
        'I have ___ three emails today.',
        'written',
        ['wrote', 'write'],
        'Escribí tres mails hoy.',
      ),
      duel('We have ___ a lot of photos.', 'taken', ['took', 'taking'], 'Sacamos muchas fotos.'),
      duel(
        'Have you ever ___ to a famous person?',
        'spoken',
        ['spoke', 'speak'],
        '¿Alguna vez hablaste con alguien famoso?',
      ),
      duel('He has ___ his keys again.', 'lost', ['lose', 'losing'], 'Perdió las llaves otra vez.'),
      duel(
        'They have ___ that movie twice.',
        'seen',
        ['saw', 'see'],
        'Vieron esa película dos veces.',
      ),
      duel('I have never ___ sushi.', 'eaten', ['ate', 'eat'], 'Nunca comí sushi.'),
      duel('She has ___ the book already.', 'read', ['reading', 'reads'], 'Ya leyó el libro.'),
    ],
    builds: [
      { sentence: 'She has gone to work.', help: 'Se fue a trabajar.' },
      { sentence: 'I have written a long email.', help: 'Escribí un mail largo.' },
      { sentence: 'We have never seen snow.', help: 'Nunca vimos nieve.' },
    ],
  },
  'en.perfect_time': {
    duels: [
      duel('I ___ to Paris two years ago.', 'went', ['have gone'], 'Fui a París hace dos años.'),
      duel(
        'I have visited five countries ___.',
        'so far',
        ['ago', 'yesterday'],
        'Hasta ahora visité cinco países.',
      ),
      duel('She ___ me yesterday.', 'called', ['has called'], 'Me llamó ayer.'),
      duel(
        'We have lived here ___ 2020.',
        'since',
        ['ago', 'last year'],
        'Vivimos aquí desde 2020.',
      ),
      duel(
        'They ___ the house last year.',
        'bought',
        ['have bought'],
        'Compraron la casa el año pasado.',
      ),
      duel('Have you finished ___?', 'yet', ['yesterday', 'ago'], '¿Ya terminaste?'),
    ],
    builds: [
      { sentence: 'I saw her two days ago.', help: 'La vi hace dos días.' },
      { sentence: 'We have been here since Monday.', help: 'Estamos aquí desde el lunes.' },
    ],
  },
  'en.past_tense': {
    duels: [
      duel('Yesterday I ___ a long email.', 'wrote', ['write'], 'Ayer escribí un mail largo.'),
      duel('Last week we ___ to the beach.', 'went', ['go'], 'La semana pasada fuimos a la playa.'),
      duel(
        'She ___ a new phone on Monday.',
        'bought',
        ['buys', 'buy'],
        'El lunes se compró un teléfono nuevo.',
      ),
      duel('I ___ the train this morning.', 'took', ['take'], 'Esta mañana tomé el tren.'),
      duel(
        'He ___ me the truth last night.',
        'told',
        ['tells', 'tell'],
        'Anoche me dijo la verdad.',
      ),
      duel('We ___ pizza for dinner yesterday.', 'ate', ['eat'], 'Ayer cenamos pizza.'),
    ],
    builds: [
      { sentence: 'I wrote a letter yesterday.', help: 'Ayer escribí una carta.' },
      { sentence: 'We went to the cinema last night.', help: 'Anoche fuimos al cine.' },
    ],
  },
  'en.was_were': {
    duels: [
      duel('She ___ very happy.', 'was', ['were'], 'Ella estaba muy feliz.'),
      duel('They ___ at home last night.', 'were', ['was'], 'Anoche estaban en casa.'),
      duel('I ___ tired after work.', 'was', ['were'], 'Estaba cansado después del trabajo.'),
      duel('You ___ right!', 'were', ['was'], '¡Tenías razón!'),
      duel('The children ___ in the garden.', 'were', ['was'], 'Los niños estaban en el jardín.'),
      duel(
        'My brother ___ a student last year.',
        'was',
        ['were'],
        'Mi hermano era estudiante el año pasado.',
      ),
      duel('We ___ late for the class.', 'were', ['was'], 'Llegamos tarde a la clase.'),
    ],
    builds: [
      { sentence: 'They were very happy.', help: 'Estaban muy felices.' },
      { sentence: 'I was a student last year.', help: 'El año pasado era estudiante.' },
    ],
  },
  'en.be_agreement': {
    duels: [
      duel('I ___ a teacher.', 'am', ['is', 'are'], 'Soy profesor.'),
      duel('They ___ tired.', 'are', ['is', 'am'], 'Están cansados.'),
      duel('She ___ my sister.', 'is', ['are', 'am'], 'Ella es mi hermana.'),
      duel('We ___ from Mexico.', 'are', ['is', 'am'], 'Somos de México.'),
      duel('It ___ cold today.', 'is', ['are', 'am'], 'Hoy hace frío.'),
      duel('You ___ very kind.', 'are', ['is', 'am'], 'Eres muy amable.'),
    ],
    builds: [
      { sentence: 'We are from Argentina.', help: 'Somos de Argentina.' },
      { sentence: 'She is my best friend.', help: 'Ella es mi mejor amiga.' },
    ],
  },
  'en.third_person_s': {
    duels: [
      duel('She ___ tennis on Sundays.', 'plays', ['play'], 'Ella juega al tenis los domingos.'),
      duel('He ___ in a bank.', 'works', ['work'], 'Él trabaja en un banco.'),
      duel(
        'My mother ___ coffee every morning.',
        'drinks',
        ['drink'],
        'Mi mamá toma café todas las mañanas.',
      ),
      duel('It ___ a lot in April.', 'rains', ['rain'], 'Llueve mucho en abril.'),
      duel('They ___ English at school.', 'study', ['studies'], 'Estudian inglés en la escuela.'),
      duel(
        'Tom ___ to music every day.',
        'listens',
        ['listen'],
        'Tom escucha música todos los días.',
      ),
      duel('She ___ TV at night.', 'watches', ['watch'], 'Ella mira televisión a la noche.'),
    ],
    builds: [
      { sentence: 'He plays the guitar every day.', help: 'Él toca la guitarra todos los días.' },
      { sentence: 'She lives in London.', help: 'Ella vive en Londres.' },
    ],
  },
  'en.false_friend': {
    duels: [
      duel('I wrote a very ___ email.', 'long', ['large'], 'Escribí un mail muy largo.'),
      duel('I ___ live in Madrid.', 'currently', ['actually'], 'Actualmente vivo en Madrid.'),
      duel(
        'She is ___. The baby comes in May.',
        'pregnant',
        ['embarrassed'],
        'Está embarazada. El bebé llega en mayo.',
      ),
      duel(
        'I need to ___ the meeting at nine.',
        'attend',
        ['assist'],
        'Tengo que asistir a la reunión a las nueve.',
      ),
      duel(
        'He is very ___: he cries at every movie.',
        'sensitive',
        ['sensible'],
        'Es muy sensible: llora en todas las películas.',
      ),
      duel(
        'I bought a novel at the ___.',
        'bookstore',
        ['library'],
        'Compré una novela en la librería.',
      ),
      duel(
        'Put the papers in the blue ___.',
        'folder',
        ['carpet'],
        'Pon los papeles en la carpeta azul.',
      ),
      duel('The party was a great ___.', 'success', ['exit'], 'La fiesta fue un gran éxito.'),
      duel(
        'They had an ___ about money.',
        'argument',
        ['discussion'],
        'Tuvieron una discusión por dinero.',
      ),
      duel(
        'My cousins and uncles are my ___.',
        'relatives',
        ['parents'],
        'Mis primos y tíos son mis parientes.',
      ),
    ],
    builds: [
      { sentence: 'I wrote a long email.', help: 'Escribí un mail largo.' },
      { sentence: 'I currently work from home.', help: 'Actualmente trabajo desde casa.' },
    ],
  },
  'en.l1_leak': {
    duels: [
      duel('___ name is Ana.', 'My', ['Mi'], 'Mi nombre es Ana.'),
      duel('Bread ___ milk, please.', 'and', ['y'], 'Pan y leche, por favor.'),
      duel('This is ___ brother.', 'my', ['mi'], 'Este es mi hermano.'),
      duel('I live ___ Buenos Aires.', 'in', ['en'], 'Vivo en Buenos Aires.'),
      duel('She is ___ friend.', 'my', ['mi'], 'Ella es mi amiga.'),
      duel('Coffee ___ tea?', 'or', ['o'], '¿Café o té?'),
    ],
    builds: [
      { sentence: 'My name is Ana.', help: 'Mi nombre es Ana.' },
      { sentence: 'I like bread and cheese.', help: 'Me gusta el pan y el queso.' },
    ],
  },
  'en.twice': {
    duels: [
      duel(
        'I have been to England ___.',
        'twice',
        ['two times'],
        'Estuve en Inglaterra dos veces.',
      ),
      duel(
        'I go to the gym ___ a week.',
        'twice',
        ['two times'],
        'Voy al gimnasio dos veces por semana.',
      ),
      duel('I only saw him ___.', 'once', ['one time'], 'Lo vi una sola vez.'),
      duel('We meet ___ a month.', 'once', ['one time'], 'Nos vemos una vez por mes.'),
    ],
    builds: [
      { sentence: 'I have been there twice.', help: 'Estuve allí dos veces.' },
      { sentence: 'We eat out once a week.', help: 'Comemos afuera una vez por semana.' },
    ],
  },
  'en.article': {
    duels: [
      duel('I am ___ teacher.', 'a', ['(nada)'], 'Soy profesor.'),
      duel('I like ___ music.', '(nada)', ['the'], 'Me gusta la música.'),
      duel('She is ___ engineer.', 'an', ['(nada)'], 'Ella es ingeniera.'),
      duel('___ life is beautiful.', '(nada)', ['The'], 'La vida es hermosa.'),
      duel('He has ___ car.', 'a', ['(nada)'], 'Él tiene auto.'),
      duel('I play ___ guitar.', 'the', ['(nada)'], 'Toco la guitarra.'),
    ],
    builds: [
      { sentence: 'I am a doctor.', help: 'Soy médico.' },
      { sentence: 'I love music.', help: 'Me encanta la música.' },
    ],
  },
  'en.a_an': {
    duels: [
      duel('I eat ___ apple every day.', 'an', ['a'], 'Como una manzana todos los días.'),
      duel('She has ___ car.', 'a', ['an'], 'Ella tiene un auto.'),
      duel('It takes ___ hour.', 'an', ['a'], 'Lleva una hora.'),
      duel('He goes to ___ university in Spain.', 'a', ['an'], 'Va a una universidad en España.'),
      duel('I need ___ umbrella.', 'an', ['a'], 'Necesito un paraguas.'),
      duel('This is ___ easy question.', 'an', ['a'], 'Esta es una pregunta fácil.'),
    ],
    builds: [
      { sentence: 'I have an orange and a banana.', help: 'Tengo una naranja y una banana.' },
    ],
  },
  'en.too': {
    duels: [
      duel(
        '— Nice to meet you. — Nice to meet you ___.',
        'too',
        ['also'],
        '— Encantado. — Igualmente.',
      ),
      duel(
        '— Have a nice day! — You ___!',
        'too',
        ['also'],
        '— ¡Que tengas un lindo día! — ¡Igualmente!',
      ),
      duel(
        '— I love you. — I love you ___.',
        'too',
        ['also'],
        '— Te quiero. — Yo también te quiero.',
      ),
      duel('— I am hungry. — Me ___!', 'too', ['also'], '— Tengo hambre. — ¡Yo también!'),
    ],
    builds: [{ sentence: 'Nice to meet you too.', help: 'Encantado de conocerte también.' }],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: lo primero que se le escapa a un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'en.be_agreement',
      sentence: 'They ___ tired.',
      answer: 'are',
      wrong: ['is'],
      help: 'Están cansados.',
    },
    {
      kind: 'choice',
      pattern: 'en.third_person_s',
      sentence: 'She ___ tennis on Sundays.',
      answer: 'plays',
      wrong: ['play'],
      help: 'Ella juega al tenis los domingos.',
    },
    {
      kind: 'choice',
      pattern: 'en.a_an',
      sentence: 'I eat ___ apple every day.',
      answer: 'an',
      wrong: ['a'],
      help: 'Como una manzana todos los días.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I wrote a very ___ email.',
      answer: 'long',
      wrong: ['large'],
      help: 'Escribí un correo muy largo.',
    },
    {
      kind: 'choice',
      pattern: 'en.too',
      sentence: '— Nice to meet you. — Nice to meet you ___.',
      answer: 'too',
      wrong: ['also'],
      help: '— Encantado. — Igualmente.',
    },
    { kind: 'write', source: 'Mi hermano es alto.', answer: 'My brother is tall.', accepted: [] },
  ],
  // A2 en adelante: tiempos verbales y calcos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'en.was_were',
      sentence: 'They ___ at home last night.',
      answer: 'were',
      wrong: ['was'],
      help: 'Anoche estaban en casa.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_participle',
      sentence: 'She has ___ to the supermarket.',
      answer: 'gone',
      wrong: ['went', 'go'],
      help: 'Se fue al supermercado.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_time',
      sentence: 'I ___ to Paris two years ago.',
      answer: 'went',
      wrong: ['have gone'],
      help: 'Fui a París hace dos años.',
    },
    {
      kind: 'choice',
      pattern: 'en.twice',
      sentence: 'I have been to England ___.',
      answer: 'twice',
      wrong: ['two times'],
      help: 'Estuve en Inglaterra dos veces.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I ___ live in Madrid.',
      answer: 'currently',
      wrong: ['actually'],
      help: 'Actualmente vivo en Madrid.',
    },
    {
      kind: 'write',
      source: 'Ayer escribí un correo largo.',
      answer: 'Yesterday I wrote a long email.',
      accepted: ['I wrote a long email yesterday.'],
    },
  ],
};

registerCoachKit('en', 'es', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
