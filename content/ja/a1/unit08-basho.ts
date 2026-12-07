import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U8 «Lugares: hay y está» (docs/JA_A1_A2.md): decir qué hay en un lugar y dónde está algo
 * o alguien, con posiciones (うえ, した, なか, となり) y ここ / そこ / あそこ.
 * Puntos propios del japonés: dos verbos «hay / estar»: あります para cosas e います para personas y
 * animales (un gato «está» con います); lugar に + cosa が あります para «hay» y cosa は + lugar に
 * あります para «está»; la posición se arma con の: つくえ の うえ (sobre el escritorio); ここ / そこ /
 * あそこ siguen la misma lógica que これ / それ / あれ.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KEITAI = dialogue(
  'ja.stim.a1-u8-keitai',
  'Yui busca su celular en casa y le pregunta a su hermano Haruto.',
  [
    ['ゆい', 'はると、わたし の けいたい は どこ です か？'],
    ['はると', 'つくえ の うえ です か？'],
    ['ゆい', 'いいえ、つくえ の うえ に ありません。'],
    ['はると', 'いす の した に あります。ねこ の となり です。'],
    ['ゆい', 'ありがとう！'],
  ],
  JA_A1_RATE,
);

const IE = reading(
  'ja.stim.a1-u8-ie',
  'description',
  'Kenta describe su casa y su cuarto.',
  [
    'わたし の いえ は がっこう の となり です。',
    'わたし の へや に つくえ と いす が あります。',
    'つくえ の うえ に 本 と けいたい が あります。',
    'いえ に いぬ が います。ねこ は いません。',
  ],
  { title: 'わたし の いえ' },
);

export const JA_A1_U08: JaUnitDef = {
  names: ['ゆい', 'はると', 'けんた', '田中'],
  support: [],
  readings: { 田中: 'Tanaka' },
  unit: {
    position: 8,
    title: 'Lugares: hay y está',
    titleEn: 'どこに ありますか',
    description:
      'あります (cosas) e います (personas y animales), lugar に X が あります, うえ / した / なか / となり y ここ / そこ / あそこ.',
    emoji: '🏠',
    objective:
      'Puedes decir qué hay en un lugar, preguntar y decir dónde está una cosa, una persona o un animal, y señalar aquí, ahí y allá.',
    grammar: {
      title: 'Lugar に X が あります / います',
      explanation:
        'El japonés tiene dos verbos para «hay» y «estar»: あります para cosas e います para personas y animales (ねこ が います). Para decir qué hay en un lugar: lugar + に + cosa + が + あります (へや に つくえ が あります). Para decir dónde está algo que ya conocemos: cosa + は + lugar + に + あります (本 は つくえ の うえ に あります), o más corto, cosa は lugar です. La posición se arma con の: つくえ の うえ (sobre el escritorio), いす の した (debajo de la silla), かばん の なか (dentro del bolso), えき の となり (al lado de la estación). ここ es aquí, そこ ahí y あそこ allá, como これ, それ y あれ.',
      examples: [
        { target: 'へや に つくえ が あります。', base: 'En el cuarto hay un escritorio.' },
        { target: 'ねこ は いす の した に います。', base: 'El gato está debajo de la silla.' },
        { target: 'えき は あそこ です。', base: 'La estación está allá.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U8). Revisar el contraste あります / います en los ejemplos, «X は Y の となり です» frente a «に あります», la naturalidad del diálogo del celular (はると、… と sin さん entre hermanos) y la traducción de コンビニ. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-arimasu',
        'あります',
        'arimasu',
        'hay, estar (cosas)',
        'へや に つくえ が あります。',
        'En el cuarto hay un escritorio.',
        ['verb-irregular'],
      ),
      w('ja-ie', 'いえ', 'ie', 'casa', 'いえ に ねこ が います。', 'En casa hay un gato.', [], {
        emoji: '🏠',
        acceptedTranslations: ['hogar'],
      }),
      w(
        'ja-heya',
        'へや',
        'heya',
        'cuarto, habitación',
        'へや に いす が あります。',
        'En el cuarto hay una silla.',
        [],
        { emoji: '🛏️', acceptedTranslations: ['pieza'] },
      ),
      w(
        'ja-tsukue',
        'つくえ',
        'tsukue',
        'escritorio',
        'つくえ の うえ に 本 が あります。',
        'Sobre el escritorio hay un libro.',
        [],
        { acceptedTranslations: ['mesa de estudio', 'pupitre'] },
      ),
      w(
        'ja-isu',
        'いす',
        'isu',
        'silla',
        'いす の した に かばん が あります。',
        'Debajo de la silla hay un bolso.',
        [],
        { emoji: '🪑' },
      ),
      w(
        'ja-ue',
        'うえ',
        'ue',
        'arriba, sobre',
        'けいたい は つくえ の うえ に あります。',
        'El celular está sobre el escritorio.',
        [],
        { acceptedTranslations: ['encima'] },
      ),
      w(
        'ja-shita',
        'した',
        'shita',
        'abajo, debajo',
        'ねこ は いす の した に います。',
        'El gato está debajo de la silla.',
        [],
      ),
      w(
        'ja-naka',
        'なか',
        'naka',
        'dentro',
        'かばん の なか に 本 が あります。',
        'Dentro del bolso hay un libro.',
        [],
        { acceptedTranslations: ['adentro'] },
      ),
      w(
        'ja-tonari',
        'となり',
        'tonari',
        'al lado',
        'えき の となり に コンビニ が あります。',
        'Al lado de la estación hay una tienda de conveniencia.',
        [],
      ),
      w(
        'ja-eki',
        'えき',
        'eki',
        'estación',
        'えき は どこ です か？',
        '¿Dónde está la estación?',
        [],
        {
          emoji: '🚉',
          acceptedTranslations: ['estación de tren'],
        },
      ),
      w(
        'ja-gakkou',
        'がっこう',
        'gakkō',
        'escuela',
        'がっこう に 先生 が います。',
        'En la escuela hay profesores.',
        [],
        { emoji: '🏫', acceptedTranslations: ['colegio'] },
      ),
      w(
        'ja-konbini',
        'コンビニ',
        'konbini',
        'tienda de conveniencia',
        'あそこ に コンビニ が あります。',
        'Allá hay una tienda de conveniencia.',
        [],
        { emoji: '🏪', acceptedTranslations: ['minimercado', 'tienda 24 horas'] },
      ),
      w(
        'ja-neko',
        'ねこ',
        'neko',
        'gato',
        'へや に ねこ が います。',
        'En el cuarto hay un gato.',
        [],
        {
          emoji: '🐈',
          acceptedTranslations: ['gata'],
        },
      ),
      w(
        'ja-inu',
        'いぬ',
        'inu',
        'perro',
        '田中 さん の いえ に いぬ が います。',
        'En la casa de Tanaka hay un perro.',
        [],
        { emoji: '🐕', acceptedTranslations: ['perra'] },
      ),
      w(
        'ja-koko',
        'ここ',
        'koko',
        'aquí',
        'ここ に かさ が あります。',
        'Aquí hay un paraguas.',
        [],
        {
          acceptedTranslations: ['acá'],
        },
      ),
      w(
        'ja-soko',
        'そこ',
        'soko',
        'ahí',
        'めがね は そこ に あります。',
        'Los anteojos están ahí.',
        [],
      ),
      w(
        'ja-asoko',
        'あそこ',
        'asoko',
        'allá',
        'えき は あそこ です。',
        'La estación está allá.',
        [],
        {
          acceptedTranslations: ['allí'],
        },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'へや に つくえ が あります',
        objective: 'Decir qué cosas hay en un lugar.',
        intro: {
          explanation:
            'Para decir que hay una cosa en un lugar: lugar + に + cosa + が + あります. へや に つくえ が あります (en el cuarto hay un escritorio). El negativo es ありません. あります es sólo para cosas (y plantas); para personas y animales se usa います, como en la unidad 5.',
          examples: [
            {
              target: 'へや に つくえ と いす が あります。',
              base: 'En el cuarto hay un escritorio y una silla.',
            },
            { target: 'この へや に いす が ありません。', base: 'En este cuarto no hay sillas.' },
          ],
        },
        takeaways: [
          'Puedes decir qué hay en un lugar con に … が あります.',
          'Sabes que あります es para cosas e います, para seres vivos.',
        ],
        exercises: [
          ex.translationChoice(
            'あります',
            'hay, estar (cosas)',
            ['hay, estar (personas y animales)', 'ser (es, soy)', 'hacer'],
            ['ja-arimasu'],
            { id: 'ja.ex.byurj8rlj8hz0m' },
          ),
          ex.imageChoice('🪑', 'いす', ['つくえ', 'へや', 'いえ'], ['ja-isu'], { id: 'ja.ex.fa26gotr9np7o9' }),
          ex.matchPairs(
            [
              ['いえ', 'casa'],
              ['へや', 'cuarto, habitación'],
              ['つくえ', 'escritorio'],
              ['いす', 'silla'],
            ],
            ['ja-ie', 'ja-heya', 'ja-tsukue', 'ja-isu'],
            { id: 'ja.ex.zpsn0zdfp5iwf0' },
          ),
          ex.fillBlank(
            'へや に つくえ が ___。',
            'En el cuarto hay un escritorio.',
            'あります',
            ['います', 'です', 'します'],
            ['ja-arimasu', 'ja-tsukue'],
            { id: 'ja.ex.f7l9hnipnggjrs', explanation: 'Una cosa: あります. Personas y animales: います.' },
          ),
          ex.listenChoice(
            'へや に いす が あります。',
            [
              'へや に いす が ありません。',
              'へや に つくえ が あります。',
              'いえ に いす が あります。',
            ],
            ['ja-heya', 'ja-isu', 'ja-arimasu'],
            { id: 'ja.ex.vz6a5k4kalmyrv' },
          ),
          ex.fillBlank(
            'いえ ___ とけい が あります。',
            'En la casa hay un reloj.',
            'に',
            ['を', 'と', 'の'],
            ['ja-ie', 'ja-p-ni'],
            { id: 'ja.ex.3fag4bhse2mi46', explanation: 'El lugar donde hay algo va con に.' },
          ),
          ex.orderWords(
            'へや に つくえ と いす が あります',
            'En el cuarto hay un escritorio y una silla.',
            ['ja-tsukue', 'ja-isu', 'ja-arimasu'],
            { id: 'ja.ex.l5tynjuj1vwm8o' },
          ),
          ex.translateWrite(
            'En la casa hay un escritorio.',
            'いえ に つくえ が あります。',
            ['ja-ie', 'ja-tsukue', 'ja-arimasu'],
            { id: 'ja.ex.eyuh1lhffvji6q' },
          ),
          ex.shortAnswer(
            'へや に いす が あります か？',
            '¿Hay una silla en el cuarto? (Responde que no.)',
            'いいえ、ありません。',
            ['いいえ、いす は ありません。', 'ありません。'],
            ['ja-arimasu'],
            { id: 'ja.ex.mbxkz45laf5r61' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ねこ が います',
        objective: 'Distinguir あります (cosas) de います (personas y animales).',
        intro: {
          explanation:
            'Para personas y animales se usa います: いえ に いぬ が います (en casa hay un perro). Un gato o un perro está vivo, así que va con います; un libro o una silla, con あります. El negativo de います es いません.',
          examples: [
            { target: 'いえ に ねこ が います。', base: 'En casa hay un gato.' },
            { target: 'がっこう に 先生 が います。', base: 'En la escuela hay profesores.' },
          ],
        },
        takeaways: [
          'Puedes decir que hay una persona o un animal con います.',
          'Eliges entre あります y います según sea una cosa o un ser vivo.',
        ],
        exercises: [
          ex.imageChoice('🐈', 'ねこ', ['いぬ', 'いす', 'いえ'], ['ja-neko'], { id: 'ja.ex.rtpvve8q405wt5' }),
          ex.imageChoice('🐕', 'いぬ', ['ねこ', 'つくえ', 'へや'], ['ja-inu'], { id: 'ja.ex.jjf8hg4ybvgozb' }),
          ex.fillBlank(
            'いえ に ねこ が ___。',
            'En casa hay un gato.',
            'います',
            ['あります', 'です', 'します'],
            ['ja-neko', 'ja-imasu'],
            { id: 'ja.ex.9woej5musghcnh', explanation: 'Un animal está vivo: います.' },
          ),
          ex.fillBlank(
            'がっこう に 先生 が ___。',
            'En la escuela hay profesores.',
            'います',
            ['あります', 'ありません', 'です'],
            ['ja-gakkou', 'ja-imasu'],
            { id: 'ja.ex.amvtxd9zyrqpgs', explanation: 'Las personas van con います.' },
          ),
          ex.listenChoice(
            'いえ に いぬ が います。',
            [
              'いえ に ねこ が います。',
              'いえ に いぬ が いません。',
              'がっこう に いぬ が います。',
            ],
            ['ja-inu', 'ja-ie'],
            { id: 'ja.ex.1pr39bqbsdo7sh' },
          ),
          ex.translationChoice(
            'がっこう',
            'escuela',
            ['estación', 'casa', 'cuarto, habitación'],
            ['ja-gakkou'],
            { id: 'ja.ex.hixx0tthpkk1of' },
          ),
          ex.matchPairs(
            [
              ['ねこ', 'gato'],
              ['いぬ', 'perro'],
              ['がっこう', 'escuela'],
              ['あります', 'hay, estar (cosas)'],
            ],
            ['ja-neko', 'ja-inu', 'ja-gakkou', 'ja-arimasu'],
            { id: 'ja.ex.3jp4rkceuzrbgu' },
          ),
          ex.translateWrite(
            'En mi casa hay un perro.',
            'いえ に いぬ が います。',
            ['ja-inu', 'ja-imasu'],
            {
              id: 'ja.ex.j70dpnwfot3m7p',
              acceptedAnswers: ['わたし の いえ に いぬ が います。'],
            },
          ),
          ex.translateWrite(
            'En el cuarto no hay sillas.',
            'へや に いす が ありません。',
            ['ja-isu', 'ja-arimasu'],
            { id: 'ja.ex.noyo0qrakbu052', acceptedAnswers: ['へや に いす は ありません。'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'うえ、した、なか、となり',
        objective: 'Decir dónde está algo: sobre, debajo, dentro y al lado.',
        intro: {
          explanation:
            'La posición se arma con の: cosa + の + うえ (sobre), した (debajo), なか (dentro) o となり (al lado), y después に: つくえ の うえ に 本 が あります. Para decir dónde está algo que ya conocemos, la cosa va con は: 本 は つくえ の うえ に あります (el libro está sobre el escritorio).',
          examples: [
            {
              target: 'かばん の なか に ペン が あります。',
              base: 'Dentro del bolso hay un bolígrafo.',
            },
            {
              target: 'ねこ は いす の した に います。',
              base: 'El gato está debajo de la silla.',
            },
          ],
        },
        takeaways: [
          'Puedes decir dónde está algo con の うえ, の した, の なか y の となり.',
          'Puedes preguntar dónde está algo con は どこ です か？',
        ],
        exercises: [
          ex.translationChoice(
            'うえ',
            'arriba, sobre',
            ['abajo, debajo', 'dentro', 'al lado'],
            ['ja-ue'],
            { id: 'ja.ex.auam5sq7x76m1s' },
          ),
          ex.matchPairs(
            [
              ['うえ', 'arriba, sobre'],
              ['した', 'abajo, debajo'],
              ['なか', 'dentro'],
              ['となり', 'al lado'],
            ],
            ['ja-ue', 'ja-shita', 'ja-naka', 'ja-tonari'],
            { id: 'ja.ex.q2skp2qknmmish' },
          ),
          ex.fillBlank(
            'かばん の ___ に 本 が あります。',
            'Dentro del bolso hay un libro.',
            'なか',
            ['うえ', 'した', 'となり'],
            ['ja-naka'],
            { id: 'ja.ex.7igtmra8jrs17o', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'ねこ は いす の した に います。',
            [
              'ねこ は いす の うえ に います。',
              'いぬ は いす の した に います。',
              'ねこ は つくえ の した に います。',
            ],
            ['ja-shita', 'ja-neko'],
            { id: 'ja.ex.qvj5v7dp3e8wtz' },
          ),
          question(
            'ja.ex.2kqe00bza2pecj',
            KEITAI,
            '¿Dónde está el celular de Yui?',
            'Debajo de la silla.',
            ['Sobre el escritorio.', 'Dentro del bolso.', 'Sobre la silla.'],
            ['ja-shita', 'ja-isu'],
            'Haruto dice «いす の した に あります».',
          ),
          question(
            'ja.ex.vjp6qk1d83wtm7',
            KEITAI,
            '¿Qué hay al lado del celular?',
            'El gato.',
            ['El perro.', 'Un libro.', 'El escritorio.'],
            ['ja-tonari', 'ja-neko'],
            'Haruto agrega «ねこ の となり です»: el celular está al lado del gato.',
          ),
          ex.fillBlank(
            'けいたい は つくえ の うえ ___ あります。',
            'El celular está sobre el escritorio.',
            'に',
            ['を', 'が', 'と'],
            ['ja-ue', 'ja-p-ni'],
            { id: 'ja.ex.vejltm49uvfda2', explanation: 'El lugar donde está algo va con に.' },
          ),
          ex.orderWords(
            '本 は かばん の なか に あります',
            'El libro está dentro del bolso.',
            ['ja-naka'],
            {
              id: 'ja.ex.90k3cc4a0alfhj',
            },
          ),
          ex.translateWrite(
            'Sobre el escritorio hay un libro.',
            'つくえ の うえ に 本 が あります。',
            ['ja-ue', 'ja-tsukue'],
            { id: 'ja.ex.n0fb41gy30vouz' },
          ),
          ex.translateWrite(
            'El perro está al lado de la silla.',
            'いぬ は いす の となり に います。',
            ['ja-tonari', 'ja-inu'],
            { id: 'ja.ex.tm834ucoumqwvn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'ここ、そこ、あそこ',
        objective: 'Señalar lugares y preguntar dónde está algo en la calle.',
        intro: {
          explanation:
            'ここ es «aquí» (cerca de quien habla), そこ «ahí» (cerca de quien escucha) y あそこ «allá» (lejos de los dos): la misma lógica que これ, それ y あれ. Para preguntar dónde está un lugar: えき は どこ です か？ y se responde あそこ です. Una コンビニ es una tienda de conveniencia: en Japón están en todas partes y abren las 24 horas.',
          examples: [
            { target: 'えき は あそこ です。', base: 'La estación está allá.' },
            { target: 'ここ に かさ が あります。', base: 'Aquí hay un paraguas.' },
          ],
        },
        takeaways: [
          'Puedes señalar lugares con ここ, そこ y あそこ.',
          'Puedes preguntar y decir dónde está la estación o una tienda.',
        ],
        exercises: [
          ex.translationChoice('あそこ', 'allá', ['aquí', 'ahí', 'dónde'], ['ja-asoko'], {
            id: 'ja.ex.ipnrf6ew9zl3ql',
          }),
          ex.matchPairs(
            [
              ['ここ', 'aquí'],
              ['そこ', 'ahí'],
              ['あそこ', 'allá'],
              ['えき', 'estación'],
            ],
            ['ja-koko', 'ja-soko', 'ja-asoko', 'ja-eki'],
            { id: 'ja.ex.wc6rmn8g7do2vh' },
          ),
          ex.imageChoice('🏪', 'コンビニ', ['えき', 'がっこう', 'いえ'], ['ja-konbini'], {
            id: 'ja.ex.nm5cwopk7bywvh',
          }),
          ex.listenChoice(
            'えき は あそこ です。',
            ['えき は ここ です。', 'えき は そこ です。', 'えき は どこ です か？'],
            ['ja-eki', 'ja-asoko'],
            { id: 'ja.ex.hljeasm7rzlt8r' },
          ),
          ex.fillBlank(
            'すみません、えき は ___ です か？',
            'Disculpe, ¿dónde está la estación?',
            'どこ',
            ['ここ', 'そこ', 'あそこ'],
            ['ja-eki'],
            { id: 'ja.ex.ws7uwq81zfw3of', skill: 'vocabulary', explanation: 'Para preguntar dónde: どこ.' },
          ),
          ex.fillBlank(
            '___ に かさ が あります。',
            'Aquí hay un paraguas.',
            'ここ',
            ['そこ', 'あそこ', 'どこ'],
            ['ja-koko'],
            { id: 'ja.ex.gedr5l9hzckzhw', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'そこ に コンビニ が あります。',
            [
              'あそこ に コンビニ が あります。',
              'ここ に コンビニ が あります。',
              'そこ に えき が あります。',
            ],
            ['ja-soko', 'ja-konbini'],
            { id: 'ja.ex.w1zzs7tw5e3l6a' },
          ),
          ex.orderWords(
            'コンビニ は えき の となり です',
            'La tienda de conveniencia está al lado de la estación.',
            ['ja-konbini', 'ja-eki', 'ja-tonari'],
            { id: 'ja.ex.1z1f9rbhlqko4m' },
          ),
          ex.translateWrite(
            'Allá hay una escuela.',
            'あそこ に がっこう が あります。',
            ['ja-asoko', 'ja-gakkou'],
            { id: 'ja.ex.2z2tt43p05s7c5' },
          ),
          ex.shortAnswer(
            'コンビニ は どこ です か？',
            '¿Dónde está la tienda de conveniencia? (Responde que está allá.)',
            'あそこ です。',
            ['あそこ に あります。', 'コンビニ は あそこ です。'],
            ['ja-asoko'],
            { id: 'ja.ex.orf46ds399krxc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'わたし の いえ',
        objective: 'Describir tu casa y tu cuarto.',
        intro: {
          explanation:
            'Para describir tu casa combina todo: dónde está (わたし の いえ は えき の となり です), qué hay en cada lugar (へや に つくえ が あります) y quién vive ahí (いぬ が います). Recuerda: あります para cosas, います para personas y animales.',
          examples: [
            {
              target: 'わたし の いえ は えき の となり です。',
              base: 'Mi casa está al lado de la estación.',
            },
            { target: 'へや に ねこ が います。', base: 'En el cuarto hay un gato.' },
          ],
        },
        takeaways: [
          'Puedes describir tu casa y tu cuarto.',
          'Puedes entender una descripción corta de un lugar.',
        ],
        exercises: [
          question(
            'ja.ex.o5pjg3o2ea1szp',
            IE,
            '¿Dónde está la casa de Kenta?',
            'Al lado de la escuela.',
            ['Al lado de la estación.', 'Dentro de la escuela.', 'Allá, lejos de la escuela.'],
            ['ja-tonari', 'ja-gakkou'],
            'El texto dice «わたし の いえ は がっこう の となり です».',
          ),
          question(
            'ja.ex.c10ibl2xmacv94',
            IE,
            '¿Qué animal hay en la casa de Kenta?',
            'Un perro.',
            ['Un gato.', 'Un perro y un gato.', 'Ninguno.'],
            ['ja-inu', 'ja-imasu'],
            'Escribe «いえ に いぬ が います。ねこ は いません».',
          ),
          ex.listenChoice(
            'つくえ の うえ に 本 と けいたい が あります。',
            [
              'つくえ の した に 本 と けいたい が あります。',
              'いす の うえ に 本 と けいたい が あります。',
              'つくえ の うえ に 本 が あります。',
            ],
            ['ja-ue', 'ja-tsukue'],
            { id: 'ja.ex.2nz8u9qzto9ges' },
          ),
          ex.fillBlank(
            'いえ に ねこ が ___。',
            'En casa no hay gatos.',
            'いません',
            ['ありません', 'います', 'あります'],
            ['ja-neko', 'ja-imasu'],
            { id: 'ja.ex.02lszz29itsdfu', explanation: 'Un animal: います; el negativo es いません.' },
          ),
          ex.translationChoice(
            'となり',
            'al lado',
            ['dentro', 'arriba, sobre', 'allá'],
            ['ja-tonari'],
            { id: 'ja.ex.122nd6o449h45y' },
          ),
          ex.imageChoice('🏫', 'がっこう', ['えき', 'コンビニ', 'いえ'], ['ja-gakkou'], {
            id: 'ja.ex.yd5r84xj7m51q0',
          }),
          ex.orderWords(
            'わたし の へや に いす が あります',
            'En mi cuarto hay una silla.',
            ['ja-heya', 'ja-isu'],
            {
              id: 'ja.ex.6dgaugqqjrcwsh',
            },
          ),
          ex.translateWrite(
            'La estación está al lado de la escuela.',
            'えき は がっこう の となり です。',
            ['ja-eki', 'ja-tonari'],
            { id: 'ja.ex.z632a9ko9oi9xu', acceptedAnswers: ['えき は がっこう の となり に あります。'] },
          ),
          ex.translateWrite(
            '¿Hay un gato en tu casa?',
            'いえ に ねこ が います か？',
            ['ja-neko', 'ja-ie'],
            {
              id: 'ja.ex.63my9m5tnn6ry2',
            },
          ),
        ],
      },
    ],
  },
};
