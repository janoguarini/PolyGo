/**
 * Banco de ejercicios del Coach por patrón (inglés para hispanohablantes, A1–B1). Contenido escrito
 * a mano: cada frase practica UN patrón de shared/errorPatternsEnEs.ts.
 *
 * - duel: completar la frase eligiendo entre lo correcto y el error típico (2 o 3 opciones). Es el
 *   «¿A o B?»: la persona ve lado a lado lo que confunde.
 * - build: ordenar las palabras de una frase que usa la regla.
 *
 * Las frases van con `___` donde se elige; `answer` es la opción correcta y siempre está en
 * `options`. `es` es la traducción que se muestra como ayuda.
 */

export interface Duel {
  sentence: string;
  answer: string;
  options: readonly string[];
  es: string;
}

export interface Build {
  sentence: string;
  es: string;
}

export interface DrillSet {
  duels: readonly Duel[];
  builds: readonly Build[];
}

const d = (sentence: string, answer: string, wrong: string[], es: string): Duel => ({
  sentence,
  answer,
  options: [answer, ...wrong],
  es,
});

export const DRILLS: Record<string, DrillSet> = {
  'en.perfect_participle': {
    duels: [
      d('She has ___ to the supermarket.', 'gone', ['went', 'go'], 'Se fue al supermercado.'),
      d('I have ___ three emails today.', 'written', ['wrote', 'write'], 'Escribí tres mails hoy.'),
      d('We have ___ a lot of photos.', 'taken', ['took', 'taking'], 'Sacamos muchas fotos.'),
      d(
        'Have you ever ___ to a famous person?',
        'spoken',
        ['spoke', 'speak'],
        '¿Alguna vez hablaste con alguien famoso?',
      ),
      d('He has ___ his keys again.', 'lost', ['lose', 'losing'], 'Perdió las llaves otra vez.'),
      d(
        'They have ___ that movie twice.',
        'seen',
        ['saw', 'see'],
        'Vieron esa película dos veces.',
      ),
      d('I have never ___ sushi.', 'eaten', ['ate', 'eat'], 'Nunca comí sushi.'),
      d('She has ___ the book already.', 'read', ['reading', 'reads'], 'Ya leyó el libro.'),
    ],
    builds: [
      { sentence: 'She has gone to work.', es: 'Se fue a trabajar.' },
      { sentence: 'I have written a long email.', es: 'Escribí un mail largo.' },
      { sentence: 'We have never seen snow.', es: 'Nunca vimos nieve.' },
    ],
  },
  'en.perfect_time': {
    duels: [
      d('I ___ to Paris two years ago.', 'went', ['have gone'], 'Fui a París hace dos años.'),
      d(
        'I have visited five countries ___.',
        'so far',
        ['ago', 'yesterday'],
        'Hasta ahora visité cinco países.',
      ),
      d('She ___ me yesterday.', 'called', ['has called'], 'Me llamó ayer.'),
      d('We have lived here ___ 2020.', 'since', ['ago', 'last year'], 'Vivimos aquí desde 2020.'),
      d(
        'They ___ the house last year.',
        'bought',
        ['have bought'],
        'Compraron la casa el año pasado.',
      ),
      d('Have you finished ___?', 'yet', ['yesterday', 'ago'], '¿Ya terminaste?'),
    ],
    builds: [
      { sentence: 'I saw her two days ago.', es: 'La vi hace dos días.' },
      { sentence: 'We have been here since Monday.', es: 'Estamos aquí desde el lunes.' },
    ],
  },
  'en.past_tense': {
    duels: [
      d('Yesterday I ___ a long email.', 'wrote', ['write'], 'Ayer escribí un mail largo.'),
      d('Last week we ___ to the beach.', 'went', ['go'], 'La semana pasada fuimos a la playa.'),
      d(
        'She ___ a new phone on Monday.',
        'bought',
        ['buys', 'buy'],
        'El lunes se compró un teléfono nuevo.',
      ),
      d('I ___ the train this morning.', 'took', ['take'], 'Esta mañana tomé el tren.'),
      d('He ___ me the truth last night.', 'told', ['tells', 'tell'], 'Anoche me dijo la verdad.'),
      d('We ___ pizza for dinner yesterday.', 'ate', ['eat'], 'Ayer cenamos pizza.'),
    ],
    builds: [
      { sentence: 'I wrote a letter yesterday.', es: 'Ayer escribí una carta.' },
      { sentence: 'We went to the cinema last night.', es: 'Anoche fuimos al cine.' },
    ],
  },
  'en.was_were': {
    duels: [
      d('She ___ very happy.', 'was', ['were'], 'Ella estaba muy feliz.'),
      d('They ___ at home last night.', 'were', ['was'], 'Anoche estaban en casa.'),
      d('I ___ tired after work.', 'was', ['were'], 'Estaba cansado después del trabajo.'),
      d('You ___ right!', 'were', ['was'], '¡Tenías razón!'),
      d('The children ___ in the garden.', 'were', ['was'], 'Los niños estaban en el jardín.'),
      d(
        'My brother ___ a student last year.',
        'was',
        ['were'],
        'Mi hermano era estudiante el año pasado.',
      ),
      d('We ___ late for the class.', 'were', ['was'], 'Llegamos tarde a la clase.'),
    ],
    builds: [
      { sentence: 'They were very happy.', es: 'Estaban muy felices.' },
      { sentence: 'I was a student last year.', es: 'El año pasado era estudiante.' },
    ],
  },
  'en.be_agreement': {
    duels: [
      d('I ___ a teacher.', 'am', ['is', 'are'], 'Soy profesor.'),
      d('They ___ tired.', 'are', ['is', 'am'], 'Están cansados.'),
      d('She ___ my sister.', 'is', ['are', 'am'], 'Ella es mi hermana.'),
      d('We ___ from Mexico.', 'are', ['is', 'am'], 'Somos de México.'),
      d('It ___ cold today.', 'is', ['are', 'am'], 'Hoy hace frío.'),
      d('You ___ very kind.', 'are', ['is', 'am'], 'Eres muy amable.'),
    ],
    builds: [
      { sentence: 'We are from Argentina.', es: 'Somos de Argentina.' },
      { sentence: 'She is my best friend.', es: 'Ella es mi mejor amiga.' },
    ],
  },
  'en.third_person_s': {
    duels: [
      d('She ___ tennis on Sundays.', 'plays', ['play'], 'Ella juega al tenis los domingos.'),
      d('He ___ in a bank.', 'works', ['work'], 'Él trabaja en un banco.'),
      d(
        'My mother ___ coffee every morning.',
        'drinks',
        ['drink'],
        'Mi mamá toma café todas las mañanas.',
      ),
      d('It ___ a lot in April.', 'rains', ['rain'], 'Llueve mucho en abril.'),
      d('They ___ English at school.', 'study', ['studies'], 'Estudian inglés en la escuela.'),
      d('Tom ___ to music every day.', 'listens', ['listen'], 'Tom escucha música todos los días.'),
      d('She ___ TV at night.', 'watches', ['watch'], 'Ella mira televisión a la noche.'),
    ],
    builds: [
      { sentence: 'He plays the guitar every day.', es: 'Él toca la guitarra todos los días.' },
      { sentence: 'She lives in London.', es: 'Ella vive en Londres.' },
    ],
  },
  'en.false_friend': {
    duels: [
      d('I wrote a very ___ email.', 'long', ['large'], 'Escribí un mail muy largo.'),
      d('I ___ live in Madrid.', 'currently', ['actually'], 'Actualmente vivo en Madrid.'),
      d(
        'She is ___. The baby comes in May.',
        'pregnant',
        ['embarrassed'],
        'Está embarazada. El bebé llega en mayo.',
      ),
      d(
        'I need to ___ the meeting at nine.',
        'attend',
        ['assist'],
        'Tengo que asistir a la reunión a las nueve.',
      ),
      d(
        'He is very ___: he cries at every movie.',
        'sensitive',
        ['sensible'],
        'Es muy sensible: llora en todas las películas.',
      ),
      d(
        'I bought a novel at the ___.',
        'bookstore',
        ['library'],
        'Compré una novela en la librería.',
      ),
      d(
        'Put the papers in the blue ___.',
        'folder',
        ['carpet'],
        'Pon los papeles en la carpeta azul.',
      ),
      d('The party was a great ___.', 'success', ['exit'], 'La fiesta fue un gran éxito.'),
      d(
        'They had an ___ about money.',
        'argument',
        ['discussion'],
        'Tuvieron una discusión por dinero.',
      ),
      d(
        'My cousins and uncles are my ___.',
        'relatives',
        ['parents'],
        'Mis primos y tíos son mis parientes.',
      ),
    ],
    builds: [
      { sentence: 'I wrote a long email.', es: 'Escribí un mail largo.' },
      { sentence: 'I currently work from home.', es: 'Actualmente trabajo desde casa.' },
    ],
  },
  'en.spanish_leak': {
    duels: [
      d('___ name is Ana.', 'My', ['Mi'], 'Mi nombre es Ana.'),
      d('Bread ___ milk, please.', 'and', ['y'], 'Pan y leche, por favor.'),
      d('This is ___ brother.', 'my', ['mi'], 'Este es mi hermano.'),
      d('I live ___ Buenos Aires.', 'in', ['en'], 'Vivo en Buenos Aires.'),
      d('She is ___ friend.', 'my', ['mi'], 'Ella es mi amiga.'),
      d('Coffee ___ tea?', 'or', ['o'], '¿Café o té?'),
    ],
    builds: [
      { sentence: 'My name is Ana.', es: 'Mi nombre es Ana.' },
      { sentence: 'I like bread and cheese.', es: 'Me gusta el pan y el queso.' },
    ],
  },
  'en.twice': {
    duels: [
      d('I have been to England ___.', 'twice', ['two times'], 'Estuve en Inglaterra dos veces.'),
      d(
        'I go to the gym ___ a week.',
        'twice',
        ['two times'],
        'Voy al gimnasio dos veces por semana.',
      ),
      d('I only saw him ___.', 'once', ['one time'], 'Lo vi una sola vez.'),
      d('We meet ___ a month.', 'once', ['one time'], 'Nos vemos una vez por mes.'),
    ],
    builds: [
      { sentence: 'I have been there twice.', es: 'Estuve allí dos veces.' },
      { sentence: 'We eat out once a week.', es: 'Comemos afuera una vez por semana.' },
    ],
  },
  'en.article': {
    duels: [
      d('I am ___ teacher.', 'a', ['(nada)'], 'Soy profesor.'),
      d('I like ___ music.', '(nada)', ['the'], 'Me gusta la música.'),
      d('She is ___ engineer.', 'an', ['(nada)'], 'Ella es ingeniera.'),
      d('___ life is beautiful.', '(nada)', ['The'], 'La vida es hermosa.'),
      d('He has ___ car.', 'a', ['(nada)'], 'Él tiene auto.'),
      d('I play ___ guitar.', 'the', ['(nada)'], 'Toco la guitarra.'),
    ],
    builds: [
      { sentence: 'I am a doctor.', es: 'Soy médico.' },
      { sentence: 'I love music.', es: 'Me encanta la música.' },
    ],
  },
  'en.a_an': {
    duels: [
      d('I eat ___ apple every day.', 'an', ['a'], 'Como una manzana todos los días.'),
      d('She has ___ car.', 'a', ['an'], 'Ella tiene un auto.'),
      d('It takes ___ hour.', 'an', ['a'], 'Lleva una hora.'),
      d('He goes to ___ university in Spain.', 'a', ['an'], 'Va a una universidad en España.'),
      d('I need ___ umbrella.', 'an', ['a'], 'Necesito un paraguas.'),
      d('This is ___ easy question.', 'an', ['a'], 'Esta es una pregunta fácil.'),
    ],
    builds: [{ sentence: 'I have an orange and a banana.', es: 'Tengo una naranja y una banana.' }],
  },
  'en.too': {
    duels: [
      d(
        '— Nice to meet you. — Nice to meet you ___.',
        'too',
        ['also'],
        '— Encantado. — Igualmente.',
      ),
      d(
        '— Have a nice day! — You ___!',
        'too',
        ['also'],
        '— ¡Que tengas un lindo día! — ¡Igualmente!',
      ),
      d('— I love you. — I love you ___.', 'too', ['also'], '— Te quiero. — Yo también te quiero.'),
      d('— I am hungry. — Me ___!', 'too', ['also'], '— Tengo hambre. — ¡Yo también!'),
    ],
    builds: [{ sentence: 'Nice to meet you too.', es: 'Encantado de conocerte también.' }],
  },
};

/** El banco tiene ejercicios para este patrón. */
export const hasDrills = (pattern: string) => Boolean(DRILLS[pattern]?.duels.length);

/** «(nada)» en una opción = no va nada (artículo cero). */
export const EMPTY_OPTION = '(nada)';
