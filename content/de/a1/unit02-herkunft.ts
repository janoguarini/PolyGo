import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U2 «Origen e idiomas» (docs/DE_A1_A2.md): el verbo sein (ich bin, du bist, er ist,
 * sie ist, wir sind, Sie sind), decir de dónde eres (ich komme aus), dónde vives (ich wohne in) y qué
 * idiomas hablas (ich spreche, con du sprichst / er spricht), y la negación con nicht.
 * Pronunciación: w suena como una v (wo, wohne), sch como «sh» (Deutsch, Spanisch), eu como «oi»
 * (Deutsch). Cultura: los países casi siempre van sin artículo; los idiomas, con mayúscula.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CAFE = dialogue(
  'de.stim.a1-u2-cafe',
  'Dos estudiantes se conocen en un café de Berlín.',
  [
    ['Lucía', 'Hallo! Ich bin Lucía. Und du?'],
    ['Tim', 'Ich bin Tim. Woher kommst du?'],
    ['Lucía', 'Ich komme aus Spanien, aus Madrid. Und du?'],
    ['Tim', 'Ich komme aus Deutschland, aus Hamburg.'],
  ],
  DE_A1_RATE,
);

const PROFIL = reading(
  'de.stim.a1-u2-profil',
  'post',
  'Elena se presenta en un foro de estudiantes de alemán.',
  [
    'Hallo! Ich bin Elena.',
    'Ich komme aus Argentinien, aus Córdoba.',
    'Ich wohne in München.',
    'Ich spreche Spanisch und Deutsch.',
    'Ich spreche auch Englisch, aber nicht gut.',
  ],
  { from: 'Elena' },
);

const KURS = dialogue(
  'de.stim.a1-u2-kurs',
  'Primer día de un curso de alemán: la profesora habla con un alumno nuevo.',
  [
    ['Frau Schmidt', 'Guten Tag! Ich bin Frau Schmidt. Wie heißen Sie?'],
    ['Pablo', 'Guten Tag! Ich heiße Pablo.'],
    ['Frau Schmidt', 'Woher kommen Sie, Pablo?'],
    ['Pablo', 'Ich komme aus Spanien, aber ich wohne in Berlin.'],
    ['Frau Schmidt', 'Sprechen Sie Deutsch?'],
    ['Pablo', 'Ja, ich spreche Deutsch.'],
  ],
  DE_A1_RATE,
);

export const DE_A1_U02: DeUnitDef = {
  names: [
    'Berlin',
    'München',
    'Hamburg',
    'Madrid',
    'Sevilla',
    'Córdoba',
    'Elena',
    'Pablo',
    'Lucía',
    'Tim',
  ],
  support: ['sprichst', 'spricht', 'englisch'],
  unit: {
    position: 2,
    title: 'Origen e idiomas',
    titleEn: 'Woher kommst du?',
    description:
      'El verbo sein, ich komme aus, ich wohne in, ich spreche y nicht. Cómo suenan w, sch y eu.',
    emoji: '🌍',
    objective:
      'Puedes decir quién eres, de dónde eres, dónde vives y qué idiomas hablas, y preguntárselo a otra persona con du o con Sie.',
    grammar: {
      title: 'Sein · kommen aus · wohnen in · nicht',
      explanation:
        'Sein (ser y estar) es irregular: ich bin, du bist, er ist, sie ist, wir sind, Sie sind. En alemán el pronombre no se omite: «soy Anna» es Ich bin Anna. Sie con mayúscula es usted; sie con minúscula, ella. Para el origen: ich komme aus + país (aus = de, procedencia); para dónde vives: ich wohne in + ciudad. Sprechen cambia la vocal con du y er / sie: du sprichst, er spricht. Los países casi siempre van sin artículo y los idiomas, con mayúscula: Deutsch, Spanisch. Nicht niega: ich wohne nicht in Berlin.',
      examples: [
        { target: 'Ich bin Pablo. Ich komme aus Spanien.', base: 'Soy Pablo. Soy de España.' },
        { target: 'Wo wohnst du? — Ich wohne in Berlin.', base: '¿Dónde vives? — Vivo en Berlín.' },
        { target: 'Ich spreche Spanisch und Deutsch.', base: 'Hablo español y alemán.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U2). Sin revisión nativa: revisar «Ich spreche auch Englisch, aber nicht gut» en la lectura (se evitó «nicht Englisch» porque lo natural es «kein Englisch», que llega en U5), la posición de nicht en «Ich wohne nicht in Berlin» y si conviene aceptar «Ich bin aus Argentinien» además de «Ich komme aus».',
    },
    words: [
      w('de-ich-bin', 'ich bin', 'soy', 'Ich bin Anna.', 'Soy Anna.', ['verbs', 'introductions'], {
        acceptedTranslations: ['estoy', 'yo soy'],
      }),
      w('de-du-bist', 'du bist', 'eres', 'Bist du Max?', '¿Eres Max?', ['verbs'], {
        acceptedTranslations: ['estás', 'tú eres'],
      }),
      w('de-er-ist', 'er ist', 'él es', 'Er ist Lukas.', 'Él es Lukas.', ['verbs'], {
        acceptedTranslations: ['él está'],
      }),
      w('de-sie-ist', 'sie ist', 'ella es', 'Sie ist Lena.', 'Ella es Lena.', ['verbs'], {
        acceptedTranslations: ['ella está'],
      }),
      w(
        'de-wir-sind',
        'wir sind',
        'somos',
        'Wir sind Anna und Max.',
        'Somos Anna y Max.',
        ['verbs'],
        { acceptedTranslations: ['estamos', 'nosotros somos'] },
      ),
      w(
        'de-sie-sind',
        'Sie sind',
        'usted es',
        'Sind Sie Frau Weber?',
        '¿Es usted la señora Weber?',
        ['verbs', 'courtesy'],
        { acceptedTranslations: ['usted está', 'ustedes son'] },
      ),
      w(
        'de-woher-kommst-du',
        'woher kommst du?',
        '¿de dónde eres?',
        'Hallo, Lena! Woher kommst du?',
        '¡Hola, Lena! ¿De dónde eres?',
        ['origin', 'questions'],
        { acceptedTranslations: ['¿de dónde vienes?'] },
      ),
      w(
        'de-ich-komme-aus',
        'ich komme aus',
        'soy de',
        'Ich komme aus Spanien.',
        'Soy de España.',
        ['origin'],
        { acceptedTranslations: ['vengo de'] },
      ),
      w(
        'de-deutschland',
        'Deutschland',
        'Alemania',
        'Ich wohne in Deutschland.',
        'Vivo en Alemania.',
        ['countries'],
        { emoji: '🇩🇪' },
      ),
      w(
        'de-spanien',
        'Spanien',
        'España',
        'Pablo kommt aus Spanien.',
        'Pablo es de España.',
        ['countries'],
        { emoji: '🇪🇸' },
      ),
      w(
        'de-argentinien',
        'Argentinien',
        'Argentina',
        'Ich komme aus Argentinien.',
        'Soy de Argentina.',
        ['countries'],
        { emoji: '🇦🇷' },
      ),
      w(
        'de-deutsch',
        'Deutsch',
        'alemán (idioma)',
        'Ich spreche Deutsch.',
        'Hablo alemán.',
        ['languages'],
        { acceptedTranslations: ['el alemán'] },
      ),
      w(
        'de-spanisch',
        'Spanisch',
        'español (idioma)',
        'Sprichst du Spanisch?',
        '¿Hablas español?',
        ['languages'],
        { acceptedTranslations: ['el español', 'castellano'] },
      ),
      w(
        'de-ich-spreche',
        'ich spreche',
        'hablo',
        'Ich spreche Spanisch und Deutsch.',
        'Hablo español y alemán.',
        ['languages', 'verbs'],
        { acceptedTranslations: ['yo hablo'] },
      ),
      w(
        'de-wo-wohnst-du',
        'wo wohnst du?',
        '¿dónde vives?',
        'Wo wohnst du, Max?',
        '¿Dónde vives, Max?',
        ['origin', 'questions'],
      ),
      w('de-ich-wohne-in', 'ich wohne in', 'vivo en', 'Ich wohne in Berlin.', 'Vivo en Berlín.', [
        'origin',
      ]),
      w('de-auch', 'auch', 'también', 'Ich spreche auch Deutsch.', 'También hablo alemán.', [
        'basics',
      ]),
      w('de-nicht', 'nicht', 'no (niega)', 'Ich wohne nicht in Berlin.', 'No vivo en Berlín.', [
        'basics',
      ]),
      w(
        'de-aber',
        'aber',
        'pero',
        'Ich komme aus Spanien, aber ich wohne in Deutschland.',
        'Soy de España, pero vivo en Alemania.',
        ['basics'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich bin…, du bist…',
        objective: 'Decir quién eres y quién es otra persona con el verbo sein.',
        intro: {
          explanation:
            'Sein es ser y también estar, y es irregular como en español: ich bin (soy), du bist (eres), er ist (él es), sie ist (ella es). En alemán el pronombre no se omite: «soy Anna» es Ich bin Anna, nunca «Bin Anna». En la pregunta el verbo va primero: Bist du Max? (¿Eres Max?). Ojo: sie con minúscula es ella.',
          examples: [
            { target: 'Ich bin Anna.', base: 'Soy Anna.' },
            { target: 'Er ist Max und sie ist Lena.', base: 'Él es Max y ella es Lena.' },
          ],
        },
        takeaways: [
          'Dices quién eres con ich bin y quién es otra persona con er ist / sie ist.',
          'Preguntas con el verbo primero: Bist du…?',
        ],
        exercises: [
          ex.translationChoice('ich bin', 'soy', ['eres', 'él es', 'me llamo'], ['de-ich-bin'], {
            id: 'de.ex.7edam40ek9l4ck',
          }),
          ex.translationChoice(
            'du bist',
            'eres',
            ['soy', 'ella es', '¿cómo estás?'],
            ['de-du-bist'],
            { id: 'de.ex.7govgt98z0ol3m' },
          ),
          ex.matchPairs(
            [
              ['ich bin', 'soy'],
              ['du bist', 'eres'],
              ['er ist', 'él es'],
              ['sie ist', 'ella es'],
            ],
            ['de-ich-bin', 'de-du-bist', 'de-er-ist', 'de-sie-ist'],
            { id: 'de.ex.mzuj4tv07n7urt' },
          ),
          ex.listenChoice(
            'Er ist Max.',
            ['Ich bin Max.', 'Du bist Max.', 'Sie ist Anna.'],
            ['de-er-ist'],
            { id: 'de.ex.dakfxpza5bvavl' },
          ),
          ex.fillBlank(
            'Ich ___ Lukas.',
            'Soy Lukas.',
            'bin',
            ['bist', 'ist', 'heißt'],
            ['de-ich-bin'],
            { id: 'de.ex.stkaigzwp8u57k', explanation: 'Con ich va bin: ich bin.' },
          ),
          ex.fillBlank(
            '___ du Sophie?',
            '¿Eres Sophie?',
            'Bist',
            ['Bin', 'Ist', 'Gut'],
            ['de-du-bist'],
            {
              id: 'de.ex.gfku32pcsfbvlg',
              explanation: 'Con du va bist. En la pregunta el verbo va primero: Bist du…?',
            },
          ),
          ex.fillBlank(
            '___ ist Lena. Er ist Jonas.',
            'Ella es Lena. Él es Jonas.',
            'Sie',
            ['Er', 'Du', 'Ich'],
            ['de-sie-ist', 'de-er-ist'],
            {
              id: 'de.ex.ha3nsfek7gqbd6',
              explanation: 'Lena es una chica: sie ist. Con ich y du el verbo sería bin y bist.',
            },
          ),
          ex.listenChoice(
            'Bist du Anna?',
            ['Ist sie Anna?', 'Ich bin Anna.', 'Du bist Anna.'],
            ['de-du-bist'],
            { id: 'de.ex.rg04andq7uvms6' },
          ),
          ex.translateWrite('Soy Carlos.', 'Ich bin Carlos.', ['de-ich-bin'], {
            id: 'de.ex.w92055g9uxemu0',
          }),
          ex.shortAnswer(
            'Bist du Max?',
            '¿Eres Max? (Responde que no, que eres Paul.)',
            'Nein, ich bin Paul.',
            ['Nein. Ich bin Paul.', 'Nein, ich heiße Paul.', 'Nein, ich bin Paul!'],
            ['de-ich-bin', 'de-du-bist'],
            { id: 'de.ex.7kwmuf4gwqyabq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Woher kommst du?',
        objective: 'Preguntar y decir de dónde es alguien.',
        intro: {
          explanation:
            'Para preguntar el origen: woher kommst du? a un amigo y woher kommen Sie? de usted. Se responde ich komme aus + país o ciudad: aus es «de» cuando hablas de procedencia. Los países casi siempre van sin artículo: Deutschland (Alemania), Spanien (España), Argentinien (Argentina). Wir sind es somos y Sie sind, usted es: Sie con mayúscula es usted.',
          examples: [
            {
              target: 'Woher kommst du? — Ich komme aus Spanien.',
              base: '¿De dónde eres? — Soy de España.',
            },
            {
              target: 'Wir sind Anna und Max. Wir kommen aus Deutschland.',
              base: 'Somos Anna y Max. Somos de Alemania.',
            },
          ],
        },
        takeaways: [
          'Preguntas woher kommst du? y respondes ich komme aus + país.',
          'Usas wir sind para «somos» y Sie sind para «usted es».',
        ],
        exercises: [
          ex.translationChoice(
            'woher kommst du?',
            '¿de dónde eres?',
            ['¿cómo te llamas?', '¿cómo estás?', '¿eres Max?'],
            ['de-woher-kommst-du'],
            { id: 'de.ex.oh50ih8hpxb5a3' },
          ),
          ex.matchPairs(
            [
              ['Deutschland', 'Alemania'],
              ['Spanien', 'España'],
              ['wir sind', 'somos'],
              ['Sie sind', 'usted es'],
            ],
            ['de-deutschland', 'de-spanien', 'de-wir-sind', 'de-sie-sind'],
            { id: 'de.ex.ooxv8yaphklw7u' },
          ),
          ex.listenChoice(
            'Ich komme aus Argentinien.',
            ['Ich komme aus Spanien.', 'Er kommt aus Argentinien.', 'Kommst du aus Argentinien?'],
            ['de-ich-komme-aus', 'de-argentinien'],
            { id: 'de.ex.v1t90lfefagia6' },
          ),
          ex.fillBlank(
            'Ich komme ___ Spanien.',
            'Soy de España.',
            'aus',
            ['auf', 'und', 'bis'],
            ['de-ich-komme-aus', 'de-spanien'],
            {
              id: 'de.ex.fn3bs17h6egzeg',
              explanation: 'La procedencia se dice con kommen aus: ich komme aus Spanien.',
            },
          ),
          ex.fillBlank(
            'Woher ___ du?',
            '¿De dónde eres?',
            'kommst',
            ['komme', 'kommen', 'heißt'],
            ['de-woher-kommst-du'],
            {
              id: 'de.ex.pgubwghqn8phi4',
              explanation: 'Con du el verbo termina en -st: du kommst (ich komme, wir kommen).',
            },
          ),
          ex.fillBlank(
            'Wir ___ Anna und Max.',
            'Somos Anna y Max.',
            'sind',
            ['bin', 'bist', 'ist'],
            ['de-wir-sind'],
            { id: 'de.ex.gudpg114ipfchp', explanation: 'Con wir (nosotros) va sind: wir sind.' },
          ),
          question(
            'de.ex.pohfbted7xrx7v',
            CAFE,
            '¿De dónde es Lucía?',
            'De España, de Madrid.',
            ['De Alemania.', 'De Argentina.', 'De Hamburgo.'],
            ['de-ich-komme-aus', 'de-spanien'],
            'Lucía dice «Ich komme aus Spanien, aus Madrid».',
          ),
          question(
            'de.ex.jj0simrr9wjcke',
            CAFE,
            '¿De qué ciudad es Tim?',
            'De Hamburgo.',
            ['De Madrid.', 'De Berlín.', 'No lo dice.'],
            ['de-ich-komme-aus', 'de-deutschland'],
            'Tim dice «Ich komme aus Deutschland, aus Hamburg».',
          ),
          ex.translateWrite(
            'Somos Ana y Carlos. Somos de Argentina.',
            'Wir sind Ana und Carlos. Wir kommen aus Argentinien.',
            ['de-wir-sind', 'de-ich-komme-aus', 'de-argentinien'],
            {
              id: 'de.ex.lmrvs8ske9w4ey',
              acceptedAnswers: ['Wir sind Ana und Carlos und wir kommen aus Argentinien.'],
            },
          ),
          ex.shortAnswer(
            'Woher kommst du?',
            '¿De dónde eres? (Responde que eres de Argentina.)',
            'Ich komme aus Argentinien.',
            ['Aus Argentinien.', 'Ich komme aus Argentinien!'],
            ['de-ich-komme-aus', 'de-argentinien'],
            { id: 'de.ex.3ryxrgg78aj88g' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich spreche Deutsch',
        objective: 'Decir qué idiomas hablas y preguntarlo.',
        intro: {
          explanation:
            'Sprechen (hablar) cambia la e por i con du y con er / sie: ich spreche, du sprichst, er spricht. Los idiomas van con mayúscula y sin artículo: ich spreche Deutsch. Deutsch es el idioma y Deutschland, el país (eu suena «oi»: «doich»). Auch (también) va después del verbo: ich spreche auch Spanisch.',
          examples: [
            { target: 'Ich spreche Spanisch und Deutsch.', base: 'Hablo español y alemán.' },
            { target: 'Sprichst du auch Englisch?', base: '¿También hablas inglés?' },
          ],
        },
        takeaways: [
          'Dices qué idiomas hablas con ich spreche + idioma, con mayúscula.',
          'Usas du sprichst y er / sie spricht, y auch para «también».',
        ],
        exercises: [
          ex.translationChoice(
            'ich spreche',
            'hablo',
            ['soy de', 'soy', 'me llamo'],
            ['de-ich-spreche'],
            { id: 'de.ex.h5untyjkp2ebov' },
          ),
          ex.translationChoice('auch', 'también', ['pero', 'gracias', 'sí'], ['de-auch'], {
            id: 'de.ex.ai7b6vmm0qoou2',
          }),
          ex.matchPairs(
            [
              ['Deutsch', 'alemán (idioma)'],
              ['Spanisch', 'español (idioma)'],
              ['Deutschland', 'Alemania'],
              ['Spanien', 'España'],
            ],
            ['de-deutsch', 'de-spanisch', 'de-deutschland', 'de-spanien'],
            {
              id: 'de.ex.lwbni97uhlw9xm',
              explanation: 'Deutsch y Spanisch son los idiomas; Deutschland y Spanien, los países.',
            },
          ),
          ex.listenChoice(
            'Ich spreche Spanisch und Deutsch.',
            [
              'Ich spreche Spanisch und Englisch.',
              'Er spricht Spanisch und Deutsch.',
              'Sprichst du Spanisch und Deutsch?',
            ],
            ['de-ich-spreche', 'de-spanisch', 'de-deutsch'],
            { id: 'de.ex.ny77yyrz7ro449' },
          ),
          ex.fillBlank(
            'Du ___ Deutsch.',
            'Hablas alemán.',
            'sprichst',
            ['spreche', 'spricht', 'sprechen'],
            ['de-ich-spreche', 'de-deutsch'],
            {
              id: 'de.ex.wnq6xslpj6iano',
              explanation: 'Con du, sprechen cambia la e por i: du sprichst.',
            },
          ),
          ex.fillBlank(
            'Lena ___ Spanisch.',
            'Lena habla español.',
            'spricht',
            ['sprichst', 'spreche', 'sprechen'],
            ['de-ich-spreche', 'de-spanisch'],
            {
              id: 'de.ex.75xywha6ag7szj',
              explanation: 'Con er / sie (o un nombre): spricht, sin -s.',
            },
          ),
          ex.fillBlank(
            'Ich spreche Deutsch. Ich spreche ___ Spanisch.',
            'Hablo alemán. También hablo español.',
            'auch',
            ['aus', 'und', 'bitte'],
            ['de-auch'],
            {
              id: 'de.ex.l59vi7y26ncj16',
              skill: 'vocabulary',
              explanation: 'Auch (también) va después del verbo: ich spreche auch Spanisch.',
            },
          ),
          ex.listenChoice(
            'Sprechen Sie Deutsch?',
            ['Sprichst du Deutsch?', 'Sprechen Sie Spanisch?', 'Sie spricht Deutsch.'],
            ['de-ich-spreche', 'de-deutsch', 'de-sie-sind'],
            { id: 'de.ex.pt7xvw29e8ofkn' },
          ),
          ex.translateWrite(
            'Hablo español y alemán.',
            'Ich spreche Spanisch und Deutsch.',
            ['de-ich-spreche', 'de-spanisch', 'de-deutsch'],
            { id: 'de.ex.fr96h9idaog0ha' },
          ),
          ex.shortAnswer(
            'Sprichst du Deutsch?',
            '¿Hablas alemán? (Responde que sí y que también hablas español.)',
            'Ja, ich spreche Deutsch. Ich spreche auch Spanisch.',
            [
              'Ja, ich spreche Deutsch und auch Spanisch.',
              'Ja, ich spreche Deutsch, ich spreche auch Spanisch.',
              'Ja. Ich spreche auch Spanisch.',
              'Ja, ich spreche auch Spanisch.',
            ],
            ['de-ich-spreche', 'de-auch'],
            { id: 'de.ex.vxg1darsrlt52a' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Wo wohnst du?',
        objective: 'Decir dónde vives, negar con nicht y unir dos ideas con aber.',
        intro: {
          explanation:
            'Wo? es ¿dónde? y woher?, ¿de dónde? Para decir dónde vives: ich wohne in + ciudad o país. La w alemana suena como una v: wo se dice «vo». Nicht niega el verbo o lo que sigue: ich wohne nicht in Berlin. A una pregunta se responde nein; dentro de la frase se niega con nicht. Aber (pero) une dos frases.',
          examples: [
            {
              target: 'Wo wohnst du? — Ich wohne in Berlin.',
              base: '¿Dónde vives? — Vivo en Berlín.',
            },
            {
              target: 'Ich komme aus Argentinien, aber ich wohne in München.',
              base: 'Soy de Argentina, pero vivo en Múnich.',
            },
          ],
        },
        takeaways: [
          'Preguntas wo wohnst du? y respondes ich wohne in + ciudad.',
          'Niegas con nicht (nein sólo responde) y unes ideas con aber.',
        ],
        exercises: [
          ex.translationChoice(
            'wo wohnst du?',
            '¿dónde vives?',
            ['¿de dónde eres?', '¿cómo te llamas?', '¿cómo estás?'],
            ['de-wo-wohnst-du'],
            {
              id: 'de.ex.kmkm5kk4e886s6',
              explanation: 'Wo? es ¿dónde?; woher?, ¿de dónde?',
            },
          ),
          ex.translationChoice('aber', 'pero', ['también', 'por favor', 'adiós'], ['de-aber'], {
            id: 'de.ex.9l1qpgdxypspdq',
          }),
          ex.listenChoice(
            'Ich wohne in Hamburg.',
            ['Ich komme aus Hamburg.', 'Er wohnt in Hamburg.', 'Ich wohne nicht in Hamburg.'],
            ['de-ich-wohne-in'],
            { id: 'de.ex.y6loikqim4ezus' },
          ),
          ex.fillBlank(
            'Ich wohne ___ Madrid.',
            'Vivo en Madrid.',
            'in',
            ['aus', 'auf', 'bis'],
            ['de-ich-wohne-in'],
            {
              id: 'de.ex.jiqhuuecmurvws',
              explanation: 'Dónde vives: wohnen in. De dónde eres: kommen aus.',
            },
          ),
          ex.fillBlank(
            'Ich komme aus Spanien, ___ ich wohne in Deutschland.',
            'Soy de España, pero vivo en Alemania.',
            'aber',
            ['auch', 'nicht', 'bitte'],
            ['de-aber'],
            { id: 'de.ex.b10gdq9rxnu69z', skill: 'vocabulary', explanation: 'Aber es pero.' },
          ),
          ex.fillBlank(
            'Ich wohne ___ in Berlin. Ich wohne in München.',
            'No vivo en Berlín. Vivo en Múnich.',
            'nicht',
            ['nein', 'auch', 'aber'],
            ['de-nicht'],
            {
              id: 'de.ex.qhqbzjisv40hz0',
              explanation: 'Nein responde a una pregunta; dentro de la frase se niega con nicht.',
            },
          ),
          ex.listenChoice(
            'Wo wohnst du?',
            ['Woher kommst du?', 'Wie heißt du?', 'Wo wohnen Sie?'],
            ['de-wo-wohnst-du'],
            { id: 'de.ex.yryh8eddgptrst' },
          ),
          ex.orderWords(
            'Ich wohne nicht in Spanien.',
            'No vivo en España.',
            ['de-nicht', 'de-ich-wohne-in', 'de-spanien'],
            { id: 'de.ex.jw067dou34k6jm' },
          ),
          ex.translateWrite(
            'Vivo en Berlín, pero soy de Argentina.',
            'Ich wohne in Berlin, aber ich komme aus Argentinien.',
            ['de-ich-wohne-in', 'de-aber', 'de-argentinien'],
            {
              id: 'de.ex.0ujbnldtm3bjy9',
              acceptedAnswers: ['Ich wohne in Berlin, aber ich bin aus Argentinien.'],
            },
          ),
          ex.shortAnswer(
            'Wohnst du in Madrid?',
            '¿Vives en Madrid? (Responde que no, que vives en Sevilla.)',
            'Nein, ich wohne in Sevilla.',
            [
              'Nein. Ich wohne in Sevilla.',
              'Nein, ich wohne nicht in Madrid. Ich wohne in Sevilla.',
              'Nein, ich wohne nicht in Madrid, ich wohne in Sevilla.',
            ],
            ['de-ich-wohne-in', 'de-nicht'],
            { id: 'de.ex.vxf88g6iy27box' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '¿De dónde eres y qué hablas?',
        objective: 'Presentarte con origen, ciudad e idiomas, con du o con Sie.',
        intro: {
          explanation:
            'Ya puedes presentarte completo: nombre (ich bin / ich heiße), origen (ich komme aus), ciudad (ich wohne in) e idiomas (ich spreche). Con un desconocido, el verbo va con Sie: Woher kommen Sie? Wo wohnen Sie? Sprechen Sie Deutsch? Con Sie el verbo es igual que con wir: wir kommen, Sie kommen.',
          examples: [
            { target: 'Woher kommen Sie, Frau Weber?', base: '¿De dónde es usted, señora Weber?' },
            {
              target: 'Ich bin Elena. Ich wohne in München.',
              base: 'Soy Elena. Vivo en Múnich.',
            },
          ],
        },
        takeaways: [
          'Te presentas con nombre, origen, ciudad e idiomas.',
          'Haces las mismas preguntas con du (kommst, wohnst) o con Sie (kommen, wohnen).',
        ],
        exercises: [
          question(
            'de.ex.7ohb2y78v6ncpi',
            PROFIL,
            '¿Dónde vive Elena?',
            'En Múnich.',
            ['En Córdoba.', 'En Berlín.', 'En Argentina.'],
            ['de-ich-wohne-in'],
            'Escribe «Ich wohne in München». Córdoba es su ciudad de origen.',
          ),
          question(
            'de.ex.qnssei3537rqo3',
            PROFIL,
            '¿Qué dice Elena del inglés?',
            'Que lo habla, pero no bien.',
            ['Que no lo habla.', 'Que lo habla muy bien.', 'No dice nada del inglés.'],
            ['de-auch', 'de-aber', 'de-nicht'],
            'Escribe «Ich spreche auch Englisch, aber nicht gut»: también, pero no bien.',
          ),
          ex.listenChoice(
            'Woher kommen Sie?',
            ['Wo wohnen Sie?', 'Woher kommst du?', 'Wie heißen Sie?'],
            ['de-woher-kommst-du', 'de-sie-sind'],
            { id: 'de.ex.a687zmgel5kz53' },
          ),
          question(
            'de.ex.wunz0hh5curw17',
            KURS,
            '¿De dónde es Pablo y dónde vive?',
            'Es de España y vive en Berlín.',
            [
              'Es de Alemania y vive en Madrid.',
              'Es de Argentina y vive en Berlín.',
              'Es de Berlín.',
            ],
            ['de-ich-komme-aus', 'de-ich-wohne-in'],
            'Pablo dice «Ich komme aus Spanien, aber ich wohne in Berlin».',
          ),
          question(
            'de.ex.j7kzmlgsjre43t',
            KURS,
            '¿Cómo se tratan Pablo y la señora Schmidt?',
            'De usted (Sie).',
            ['De tú (du).', 'Ella usa du y él, Sie.', 'No se saludan.'],
            ['de-sie-sind'],
            'Ella pregunta «Woher kommen Sie?» y «Sprechen Sie Deutsch?»: es el registro formal.',
          ),
          ex.fillBlank(
            '___ Sie Frau Müller?',
            '¿Es usted la señora Müller?',
            'Sind',
            ['Bist', 'Bin', 'Ist'],
            ['de-sie-sind'],
            {
              id: 'de.ex.4jyu9i7n8ixlo2',
              explanation: 'Con Sie (usted) va sind, igual que con wir.',
            },
          ),
          ex.translationChoice(
            'Spanisch',
            'español (idioma)',
            ['España', 'alemán (idioma)', 'Argentina'],
            ['de-spanisch'],
            { id: 'de.ex.bcqpcp7ah0gvhz' },
          ),
          ex.orderWords(
            'Wir sprechen auch Deutsch.',
            'También hablamos alemán.',
            ['de-auch', 'de-ich-spreche', 'de-deutsch'],
            { id: 'de.ex.euz821wjj8gcmb' },
          ),
          ex.translateWrite(
            'Soy Carlos. Soy de Argentina y vivo en Madrid.',
            'Ich bin Carlos. Ich komme aus Argentinien und ich wohne in Madrid.',
            ['de-ich-bin', 'de-ich-komme-aus', 'de-ich-wohne-in'],
            {
              id: 'de.ex.tr36b9dfgkvugu',
              acceptedAnswers: [
                'Ich bin Carlos. Ich komme aus Argentinien und wohne in Madrid.',
                'Ich heiße Carlos. Ich komme aus Argentinien und wohne in Madrid.',
                'Ich bin Carlos. Ich komme aus Argentinien. Ich wohne in Madrid.',
              ],
            },
          ),
          ex.shortAnswer(
            'Woher kommen Sie? Wo wohnen Sie?',
            '¿De dónde es usted? ¿Dónde vive? (Responde que eres de España y vives en Alemania.)',
            'Ich komme aus Spanien und ich wohne in Deutschland.',
            [
              'Ich komme aus Spanien und wohne in Deutschland.',
              'Ich komme aus Spanien. Ich wohne in Deutschland.',
              'Ich komme aus Spanien, aber ich wohne in Deutschland.',
            ],
            ['de-ich-komme-aus', 'de-ich-wohne-in', 'de-spanien', 'de-deutschland'],
            { id: 'de.ex.at1v0xic0hkxc5' },
          ),
        ],
      },
    ],
  },
};
