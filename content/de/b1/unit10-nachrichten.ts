import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U10 «Noticias y sociedad» (docs/DE_B1.md §3): entender titulares y noticias cortas,
 * hablar de elecciones, encuestas y de la sociedad, y contar lo que dijo otra persona. Gramática: el
 * Präteritum de las noticias escritas (war, gab, kam, fand … statt, wählte); el estilo indirecto básico
 * con er sagt, dass … (verbo al final) o sin dass (orden normal); laut + dativo (laut einer Umfrage,
 * laut der Polizei) = «según»; reconocer el Konjunktiv I de la prensa (er sei, sie habe): el periodista
 * repite lo que dijo otro sin decir si es verdad. Angeblich = «supuestamente».
 * Diferencia con el español: el alemán no necesita cambiar el tiempo en el estilo indirecto (Er sagt,
 * er sei krank = «dice que está enfermo»); stattfinden es separable (Das Fest findet im Park statt).
 * Pronunciación: Bürger con ü; Ereignis con el acento en la segunda sílaba (er-EI-gnis); wählen con
 * la ä larga.
 * Cultura: elecciones municipales en Leipzig, una encuesta sobre la vida en Viena, la fiesta a orillas
 * del Elba en Dresde, un rumor en Salzburgo. Noticias ficticias y neutras.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

/** L1 · Titulares de la mañana en una app de noticias (Präteritum de la prensa). */
const SCHLAGZEILEN = reading(
  'de.stim.b1-u10-schlagzeilen',
  'notice',
  'Los titulares de la mañana en una app de noticias.',
  [
    'Köln: Großes Fest im Park fand trotz Regen statt',
    'München: Zug nach Wien kam drei Stunden zu spät',
    'Hamburg: Polizei fand verlorenen Hund im Museum',
    'Basel: Viele Leute kamen zur neuen Bäckerei am Rhein',
    'Nachrichten am Handy: Junge Leute lesen oft nur die Schlagzeilen',
  ],
  { title: 'Nachrichten am Morgen' },
);

/** L2 · Dos amigos hablan de las elecciones municipales en Leipzig. */
const WAHL = dialogue(
  'de.stim.b1-u10-wahl',
  'Jana y Finn, dos amigos de Leipzig, hablan de las elecciones del domingo.',
  [
    ['Jana', 'Finn, am Sonntag ist die Wahl in Leipzig. Gehst du wählen?'],
    ['Finn', 'Ja, natürlich! Ich bin jetzt achtzehn und wähle zum ersten Mal.'],
    ['Jana', 'Super! Weißt du schon, was du wählst?'],
    ['Finn', 'Noch nicht. Mir ist die Umwelt wichtig, und die Wohnungen in Leipzig sind zu teuer.'],
    ['Jana', 'Das finde ich auch. Ich glaube, die Mehrheit der Bürger findet das auch.'],
    ['Finn', 'Und du? Wählst du auch?'],
    [
      'Jana',
      'Leider nicht. Ich bin aus Spanien und darf hier noch nicht wählen. Aber ich komme mit!',
    ],
  ],
  DE_B1_RATE,
);

/** L3 · Artículo sobre una encuesta en Viena. */
const UMFRAGE = reading(
  'de.stim.b1-u10-umfrage',
  'description',
  'Un artículo de un diario de Viena sobre una encuesta.',
  [
    'Laut einer neuen Umfrage ist die Bevölkerung von Wien sehr zufrieden.',
    'Neun von zehn Bürgern finden ihre Stadt schön und sicher.',
    'Für die Mehrheit sind die Parks und die Züge besonders wichtig.',
    'Aber die Wohnungen sind zu teuer: Das Problem betrifft vor allem junge Leute.',
    'Die Gesellschaft wird auch älter: Viele Bürger sind älter als fünfzig.',
    'Die Stadt will deshalb mehr kleine und billige Wohnungen bauen.',
  ],
  { title: 'Wie zufrieden ist Wien?' },
);

/** L4 · Noticiero de radio: la presentadora habla con un reportero en Dresde. */
const RADIO = dialogue(
  'de.stim.b1-u10-radio',
  'En un noticiero de radio, Anja habla con Paul, que está en una fiesta en Dresde.',
  [
    [
      'Anja',
      'Guten Abend. In Dresden fand heute ein großes Fest an der Elbe statt. Paul ist dort. Paul, wie war es?',
    ],
    ['Paul', 'Hallo, Anja! Es war super. Laut der Polizei waren sehr viele Leute hier.'],
    ['Anja', 'Und was sagen die Leute?'],
    ['Paul', 'Eine Frau aus Leipzig sagt, dass das Fest jedes Jahr schöner wird.'],
    ['Anja', 'Gab es auch Probleme?'],
    ['Paul', 'Ja, leider. Ein Student sagt, dass sein Zug zwei Stunden zu spät kam.'],
    ['Anja', 'Und was sagt die Stadt?'],
    ['Paul', 'Die Stadt sagt, dass es bald mehr Züge gibt.'],
  ],
  DE_B1_RATE,
);

/** L5 · Lea le escribe a Tim sobre un rumor que leyó en el diario. */
const GERUECHT = reading(
  'de.stim.b1-u10-geruecht',
  'message',
  'Lea le escribe a Tim sobre una noticia que leyó en el diario de Salzburgo.',
  [
    'Tim, hast du die Schlagzeile heute gesehen?',
    'Angeblich macht ein berühmter Koch im Sommer ein Restaurant in Salzburg auf.',
    'Die Zeitung schreibt, er sei schon in der Stadt und habe ein Haus gekauft.',
    'Laut der Zeitung findet das große Fest im Mai statt.',
    'Aber mein Kollege sagt, das sei nicht richtig.',
    'Er glaubt, der Koch habe kein Haus gekauft, sondern nur Urlaub gemacht.',
    'Was meinst du? Gehen wir im Mai zusammen essen?',
  ],
  { from: 'Lea', to: 'Tim' },
);

export const DE_B1_U10: DeUnitDef = {
  names: [
    'Jana',
    'Finn',
    'Anja',
    'Lea',
    'Leipzig',
    'Dresden',
    'Elbe',
    'Salzburg',
    'Basel',
    'Rhein',
  ],
  support: [
    'zeitung',
    'statt',
    'betrifft',
    'zufrieden',
    'sicher',
    'besonders',
    'allem',
    'bauen',
    'wählte',
    'sondern',
  ],
  unit: {
    position: 10,
    title: 'Noticias y sociedad',
    titleEn: 'Nachrichten und Gesellschaft',
    description:
      'Entender titulares y noticias cortas, hablar de elecciones, encuestas y de la sociedad, y contar lo que dijo otra persona: er sagt, dass …; laut + dativo; er sei, sie habe.',
    emoji: '📰',
    objective:
      'Puedes entender titulares y noticias cortas, hablar de elecciones y encuestas, decir según quién pasó algo y contar lo que dijo otra persona.',
    grammar: {
      title: 'Er sagt, dass … · laut + dativo · er sei, sie habe · Präteritum en las noticias',
      explanation:
        'Para contar lo que dijo otra persona: er sagt, dass … con el verbo al final (er sagt, dass er morgen nicht kommt), o sin dass, con el orden normal (er sagt, er kommt morgen nicht). A diferencia del español, no hace falta cambiar el tiempo. Laut (según) va con dativo: laut der Polizei, laut dem Chef, laut einer Umfrage. En las noticias, el periodista usa a menudo el Konjunktiv I para repetir lo que dijo otro sin decir si es verdad: er sei (que es / está), sie habe (que tiene / ha). Sólo hace falta reconocerlo: Die Firma sagt, sie habe keine Daten verloren. Las noticias escritas cuentan el pasado en Präteritum: war, gab, kam, fand … statt (stattfinden es separable), wählte.',
      examples: [
        {
          target: 'Der Chef sagt, dass er morgen nicht kommt.',
          base: 'El jefe dice que mañana no viene.',
        },
        {
          target: 'Laut der Polizei gab es keinen Unfall.',
          base: 'Según la policía, no hubo ningún accidente.',
        },
        {
          target: 'Die Firma sagt, sie habe keine Daten verloren.',
          base: 'La empresa dice que no perdió datos.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U10), apoyo en español neutro con tú. Sin revisión nativa. Dudas concretas: (1) «sei» como palabra de la unidad, traducida «es (según dice)»: en los repasos generados aparece suelta, ¿se entiende? (2) «stattfinden» traducido «tener lugar» (también «celebrarse», «realizarse»): ¿natural para una fiesta y una elección? (3) «die Wahl» traducida «la elección» y «am Sonntag ist die Wahl» como «el domingo son las elecciones» (en alemán se usa el singular; también «die Wahlen»); (4) «wählen» traducido «votar» con «elegir» aceptado; (5) titulares sin artículo ni punto final, en Präteritum («Zug nach Wien kam drei Stunden zu spät»): en la prensa real es frecuente también el presente; (6) «Angeblich macht ein berühmter Koch … ein Restaurant … auf»: «aufmachen» es algo coloquial, en la prensa sería «eröffnen» (no enseñado); (7) «Er glaubt, der Koch habe kein Haus gekauft, sondern nur Urlaub gemacht»: ¿natural el Konjunktiv I en un mensaje entre amigos que cita al diario? (8) «Neun von zehn Bürgern finden ihre Stadt schön und sicher»; (9) «die Bevölkerung von Wien» frente a «die Wiener Bevölkerung» (no enseñado); (10) «Das Problem betrifft vor allem junge Leute».',
    },
    words: [
      w(
        'de-nachrichten',
        'die Nachrichten',
        'las noticias',
        'Ich sehe jeden Abend die Nachrichten.',
        'Veo las noticias todas las noches.',
        ['b1', 'news'],
        { acceptedTranslations: ['el noticiero'], emoji: '📺' },
      ),
      w(
        'de-regierung',
        'die Regierung',
        'el gobierno',
        'Die Regierung will mehr für die Umwelt machen.',
        'El gobierno quiere hacer más por el medio ambiente.',
        ['b1', 'politics'],
      ),
      w(
        'de-wahl',
        'die Wahl',
        'la elección',
        'Am Sonntag ist die Wahl in Bayern.',
        'El domingo son las elecciones en Baviera.',
        ['b1', 'politics'],
        { acceptedTranslations: ['las elecciones'], emoji: '🗳️' },
      ),
      w(
        'de-wahlen',
        'wählen',
        'votar',
        'Ich wähle zum ersten Mal.',
        'Voto por primera vez.',
        ['b1', 'politics', 'verbs'],
        { acceptedTranslations: ['elegir'] },
      ),
      w(
        'de-gesellschaft',
        'die Gesellschaft',
        'la sociedad',
        'Die Gesellschaft wird älter.',
        'La sociedad envejece.',
        ['b1', 'society'],
      ),
      w(
        'de-bevolkerung',
        'die Bevölkerung',
        'la población',
        'Die Bevölkerung von Berlin ist sehr jung.',
        'La población de Berlín es muy joven.',
        ['b1', 'society'],
        { acceptedTexts: ['die Bevoelkerung'] },
      ),
      w(
        'de-mehrheit',
        'die Mehrheit',
        'la mayoría',
        'Die Mehrheit der Leute fährt mit dem Fahrrad.',
        'La mayoría de la gente va en bicicleta.',
        ['b1', 'society'],
      ),
      w(
        'de-burger',
        'der Bürger',
        'el ciudadano',
        'Die Bürger von Leipzig wählen am Sonntag.',
        'Los ciudadanos de Leipzig votan el domingo.',
        ['b1', 'politics'],
        { acceptedTranslations: ['la ciudadana'], acceptedTexts: ['der Buerger'] },
      ),
      w(
        'de-umfrage',
        'die Umfrage',
        'la encuesta',
        'Laut einer Umfrage lesen viele Leute die Nachrichten am Handy.',
        'Según una encuesta, mucha gente lee las noticias en el celular.',
        ['b1', 'society'],
        { emoji: '📊' },
      ),
      w(
        'de-ereignis',
        'das Ereignis',
        'el acontecimiento',
        'Das war ein wichtiges Ereignis für die Stadt.',
        'Fue un acontecimiento importante para la ciudad.',
        ['b1', 'news'],
        { acceptedTranslations: ['el suceso', 'el evento'] },
      ),
      w(
        'de-berichten',
        'berichten',
        'informar',
        'Die Zeitung berichtet über den Unfall.',
        'El periódico informa sobre el accidente.',
        ['b1', 'news', 'verbs'],
        { acceptedTranslations: ['reportar'] },
      ),
      w(
        'de-stattfinden',
        'stattfinden',
        'tener lugar',
        'Das Fest findet im Park statt.',
        'La fiesta tiene lugar en el parque.',
        ['b1', 'news', 'verbs'],
        { acceptedTranslations: ['celebrarse', 'realizarse'] },
      ),
      w(
        'de-laut',
        'laut',
        'según',
        'Laut der Polizei gab es keinen Unfall.',
        'Según la policía, no hubo ningún accidente.',
        ['b1', 'news', 'connectors'],
      ),
      w(
        'de-angeblich',
        'angeblich',
        'supuestamente',
        'Angeblich kommt der Chef morgen.',
        'Supuestamente el jefe viene mañana.',
        ['b1', 'news'],
        { acceptedTranslations: ['al parecer'] },
      ),
      w(
        'de-sei',
        'sei',
        'es (según dice)',
        'Er sagt, er sei krank.',
        'Dice que está enfermo.',
        ['b1', 'news', 'grammar'],
        { acceptedTranslations: ['sea', 'está (según dice)'] },
      ),
      w(
        'de-schlagzeile',
        'die Schlagzeile',
        'el titular',
        'Ich lese oft nur die Schlagzeilen.',
        'A menudo sólo leo los titulares.',
        ['b1', 'news'],
      ),
      w(
        'de-betreffen',
        'betreffen',
        'afectar',
        'Das Problem betrifft viele Bürger.',
        'El problema afecta a muchos ciudadanos.',
        ['b1', 'society', 'verbs'],
        { acceptedTranslations: ['concernir'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Die Nachrichten von heute',
        objective: 'Entender titulares y noticias cortas en Präteritum.',
        intro: {
          explanation:
            'Las noticias escritas cuentan el pasado en Präteritum: war, gab, kam, fand. Stattfinden (tener lugar, celebrarse) es separable: das Fest findet im Park statt; en pasado, das Fest fand gestern statt. Berichten über + acusativo es «informar sobre»: die Zeitung berichtet über den Unfall. Los titulares (die Schlagzeilen) son cortos y a menudo van sin artículo.',
          examples: [
            {
              target: 'Das Fest fand gestern in Köln statt.',
              base: 'La fiesta se celebró ayer en Colonia.',
            },
            {
              target: 'Die Zeitung berichtet über den Unfall.',
              base: 'El periódico informa sobre el accidente.',
            },
          ],
        },
        takeaways: [
          'Puedes entender titulares y noticias cortas en Präteritum (war, gab, kam, fand … statt).',
          'Puedes decir dónde y cuándo tiene lugar algo con stattfinden.',
        ],
        exercises: [
          ex.translationChoice(
            'die Nachrichten',
            'las noticias',
            ['el titular', 'el acontecimiento', 'la encuesta'],
            ['de-nachrichten'],
            { id: 'de.ex.2xa8cfob5850w5' },
          ),
          ex.matchPairs(
            [
              ['die Schlagzeile', 'el titular'],
              ['das Ereignis', 'el acontecimiento'],
              ['berichten', 'informar'],
              ['stattfinden', 'tener lugar'],
            ],
            ['de-schlagzeile', 'de-ereignis', 'de-berichten', 'de-stattfinden'],
            { id: 'de.ex.qgwjsovh5tbu26' },
          ),
          ex.listenChoice(
            'Das Fest fand gestern in Hamburg statt.',
            [
              'Das Fest findet morgen in Hamburg statt.',
              'Das Fest fand gestern in Köln statt.',
              'Das Fest war gestern in Hamburg.',
            ],
            ['de-stattfinden'],
            { id: 'de.ex.6en7d4esolx5cx' },
          ),
          ex.fillBlank(
            'Das Fest ___ gestern im Park statt.',
            'La fiesta se celebró ayer en el parque.',
            'fand',
            ['findet', 'fanden', 'gefunden'],
            ['de-stattfinden'],
            {
              id: 'de.ex.wj2jy0kq041xf3',
              explanation:
                'Ayer: Präteritum de finden, fand. El «statt» de stattfinden se separa y va al final.',
            },
          ),
          ex.fillBlank(
            'Die Zeitung ___ heute über den Unfall in München.',
            'El periódico informa hoy sobre el accidente en Múnich.',
            'berichtet',
            ['berichten', 'berichte', 'berichtest'],
            ['de-berichten'],
            {
              id: 'de.ex.yb6chlbw0933md',
              explanation: 'Die Zeitung es «sie»: sie berichtet.',
            },
          ),
          question(
            'de.ex.r9z30jvs44mipm',
            SCHLAGZEILEN,
            '¿Qué pasó en Colonia?',
            'Hubo una gran fiesta en el parque, aunque llovió.',
            [
              'La fiesta no se hizo por la lluvia.',
              'Un tren llegó tres horas tarde.',
              'La policía encontró un perro en el parque.',
            ],
            ['de-stattfinden', 'de-schlagzeile'],
            'El titular dice «Großes Fest im Park fand trotz Regen statt»: la fiesta se hizo a pesar de la lluvia.',
          ),
          question(
            'de.ex.6okuqf54hny6xf',
            SCHLAGZEILEN,
            '¿Qué hacen muchos jóvenes con las noticias, según el último titular?',
            'A menudo sólo leen los titulares en el celular.',
            [
              'No leen nunca las noticias.',
              'Leen el diario entero todas las mañanas.',
              'Ven las noticias en la tele con sus padres.',
            ],
            ['de-nachrichten', 'de-schlagzeile'],
            'El último titular dice «Junge Leute lesen oft nur die Schlagzeilen», y habla de las noticias en el celular (am Handy).',
          ),
          ex.orderWords(
            'Ich lese jeden Morgen die Schlagzeilen.',
            'Leo los titulares todas las mañanas.',
            ['de-schlagzeile'],
            { id: 'de.ex.aq15fin3cyt0k3' },
          ),
          ex.translateWrite(
            'Fue un acontecimiento importante para la ciudad.',
            'Das war ein wichtiges Ereignis für die Stadt.',
            ['de-ereignis'],
            {
              id: 'de.ex.2dc3nwor8fdm0h',
              acceptedAnswers: [
                'Es war ein wichtiges Ereignis für die Stadt.',
                'Das war für die Stadt ein wichtiges Ereignis.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wo findet das Fest statt?',
            '¿Dónde tiene lugar la fiesta? (Responde que tiene lugar en el parque.)',
            'Das Fest findet im Park statt.',
            ['Es findet im Park statt.', 'Im Park.', 'Das Fest ist im Park.'],
            ['de-stattfinden'],
            { id: 'de.ex.kvpod60ezved8l' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Die Wahl',
        objective: 'Hablar de elecciones, del gobierno y de los ciudadanos.',
        intro: {
          explanation:
            'Wählen es «votar» y también «elegir»; die Wahl, la elección. Es un verbo regular: ich wähle, du wählst; en las noticias, en Präteritum: die Bürger wählten, die Mehrheit wählte. Die Mehrheit der Bürger (la mayoría de los ciudadanos) usa el genitivo der. Die Regierung es el gobierno; der Bürger, el ciudadano (die Bürgerin, la ciudadana).',
          examples: [
            {
              target: 'Am Sonntag ist die Wahl in Bayern.',
              base: 'El domingo son las elecciones en Baviera.',
            },
            {
              target: 'Die Mehrheit der Bürger wählte die neue Regierung.',
              base: 'La mayoría de los ciudadanos votó al nuevo gobierno.',
            },
          ],
        },
        takeaways: [
          'Puedes hablar de las elecciones con die Wahl, wählen y die Regierung.',
          'Puedes decir qué piensa o qué vota la mayoría (die Mehrheit der Bürger).',
        ],
        exercises: [
          ex.translationChoice(
            'die Regierung',
            'el gobierno',
            ['la elección', 'la sociedad', 'la mayoría'],
            ['de-regierung'],
            { id: 'de.ex.vg7uhvo2brzrcq' },
          ),
          ex.translationChoice(
            'wählen',
            'votar',
            ['informar', 'afectar', 'tener lugar'],
            ['de-wahlen'],
            { id: 'de.ex.oijsz1a4sjshef' },
          ),
          ex.matchPairs(
            [
              ['die Wahl', 'la elección'],
              ['der Bürger', 'el ciudadano'],
              ['die Mehrheit', 'la mayoría'],
              ['die Regierung', 'el gobierno'],
            ],
            ['de-wahl', 'de-burger', 'de-mehrheit', 'de-regierung'],
            { id: 'de.ex.qup7vkicua0psm' },
          ),
          ex.listenChoice(
            'Ich wähle am Sonntag zum ersten Mal.',
            [
              'Ich wähle am Samstag zum ersten Mal.',
              'Du wählst am Sonntag zum ersten Mal.',
              'Ich wähle am Sonntag nicht.',
            ],
            ['de-wahlen'],
            { id: 'de.ex.gmh3r1n20bzj4v' },
          ),
          ex.fillBlank(
            'Die Mehrheit der Bürger ___ die neue Regierung.',
            'La mayoría de los ciudadanos votó al nuevo gobierno.',
            'wählte',
            ['wählen', 'wählst', 'wähle'],
            ['de-mehrheit', 'de-wahlen'],
            {
              id: 'de.ex.gl8lnl02n2gib5',
              explanation:
                'Die Mehrheit es singular (sie), y la noticia está en pasado: Präteritum wählte.',
            },
          ),
          question(
            'de.ex.rtmlspjted129m',
            WAHL,
            '¿Por qué son especiales estas elecciones para Finn?',
            'Porque vota por primera vez.',
            [
              'Porque trabaja para el gobierno.',
              'Porque no puede votar.',
              'Porque las elecciones son en su cumpleaños.',
            ],
            ['de-wahlen', 'de-wahl'],
            'Finn dice «Ich bin jetzt achtzehn und wähle zum ersten Mal».',
          ),
          question(
            'de.ex.yszcg47xwc5ttz',
            WAHL,
            '¿Por qué Jana no vota?',
            'Es de España y todavía no puede votar allí.',
            [
              'No le interesan las elecciones.',
              'El domingo tiene que trabajar.',
              'Todavía no tiene dieciocho años.',
            ],
            ['de-wahlen', 'de-burger'],
            'Jana dice «Ich bin aus Spanien und darf hier noch nicht wählen», pero acompaña a Finn: «Aber ich komme mit!».',
          ),
          ex.orderWords(
            'Die Wahl findet im September statt.',
            'Las elecciones son en septiembre.',
            ['de-wahl', 'de-stattfinden'],
            { id: 'de.ex.780stiwu22ldse' },
          ),
          ex.translateWrite('Voto por primera vez.', 'Ich wähle zum ersten Mal.', ['de-wahlen'], {
            id: 'de.ex.1q463esbkoh6ff',
            acceptedAnswers: ['Ich wähle das erste Mal.'],
          }),
          ex.shortAnswer(
            'Wann ist die Wahl?',
            '¿Cuándo son las elecciones? (Responde que son el domingo.)',
            'Die Wahl ist am Sonntag.',
            ['Am Sonntag.', 'Sie ist am Sonntag.', 'Die Wahl findet am Sonntag statt.'],
            ['de-wahl'],
            { id: 'de.ex.nifecq5d4d1sxu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Laut einer Umfrage…',
        objective: 'Decir según quién pasa algo y hablar de la sociedad.',
        intro: {
          explanation:
            'Laut (según) va con dativo: laut der Polizei, laut dem Chef, laut einer Umfrage. Después de laut … el verbo va en segundo lugar: laut einer Umfrage lesen viele Leute … Betreffen (afectar) cambia la e por i con er / sie / es: das Problem betrifft viele Bürger. Die Gesellschaft es la sociedad; die Bevölkerung, la población.',
          examples: [
            {
              target: 'Laut einer Umfrage lesen viele Leute die Nachrichten am Handy.',
              base: 'Según una encuesta, mucha gente lee las noticias en el celular.',
            },
            {
              target: 'Das Problem betrifft viele Bürger.',
              base: 'El problema afecta a muchos ciudadanos.',
            },
          ],
        },
        takeaways: [
          'Puedes decir según quién pasa algo con laut + dativo.',
          'Puedes hablar de la sociedad y de la población con datos de una encuesta.',
        ],
        exercises: [
          ex.translationChoice(
            'die Bevölkerung',
            'la población',
            ['la sociedad', 'la mayoría', 'el ciudadano'],
            ['de-bevolkerung'],
            { id: 'de.ex.kr7c6v9b54nh0w' },
          ),
          ex.matchPairs(
            [
              ['die Gesellschaft', 'la sociedad'],
              ['die Umfrage', 'la encuesta'],
              ['laut', 'según'],
              ['betreffen', 'afectar'],
            ],
            ['de-gesellschaft', 'de-umfrage', 'de-laut', 'de-betreffen'],
            { id: 'de.ex.f7ujxt72pqy018' },
          ),
          ex.listenChoice(
            'Laut der Polizei gab es keinen Unfall.',
            [
              'Laut der Zeitung gab es keinen Unfall.',
              'Laut der Polizei gab es einen Unfall.',
              'Laut der Polizei gibt es keinen Unfall.',
            ],
            ['de-laut'],
            { id: 'de.ex.3150zjwga7lzz8' },
          ),
          ex.fillBlank(
            'Laut ___ Umfrage sind die Bürger zufrieden.',
            'Según una encuesta, los ciudadanos están contentos.',
            'einer',
            ['eine', 'einen', 'ein'],
            ['de-laut', 'de-umfrage'],
            {
              id: 'de.ex.6gjic9vy48es9u',
              explanation:
                'Laut va con dativo: laut einer Umfrage, laut dem Chef, laut der Polizei.',
            },
          ),
          ex.fillBlank(
            'Das Problem ___ vor allem junge Leute.',
            'El problema afecta sobre todo a los jóvenes.',
            'betrifft',
            ['betreffen', 'betreffe', 'betrefft'],
            ['de-betreffen'],
            {
              id: 'de.ex.auxbtq59sqf5n1',
              explanation: 'Con er / sie / es, betreffen cambia la e por i: es betrifft.',
            },
          ),
          question(
            'de.ex.u8aa6iv2ycgg29',
            UMFRAGE,
            '¿Qué piensa la mayoría de la gente de Viena sobre su ciudad?',
            'Está contenta: la ciudad le parece linda y segura.',
            [
              'Que es demasiado cara para todos.',
              'Que hay pocos parques.',
              'Que los trenes no funcionan.',
            ],
            ['de-umfrage', 'de-bevolkerung'],
            'El artículo dice «die Bevölkerung von Wien ist sehr zufrieden» y «Neun von zehn Bürgern finden ihre Stadt schön und sicher».',
          ),
          question(
            'de.ex.kgr1rt16jl0au1',
            UMFRAGE,
            '¿A quiénes afecta sobre todo el problema de los apartamentos caros?',
            'A los jóvenes.',
            ['A las personas mayores.', 'A los niños.', 'A los turistas.'],
            ['de-betreffen'],
            'El artículo dice «Das Problem betrifft vor allem junge Leute».',
          ),
          ex.orderWords(
            'Die Bevölkerung von Berlin ist sehr jung.',
            'La población de Berlín es muy joven.',
            ['de-bevolkerung'],
            { id: 'de.ex.1iikz5bk1uqp5k' },
          ),
          ex.translateWrite(
            'Según una encuesta, la mayoría está contenta.',
            'Laut einer Umfrage ist die Mehrheit zufrieden.',
            ['de-laut', 'de-umfrage', 'de-mehrheit'],
            { id: 'de.ex.g1xa1xdx2c1rlr' },
          ),
          ex.shortAnswer(
            'Betrifft dich das Problem?',
            '¿Te afecta el problema? (Responde que sí, que te afecta mucho.)',
            'Ja, das Problem betrifft mich sehr.',
            ['Ja, es betrifft mich sehr.', 'Ja, das betrifft mich sehr.', 'Ja, sehr.'],
            ['de-betreffen'],
            { id: 'de.ex.as1x8nltl70pns' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Er sagt, dass…',
        objective: 'Contar lo que dijo otra persona y hablar de rumores con angeblich.',
        intro: {
          explanation:
            'Para contar lo que dijo otra persona: er sagt, dass … con el verbo al final (er sagt, dass er morgen nicht kommt). Sin dass, el orden es el normal: er sagt, er kommt morgen nicht. Lo mismo con berichten o schreiben: die Zeitung berichtet, dass … Angeblich (supuestamente) dice que algo se cuenta, pero no se sabe si es verdad.',
          examples: [
            {
              target: 'Der Chef sagt, dass er morgen nicht kommt.',
              base: 'El jefe dice que mañana no viene.',
            },
            {
              target: 'Angeblich ist der Koch schon in der Stadt.',
              base: 'Supuestamente el cocinero ya está en la ciudad.',
            },
          ],
        },
        takeaways: [
          'Puedes contar lo que dijo otra persona con er sagt, dass … y el verbo al final.',
          'Puedes contar un rumor con angeblich.',
        ],
        exercises: [
          ex.translationChoice(
            'angeblich',
            'supuestamente',
            ['según', 'sobre todo', 'por eso'],
            ['de-angeblich'],
            { id: 'de.ex.heo38u5ocsgjpp' },
          ),
          ex.fillBlank(
            'Die Zeitung berichtet, dass der Zug zu spät ___.',
            'El periódico informa que el tren llegó tarde.',
            'kam',
            ['kommen', 'kamen', 'gekommen'],
            ['de-berichten'],
            {
              id: 'de.ex.ybiyw4z1ltpsd0',
              explanation: 'Después de dass, el verbo va al final: …, dass der Zug zu spät kam.',
            },
          ),
          ex.listenChoice(
            'Angeblich findet das Fest im Mai statt.',
            [
              'Angeblich findet das Fest im März statt.',
              'Natürlich findet das Fest im Mai statt.',
              'Angeblich fand das Fest im Mai statt.',
            ],
            ['de-angeblich'],
            { id: 'de.ex.fkex5j6z7djhqc' },
          ),
          ex.fillBlank(
            '___ ist der Chef krank, aber ich glaube das nicht.',
            'Supuestamente el jefe está enfermo, pero no lo creo.',
            'Angeblich',
            ['Natürlich', 'Laut', 'Deshalb'],
            ['de-angeblich'],
            { id: 'de.ex.yj6eqfgckhpeok', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Meine Freundin sagt, ___ die Wahl sehr wichtig ist.',
            'Mi amiga dice que las elecciones son muy importantes.',
            'dass',
            ['ob', 'wenn', 'als'],
            ['de-wahl'],
            {
              id: 'de.ex.6ul36nudxg0cz0',
              explanation: 'Para contar lo que dijo otra persona: sagt, dass … (verbo al final).',
            },
          ),
          question(
            'de.ex.7d1tarclau7rww',
            RADIO,
            '¿Qué cuenta la mujer de Leipzig?',
            'Que la fiesta es cada año más linda.',
            [
              'Que la fiesta es demasiado grande.',
              'Que su tren llegó tarde.',
              'Que este año no hubo fiesta.',
            ],
            ['de-ereignis', 'de-stattfinden'],
            'Paul dice «Eine Frau aus Leipzig sagt, dass das Fest jedes Jahr schöner wird».',
          ),
          question(
            'de.ex.29iheeprexcpcj',
            RADIO,
            '¿Qué problema hubo y qué dice la ciudad?',
            'Un tren llegó dos horas tarde; la ciudad dice que pronto habrá más trenes.',
            [
              'Llovió mucho; la ciudad dice que la fiesta va a ser en mayo.',
              'Hubo un accidente; la policía dice que no hay heridos.',
              'Había poca gente; la ciudad dice que el año que viene no hay fiesta.',
            ],
            ['de-berichten'],
            'Un estudiante dice «dass sein Zug zwei Stunden zu spät kam», y la ciudad «dass es bald mehr Züge gibt».',
          ),
          ex.orderWords(
            'Laut den Nachrichten kam der Zug zu spät.',
            'Según las noticias, el tren llegó tarde.',
            ['de-nachrichten', 'de-laut'],
            { id: 'de.ex.fcqg4pzi70ze4a' },
          ),
          ex.translateWrite(
            'Supuestamente la fiesta tiene lugar en el parque.',
            'Angeblich findet das Fest im Park statt.',
            ['de-angeblich', 'de-stattfinden'],
            {
              id: 'de.ex.w0bv2eggupddzu',
              acceptedAnswers: ['Das Fest findet angeblich im Park statt.'],
            },
          ),
          ex.translateWrite(
            'La policía dice que hubo un accidente.',
            'Die Polizei sagt, dass es einen Unfall gab.',
            ['de-berichten'],
            {
              id: 'de.ex.o4lbm45z7w0coc',
              acceptedAnswers: [
                'Die Polizei sagt, es gab einen Unfall.',
                'Die Polizei sagt, dass es einen Unfall gegeben hat.',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Er sei, sie habe',
        objective: 'Reconocer el Konjunktiv I de las noticias y repasar la unidad.',
        intro: {
          explanation:
            'En las noticias, el periodista repite lo que dijo otra persona con el Konjunktiv I: er sei (que es / está), sie habe (que tiene / ha). Así no dice si es verdad: sólo lo cuenta. No hace falta que lo uses al hablar; con dass y el indicativo también está bien (er sagt, dass er krank ist). Pero tienes que reconocerlo cuando lees el diario.',
          examples: [
            { target: 'Er sagt, er sei krank.', base: 'Dice que está enfermo.' },
            {
              target: 'Die Firma sagt, sie habe keine Daten verloren.',
              base: 'La empresa dice que no perdió datos.',
            },
          ],
        },
        takeaways: [
          'Puedes reconocer er sei y sie habe en una noticia.',
          'Puedes contar lo que dice el diario con laut, angeblich y sagt, dass …',
        ],
        exercises: [
          question(
            'de.ex.up58vmytl07x96',
            GERUECHT,
            '¿Qué dice el diario sobre el cocinero?',
            'Que ya está en la ciudad y que compró una casa.',
            [
              'Que no quiere vivir en Salzburgo.',
              'Que está de vacaciones en Viena.',
              'Que cerró su restaurante.',
            ],
            ['de-sei', 'de-angeblich'],
            'Lea escribe «Die Zeitung schreibt, er sei schon in der Stadt und habe ein Haus gekauft».',
          ),
          question(
            'de.ex.uaasts75bq2360',
            GERUECHT,
            '¿Qué piensa el colega de Lea?',
            'Que no es cierto: el cocinero sólo estuvo de vacaciones.',
            [
              'Que el cocinero compró dos casas.',
              'Que la fiesta es en junio.',
              'Que el restaurante ya está abierto.',
            ],
            ['de-sei'],
            'El colega dice «das sei nicht richtig»: cree que el cocinero no compró una casa, «sondern nur Urlaub gemacht».',
          ),
          ex.translationChoice(
            'er sei krank',
            'dice que está enfermo',
            ['está enfermo', 'estaba enfermo', 'estaría enfermo'],
            ['de-sei'],
            {
              id: 'de.ex.3i3tgijn0icvti',
              explanation: 'Er sei es el Konjunktiv I: alguien repite lo que dijo otra persona.',
            },
          ),
          ex.listenChoice(
            'Die Firma sagt, sie habe keine Daten verloren.',
            [
              'Die Firma sagt, sie hat keine Daten verloren.',
              'Die Firma sagt, sie habe viele Daten verloren.',
              'Die Zeitung sagt, sie habe keine Daten verloren.',
            ],
            ['de-sei'],
            { id: 'de.ex.hs4ifhi32ygljw' },
          ),
          ex.fillBlank(
            'Der Chef sagt, er ___ heute nicht im Büro.',
            'El jefe dice que hoy no está en la oficina.',
            'sei',
            ['bin', 'seid', 'sein'],
            ['de-sei'],
            {
              id: 'de.ex.bkx6cjgep08vzo',
              explanation: 'Konjunktiv I de sein con er: er sei.',
            },
          ),
          ex.fillBlank(
            'Laut der Regierung ___ die Wahl im Herbst statt.',
            'Según el gobierno, las elecciones son en otoño.',
            'findet',
            ['finden', 'findest', 'gefunden'],
            ['de-laut', 'de-regierung', 'de-stattfinden'],
            { id: 'de.ex.jaupoi8bhypqzi' },
          ),
          ex.matchPairs(
            [
              ['angeblich', 'supuestamente'],
              ['laut', 'según'],
              ['die Umfrage', 'la encuesta'],
              ['die Gesellschaft', 'la sociedad'],
            ],
            ['de-angeblich', 'de-laut', 'de-umfrage', 'de-gesellschaft'],
            { id: 'de.ex.y8qvfzqu0alu4n' },
          ),
          ex.orderWords(
            'Laut der Zeitung sei der Koch schon in der Stadt.',
            'Según el periódico, el cocinero ya estaría en la ciudad.',
            ['de-sei'],
            { id: 'de.ex.cy2r7mozkxfpcw' },
          ),
          ex.translateWrite('Dice que está enfermo.', 'Er sagt, er sei krank.', ['de-sei'], {
            id: 'de.ex.n138m3bx2cmg1o',
            acceptedAnswers: [
              'Er sagt, dass er krank ist.',
              'Er sagt, er ist krank.',
              'Sie sagt, sie sei krank.',
              'Sie sagt, dass sie krank ist.',
              'Sie sagt, sie ist krank.',
            ],
          }),
          ex.shortAnswer(
            'Was sagt die Zeitung über die Wahl?',
            '¿Qué dice el diario sobre las elecciones? (Responde que, según el diario, las elecciones son en mayo.)',
            'Laut der Zeitung ist die Wahl im Mai.',
            [
              'Laut der Zeitung findet die Wahl im Mai statt.',
              'Die Wahl ist im Mai.',
              'Sie ist im Mai.',
              'Die Zeitung sagt, die Wahl sei im Mai.',
              'Die Zeitung sagt, dass die Wahl im Mai ist.',
            ],
            ['de-wahl', 'de-laut'],
            { id: 'de.ex.1ixcn86acbmhtf' },
          ),
        ],
      },
    ],
  },
};

const common = (minSentences: number): WritingRequirement[] => [
  {
    id: 'sentences',
    label: `Escribes al menos ${minSentences} oraciones`,
    kind: 'min_sentences',
    min: minSentences,
  },
  { id: 'capital', label: 'Cada oración empieza con mayúscula', kind: 'capital_start' },
  {
    id: 'punctuation',
    label: 'Terminas con punto, signo de exclamación o de pregunta',
    kind: 'end_punctuation',
  },
];

const base = { language: 'de', allowInvented: true as const, maxChars: 1500 };

/** Tareas de escritura de la unidad (docs/DE_B1.md §2). */
export const DE_B1_U10_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.nachricht',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u10-l05',
    title: 'Una noticia de tu ciudad',
    instructions:
      'Cuenta una noticia de tu ciudad (real o inventada): qué pasó, dónde y cuándo, y qué dicen la gente, el diario o la policía. Usa el Präteritum de las noticias (war, gab, kam, fand … statt), laut + dativo (laut der Zeitung, laut einer Umfrage) y al menos un «sagt, dass …».',
    prompts: ['Was ist passiert? Wo und wann?', 'Was sagen die Leute oder die Zeitung?'],
    requirements: [
      {
        id: 'praeteritum',
        label: 'Usas el Präteritum de las noticias (war, gab, kam, fand … statt…)',
        kind: 'pattern',
        patterns: [['war|waren|gab|kam|kamen|fand|fanden|wählte|wählten|ging|sah|blieb']],
      },
      {
        id: 'laut',
        label: 'Dices según quién con laut + dativo (laut der Zeitung, laut einer Umfrage…)',
        kind: 'pattern',
        patterns: [['laut', 'der|dem|einer|einem|den']],
      },
      {
        id: 'dass',
        label: 'Cuentas lo que dijo alguien con sagt, dass … (o berichtet, dass …)',
        kind: 'pattern',
        patterns: [['sagt|sagen|berichtet|berichten|schreibt|glaubt', 'dass']],
      },
      ...common(5),
    ],
    model:
      'Letzte Woche fand in meiner Stadt ein großes Fest statt. Laut der Zeitung kamen sehr viele Leute in den Park. Es gab Musik, Essen und ein Feuerwerk. Meine Nachbarin sagt, dass es das beste Fest seit Jahren war. Aber es gab auch ein Problem: Die Züge kamen zu spät. Die Stadt sagt, dass es bald mehr Züge gibt.',
    checklist: [
      'Cuento los hechos en Präteritum (war, gab, kam, fand … statt).',
      'Digo según quién con laut + dativo (laut der Zeitung, laut der Polizei).',
      'Después de sagt, dass … pongo el verbo al final.',
    ],
  },
];
