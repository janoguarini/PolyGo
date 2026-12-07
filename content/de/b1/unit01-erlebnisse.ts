import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U1 «Experiencias de vida» (docs/DE_B1.md §3): contar experiencias con schon einmal,
 * noch nie, mehrmals y zum ersten Mal, y el Präteritum de los verbos fuertes más frecuentes (ging,
 * kam, sah, fand, blieb) en el relato escrito, frente al Perfekt de la conversación (ich bin
 * gegangen, ich habe erlebt, ich habe kennengelernt). Sich erinnern an + acusativo.
 * Diferencia con el español: el español usa el pretérito («fui») tanto al hablar como al escribir;
 * el alemán separa por registro: en un blog o un cuento, ging; en una charla, ich bin gegangen.
 * Por eso los diálogos de la unidad van en Perfekt y las lecturas (blog, relato), en Präteritum.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const BLOG = reading(
  'de.stim.b1-u1-blog',
  'post',
  'Nora escribe en su blog sobre su primer año en Hamburgo.',
  [
    'Vor zwei Jahren kam ich zum ersten Mal nach Hamburg, für ein Praktikum.',
    'Ich fand schnell eine kleine Wohnung, aber sie war sehr teuer.',
    'In der ersten Woche war ich oft allein.',
    'Dann lernte ich im Büro meine Kollegin Mia kennen.',
    'Mit ihr ging ich jeden Samstag ins Kino oder an den Strand.',
    'Das Praktikum war nur für sechs Monate, aber ich blieb.',
    'Heute wohne ich immer noch in Hamburg.',
  ],
  { title: 'Mein erstes Jahr in Hamburg', from: 'Nora' },
);

const SPRACHE = dialogue(
  'de.stim.b1-u1-sprache',
  'Ben y Jana conversan en un café de Leipzig sobre aprender idiomas en el extranjero.',
  [
    ['Ben', 'Jana, hast du schon einmal im Ausland eine Fremdsprache gelernt?'],
    ['Jana', 'Ja, mehrmals! Ich war in Spanien und in Italien. Und du?'],
    ['Ben', 'Ich noch nie. Ich habe ein bisschen Angst.'],
    ['Jana', 'Keine Angst! Zuerst verstehst du nichts, aber nach zwei Wochen geht es besser.'],
    ['Ben', 'Erinnerst du dich an deinen ersten Tag in Spanien?'],
    [
      'Jana',
      'Ja, sehr gut! Ich habe im Restaurant einen Tee bestellt, aber der Kellner hat mir ein Bier gebracht.',
    ],
    ['Ben', 'Das ist lustig! Vielleicht mache ich nächsten Sommer einen Kurs in Wien.'],
  ],
  DE_B1_RATE,
);

const BERG = reading(
  'de.stim.b1-u1-berg',
  'post',
  'Paul cuenta en un foro de viajes una excursión a la montaña.',
  [
    'Letzten Sommer ging ich mit meinem Bruder in die Berge, in der Schweiz.',
    'Am ersten Tag regnete es, deshalb blieben wir im Hotel.',
    'Am zweiten Tag war das Wetter super, und wir gingen schon um fünf Uhr morgens zum Berg.',
    'Ich hatte ein bisschen Angst, aber ich war mutig.',
    'Um zehn Uhr waren wir oben und sahen die Sonne über den Bergen.',
    'Das war ein unvergessliches Erlebnis!',
  ],
  { title: 'Ein unvergessliches Erlebnis', from: 'Paul' },
);

const PODCAST = dialogue(
  'de.stim.b1-u1-podcast',
  'En un pódcast de viajes, Lea entrevista a David, un viajero de Dresde.',
  [
    ['Lea', 'Hallo David! Du bist viel gereist. Was war dein schönstes Erlebnis?'],
    ['David', 'Das war in Japan. Vor drei Jahren war ich zum ersten Mal dort.'],
    ['Lea', 'Und was hast du dort erlebt?'],
    [
      'David',
      'Ich habe jeden Tag etwas Neues gesehen. Deshalb bin ich drei Monate geblieben und nicht nur zwei Wochen.',
    ],
    ['Lea', 'Hast du dort auch eine Fremdsprache gelernt?'],
    ['David', 'Ja, ein bisschen Japanisch. Und ich habe dort meine Frau kennengelernt!'],
    ['Lea', 'Unvergesslich! Gibt es etwas, was du noch nie gemacht hast?'],
    ['David', 'Ich war noch nie in Argentinien. Das ist mein Traum!'],
  ],
  DE_B1_RATE,
);

export const DE_B1_U01: DeUnitDef = {
  names: [
    'Nora',
    'Ben',
    'Jana',
    'David',
    'Lea',
    'Japan',
    'Italien',
    'Schweiz',
    'Leipzig',
    'Dresden',
  ],
  support: [
    'allein',
    'kennen',
    'gelernt',
    'gereist',
    'schönste',
    'japanisch',
    'verstehen',
    'gebracht',
    'kurs',
    'oben',
    'nächste',
    'schnell',
    'erleben',
  ],
  unit: {
    position: 1,
    title: 'Experiencias de vida',
    titleEn: 'Erlebnisse',
    description:
      'Cuenta tus experiencias con schon einmal, noch nie, mehrmals y zum ersten Mal, escribe un relato con el Präteritum (ging, kam, sah, fand, blieb) y habla de lo que viviste y de quién conociste.',
    emoji: '🌍',
    objective:
      'Puedes contar experiencias de tu vida, preguntar si alguien hizo algo alguna vez y escribir un relato corto en pasado.',
    grammar: {
      title: 'Präteritum: ging, kam, sah, fand, blieb · schon einmal / noch nie',
      explanation:
        'Al hablar, el alemán cuenta el pasado con el Perfekt (ich bin gegangen, ich habe gesehen); al escribir un relato (un blog, un cuento, un correo largo), usa el Präteritum: ich ging (fui), ich kam (vine), ich sah (vi), ich fand (encontré), ich blieb (me quedé). Los verbos fuertes cambian la vocal y no llevan -te; ich y er/sie tienen la misma forma (ich ging, er ging) y en plural se agrega -en (wir gingen). Los verbos regulares agregan -te: ich machte, ich wohnte. Para preguntar por experiencias: schon einmal (alguna vez); para responder: noch nie (nunca), mehrmals (varias veces), zum ersten Mal (por primera vez).',
      examples: [
        {
          target: 'Letztes Jahr ging ich zum ersten Mal ins Ausland.',
          base: 'El año pasado fui por primera vez al extranjero.',
        },
        {
          target: 'Warst du schon einmal in Wien? — Nein, noch nie.',
          base: '¿Alguna vez estuviste en Viena? — No, nunca.',
        },
        {
          target: 'Am Abend sah ich das Meer und blieb lange am Strand.',
          base: 'Por la tarde vi el mar y me quedé mucho tiempo en la playa.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U1). Sin revisión nativa: revisar que los diálogos (habla) vayan en Perfekt y las lecturas (escritura) en Präteritum, si «Ich noch nie.» suena natural como respuesta corta, «das Erlebnis» traducido como «la vivencia» (con «la experiencia» aceptada, que ya es die Erfahrung en A2), «ging» como «fui (ir)» para separarlo de «war» y si «Wie fandst du den Film?» (Präteritum en una pregunta oral) conviene cambiarlo por «Wie hat dir der Film gefallen?».',
    },
    words: [
      w(
        'de-erlebnis',
        'das Erlebnis',
        'la vivencia',
        'Die Reise nach Japan war ein schönes Erlebnis.',
        'El viaje a Japón fue una linda vivencia.',
        ['experiences'],
        { acceptedTranslations: ['la experiencia'], emoji: '🎒' },
      ),
      w(
        'de-schon-einmal',
        'schon einmal',
        'alguna vez',
        'Warst du schon einmal in Wien?',
        '¿Alguna vez estuviste en Viena?',
        ['experiences'],
        { acceptedTranslations: ['ya una vez'] },
      ),
      w(
        'de-noch-nie',
        'noch nie',
        'nunca',
        'Ich war noch nie in Japan.',
        'Nunca estuve en Japón.',
        ['experiences'],
        { acceptedTranslations: ['todavía no, nunca'] },
      ),
      w(
        'de-zum-ersten-mal',
        'zum ersten Mal',
        'por primera vez',
        'Letztes Jahr war ich zum ersten Mal im Ausland.',
        'El año pasado estuve por primera vez en el extranjero.',
        ['experiences'],
      ),
      w(
        'de-mehrmals',
        'mehrmals',
        'varias veces',
        'Ich war schon mehrmals in Berlin.',
        'Ya estuve varias veces en Berlín.',
        ['experiences'],
      ),
      w(
        'de-ging',
        'ging',
        'fui (ir)',
        'Am Abend ging ich ins Kino.',
        'Por la tarde fui al cine.',
        ['past'],
        { acceptedTranslations: ['fue', 'iba'] },
      ),
      w(
        'de-kam',
        'kam',
        'vine',
        'Vor zwei Jahren kam ich nach Hamburg.',
        'Hace dos años vine a Hamburgo.',
        ['past'],
        { acceptedTranslations: ['vino', 'llegué'] },
      ),
      w(
        'de-sah',
        'sah',
        'vi',
        'Im Urlaub sah ich zum ersten Mal das Meer.',
        'En las vacaciones vi el mar por primera vez.',
        ['past'],
        { acceptedTranslations: ['vio', 'veía'] },
      ),
      w(
        'de-fand',
        'fand',
        'encontré',
        'Ich fand den Film sehr lustig.',
        'La película me pareció muy divertida.',
        ['past'],
        { acceptedTranslations: ['me pareció', 'encontró'] },
      ),
      w(
        'de-blieb',
        'blieb',
        'me quedé',
        'Ich blieb zwei Wochen in Wien.',
        'Me quedé dos semanas en Viena.',
        ['past'],
        { acceptedTranslations: ['se quedó'] },
      ),
      w(
        'de-erlebt',
        'erlebt',
        'vivido',
        'Im Urlaub habe ich viel erlebt.',
        'En las vacaciones viví muchas cosas.',
        ['experiences'],
        { acceptedTranslations: ['experimentado'] },
      ),
      w(
        'de-kennengelernt',
        'kennengelernt',
        'conocido',
        'Ich habe meine Frau in Köln kennengelernt.',
        'Conocí a mi esposa en Colonia.',
        ['experiences'],
      ),
      w(
        'de-unvergesslich',
        'unvergesslich',
        'inolvidable',
        'Das war ein unvergesslicher Tag.',
        'Fue un día inolvidable.',
        ['experiences'],
        { emoji: '✨' },
      ),
      w(
        'de-traum',
        'der Traum',
        'el sueño',
        'Mein Traum ist eine Reise nach Japan.',
        'Mi sueño es un viaje a Japón.',
        ['experiences'],
        { emoji: '💭' },
      ),
      w(
        'de-sich-erinnern',
        'sich erinnern',
        'acordarse',
        'Ich erinnere mich gut an meinen ersten Tag in der Schule.',
        'Me acuerdo bien de mi primer día en la escuela.',
        ['experiences'],
        { acceptedTranslations: ['recordar'] },
      ),
      w(
        'de-mutig',
        'mutig',
        'valiente',
        'Ich hatte Angst, aber ich war mutig.',
        'Tenía miedo, pero fui valiente.',
        ['experiences'],
        { emoji: '🦁' },
      ),
      w(
        'de-fremdsprache',
        'die Fremdsprache',
        'el idioma extranjero',
        'Ich spreche zwei Fremdsprachen: Englisch und Deutsch.',
        'Hablo dos idiomas extranjeros: inglés y alemán.',
        ['experiences'],
        { acceptedTranslations: ['la lengua extranjera'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Schon einmal? Noch nie!',
        objective: 'Preguntar y responder si alguna vez hiciste algo.',
        intro: {
          explanation:
            'Para preguntar por una experiencia: schon einmal (alguna vez): Warst du schon einmal in Wien? Para responder: ja, mehrmals (sí, varias veces), noch nie (nunca, todavía nunca) o zum ersten Mal (por primera vez). Al hablar se usa el Perfekt o war / hatte: ich war noch nie in Japan. Das Erlebnis es algo concreto que viviste (una vivencia); die Erfahrung, la experiencia que ganas con el tiempo.',
          examples: [
            { target: 'Warst du schon einmal in Wien?', base: '¿Alguna vez estuviste en Viena?' },
            { target: 'Nein, ich war noch nie in Wien.', base: 'No, nunca estuve en Viena.' },
          ],
        },
        takeaways: [
          'Preguntas por experiencias con schon einmal.',
          'Respondes con mehrmals, noch nie o zum ersten Mal.',
        ],
        exercises: [
          ex.translationChoice(
            'schon einmal',
            'alguna vez',
            ['nunca', 'varias veces', 'por primera vez'],
            ['de-schon-einmal'],
            { id: 'de.ex.7k4l9jcm85ecm6' },
          ),
          ex.translationChoice(
            'noch nie',
            'nunca',
            ['alguna vez', 'varias veces', 'todavía'],
            ['de-noch-nie'],
            { id: 'de.ex.qclmyxb3op7hc4' },
          ),
          ex.matchPairs(
            [
              ['schon einmal', 'alguna vez'],
              ['noch nie', 'nunca'],
              ['mehrmals', 'varias veces'],
              ['zum ersten Mal', 'por primera vez'],
            ],
            ['de-schon-einmal', 'de-noch-nie', 'de-mehrmals', 'de-zum-ersten-mal'],
            { id: 'de.ex.ln4hjqmks2yu4q' },
          ),
          ex.listenChoice(
            'Ich war noch nie in Wien.',
            [
              'Ich war schon einmal in Wien.',
              'Ich war mehrmals in Wien.',
              'Ich war noch nie in Berlin.',
            ],
            ['de-noch-nie'],
            { id: 'de.ex.xghq5t3cn3rezr' },
          ),
          ex.fillBlank(
            'Ich war ___ in Japan, aber ich möchte gern einmal dort Urlaub machen.',
            'Nunca estuve en Japón, pero me gustaría ir de vacaciones allí alguna vez.',
            'noch nie',
            ['mehrmals', 'schon einmal', 'zum ersten Mal'],
            ['de-noch-nie'],
            { id: 'de.ex.a3meqd89pdkmed', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Mit 20 Jahren war ich ___ im Ausland.',
            'A los 20 años estuve en el extranjero por primera vez.',
            'zum ersten Mal',
            ['schon einmal', 'noch nie', 'mehrmals'],
            ['de-zum-ersten-mal'],
            { id: 'de.ex.25giddfhwa769q', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'das Erlebnis',
            'la vivencia',
            ['el sueño', 'el viaje', 'el idioma extranjero'],
            ['de-erlebnis'],
            {
              id: 'de.ex.3zfkmtm1o2nlcg',
              explanation:
                'Das Erlebnis es algo que viviste (un hecho concreto); die Erfahrung, la experiencia que ganas.',
            },
          ),
          ex.orderWords(
            'Ich war schon einmal in der Schweiz.',
            'Ya estuve una vez en Suiza.',
            ['de-schon-einmal'],
            { id: 'de.ex.jy30il2gzo7rye' },
          ),
          ex.translateWrite(
            'Nunca estuve en Viena.',
            'Ich war noch nie in Wien.',
            ['de-noch-nie'],
            {
              id: 'de.ex.4c7y3v8mwelzj8',
              acceptedAnswers: ['Ich bin noch nie in Wien gewesen.', 'Noch nie war ich in Wien.'],
            },
          ),
          ex.shortAnswer(
            'Warst du schon einmal in Berlin?',
            '¿Alguna vez estuviste en Berlín? (Responde que sí, varias veces.)',
            'Ja, mehrmals.',
            [
              'Ja, mehrmals!',
              'Ja, ich war mehrmals in Berlin.',
              'Ja, ich war schon mehrmals in Berlin.',
              'Ja, ich war schon mehrmals dort.',
            ],
            ['de-mehrmals', 'de-schon-einmal'],
            { id: 'de.ex.ujguy2uwppqjkf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ging, kam, blieb',
        objective:
          'Contar en un relato escrito adónde fuiste, cuándo llegaste y cuánto te quedaste.',
        intro: {
          explanation:
            'Al escribir un relato, el alemán usa el Präteritum. Los verbos fuertes cambian la vocal y no llevan terminación con ich ni con er/sie: gehen → ich ging (fui), kommen → ich kam (vine), bleiben → ich blieb (me quedé). Con wir, sie y Sie se agrega -en: wir gingen, sie kamen. Al hablar, lo normal sigue siendo el Perfekt: ich bin gegangen, ich bin geblieben.',
          examples: [
            { target: 'Gestern ging ich ins Kino.', base: 'Ayer fui al cine.' },
            {
              target: 'Am Abend kam mein Bruder und blieb bis Mitternacht.',
              base: 'Por la noche vino mi hermano y se quedó hasta medianoche.',
            },
          ],
        },
        takeaways: [
          'Escribes en pasado con ging, kam y blieb.',
          'Con wir y sie agregas -en: gingen, kamen, blieben.',
        ],
        exercises: [
          ex.translationChoice('ging', 'fui (ir)', ['vine', 'me quedé', 'vi'], ['de-ging'], {
            id: 'de.ex.w5okytqe2w32p0',
            explanation: 'Ging es el Präteritum de gehen (ir): ich ging = fui.',
          }),
          ex.translationChoice('kam', 'vine', ['fui (ir)', 'me quedé', 'vi'], ['de-kam'], {
            id: 'de.ex.1naoyzj9kkrade',
          }),
          ex.translationChoice(
            'blieb',
            'me quedé',
            ['vine', 'fui (ir)', 'encontré'],
            ['de-blieb'],
            {
              id: 'de.ex.rl71kbs3v3poub',
            },
          ),
          ex.listenChoice(
            'Am Abend kam mein Bruder.',
            [
              'Am Abend ging mein Bruder.',
              'Am Abend blieb mein Bruder.',
              'Am Morgen kam mein Bruder.',
            ],
            ['de-kam'],
            { id: 'de.ex.e6asxwsg91tkix' },
          ),
          ex.fillBlank(
            'Gestern ___ ich ins Kino.',
            'Ayer fui al cine.',
            'ging',
            ['gehe', 'gingen', 'kam'],
            ['de-ging'],
            {
              id: 'de.ex.7ugyqqozf0vfar',
              explanation: 'Con ich, el Präteritum fuerte no lleva terminación: ich ging.',
            },
          ),
          ex.fillBlank(
            'Wir ___ zwei Wochen in Wien.',
            'Nos quedamos dos semanas en Viena.',
            'blieben',
            ['blieb', 'bleiben', 'kamen'],
            ['de-blieb'],
            { id: 'de.ex.poqcq1wiqql7fi', explanation: 'Con wir se agrega -en: wir blieben.' },
          ),
          ex.matchPairs(
            [
              ['ich ging', 'fui (ir)'],
              ['ich kam', 'vine'],
              ['ich blieb', 'me quedé'],
              ['ich war', 'estuve'],
            ],
            ['de-ging', 'de-kam', 'de-blieb'],
            { id: 'de.ex.2k0s5qlqjgtxm0' },
          ),
          ex.orderWords(
            'Nach dem Essen ging ich nach Hause.',
            'Después de comer me fui a casa.',
            ['de-ging'],
            { id: 'de.ex.gclv1n3pgh8wfg' },
          ),
          ex.translateWrite(
            'Ayer vino mi hermana y se quedó hasta las diez.',
            'Gestern kam meine Schwester und blieb bis zehn Uhr.',
            ['de-kam', 'de-blieb'],
            {
              id: 'de.ex.yqh6gc629ar4ii',
              acceptedAnswers: [
                'Gestern kam meine Schwester und blieb bis zehn.',
                'Gestern kam meine Schwester und sie blieb bis zehn Uhr.',
                'Meine Schwester kam gestern und blieb bis zehn Uhr.',
                'Gestern ist meine Schwester gekommen und bis zehn Uhr geblieben.',
              ],
            },
          ),
          ex.translateWrite(
            'Fuimos al restaurante y nos quedamos tres horas.',
            'Wir gingen ins Restaurant und blieben drei Stunden.',
            ['de-ging', 'de-blieb'],
            {
              id: 'de.ex.zy09bgz583zd2y',
              acceptedAnswers: [
                'Wir gingen in das Restaurant und blieben drei Stunden.',
                'Wir gingen ins Restaurant und blieben dort drei Stunden.',
                'Wir sind ins Restaurant gegangen und drei Stunden geblieben.',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Sah, fand: un relato',
        objective: 'Leer y escribir un relato corto con sah, fand y los verbos en -te.',
        intro: {
          explanation:
            'Más verbos fuertes del relato: sehen → ich sah (vi), finden → ich fand (encontré). Fand también sirve para opinar en pasado: ich fand den Film lustig (la película me pareció divertida). Los verbos regulares agregan -te: machen → ich machte, wohnen → ich wohnte, lernen → ich lernte. Con wir: wir sahen, wir fanden, wir wohnten.',
          examples: [
            {
              target: 'Im Urlaub sah ich zum ersten Mal das Meer.',
              base: 'En las vacaciones vi el mar por primera vez.',
            },
            {
              target: 'Ich fand den Film sehr lustig.',
              base: 'La película me pareció muy divertida.',
            },
          ],
        },
        takeaways: [
          'Escribes lo que viste y encontraste con sah y fand.',
          'Con fand dices qué te pareció algo en el pasado.',
        ],
        exercises: [
          ex.translationChoice('sah', 'vi', ['vine', 'me quedé', 'encontré'], ['de-sah'], {
            id: 'de.ex.7g61uz4lj09m91',
          }),
          ex.translationChoice('fand', 'encontré', ['vi', 'fui (ir)', 'vine'], ['de-fand'], {
            id: 'de.ex.wrxxkv6pyp7fk7',
            explanation: 'Fand es el Präteritum de finden: encontré, y también «me pareció».',
          }),
          ex.listenChoice(
            'Ich fand meinen Schlüssel unter dem Bett.',
            [
              'Ich fand meinen Schlüssel unter dem Tisch.',
              'Ich sah meinen Schlüssel unter dem Bett.',
              'Ich fand meine Tasche unter dem Bett.',
            ],
            ['de-fand'],
            { id: 'de.ex.4cmc23hjkgc3h3' },
          ),
          ex.fillBlank(
            'Im Urlaub ___ wir jeden Tag das Meer.',
            'En las vacaciones veíamos el mar todos los días.',
            'sahen',
            ['sah', 'sehen', 'fanden'],
            ['de-sah'],
            { id: 'de.ex.jqr10xewtkcnvq', explanation: 'Con wir: wir sahen.' },
          ),
          ex.fillBlank(
            'Wie ___ du den Film? — Sehr lustig!',
            '¿Qué te pareció la película? — ¡Muy divertida!',
            'fandst',
            ['fand', 'findest', 'sahst'],
            ['de-fand'],
            {
              id: 'de.ex.qrhm9gk40ibltf',
              explanation:
                'Con du, el Präteritum lleva -st: du fandst. Findest es presente (¿qué te parece?).',
            },
          ),
          ex.fillBlank(
            'Damals ___ ich in Köln.',
            'En esa época vivía en Colonia.',
            'wohnte',
            ['wohne', 'gewohnt', 'wohnten'],
            ['de-ging'],
            {
              id: 'de.ex.e6wn4te2lv1dml',
              explanation: 'Los verbos regulares agregan -te en el Präteritum: ich wohnte.',
            },
          ),
          question(
            'de.ex.0gvqzsjn3qkht4',
            BLOG,
            '¿Por qué vino Nora a Hamburgo?',
            'Para hacer una pasantía.',
            [
              'Para estudiar en la universidad.',
              'Para vivir con una amiga.',
              'Para ir a la playa.',
            ],
            ['de-kam', 'de-zum-ersten-mal'],
            'Escribe «Vor zwei Jahren kam ich zum ersten Mal nach Hamburg, für ein Praktikum».',
          ),
          question(
            'de.ex.u5kj7z96rvx2hi',
            BLOG,
            '¿Qué hizo Nora cuando terminó la pasantía?',
            'Se quedó a vivir en Hamburgo.',
            [
              'Volvió a su ciudad.',
              'Se mudó con Mia a otra ciudad.',
              'Buscó un apartamento más barato.',
            ],
            ['de-blieb'],
            'Escribe «Das Praktikum war nur für sechs Monate, aber ich blieb» y «Heute wohne ich immer noch in Hamburg».',
          ),
          ex.translateWrite(
            'Por primera vez vi el mar.',
            'Zum ersten Mal sah ich das Meer.',
            ['de-sah', 'de-zum-ersten-mal'],
            {
              id: 'de.ex.t9p3ffuogzn57d',
              acceptedAnswers: [
                'Ich sah zum ersten Mal das Meer.',
                'Ich sah das Meer zum ersten Mal.',
                'Ich habe zum ersten Mal das Meer gesehen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wie fandst du den Film?',
            '¿Qué te pareció la película? (Responde que te pareció muy buena.)',
            'Ich fand den Film sehr gut.',
            [
              'Ich fand den Film sehr gut!',
              'Ich fand ihn sehr gut.',
              'Den Film fand ich sehr gut.',
              'Sehr gut!',
              'Sehr gut.',
            ],
            ['de-fand'],
            { id: 'de.ex.sdqbdpr0i8yzr0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Erlebt und kennengelernt',
        objective:
          'Contar en una conversación lo que viviste, a quién conociste y de qué te acuerdas.',
        intro: {
          explanation:
            'En una conversación se usa el Perfekt: ich habe viel erlebt (viví muchas cosas), ich habe meine Frau kennengelernt (conocí a mi esposa). Kennenlernen es «conocer a alguien por primera vez»; el ge- va en el medio: kennengelernt. Acordarse de algo es sich erinnern an + acusativo: ich erinnere mich an den Tag. Die Fremdsprache es un idioma extranjero.',
          examples: [
            {
              target: 'Im Urlaub habe ich viel erlebt.',
              base: 'En las vacaciones viví muchas cosas.',
            },
            {
              target: 'Ich erinnere mich an meinen ersten Tag in der Schule.',
              base: 'Me acuerdo de mi primer día en la escuela.',
            },
          ],
        },
        takeaways: [
          'Cuentas lo que viviste con erlebt y a quién conociste con kennengelernt.',
          'Dices de qué te acuerdas con ich erinnere mich an + acusativo.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['erlebt', 'vivido'],
              ['kennengelernt', 'conocido'],
              ['sich erinnern', 'acordarse'],
              ['die Fremdsprache', 'el idioma extranjero'],
            ],
            ['de-erlebt', 'de-kennengelernt', 'de-sich-erinnern', 'de-fremdsprache'],
            { id: 'de.ex.hybg0zvfqavlmo' },
          ),
          ex.translationChoice(
            'die Fremdsprache',
            'el idioma extranjero',
            ['el extranjero', 'el viaje', 'la vivencia'],
            ['de-fremdsprache'],
            { id: 'de.ex.ejovjibl6ladjc' },
          ),
          ex.listenChoice(
            'Dort habe ich meine Frau kennengelernt.',
            [
              'Dort habe ich meine Freundin kennengelernt.',
              'Dort habe ich meine Frau gesehen.',
              'Hier habe ich meine Frau kennengelernt.',
            ],
            ['de-kennengelernt'],
            { id: 'de.ex.6of8aryhfno5rg' },
          ),
          ex.fillBlank(
            'Ich erinnere ___ gut an den Tag.',
            'Me acuerdo bien del día.',
            'mich',
            ['mir', 'sich', 'meine'],
            ['de-sich-erinnern'],
            {
              id: 'de.ex.q5klchbn86oe62',
              explanation: 'Con ich, el pronombre es mich: ich erinnere mich.',
            },
          ),
          ex.fillBlank(
            'Erinnerst du dich ___ deinen ersten Urlaub?',
            '¿Te acuerdas de tus primeras vacaciones?',
            'an',
            ['von', 'über', 'mit'],
            ['de-sich-erinnern'],
            {
              id: 'de.ex.ab2xg1ukdffjkd',
              explanation: 'Sich erinnern va con an + acusativo: an deinen ersten Urlaub.',
            },
          ),
          ex.fillBlank(
            'Was hast du in Japan ___? — Sehr viel!',
            '¿Qué viviste en Japón? — ¡Muchísimo!',
            'erlebt',
            ['erleben', 'erlebst', 'blieb'],
            ['de-erlebt'],
            {
              id: 'de.ex.c39om6bxznkbnh',
              explanation: 'Perfekt: haben + participio al final (habe … erlebt).',
            },
          ),
          question(
            'de.ex.p5or7jtwdgscyx',
            SPRACHE,
            '¿Por qué Ben nunca estudió un idioma en el extranjero?',
            'Porque tiene un poco de miedo.',
            [
              'Porque no tiene dinero.',
              'Porque no le gustan los idiomas.',
              'Porque no tiene tiempo.',
            ],
            ['de-noch-nie', 'de-fremdsprache'],
            'Ben dice «Ich noch nie. Ich habe ein bisschen Angst».',
          ),
          question(
            'de.ex.pysc6844udvh4p',
            SPRACHE,
            '¿Qué le pasó a Jana su primer día en España?',
            'Pidió un té y el mesero le trajo una cerveza.',
            [
              'Pidió una cerveza y le trajeron un té.',
              'No entendió nada en el restaurante.',
              'Conoció a un mesero muy simpático.',
            ],
            ['de-sich-erinnern'],
            'Jana dice «Ich habe im Restaurant einen Tee bestellt, aber der Kellner hat mir ein Bier gebracht».',
          ),
          ex.translateWrite(
            'Conocí a mi novia en Berlín.',
            'Ich habe meine Freundin in Berlin kennengelernt.',
            ['de-kennengelernt'],
            {
              id: 'de.ex.t7b3ckxarwhis0',
              acceptedAnswers: [
                'In Berlin habe ich meine Freundin kennengelernt.',
                'Meine Freundin habe ich in Berlin kennengelernt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Erinnerst du dich an deinen ersten Lehrer?',
            '¿Te acuerdas de tu primer maestro? (Responde que sí, que te acuerdas muy bien de él.)',
            'Ja, ich erinnere mich sehr gut an ihn.',
            [
              'Ja, ich erinnere mich sehr gut.',
              'Ja, ich erinnere mich gut an ihn.',
              'Ja, ich erinnere mich sehr gut an meinen ersten Lehrer.',
              'Ja, sehr gut.',
              'Ja, sehr gut!',
            ],
            ['de-sich-erinnern'],
            { id: 'de.ex.rwocxvk27lzx4u' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Mein Traum',
        objective: 'Hablar de una vivencia inolvidable, de tu valentía y de tus sueños.',
        intro: {
          explanation:
            'Der Traum es el sueño (el que tienes al dormir y el que deseas): mein Traum ist eine Reise nach Japan. Unvergesslich es «inolvidable» (vergessen = olvidar): ein unvergessliches Erlebnis. Mutig es «valiente»: ich hatte Angst, aber ich war mutig. Recuerda: en el relato escrito, Präteritum (ich ging); en la conversación, Perfekt (ich bin gegangen).',
          examples: [
            {
              target: 'Das war ein unvergessliches Erlebnis!',
              base: '¡Fue una vivencia inolvidable!',
            },
            {
              target: 'Mein Traum ist eine Reise nach Japan.',
              base: 'Mi sueño es un viaje a Japón.',
            },
          ],
        },
        takeaways: [
          'Cuentas una vivencia inolvidable y dices si fuiste valiente.',
          'Hablas de tu sueño con mein Traum ist…',
        ],
        exercises: [
          ex.translationChoice(
            'der Traum',
            'el sueño',
            ['la vivencia', 'el viaje', 'el idioma extranjero'],
            ['de-traum'],
            { id: 'de.ex.422qj0n0d9yrni' },
          ),
          ex.translationChoice(
            'mutig',
            'valiente',
            ['inolvidable', 'cansado', 'triste'],
            ['de-mutig', 'de-unvergesslich'],
            { id: 'de.ex.6l9cgz4x8r3k8d' },
          ),
          ex.listenChoice(
            'Das war ein unvergessliches Erlebnis!',
            [
              'Das war ein schönes Erlebnis!',
              'Das war ein unvergesslicher Tag!',
              'Das ist ein unvergessliches Erlebnis!',
            ],
            ['de-unvergesslich', 'de-erlebnis'],
            { id: 'de.ex.cgagpbjyuw5cyx' },
          ),
          ex.fillBlank(
            'Ich hatte Angst, aber ich war ___.',
            'Tenía miedo, pero fui valiente.',
            'mutig',
            ['müde', 'traurig', 'krank'],
            ['de-mutig'],
            { id: 'de.ex.vdkghse6j8fc9z', skill: 'vocabulary' },
          ),
          question(
            'de.ex.1hbc6i2kv9lks0',
            BERG,
            '¿Por qué Paul y su hermano se quedaron en el hotel el primer día?',
            'Porque llovió.',
            ['Porque Paul tenía miedo.', 'Porque hacía mucho calor.', 'Porque estaban cansados.'],
            ['de-blieb'],
            'Paul escribe «Am ersten Tag regnete es, deshalb blieben wir im Hotel».',
          ),
          question(
            'de.ex.r0wpz004qkxh9t',
            BERG,
            '¿Cómo se sintió Paul en la montaña?',
            'Tenía un poco de miedo, pero fue valiente.',
            [
              'No tenía nada de miedo.',
              'Estaba muy cansado y triste.',
              'Tenía miedo y volvió al hotel.',
            ],
            ['de-mutig'],
            'Paul escribe «Ich hatte ein bisschen Angst, aber ich war mutig».',
          ),
          question(
            'de.ex.9zuihvqkszy5w4',
            PODCAST,
            '¿Cuánto tiempo se quedó David en Japón?',
            'Tres meses, y no solo dos semanas.',
            ['Dos semanas.', 'Tres años.', 'Dos meses.'],
            ['de-erlebt'],
            'David dice «Deshalb bin ich drei Monate geblieben und nicht nur zwei Wochen».',
          ),
          question(
            'de.ex.md845o4cehi6i4',
            PODCAST,
            '¿Cuál es el sueño de David?',
            'Ir a Argentina.',
            ['Volver a Japón.', 'Aprender japonés.', 'Conocer a su esposa.'],
            ['de-traum', 'de-noch-nie'],
            'David dice «Ich war noch nie in Argentinien. Das ist mein Traum!».',
          ),
          ex.translateWrite(
            'Mi sueño es un viaje a Japón.',
            'Mein Traum ist eine Reise nach Japan.',
            ['de-traum'],
            { id: 'de.ex.9r2vmlvdojgkp0', acceptedAnswers: ['Mein Traum ist eine Japanreise.'] },
          ),
          ex.shortAnswer(
            'Was war dein schönstes Erlebnis?',
            '¿Cuál fue tu vivencia más linda? (Responde que fue tu primer viaje al extranjero.)',
            'Meine erste Reise ins Ausland.',
            [
              'Meine erste Reise ins Ausland!',
              'Das war meine erste Reise ins Ausland.',
              'Mein schönstes Erlebnis war meine erste Reise ins Ausland.',
            ],
            ['de-erlebnis'],
            { id: 'de.ex.vtkqsigp05qyfm' },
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
export const DE_B1_U01_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.erlebnis',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u01-l05',
    title: 'Una vivencia inolvidable',
    instructions:
      'Escribe un relato corto (real o inventado) sobre una vivencia inolvidable: cuándo y dónde pasó, qué hiciste por primera vez y cómo te sentiste. Como es un texto escrito, usa el Präteritum (ging, kam, sah, fand, blieb, war, hatte), una marca de experiencia (zum ersten Mal, noch nie, schon einmal, mehrmals) y una marca de tiempo (vor drei Jahren, letzten Sommer, im Juli…).',
    prompts: ['Was war dein schönstes Erlebnis?', 'Wann und wo war das? Was hast du dort erlebt?'],
    requirements: [
      {
        id: 'prateritum',
        label: 'Usas el Präteritum de un verbo fuerte (ging, kam, sah, fand, blieb…)',
        kind: 'pattern',
        patterns: [['ging|kam|sah|fand|blieb|gingen|kamen|sahen|fanden|blieben']],
      },
      {
        id: 'experience',
        label: 'Usas zum ersten Mal, noch nie, schon einmal o mehrmals',
        kind: 'pattern',
        patterns: [['zum', 'ersten', 'mal'], ['noch', 'nie'], ['schon', 'einmal'], ['mehrmals']],
      },
      {
        id: 'when',
        label: 'Dices cuándo pasó (vor drei Jahren, letzten Sommer, im Juli, damals…)',
        kind: 'pattern',
        patterns: [
          ['vor', '<NUMBER>|einem|einer|zwei|drei|vier|fünf|sechs|zehn|vielen'],
          ['letzten|letztes|letzte'],
          [
            'im',
            '<NUMBER>|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|sommer|winter|herbst|frühling|urlaub',
          ],
          ['damals'],
          ['gestern'],
        ],
      },
      ...common(5),
    ],
    model:
      'Vor drei Jahren ging ich zum ersten Mal allein ins Ausland. Ich hatte ein bisschen Angst, aber ich war mutig. Im Juli kam ich nach Wien und blieb zwei Monate. Dort lernte ich Deutsch und fand viele neue Freunde. Diese Reise war mein schönstes Erlebnis. Ich erinnere mich noch oft an den Sommer: Er war unvergesslich!',
    checklist: [
      'Escribo el relato en Präteritum (ging, kam, sah, fand, blieb, war, hatte), como un texto escrito.',
      'Digo cuándo pasó (vor drei Jahren, letzten Sommer) y si fue la primera vez (zum ersten Mal, noch nie).',
      'Cuento cómo me sentí (mutig, Angst, unvergesslich).',
    ],
  },
];
