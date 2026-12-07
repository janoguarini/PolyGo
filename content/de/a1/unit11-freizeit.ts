import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U11 «Tiempo libre» (docs/DE_A1_A2.md): decir qué te gusta hacer con verbo + gern
 * (ich spiele gern Fußball), qué te gusta con mögen + sustantivo (ich mag Musik) y qué sabes o
 * puedes hacer con können + infinitivo al final (ich kann gut schwimmen, wir können zusammen ins
 * Kino gehen). Lesen cambia la vocal: du liest, er liest.
 * Contraste con el español: no hay un «me gusta + verbo»; la persona que disfruta es el sujeto. «Sé
 * nadar» también se dice con können. Verbo en segundo lugar: In der Freizeit reise ich gern.
 * Pronunciación: z como «ts» (tanzen), w como v (schwimmen), sch como «sh».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FREIZEIT = dialogue(
  'de.stim.a1-u11-freizeit',
  'Jonas y Lena hablan de lo que les gusta hacer.',
  [
    ['Jonas', 'Lena, was machst du gern in der Freizeit?'],
    ['Lena', 'Ich lese sehr gern. Und ich mag Musik.'],
    ['Jonas', 'Tanzt du auch gern?'],
    ['Lena', 'Nein, ich tanze nicht gern. Aber ich singe gern!'],
    ['Jonas', 'Ich mag Fußball. Ich spiele oft Fußball.'],
  ],
  DE_A1_RATE,
);

const KINO = dialogue(
  'de.stim.a1-u11-kino',
  'Paul invita a su amiga Sophie a salir.',
  [
    ['Paul', 'Sophie, kannst du heute Abend?'],
    ['Sophie', 'Heute Abend? Nein, ich kann nicht. Ich arbeite.'],
    ['Paul', 'Und morgen? Wir können zusammen ins Kino gehen.'],
    ['Sophie', 'Ja, morgen kann ich. Gern!'],
  ],
  DE_A1_RATE,
);

const BLOG = reading(
  'de.stim.a1-u11-blog',
  'post',
  'Sophie se presenta en un grupo de intercambio de idiomas.',
  [
    'Hallo! Ich heiße Sophie und ich bin zwanzig Jahre alt.',
    'In der Freizeit reise ich sehr gern.',
    'Ich lese auch gern und ich kann gut schwimmen.',
    'Ich mag Musik, aber ich singe nicht gern.',
    'Samstags spielen mein Bruder und ich zusammen Fußball.',
  ],
  { from: 'Sophie' },
);

export const DE_A1_U11: DeUnitDef = {
  names: [],
  support: ['machen', 'hören', 'liest', 'ins', 'können'],
  unit: {
    position: 11,
    title: 'Tiempo libre',
    titleEn: 'Freizeit',
    description:
      'Gern + verbo (ich spiele gern Fußball), ich mag + sustantivo, können (ich kann, du kannst) con el infinitivo al final, du liest. Deportes, música y cine.',
    emoji: '⚽',
    objective:
      'Puedes decir qué te gusta hacer en tu tiempo libre y qué no, qué te gusta, qué sabes hacer, y proponer algo para hacer juntos.',
    grammar: {
      title: 'Gern · ich mag · ich kann + infinitivo',
      explanation:
        'Con verbos, «me gusta» se dice conjugando el verbo y agregando gern: ich spiele gern Fußball (me gusta jugar al fútbol), ich tanze nicht gern. Con sustantivos se usa mögen: ich mag Musik, magst du Fußball? Können (poder, saber hacer algo) es irregular: ich kann, du kannst, er kann, wir können, y el segundo verbo va al final en infinitivo: ich kann gut schwimmen. Sehr refuerza: sehr gern es «me encanta».',
      examples: [
        { target: 'Ich spiele gern Fußball.', base: 'Me gusta jugar al fútbol.' },
        { target: 'Ich mag Musik.', base: 'Me gusta la música.' },
        { target: 'Kannst du schwimmen?', base: '¿Sabes nadar?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U11). Sin revisión nativa: revisar «Kannst du heute Abend?» (coloquial, sin verbo), «Ich mag Musik sehr» frente a «Ich mag Musik sehr gern», y la traducción de gern como «con gusto». «ins Kino» va como fórmula de apoyo; können (wir) y liest también.',
    },
    words: [
      w(
        'de-gern',
        'gern',
        'con gusto',
        'Ich spiele gern Fußball.',
        'Me gusta jugar al fútbol.',
        ['hobbies'],
        { acceptedTexts: ['gerne'], acceptedTranslations: ['de buena gana'] },
      ),
      w(
        'de-spielen',
        'spielen',
        'jugar',
        'Die Kinder spielen zusammen.',
        'Los niños juegan juntos.',
        ['hobbies'],
        { emoji: '🎲', acceptedTranslations: ['tocar (un instrumento)'] },
      ),
      w(
        'de-fussball',
        'der Fußball',
        'el fútbol',
        'Mein Bruder spielt Fußball.',
        'Mi hermano juega al fútbol.',
        ['hobbies', 'sports'],
        { emoji: '⚽', acceptedTexts: ['der Fussball'] },
      ),
      w(
        'de-lesen',
        'lesen',
        'leer',
        'Ich lese gern Bücher.',
        'Me gusta leer libros.',
        ['hobbies'],
        {
          emoji: '📖',
        },
      ),
      w(
        'de-schwimmen',
        'schwimmen',
        'nadar',
        'Ich kann gut schwimmen.',
        'Sé nadar bien.',
        ['hobbies', 'sports'],
        { emoji: '🏊' },
      ),
      w(
        'de-tanzen',
        'tanzen',
        'bailar',
        'Wir tanzen sehr gern.',
        'Nos encanta bailar.',
        ['hobbies'],
        {
          emoji: '💃',
        },
      ),
      w(
        'de-singen',
        'singen',
        'cantar',
        'Meine Schwester singt sehr schön.',
        'Mi hermana canta muy lindo.',
        ['hobbies'],
        { emoji: '🎤' },
      ),
      w(
        'de-musik',
        'die Musik',
        'la música',
        'Ich höre gern Musik.',
        'Me gusta escuchar música.',
        ['hobbies'],
        { emoji: '🎵' },
      ),
      w(
        'de-kino',
        'das Kino',
        'el cine',
        'Gehen wir heute Abend ins Kino?',
        '¿Vamos al cine esta noche?',
        ['hobbies', 'city'],
        { emoji: '🎬' },
      ),
      w(
        'de-reisen',
        'reisen',
        'viajar',
        'Meine Eltern reisen oft.',
        'Mis padres viajan a menudo.',
        ['hobbies'],
        { emoji: '✈️' },
      ),
      w('de-ich-kann', 'ich kann', 'puedo', 'Ich kann gut tanzen.', 'Sé bailar bien.', ['verbs'], {
        acceptedTranslations: ['sé (hacer algo)', 'yo puedo'],
      }),
      w('de-du-kannst', 'du kannst', 'puedes', 'Kannst du schwimmen?', '¿Sabes nadar?', ['verbs'], {
        acceptedTranslations: ['sabes (hacer algo)', 'tú puedes'],
      }),
      w(
        'de-ich-mag',
        'ich mag',
        'me gusta (+ sustantivo)',
        'Ich mag Musik.',
        'Me gusta la música.',
        ['verbs'],
      ),
      w(
        'de-freizeit',
        'die Freizeit',
        'el tiempo libre',
        'Was machst du in der Freizeit?',
        '¿Qué haces en tu tiempo libre?',
        ['hobbies'],
      ),
      w(
        'de-zusammen',
        'zusammen',
        'juntos',
        'Wir spielen zusammen Fußball.',
        'Jugamos juntos al fútbol.',
        ['basics'],
        { acceptedTranslations: ['juntas'] },
      ),
      w('de-sehr', 'sehr', 'muy', 'Das Kino ist sehr schön.', 'El cine es muy lindo.', ['basics'], {
        acceptedTranslations: ['mucho'],
      }),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich spiele gern Fußball',
        objective: 'Decir qué te gusta hacer con gern.',
        intro: {
          explanation:
            'El alemán no tiene un «me gusta + verbo»: se conjuga el verbo y se agrega gern después. Ich spiele gern Fußball es «me gusta jugar al fútbol» (literalmente, «juego con gusto»). Lo contrario es nicht gern. Para preguntar: Was machst du gern? Fíjate que Fußball, como todo sustantivo, va con mayúscula, y va sin artículo después de spielen.',
          examples: [
            { target: 'Ich spiele gern Fußball.', base: 'Me gusta jugar al fútbol.' },
            {
              target: 'Was machst du gern in der Freizeit?',
              base: '¿Qué te gusta hacer en tu tiempo libre?',
            },
          ],
        },
        takeaways: [
          'Dices qué te gusta hacer con el verbo + gern, y qué no con nicht gern.',
          'Preguntas por el tiempo libre con was machst du gern in der Freizeit?',
        ],
        exercises: [
          ex.translationChoice(
            'gern',
            'con gusto',
            ['muy', 'juntos', 'el tiempo libre'],
            ['de-gern'],
            {
              id: 'de.ex.aibam9j0zp0n44',
              explanation: 'Gern va después del verbo: ich spiele gern = me gusta jugar.',
            },
          ),
          ex.translationChoice('spielen', 'jugar', ['leer', 'nadar', 'bailar'], ['de-spielen'], {
            id: 'de.ex.j6b9nknp33ykbf',
          }),
          ex.translationChoice(
            'die Freizeit',
            'el tiempo libre',
            ['el fútbol', 'el trabajo', 'la semana'],
            ['de-freizeit'],
            { id: 'de.ex.0w6jjy7m9486kt' },
          ),
          ex.listenChoice(
            'Ich spiele gern Fußball.',
            [
              'Ich spiele nicht gern Fußball.',
              'Du spielst gern Fußball.',
              'Er spielt gern Fußball.',
            ],
            ['de-gern', 'de-spielen', 'de-fussball'],
            { id: 'de.ex.a2j4wzq3t9gpsm' },
          ),
          ex.fillBlank(
            'Ich spiele ___ Fußball.',
            'Me gusta jugar al fútbol.',
            'gern',
            ['oft', 'nie', 'immer'],
            ['de-gern', 'de-fussball'],
            {
              id: 'de.ex.47txdsg86vlyva',
              explanation: '«Me gusta» con un verbo: el verbo conjugado + gern.',
            },
          ),
          ex.fillBlank(
            'Mein Bruder ___ gern Fußball.',
            'A mi hermano le gusta jugar al fútbol.',
            'spielt',
            ['spiele', 'spielst', 'spielen'],
            ['de-spielen', 'de-gern'],
            { id: 'de.ex.j357t3wvnm2kdw', explanation: 'Con er (mein Bruder): er spielt.' },
          ),
          ex.matchPairs(
            [
              ['gern', 'con gusto'],
              ['spielen', 'jugar'],
              ['der Fußball', 'el fútbol'],
              ['die Freizeit', 'el tiempo libre'],
            ],
            ['de-gern', 'de-spielen', 'de-fussball', 'de-freizeit'],
            { id: 'de.ex.u2ssc15j8d964t' },
          ),
          ex.listenChoice(
            'Was machst du gern in der Freizeit?',
            [
              'Was spielst du gern in der Freizeit?',
              'Was machst du heute in der Freizeit?',
              'Was machst du nicht gern?',
            ],
            ['de-freizeit', 'de-gern'],
            { id: 'de.ex.30qz4qxskjbcd4' },
          ),
          ex.translateWrite(
            'Me gusta jugar al fútbol.',
            'Ich spiele gern Fußball.',
            ['de-gern', 'de-spielen', 'de-fussball'],
            {
              id: 'de.ex.9ibho3wdebavtk',
              acceptedAnswers: [
                'Ich spiele gerne Fußball.',
                'Ich spiele gern Fussball.',
                'Ich spiele gerne Fussball.',
              ],
            },
          ),
          ex.shortAnswer(
            'Spielst du gern Fußball?',
            '¿Te gusta jugar al fútbol? (Responde que no.)',
            'Nein, ich spiele nicht gern Fußball.',
            [
              'Nein, ich spiele nicht gern Fussball.',
              'Nein, ich spiele nicht gerne Fußball.',
              'Nein, nicht gern.',
            ],
            ['de-gern', 'de-spielen'],
            { id: 'de.ex.oemoc42crejy8z' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Lesen, schwimmen, tanzen, singen',
        objective: 'Nombrar actividades de tiempo libre y conjugarlas.',
        intro: {
          explanation:
            'Schwimmen, tanzen y singen son regulares: ich tanze, du tanzt, er tanzt. Lesen cambia la vocal con du y con er / sie: du liest, sie liest. Z suena «ts» (tanzen se dice «tántsen») y w, como una v suave (schwimmen). El plural de Buch es Bücher.',
          examples: [
            { target: 'Ich lese gern Bücher.', base: 'Me gusta leer libros.' },
            { target: 'Liest du gern?', base: '¿Te gusta leer?' },
          ],
        },
        takeaways: [
          'Nombras actividades: lesen, schwimmen, tanzen, singen.',
          'Conjugas lesen con el cambio de vocal: du liest, er liest.',
        ],
        exercises: [
          ex.translationChoice('lesen', 'leer', ['cantar', 'nadar', 'jugar'], ['de-lesen'], {
            id: 'de.ex.f27uj858a5hf97',
          }),
          ex.translationChoice(
            'schwimmen',
            'nadar',
            ['bailar', 'leer', 'viajar'],
            ['de-schwimmen'],
            { id: 'de.ex.t6jgue6mi2h5b4' },
          ),
          ex.matchPairs(
            [
              ['lesen', 'leer'],
              ['schwimmen', 'nadar'],
              ['tanzen', 'bailar'],
              ['singen', 'cantar'],
            ],
            ['de-lesen', 'de-schwimmen', 'de-tanzen', 'de-singen'],
            { id: 'de.ex.wqky7wrob6bmqc' },
          ),
          ex.listenChoice(
            'Liest du gern?',
            ['Lernst du gern?', 'Singst du gern?', 'Tanzt du gern?'],
            ['de-lesen', 'de-gern'],
            { id: 'de.ex.lcpyvjkypju98y' },
          ),
          ex.fillBlank(
            'Anna ___ gern Bücher.',
            'A Anna le gusta leer libros.',
            'liest',
            ['lest', 'lese', 'lesen'],
            ['de-lesen'],
            {
              id: 'de.ex.j9ge531qti662t',
              explanation: 'Lesen cambia la vocal con du y con er / sie: du liest, sie liest.',
            },
          ),
          ex.fillBlank(
            'Wir ___ gern.',
            'Nos gusta bailar.',
            'tanzen',
            ['singen', 'schwimmen', 'lesen'],
            ['de-tanzen'],
            { id: 'de.ex.jv777sk78lmbmm', skill: 'vocabulary' },
          ),
          ex.translationChoice('singen', 'cantar', ['bailar', 'jugar', 'leer'], ['de-singen'], {
            id: 'de.ex.l4z53e8wg5xlyr',
          }),
          ex.listenChoice(
            'Meine Schwester singt gern.',
            [
              'Meine Schwester tanzt gern.',
              'Meine Mutter singt gern.',
              'Meine Schwester singt nicht gern.',
            ],
            ['de-singen'],
            { id: 'de.ex.l24mv9bp0hvzs6' },
          ),
          ex.translateWrite('Me gusta nadar.', 'Ich schwimme gern.', ['de-schwimmen', 'de-gern'], {
            id: 'de.ex.80whjqb9p73ohc',
            acceptedAnswers: ['Ich schwimme gerne.'],
          }),
          ex.shortAnswer(
            'Liest du gern?',
            '¿Te gusta leer? (Responde que sí, que te gusta leer libros.)',
            'Ja, ich lese gern Bücher.',
            [
              'Ja, ich lese gerne Bücher.',
              'Ja, ich lese gern.',
              'Ja, ich lese gerne.',
              'Ja, gern.',
            ],
            ['de-lesen', 'de-gern'],
            { id: 'de.ex.moqz1irp6tq6ge' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich mag Musik',
        objective: 'Decir qué te gusta con mögen y reforzar con sehr.',
        intro: {
          explanation:
            'Con un sustantivo, «me gusta» se dice con mögen: ich mag Musik, magst du Fußball? Al revés que en español, la persona a la que le gusta es el sujeto, y algo en general va sin artículo (me gusta la música → ich mag Musik). Con un verbo se sigue usando gern. Sehr (muy) refuerza: sehr gern es «me encanta». Ins Kino gehen es ir al cine.',
          examples: [
            { target: 'Ich mag Musik.', base: 'Me gusta la música.' },
            { target: 'Ich gehe sehr gern ins Kino.', base: 'Me encanta ir al cine.' },
          ],
        },
        takeaways: [
          'Dices qué te gusta con ich mag + sustantivo.',
          'Refuerzas con sehr: sehr gern, sehr schön.',
        ],
        exercises: [
          ex.translationChoice(
            'ich mag',
            'me gusta (+ sustantivo)',
            ['puedo', 'juego', 'muy'],
            ['de-ich-mag'],
            { id: 'de.ex.5q6ba080kfqslp' },
          ),
          ex.translationChoice(
            'das Kino',
            'el cine',
            ['la música', 'el parque', 'el museo'],
            ['de-kino'],
            { id: 'de.ex.sf45ti6slcdd6i' },
          ),
          ex.translationChoice('sehr', 'muy', ['juntos', 'con gusto', 'también'], ['de-sehr'], {
            id: 'de.ex.zah5srnp9x3cwk',
          }),
          ex.listenChoice(
            'Magst du Musik?',
            ['Machst du Musik?', 'Magst du Fußball?', 'Ich mag Musik.'],
            ['de-ich-mag', 'de-musik'],
            { id: 'de.ex.sod12ygevxs1dv' },
          ),
          ex.fillBlank(
            'Ich ___ Fußball.',
            'Me gusta el fútbol.',
            'mag',
            ['gern', 'bin', 'habe'],
            ['de-ich-mag', 'de-fussball'],
            {
              id: 'de.ex.hk44vanxsatytz',
              explanation: 'Con un sustantivo se usa mögen: ich mag Fußball. Gern va con verbos.',
            },
          ),
          ex.fillBlank(
            'Ich gehe sehr gern ins ___.',
            'Me encanta ir al cine.',
            'Kino',
            ['Musik', 'Park', 'Bahnhof'],
            ['de-kino', 'de-sehr'],
            { id: 'de.ex.m0e3wo0w18qv9z', skill: 'vocabulary' },
          ),
          question(
            'de.ex.jnrrdn82lco2b7',
            FREIZEIT,
            '¿Qué le gusta a Lena?',
            'Leer, la música y cantar.',
            ['Bailar y cantar.', 'El fútbol y la música.', 'Leer y bailar.'],
            ['de-lesen', 'de-ich-mag', 'de-musik', 'de-singen'],
            'Lena dice «Ich lese sehr gern», «ich mag Musik» y «ich singe gern»; no le gusta bailar.',
          ),
          question(
            'de.ex.polobm1du6li6v',
            FREIZEIT,
            '¿Qué hace Jonas a menudo?',
            'Juega al fútbol.',
            ['Va al cine.', 'Baila.', 'Lee libros.'],
            ['de-fussball', 'de-spielen'],
            'Jonas dice «Ich spiele oft Fußball».',
          ),
          ex.translateWrite(
            'Me gusta mucho la música.',
            'Ich mag Musik sehr.',
            ['de-ich-mag', 'de-musik', 'de-sehr'],
            {
              id: 'de.ex.5v8o4ixwxsjbef',
              acceptedAnswers: ['Ich mag Musik sehr gern.', 'Ich höre sehr gern Musik.'],
            },
          ),
          ex.shortAnswer(
            'Gehst du gern ins Kino?',
            '¿Te gusta ir al cine? (Responde que sí, que te encanta.)',
            'Ja, sehr gern.',
            [
              'Ja, ich gehe sehr gern ins Kino.',
              'Ja, ich gehe sehr gerne ins Kino.',
              'Ja, sehr gerne.',
            ],
            ['de-sehr', 'de-kino'],
            { id: 'de.ex.7sffz75ihmsn91' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich kann schwimmen',
        objective: 'Decir qué sabes o puedes hacer y proponer algo para hacer juntos.',
        intro: {
          explanation:
            'Können es poder y también saber hacer algo: ich kann schwimmen es «sé nadar». Es irregular: ich kann, du kannst, er kann, wir können. El segundo verbo va en infinitivo y al final de la frase: Wir können zusammen ins Kino gehen. Para decir que no puedes: ich kann nicht.',
          examples: [
            { target: 'Ich kann gut schwimmen.', base: 'Sé nadar bien.' },
            { target: 'Kannst du tanzen?', base: '¿Sabes bailar?' },
          ],
        },
        takeaways: [
          'Dices qué sabes o puedes hacer con ich kann / du kannst + infinitivo al final.',
          'Propones un plan con wir können zusammen…',
        ],
        exercises: [
          ex.translationChoice(
            'ich kann',
            'puedo',
            ['me gusta', 'juego', 'tengo'],
            ['de-ich-kann'],
            {
              id: 'de.ex.g0mkmutnjd9gxe',
            },
          ),
          ex.matchPairs(
            [
              ['ich kann', 'puedo'],
              ['du kannst', 'puedes'],
              ['ich mag', 'me gusta (+ sustantivo)'],
              ['zusammen', 'juntos'],
            ],
            ['de-ich-kann', 'de-du-kannst', 'de-ich-mag', 'de-zusammen'],
            { id: 'de.ex.0lufmdl2o15n55' },
          ),
          ex.listenChoice(
            'Kannst du schwimmen?',
            ['Kannst du singen?', 'Ich kann schwimmen.', 'Schwimmst du gern?'],
            ['de-du-kannst', 'de-schwimmen'],
            { id: 'de.ex.wf01751tb4t1t0' },
          ),
          ex.fillBlank(
            'Ich kann gut ___.',
            'Sé bailar bien.',
            'tanzen',
            ['tanze', 'tanzt'],
            ['de-ich-kann', 'de-tanzen'],
            {
              id: 'de.ex.myvyhr1pk8qrta',
              explanation: 'Después de können, el segundo verbo va en infinitivo y al final.',
            },
          ),
          ex.fillBlank(
            '___ du heute Abend?',
            '¿Puedes esta noche?',
            'Kannst',
            ['Kann', 'Können'],
            ['de-du-kannst'],
            {
              id: 'de.ex.tjc5moxpmp289y',
              explanation: 'Con du: du kannst. En la pregunta, el verbo va primero.',
            },
          ),
          ex.orderWords(
            'Wir können zusammen ins Kino gehen.',
            'Podemos ir juntos al cine.',
            ['de-zusammen', 'de-kino'],
            { id: 'de.ex.ynevk951s84wtm' },
          ),
          question(
            'de.ex.fyyblxp398h1hz',
            KINO,
            '¿Por qué Sophie no puede esta noche?',
            'Porque trabaja.',
            ['Porque no le gusta el cine.', 'Porque va a nadar.', 'Porque está con su familia.'],
            ['de-ich-kann'],
            'Sophie responde «Nein, ich kann nicht. Ich arbeite».',
          ),
          question(
            'de.ex.5al2pkchxarxma',
            KINO,
            '¿Qué deciden al final?',
            'Ir juntos al cine mañana.',
            ['Ir al cine esta noche.', 'Jugar al fútbol mañana.', 'No verse.'],
            ['de-zusammen', 'de-kino'],
            'Paul propone «Wir können zusammen ins Kino gehen» para mañana y Sophie dice «Ja, morgen kann ich».',
          ),
          ex.translateWrite(
            '¿Sabes nadar?',
            'Kannst du schwimmen?',
            ['de-du-kannst', 'de-schwimmen'],
            { id: 'de.ex.dgp73ort6nbccd' },
          ),
          ex.shortAnswer(
            'Kannst du tanzen?',
            '¿Sabes bailar? (Responde que sí, que bailas bien.)',
            'Ja, ich kann gut tanzen.',
            ['Ja, ich kann tanzen.', 'Ja, ich tanze gut.', 'Ja, gut.'],
            ['de-ich-kann', 'de-tanzen'],
            { id: 'de.ex.ren7tdlmpbj628' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'In der Freizeit reise ich gern',
        objective: 'Contar qué haces en tu tiempo libre, con el verbo en segundo lugar.',
        intro: {
          explanation:
            'Si la frase empieza con otra cosa (In der Freizeit, Samstags, Heute), el verbo sigue en segundo lugar y el sujeto pasa detrás: In der Freizeit reise ich gern. Reisen es viajar: ich reise, du reist, er reist. En Alemania es muy común hacer deporte en un club del barrio (Verein) los fines de semana.',
          examples: [
            {
              target: 'In der Freizeit reise ich sehr gern.',
              base: 'En mi tiempo libre me encanta viajar.',
            },
            {
              target: 'Samstags spielen wir zusammen Fußball.',
              base: 'Los sábados jugamos juntos al fútbol.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué haces en tu tiempo libre: reisen, lesen, schwimmen…',
          'Pones el verbo en segundo lugar aunque la frase empiece con otra cosa.',
        ],
        exercises: [
          question(
            'de.ex.xctt9kl0305ivn',
            BLOG,
            '¿Qué no le gusta hacer a Sophie?',
            'Cantar.',
            ['Leer.', 'Viajar.', 'Nadar.'],
            ['de-singen', 'de-gern'],
            'Sophie escribe «aber ich singe nicht gern».',
          ),
          question(
            'de.ex.ppzjrva2eqwucp',
            BLOG,
            '¿Qué hace Sophie los sábados?',
            'Juega al fútbol con su hermano.',
            ['Va al cine con su hermano.', 'Viaja con su familia.', 'Nada con su hermano.'],
            ['de-spielen', 'de-fussball', 'de-zusammen'],
            'Escribe «Samstags spielen mein Bruder und ich zusammen Fußball».',
          ),
          ex.translationChoice('reisen', 'viajar', ['leer', 'nadar', 'jugar'], ['de-reisen'], {
            id: 'de.ex.un577kyic7zs7q',
          }),
          ex.fillBlank(
            'In der Freizeit ___ ich gern.',
            'En mi tiempo libre me gusta viajar.',
            'reise',
            ['reist', 'reisen'],
            ['de-reisen', 'de-freizeit'],
            {
              id: 'de.ex.x3f3fgeppewzqe',
              explanation:
                'El verbo va en segundo lugar (reise) y el sujeto detrás: In der Freizeit reise ich gern.',
            },
          ),
          ex.orderWords(
            'In der Freizeit reise ich sehr gern.',
            'En mi tiempo libre me encanta viajar.',
            ['de-freizeit', 'de-reisen', 'de-sehr'],
            { id: 'de.ex.gsthduqo31v8bk' },
          ),
          ex.listenChoice(
            'Wir reisen sehr gern zusammen.',
            [
              'Wir reisen nicht gern zusammen.',
              'Wir lesen sehr gern zusammen.',
              'Wir tanzen sehr gern zusammen.',
            ],
            ['de-reisen', 'de-zusammen'],
            { id: 'de.ex.imrc9l5wmfu1kf' },
          ),
          ex.translationChoice(
            'die Musik',
            'la música',
            ['el cine', 'el fútbol', 'el tiempo libre'],
            ['de-musik'],
            { id: 'de.ex.bwi5jstgp8afvy' },
          ),
          ex.listenChoice(
            'Du kannst sehr gut singen!',
            ['Du kannst sehr gut tanzen!', 'Ich kann sehr gut singen!', 'Du singst sehr gern!'],
            ['de-du-kannst', 'de-singen'],
            { id: 'de.ex.oo2ewwye5en2av' },
          ),
          ex.translateWrite(
            'Me gusta leer y me gusta viajar.',
            'Ich lese gern und ich reise gern.',
            ['de-lesen', 'de-reisen', 'de-gern'],
            {
              id: 'de.ex.9akwstklbbpiml',
              acceptedAnswers: [
                'Ich lese gern und reise gern.',
                'Ich lese und reise gern.',
                'Ich lese gerne und ich reise gerne.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was machst du gern in der Freizeit?',
            '¿Qué te gusta hacer en tu tiempo libre? (Responde que te gusta nadar y bailar.)',
            'Ich schwimme gern und ich tanze gern.',
            [
              'Ich schwimme gern und tanze gern.',
              'Ich schwimme und tanze gern.',
              'Ich schwimme gerne und ich tanze gerne.',
              'In der Freizeit schwimme ich gern und ich tanze gern.',
            ],
            ['de-schwimmen', 'de-tanzen', 'de-freizeit'],
            { id: 'de.ex.tv7cgkx9ncdzwq' },
          ),
        ],
      },
    ],
  },
};
