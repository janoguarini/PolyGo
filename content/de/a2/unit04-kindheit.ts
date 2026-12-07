import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U4 «Cuando era chico» (docs/DE_A1_A2.md): hablar de la infancia y comparar antes y
 * ahora con el Präteritum de sein y haben (ich war, du warst, wir waren; ich hatte) y de los modales
 * (ich konnte, ich musste, ich wollte + infinitivo al final), als Kind, früher, damals y es gab.
 * Contraste: el alemán no distingue «era» / «fue» ni «tenía» / «tuve»: war y hatte sirven para los
 * dos. Con sein, haben y los modales se usa el Präteritum aun hablando; con los demás verbos, el
 * Perfekt (früher habe ich in einem Dorf gewohnt). können es «poder» y también «saber» (nadar).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FOTO = dialogue('de.stim.a2-u4-foto', 'Mia mira una foto vieja con su abuela.', [
  ['Mia', 'Oma, wer ist das?'],
  ['Oma', 'Das bin ich! Ich war sieben Jahre alt.'],
  ['Mia', 'Und der Hund?'],
  ['Oma', 'Das war mein Hund. Wir hatten auch zwei Katzen.'],
  ['Mia', 'Hattest du viel Spielzeug?'],
  ['Oma', 'Nein, nicht viel. Aber ich war sehr glücklich.'],
]);

const SCHULE = dialogue('de.stim.a2-u4-schule', 'Jonas le pregunta a su abuelo por su infancia.', [
  ['Jonas', 'Opa, wie war deine Schule?'],
  ['Opa', 'Ich musste um sechs Uhr aufstehen. Die Schule war weit und es gab keinen Bus.'],
  ['Jonas', 'Und nach der Schule?'],
  ['Opa', 'Ich wollte immer Fußball spielen. Aber ich musste im Garten arbeiten.'],
  ['Jonas', 'Konntest du schwimmen?'],
  ['Opa', 'Nein, das konnte ich nicht.'],
]);

const DORF = reading(
  'de.stim.a2-u4-dorf',
  'post',
  'Lukas publica un recuerdo de su infancia.',
  [
    'Als Kind habe ich in einem kleinen Dorf gewohnt.',
    'Es gab einen Spielplatz, einen Park und viele Katzen.',
    'Damals hatte ich kein Handy, aber ich war immer im Garten.',
    'Heute wohne ich in der Stadt. Die Stadt ist schön, aber das Dorf war auch schön.',
  ],
  { from: 'Lukas', title: 'Früher und heute' },
);

export const DE_A2_U04: DeUnitDef = {
  names: ['Mia', 'Jonas', 'Lukas', 'Anna', 'Hamburg', 'Berlin'],
  support: ['gab', 'gewohnt'],
  unit: {
    position: 4,
    title: 'Cuando era chico',
    titleEn: 'Als Kind',
    description:
      'El Präteritum de sein y haben (ich war, wir waren, ich hatte) y de los modales (ich konnte, ich musste, ich wollte); als Kind, früher, damals y es gab. Hund, Katze, Spielzeug, Dorf y Stadt.',
    emoji: '🧸',
    objective:
      'Puedes contar cómo eras de chico, qué tenías, qué podías, tenías que o querías hacer, dónde vivías y comparar antes y ahora.',
    grammar: {
      title: 'Präteritum de sein, haben y los modales',
      explanation:
        'Con sein, haben y los verbos modales, el pasado se dice casi siempre en Präteritum, también hablando: ich war, du warst, er war, wir waren, ihr wart; ich hatte, du hattest, wir hatten. Los modales pierden la diéresis y llevan -te: können → ich konnte, müssen → ich musste, wollen → ich wollte; el infinitivo va al final (als Kind konnte ich gut schwimmen). Ich y er tienen la misma forma: ich war, er war. El alemán no distingue «era» de «fui» ni «tenía» de «tuve»: war y hatte sirven para todo. Los demás verbos siguen en Perfekt: früher habe ich in einem Dorf gewohnt.',
      examples: [
        { target: 'Als Kind war ich sehr glücklich.', base: 'De niño era muy feliz.' },
        { target: 'Als Kind hatte ich einen Hund.', base: 'De niño tenía un perro.' },
        { target: 'Ich musste um sechs Uhr aufstehen.', base: 'Tenía que levantarme a las seis.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U4). Sin revisión nativa: revisar «Als Kind war ich sehr lustig», «Damals gab es keinen Spielplatz» y la traducción de der Spielplatz como «el parque infantil» (en varios países se dice «los juegos» o «la plaza»). das Spielzeug se traduce «el juguete» pero se usa como colectivo (viel Spielzeug = muchos juguetes). gab y gewohnt van como apoyo.',
    },
    words: [
      w(
        'de-ich-war',
        'ich war',
        'era (yo)',
        'Als Kind war ich oft krank.',
        'De niño estaba enfermo a menudo.',
        ['past'],
        { acceptedTranslations: ['estaba', 'fui', 'estuve'] },
      ),
      w(
        'de-du-warst',
        'du warst',
        'eras (tú)',
        'Wo warst du gestern?',
        '¿Dónde estuviste ayer?',
        ['past'],
        { acceptedTranslations: ['estabas', 'estuviste'] },
      ),
      w(
        'de-wir-waren',
        'wir waren',
        'éramos',
        'Damals waren wir sehr glücklich.',
        'En ese entonces éramos muy felices.',
        ['past'],
        { acceptedTranslations: ['estábamos', 'estuvimos'] },
      ),
      w(
        'de-ich-hatte',
        'ich hatte',
        'tenía (yo)',
        'Als Kind hatte ich einen Hund.',
        'De niño tenía un perro.',
        ['past'],
        { acceptedTranslations: ['tuve'] },
      ),
      w(
        'de-ich-konnte',
        'ich konnte',
        'podía (yo)',
        'Als Kind konnte ich gut schwimmen.',
        'De niño sabía nadar bien.',
        ['past'],
        { acceptedTranslations: ['sabía', 'pude'] },
      ),
      w(
        'de-ich-musste',
        'ich musste',
        'tenía que (yo)',
        'Ich musste um sechs Uhr aufstehen.',
        'Tenía que levantarme a las seis.',
        ['past'],
        { acceptedTranslations: ['tuve que', 'debía'] },
      ),
      w(
        'de-ich-wollte',
        'ich wollte',
        'quería (yo)',
        'Ich wollte immer Fußball spielen.',
        'Siempre quería jugar al fútbol.',
        ['past'],
        { acceptedTranslations: ['quise'] },
      ),
      w(
        'de-als-kind',
        'als Kind',
        'de niño',
        'Als Kind war ich sehr lustig.',
        'De niño era muy divertido.',
        ['childhood'],
        { acceptedTranslations: ['de niña', 'cuando era niño'] },
      ),
      w(
        'de-fruher',
        'früher',
        'antes',
        'Früher habe ich in einem Dorf gewohnt.',
        'Antes vivía en un pueblo.',
        ['time'],
        { acceptedTranslations: ['antiguamente'], acceptedTexts: ['frueher'] },
      ),
      w(
        'de-damals',
        'damals',
        'en ese entonces',
        'Damals gab es keinen Spielplatz.',
        'En ese entonces no había parque infantil.',
        ['time'],
        { acceptedTranslations: ['en aquella época', 'en ese tiempo'] },
      ),
      w(
        'de-spielzeug',
        'das Spielzeug',
        'el juguete',
        'Ich hatte nicht viel Spielzeug.',
        'No tenía muchos juguetes.',
        ['childhood'],
        { acceptedTranslations: ['los juguetes'], emoji: '🧸' },
      ),
      w(
        'de-spielplatz',
        'der Spielplatz',
        'el parque infantil',
        'Im Park gibt es einen Spielplatz.',
        'En el parque hay un parque infantil.',
        ['childhood', 'city'],
        { acceptedTranslations: ['los juegos', 'la plaza de juegos'], emoji: '🛝' },
      ),
      w(
        'de-dorf',
        'das Dorf',
        'el pueblo',
        'Das Dorf ist klein.',
        'El pueblo es pequeño.',
        ['places'],
        { emoji: '🏡', acceptedTranslations: ['la aldea'] },
      ),
      w(
        'de-stadt',
        'die Stadt',
        'la ciudad',
        'Heute wohne ich in der Stadt.',
        'Hoy vivo en la ciudad.',
        ['places'],
        { emoji: '🏙️' },
      ),
      w(
        'de-hund',
        'der Hund',
        'el perro',
        'Mein Hund ist schwarz.',
        'Mi perro es negro.',
        ['animals'],
        { emoji: '🐶' },
      ),
      w(
        'de-katze',
        'die Katze',
        'el gato',
        'Die Katze ist weiß.',
        'El gato es blanco.',
        ['animals'],
        { emoji: '🐱', acceptedTranslations: ['la gata'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Als Kind war ich…',
        objective: 'Contar cómo eras y dónde estabas con el pasado de sein.',
        intro: {
          explanation:
            'Para el pasado de sein se usa el Präteritum, también hablando: ich war, du warst, er war, wir waren, ihr wart. El alemán no distingue «era», «estaba» y «fui»: todo es war. Als Kind es «de niño» o «de niña». Si la frase empieza con als Kind, el verbo sigue en segundo lugar: Als Kind war ich…',
          examples: [
            { target: 'Als Kind war ich sehr glücklich.', base: 'De niño era muy feliz.' },
            { target: 'Wo warst du gestern?', base: '¿Dónde estuviste ayer?' },
          ],
        },
        takeaways: [
          'Usas ich war, du warst y wir waren para el pasado de sein.',
          'Hablas de tu infancia con als Kind y el verbo en segundo lugar.',
        ],
        exercises: [
          ex.translationChoice(
            'ich war',
            'era (yo)',
            ['soy (yo)', 'tenía (yo)', 'quería (yo)'],
            ['de-ich-war'],
            { id: 'de.ex.doxkl6cl5c49w9' },
          ),
          ex.translationChoice(
            'als Kind',
            'de niño',
            ['ahora', 'con un niño', 'para el niño'],
            ['de-als-kind'],
            { id: 'de.ex.bm08bgeupqtlta' },
          ),
          ex.matchPairs(
            [
              ['ich war', 'era (yo)'],
              ['du warst', 'eras (tú)'],
              ['wir waren', 'éramos'],
              ['als Kind', 'de niño'],
            ],
            ['de-ich-war', 'de-du-warst', 'de-wir-waren', 'de-als-kind'],
            { id: 'de.ex.nkc1kiupxdaeyk' },
          ),
          ex.listenChoice(
            'Als Kind war ich sehr glücklich.',
            [
              'Als Kind war ich sehr traurig.',
              'Als Kind warst du sehr glücklich.',
              'Jetzt bin ich sehr glücklich.',
            ],
            ['de-als-kind', 'de-ich-war'],
            { id: 'de.ex.xlnb99vdxtl0if' },
          ),
          ex.fillBlank(
            'Wo ___ du gestern?',
            '¿Dónde estuviste ayer?',
            'warst',
            ['war', 'waren', 'bist'],
            ['de-du-warst'],
            { id: 'de.ex.jycu6zrqou2cmk', explanation: 'Con du: du warst (pasado de du bist).' },
          ),
          ex.fillBlank(
            'Wir ___ letzte Woche in Berlin.',
            'La semana pasada estuvimos en Berlín.',
            'waren',
            ['war', 'warst', 'sind'],
            ['de-wir-waren'],
            { id: 'de.ex.bok123kfsmyg8a', explanation: 'Con wir: wir waren (pasado de wir sind).' },
          ),
          ex.orderWords(
            'Als Kind war ich oft krank.',
            'De niño estaba enfermo a menudo.',
            ['de-als-kind', 'de-ich-war'],
            { id: 'de.ex.3r5n77huzxc4uo' },
          ),
          ex.listenChoice(
            'Wir waren zu Hause.',
            ['Wir sind zu Hause.', 'Ihr wart zu Hause.', 'Wir waren in Hamburg.'],
            ['de-wir-waren'],
            { id: 'de.ex.g1eua1rhpapwo1' },
          ),
          ex.translateWrite('Ayer estuve en casa.', 'Gestern war ich zu Hause.', ['de-ich-war'], {
            id: 'de.ex.hgtzrwo2otlomp',
            acceptedAnswers: ['Ich war gestern zu Hause.'],
          }),
          ex.shortAnswer(
            'Wie warst du als Kind?',
            '¿Cómo eras de niño? (Responde que eras muy divertido.)',
            'Als Kind war ich sehr lustig.',
            ['Ich war sehr lustig.', 'Ich war als Kind sehr lustig.'],
            ['de-ich-war', 'de-als-kind'],
            { id: 'de.ex.2ncrv841wh4gz8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ich hatte einen Hund',
        objective: 'Contar qué tenías de chico con el pasado de haben.',
        intro: {
          explanation:
            'El pasado de haben también va en Präteritum: ich hatte, du hattest, er hatte, wir hatten. Lo que tenías va en acusativo, como en presente: ich hatte einen Hund (der Hund), eine Katze (die Katze). Das Spielzeug es «el juguete», pero se usa mucho para todos los juguetes juntos: viel Spielzeug (muchos juguetes).',
          examples: [
            { target: 'Als Kind hatte ich einen Hund.', base: 'De niño tenía un perro.' },
            { target: 'Hattest du eine Katze?', base: '¿Tenías un gato?' },
          ],
        },
        takeaways: ['Dices qué tenías con ich hatte + acusativo.', 'Preguntas con Hattest du…?'],
        exercises: [
          ex.translationChoice(
            'der Hund',
            'el perro',
            ['el gato', 'el juguete', 'el niño'],
            ['de-hund'],
            { id: 'de.ex.e4o1aj0ycb9gy4' },
          ),
          ex.translationChoice(
            'ich hatte',
            'tenía (yo)',
            ['tengo', 'era (yo)', 'quería (yo)'],
            ['de-ich-hatte'],
            { id: 'de.ex.ir63i0hrmstme9' },
          ),
          ex.matchPairs(
            [
              ['der Hund', 'el perro'],
              ['die Katze', 'el gato'],
              ['das Spielzeug', 'el juguete'],
              ['ich hatte', 'tenía (yo)'],
            ],
            ['de-hund', 'de-katze', 'de-spielzeug', 'de-ich-hatte'],
            { id: 'de.ex.v7q93wnzsswsei' },
          ),
          ex.listenChoice(
            'Als Kind hatte ich eine Katze.',
            [
              'Als Kind hatte ich einen Hund.',
              'Jetzt habe ich eine Katze.',
              'Als Kind hattest du eine Katze.',
            ],
            ['de-ich-hatte', 'de-katze'],
            { id: 'de.ex.dxrnt14plnf9zy' },
          ),
          ex.fillBlank(
            'Als Kind hatte ich ___ Hund.',
            'De niño tenía un perro.',
            'einen',
            ['eine', 'ein', 'einem'],
            ['de-hund', 'de-ich-hatte'],
            {
              id: 'de.ex.u4b18yrj65oz34',
              explanation: 'der Hund es masculino: en acusativo, einen Hund.',
            },
          ),
          ex.fillBlank(
            '___ du als Kind viel Spielzeug?',
            '¿Tenías muchos juguetes de niño?',
            'Hattest',
            ['Hatte', 'Hast', 'Warst'],
            ['de-spielzeug', 'de-ich-hatte'],
            { id: 'de.ex.jrcch36xdbgh4l', explanation: 'Con du: du hattest (pasado de du hast).' },
          ),
          question(
            'de.ex.wnfe9rbv5qluze',
            FOTO,
            '¿Cuántos años tenía la abuela en la foto?',
            'Siete.',
            ['Diez.', 'Doce.', 'No lo dice.'],
            ['de-ich-war'],
            'La abuela dice «Ich war sieben Jahre alt».',
          ),
          question(
            'de.ex.kfwpkvndgcfpot',
            FOTO,
            '¿Tenía la abuela muchos juguetes?',
            'No, pocos, pero era muy feliz.',
            [
              'Sí, tenía muchos.',
              'No tenía ninguno y estaba triste.',
              'Tenía muchos, pero no le gustaban.',
            ],
            ['de-spielzeug'],
            'Responde «Nein, nicht viel. Aber ich war sehr glücklich».',
          ),
          ex.translateWrite(
            'De niño tenía un gato.',
            'Als Kind hatte ich eine Katze.',
            ['de-als-kind', 'de-ich-hatte', 'de-katze'],
            { id: 'de.ex.xg3dwc4orit4nq', acceptedAnswers: ['Ich hatte als Kind eine Katze.'] },
          ),
          ex.shortAnswer(
            'Hattest du als Kind einen Hund?',
            '¿Tenías un perro de niño? (Responde que no, que tenías un gato.)',
            'Nein, ich hatte eine Katze.',
            [
              'Nein, ich hatte keinen Hund. Ich hatte eine Katze.',
              'Nein, als Kind hatte ich eine Katze.',
            ],
            ['de-ich-hatte', 'de-katze'],
            { id: 'de.ex.44ngy99x9tg2c7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich konnte, ich musste, ich wollte',
        objective: 'Contar qué podías, qué tenías que hacer y qué querías de chico.',
        intro: {
          explanation:
            'Los modales en pasado pierden la diéresis y llevan -te: können → ich konnte (podía, sabía), müssen → ich musste (tenía que), wollen → ich wollte (quería). Como en presente, el otro verbo va al final en infinitivo: Ich musste um sechs Uhr aufstehen. Können también es «saber» hacer algo: Ich konnte gut schwimmen (sabía nadar bien).',
          examples: [
            { target: 'Als Kind konnte ich gut schwimmen.', base: 'De niño sabía nadar bien.' },
            {
              target: 'Ich musste um sechs Uhr aufstehen.',
              base: 'Tenía que levantarme a las seis.',
            },
          ],
        },
        takeaways: [
          'Usas ich konnte, ich musste e ich wollte con el infinitivo al final.',
          'Dices lo que sabías hacer con konnte: ich konnte gut schwimmen.',
        ],
        exercises: [
          ex.translationChoice(
            'ich musste',
            'tenía que (yo)',
            ['podía (yo)', 'quería (yo)', 'tenía (yo)'],
            ['de-ich-musste'],
            { id: 'de.ex.32869mqk8pp7uh' },
          ),
          ex.translationChoice(
            'ich wollte',
            'quería (yo)',
            ['podía (yo)', 'tenía que (yo)', 'era (yo)'],
            ['de-ich-wollte'],
            { id: 'de.ex.4h81yw7v4b3ovw' },
          ),
          ex.matchPairs(
            [
              ['ich konnte', 'podía (yo)'],
              ['ich musste', 'tenía que (yo)'],
              ['ich wollte', 'quería (yo)'],
              ['ich hatte', 'tenía (yo)'],
            ],
            ['de-ich-konnte', 'de-ich-musste', 'de-ich-wollte', 'de-ich-hatte'],
            { id: 'de.ex.lu0adfo6kfne61' },
          ),
          ex.listenChoice(
            'Als Kind konnte ich gut schwimmen.',
            [
              'Als Kind wollte ich gut schwimmen.',
              'Jetzt kann ich gut schwimmen.',
              'Als Kind konnte ich gut singen.',
            ],
            ['de-ich-konnte'],
            { id: 'de.ex.cv0lkhpp0uorj6' },
          ),
          ex.fillBlank(
            'Ich musste um sechs Uhr ___.',
            'Tenía que levantarme a las seis.',
            'aufstehen',
            ['aufstehst', 'aufsteht', 'gegessen'],
            ['de-ich-musste'],
            {
              id: 'de.ex.pvnxof3gzp300t',
              explanation:
                'Después de un modal, el otro verbo va al final en infinitivo: aufstehen.',
            },
          ),
          ex.fillBlank(
            'Ich ___ immer Fußball spielen.',
            'Siempre quería jugar al fútbol.',
            'wollte',
            ['will', 'musste', 'konnte'],
            ['de-ich-wollte'],
            {
              id: 'de.ex.lk2c230cc7o14v',
              skill: 'vocabulary',
              explanation: '«Quería» es ich wollte; ich will es el presente (quiero).',
            },
          ),
          question(
            'de.ex.0om0o0z6v1nr9p',
            SCHULE,
            '¿Por qué se levantaba temprano el abuelo?',
            'La escuela estaba lejos y no había autobús.',
            [
              'Tenía que trabajar en el jardín.',
              'Quería jugar al fútbol antes de clase.',
              'Iba a nadar.',
            ],
            ['de-ich-musste'],
            'Dice «Ich musste um sechs Uhr aufstehen. Die Schule war weit und es gab keinen Bus».',
          ),
          question(
            'de.ex.o6z7f3kx6romzt',
            SCHULE,
            '¿Qué hacía el abuelo después de la escuela?',
            'Quería jugar al fútbol, pero tenía que trabajar en el jardín.',
            [
              'Jugaba al fútbol todos los días.',
              'Nadaba con sus amigos.',
              'Dormía hasta la noche.',
            ],
            ['de-ich-wollte', 'de-ich-musste'],
            'Cuenta «Ich wollte immer Fußball spielen. Aber ich musste im Garten arbeiten».',
          ),
          ex.translateWrite(
            'De niño no sabía nadar.',
            'Als Kind konnte ich nicht schwimmen.',
            ['de-als-kind', 'de-ich-konnte'],
            {
              id: 'de.ex.huvr3ff95i1he3',
              acceptedAnswers: ['Ich konnte als Kind nicht schwimmen.'],
            },
          ),
          ex.shortAnswer(
            'Konntest du als Kind schwimmen?',
            '¿Sabías nadar de niño? (Responde que sí, que sabías nadar bien.)',
            'Ja, ich konnte gut schwimmen.',
            [
              'Ja, als Kind konnte ich gut schwimmen.',
              'Ja, ich konnte als Kind gut schwimmen.',
              'Ja, ich konnte schwimmen.',
            ],
            ['de-ich-konnte'],
            { id: 'de.ex.w31hzigcbb0xj4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Früher im Dorf',
        objective: 'Contar dónde vivías y cómo era el lugar con früher, damals y es gab.',
        intro: {
          explanation:
            'Früher es «antes» (en otra época) y damals, «en ese entonces» (un momento concreto del pasado). Es gab es el pasado de es gibt: «había». Con los verbos que no son sein, haben ni modales se sigue usando el Perfekt: Früher habe ich in einem Dorf gewohnt (antes vivía en un pueblo). Das Dorf es el pueblo; die Stadt, la ciudad.',
          examples: [
            { target: 'Früher habe ich in einem Dorf gewohnt.', base: 'Antes vivía en un pueblo.' },
            {
              target: 'Damals gab es keinen Spielplatz.',
              base: 'En ese entonces no había parque infantil.',
            },
          ],
        },
        takeaways: ['Hablas de otra época con früher y damals.', 'Dices qué había con es gab.'],
        exercises: [
          ex.translationChoice(
            'das Dorf',
            'el pueblo',
            ['la ciudad', 'el jardín', 'el parque'],
            ['de-dorf'],
            { id: 'de.ex.aw9l3w9xj4kbqc' },
          ),
          ex.translationChoice('früher', 'antes', ['después', 'hoy', 'nunca'], ['de-fruher'], {
            id: 'de.ex.tb54rtj8plrhqw',
          }),
          ex.matchPairs(
            [
              ['das Dorf', 'el pueblo'],
              ['die Stadt', 'la ciudad'],
              ['der Spielplatz', 'el parque infantil'],
              ['damals', 'en ese entonces'],
            ],
            ['de-dorf', 'de-stadt', 'de-spielplatz', 'de-damals'],
            { id: 'de.ex.9sevwirhfd78eq' },
          ),
          ex.listenChoice(
            'Früher habe ich in einem Dorf gewohnt.',
            [
              'Heute wohne ich in einem Dorf.',
              'Früher habe ich in der Stadt gewohnt.',
              'Früher hast du in einem Dorf gewohnt.',
            ],
            ['de-fruher', 'de-dorf'],
            { id: 'de.ex.s4hrk26tzzau67' },
          ),
          ex.fillBlank(
            'Früher ___ ich in einem Dorf gewohnt.',
            'Antes vivía en un pueblo.',
            'habe',
            ['bin', 'hatte', 'war'],
            ['de-fruher', 'de-dorf'],
            {
              id: 'de.ex.3x9gwztwxokw8z',
              explanation:
                'wohnen hace el Perfekt con haben: ich habe gewohnt, en segundo lugar después de früher.',
            },
          ),
          ex.fillBlank(
            'Damals ___ es keinen Spielplatz.',
            'En ese entonces no había parque infantil.',
            'gab',
            ['gibt', 'war', 'hatte'],
            ['de-damals', 'de-spielplatz'],
            { id: 'de.ex.xllinbzthzyq55', explanation: 'Es gab es el pasado de es gibt: había.' },
          ),
          question(
            'de.ex.ef33it88q147qe',
            DORF,
            '¿Qué había en el pueblo de Lukas?',
            'Un parque infantil, un parque y muchos gatos.',
            ['Un supermercado y un cine.', 'Muchos perros.', 'Nada: era muy pequeño.'],
            ['de-dorf', 'de-spielplatz'],
            'Escribe «Es gab einen Spielplatz, einen Park und viele Katzen».',
          ),
          question(
            'de.ex.prhezov271ajil',
            DORF,
            '¿Dónde vive Lukas hoy?',
            'En la ciudad.',
            ['En el mismo pueblo.', 'En otro pueblo.', 'En la casa de sus padres.'],
            ['de-stadt'],
            'Cuenta «Heute wohne ich in der Stadt».',
          ),
          ex.translateWrite(
            'Hoy vivo en la ciudad.',
            'Heute wohne ich in der Stadt.',
            ['de-stadt'],
            {
              id: 'de.ex.xqzldub5oqb2jd',
              acceptedAnswers: ['Ich wohne heute in der Stadt.', 'Jetzt wohne ich in der Stadt.'],
            },
          ),
          ex.shortAnswer(
            'Wo hast du als Kind gewohnt?',
            '¿Dónde vivías de niño? (Responde que vivías en un pueblo.)',
            'Ich habe in einem Dorf gewohnt.',
            [
              'Als Kind habe ich in einem Dorf gewohnt.',
              'Ich habe als Kind in einem Dorf gewohnt.',
              'In einem Dorf.',
            ],
            ['de-dorf'],
            { id: 'de.ex.kmcf987i5cpb1w' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Früher und heute',
        objective: 'Comparar cómo era tu vida antes y cómo es ahora.',
        intro: {
          explanation:
            'Para comparar antes y ahora se combinan los tiempos: Früher hatte ich einen Hund, heute habe ich eine Katze. Recuerda: sein, haben y los modales van en Präteritum (war, hatte, konnte); los demás verbos, en Perfekt (habe gewohnt, habe gespielt). Damals y früher van al principio y el verbo sigue en segundo lugar.',
          examples: [
            {
              target: 'Früher hatte ich einen Hund, heute habe ich eine Katze.',
              base: 'Antes tenía un perro; hoy tengo un gato.',
            },
            {
              target: 'Damals konnte ich nicht schwimmen.',
              base: 'En ese entonces no sabía nadar.',
            },
          ],
        },
        takeaways: [
          'Comparas antes y ahora: früher war…, heute ist…',
          'Eliges Präteritum (war, hatte, konnte) o Perfekt según el verbo.',
        ],
        exercises: [
          ex.translationChoice(
            'damals',
            'en ese entonces',
            ['hoy', 'mañana', 'siempre'],
            ['de-damals'],
            { id: 'de.ex.qi6nuecwxknpbc' },
          ),
          ex.translationChoice(
            'die Stadt',
            'la ciudad',
            ['el pueblo', 'la calle', 'el país'],
            ['de-stadt'],
            { id: 'de.ex.sslr4yig5ghul0' },
          ),
          ex.listenChoice(
            'Früher war das Dorf klein.',
            [
              'Heute ist das Dorf klein.',
              'Früher war die Stadt klein.',
              'Früher war das Dorf schön.',
            ],
            ['de-fruher', 'de-dorf'],
            { id: 'de.ex.ux0w4ss9zfbkb4' },
          ),
          ex.fillBlank(
            'Früher ___ ich einen Hund, heute habe ich eine Katze.',
            'Antes tenía un perro; hoy tengo un gato.',
            'hatte',
            ['habe', 'war', 'wollte'],
            ['de-ich-hatte', 'de-hund'],
            {
              id: 'de.ex.55tzgrurfs8tqt',
              explanation: '«Tenía» es ich hatte, el pasado de ich habe.',
            },
          ),
          ex.fillBlank(
            'Als Kind ___ ich nicht schwimmen.',
            'De niño no sabía nadar.',
            'konnte',
            ['kann', 'musste', 'hatte'],
            ['de-ich-konnte'],
            {
              id: 'de.ex.gmpb8eg422e6g4',
              skill: 'vocabulary',
              explanation: '«Sabía» (nadar) es ich konnte; ich kann es el presente.',
            },
          ),
          ex.orderWords(
            'Damals waren wir sehr glücklich.',
            'En ese entonces éramos muy felices.',
            ['de-damals', 'de-wir-waren'],
            { id: 'de.ex.t7gn0kqz0zwdxw' },
          ),
          ex.orderWords(
            'Früher hatte ich viel Spielzeug.',
            'Antes tenía muchos juguetes.',
            ['de-fruher', 'de-spielzeug'],
            { id: 'de.ex.ambnmzzr7bguc6' },
          ),
          ex.matchPairs(
            [
              ['früher', 'antes'],
              ['damals', 'en ese entonces'],
              ['wir waren', 'éramos'],
              ['du warst', 'eras (tú)'],
            ],
            ['de-fruher', 'de-damals', 'de-wir-waren', 'de-du-warst'],
            { id: 'de.ex.rih3mv5wis517y' },
          ),
          ex.translateWrite(
            'De niño quería un perro.',
            'Als Kind wollte ich einen Hund.',
            ['de-als-kind', 'de-ich-wollte', 'de-hund'],
            {
              id: 'de.ex.xbkub20m0otf49',
              acceptedAnswers: [
                'Ich wollte als Kind einen Hund.',
                'Als Kind wollte ich einen Hund haben.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wo warst du gestern?',
            '¿Dónde estuviste ayer? (Responde que estuviste en la ciudad.)',
            'Ich war in der Stadt.',
            ['Gestern war ich in der Stadt.', 'Ich war gestern in der Stadt.', 'In der Stadt.'],
            ['de-ich-war', 'de-stadt'],
            { id: 'de.ex.6bzxovau9qonbq' },
          ),
        ],
      },
    ],
  },
};
