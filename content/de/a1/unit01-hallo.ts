import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U1 «Saludos y presentaciones» (docs/DE_A1_A2.md): saludar y despedirse según la hora y
 * el registro (du / Sie), preguntar cómo está alguien y presentarse con ich heiße.
 * Pronunciación: ß suena como una s (heiße), ei como «ai» (heiße), ie como «i» (Wiedersehen), w como
 * una v suave (wie), sch como «sh» (tschüss). Cultura: Sie con desconocidos y en negocios, con Herr y
 * Frau + apellido; los sustantivos van con mayúscula.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const BAECKEREI = dialogue(
  'de.stim.a1-u1-baeckerei',
  'Dos vecinos se encuentran en la panadería por la mañana.',
  [
    ['Herr Schmidt', 'Guten Morgen, Frau Weber!'],
    ['Frau Weber', 'Guten Morgen, Herr Schmidt! Wie geht es Ihnen?'],
    ['Herr Schmidt', 'Gut, danke. Und Ihnen?'],
    ['Frau Weber', 'Gut, danke!'],
  ],
  DE_A1_RATE,
);

const PARTY = dialogue(
  'de.stim.a1-u1-party',
  'Dos jóvenes se conocen en una reunión de amigos.',
  [
    ['Lena', 'Hallo! Ich heiße Lena. Wie heißt du?'],
    ['Jonas', 'Hallo, Lena! Ich heiße Jonas.'],
    ['Lena', 'Freut mich, Jonas!'],
    ['Jonas', "Freut mich! Wie geht's?"],
    ['Lena', 'Gut, danke. Und dir?'],
  ],
  DE_A1_RATE,
);

const NACHRICHT = reading(
  'de.stim.a1-u1-nachricht',
  'message',
  'Un mensaje de Sophie a su amigo Max.',
  ['Hallo, Max!', "Wie geht's?", 'Vielen Dank!', 'Bis bald!', 'Sophie'],
  { from: 'Sophie', to: 'Max' },
);

export const DE_A1_U01: DeUnitDef = {
  names: [
    'Anna',
    'Max',
    'Lena',
    'Jonas',
    'Sophie',
    'Paul',
    'Lukas',
    'Ana',
    'Carlos',
    'Müller',
    'Schmidt',
    'Weber',
  ],
  support: ['es', 'vielen', 'dank'],
  unit: {
    position: 1,
    title: 'Saludos y presentaciones',
    titleEn: 'Hallo!',
    description:
      'Saludar y despedirse, du y Sie, wie geht’s?, ich heiße. Cómo suenan ß, ei, ie y w.',
    emoji: '👋',
    objective:
      'Puedes saludar y despedirte según la hora y la persona, preguntar cómo está alguien, presentarte y decir tu nombre.',
    grammar: {
      title: 'Du y Sie · ich heiße',
      explanation:
        'Con amigos, familia y niños se usa du (wie heißt du?, und dir?); con desconocidos, en un negocio o con una persona mayor, Sie, siempre con mayúscula (und Ihnen?), junto con Herr o Frau + apellido. Para presentarse: ich heiße + nombre. En alemán todos los sustantivos van con mayúscula: Morgen, Tag, Abend. La ß suena como una s (heiße), ei como «ai» y ie como una i larga (Wiedersehen).',
      examples: [
        { target: 'Guten Tag, Frau Müller.', base: 'Buen día, señora Müller.' },
        { target: 'Hallo! Ich heiße Lukas.', base: '¡Hola! Me llamo Lukas.' },
        { target: "Wie geht's? — Gut, danke.", base: '¿Cómo estás? — Bien, gracias.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U1). Sin revisión nativa: revisar si «Wie geht es Ihnen?» con Sie y «Wie geht’s?» con du quedan claros, y la franja horaria de guten Tag / guten Abend.',
    },
    words: [
      w('de-hallo', 'hallo', 'hola', 'Hallo, Anna!', '¡Hola, Anna!', ['greetings'], {
        emoji: '👋',
      }),
      w(
        'de-guten-morgen',
        'guten Morgen',
        'buenos días',
        'Guten Morgen, Frau Müller!',
        '¡Buenos días, señora Müller!',
        ['greetings'],
        { emoji: '🌅' },
      ),
      w(
        'de-guten-tag',
        'guten Tag',
        'buen día',
        'Guten Tag, Herr Schmidt.',
        'Buen día, señor Schmidt.',
        ['greetings'],
        { acceptedTranslations: ['buenas tardes'] },
      ),
      w(
        'de-guten-abend',
        'guten Abend',
        'buenas noches (al llegar)',
        'Guten Abend, Frau Weber.',
        'Buenas noches, señora Weber.',
        ['greetings'],
        { emoji: '🌙' },
      ),
      w('de-tschuss', 'tschüss', 'chao', 'Tschüss, Max!', '¡Chao, Max!', ['greetings'], {
        acceptedTranslations: ['chau', 'adiós, informal'],
        acceptedTexts: ['tschüs'],
      }),
      w(
        'de-auf-wiedersehen',
        'auf Wiedersehen',
        'adiós',
        'Auf Wiedersehen, Herr Müller.',
        'Adiós, señor Müller.',
        ['greetings'],
        { acceptedTranslations: ['hasta luego'] },
      ),
      w(
        'de-bis-bald',
        'bis bald',
        'hasta pronto',
        'Tschüss, Anna! Bis bald!',
        '¡Chao, Anna! ¡Hasta pronto!',
        ['greetings'],
        { acceptedTranslations: ['nos vemos'] },
      ),
      w(
        'de-danke',
        'danke',
        'gracias',
        'Danke, Frau Weber.',
        'Gracias, señora Weber.',
        ['courtesy'],
        {
          emoji: '🙏',
        },
      ),
      w('de-bitte', 'bitte', 'por favor', 'Ja, bitte!', '¡Sí, por favor!', ['courtesy'], {
        acceptedTranslations: ['de nada'],
      }),
      w('de-ja', 'ja', 'sí', 'Ja, danke!', '¡Sí, gracias!', ['basics']),
      w('de-nein', 'nein', 'no', 'Nein, danke.', 'No, gracias.', ['basics']),
      w(
        'de-wie-gehts',
        "wie geht's?",
        '¿cómo estás?',
        "Hallo, Lena! Wie geht's?",
        '¡Hola, Lena! ¿Cómo estás?',
        ['greetings', 'questions'],
        { acceptedTranslations: ['¿qué tal?', '¿cómo te va?'] },
      ),
      w('de-gut', 'gut', 'bien', 'Gut, danke.', 'Bien, gracias.', ['greetings']),
      w('de-und-dir', 'und dir?', '¿y tú?', 'Gut, danke. Und dir?', 'Bien, gracias. ¿Y tú?', [
        'greetings',
      ]),
      w(
        'de-und-ihnen',
        'und Ihnen?',
        '¿y usted?',
        'Gut, danke. Und Ihnen?',
        'Bien, gracias. ¿Y usted?',
        ['greetings'],
      ),
      w(
        'de-ich-heisse',
        'ich heiße',
        'me llamo',
        'Ich heiße Anna.',
        'Me llamo Anna.',
        ['introductions'],
        {
          acceptedTexts: ['ich heisse'],
        },
      ),
      w(
        'de-wie-heisst-du',
        'wie heißt du?',
        '¿cómo te llamas?',
        'Hallo! Wie heißt du?',
        '¡Hola! ¿Cómo te llamas?',
        ['introductions', 'questions'],
        { acceptedTexts: ['wie heisst du?'] },
      ),
      w(
        'de-freut-mich',
        'freut mich',
        'mucho gusto',
        'Ich heiße Paul. — Freut mich!',
        'Me llamo Paul. — ¡Mucho gusto!',
        ['introductions'],
        { acceptedTranslations: ['encantado', 'encantada'] },
      ),
      w('de-herr', 'Herr', 'señor', 'Guten Tag, Herr Müller!', '¡Buen día, señor Müller!', [
        'courtesy',
      ]),
      w('de-frau', 'Frau', 'señora', 'Danke, Frau Schmidt.', 'Gracias, señora Schmidt.', [
        'courtesy',
      ]),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Hallo, guten Morgen, tschüss',
        objective: 'Saludar y despedirse según la hora y la persona.',
        intro: {
          explanation:
            'Guten Morgen se dice hasta media mañana; guten Tag, durante el día; guten Abend, desde la tarde-noche. Hallo es informal y tschüss, el chao de todos los días. Para despedirse con alguien que tratas de usted: auf Wiedersehen. Con un desconocido se agrega Herr o Frau + apellido. Morgen, Tag y Abend van con mayúscula: son sustantivos.',
          examples: [
            { target: 'Guten Morgen, Frau Müller!', base: '¡Buenos días, señora Müller!' },
            { target: 'Tschüss, Max! Bis bald!', base: '¡Chao, Max! ¡Hasta pronto!' },
          ],
        },
        takeaways: [
          'Saludas con guten Morgen, guten Tag, guten Abend o hallo según la hora y la persona.',
          'Te despides con tschüss, auf Wiedersehen o bis bald.',
        ],
        exercises: [
          ex.translationChoice(
            'hallo',
            'hola',
            ['adiós', 'gracias', 'hasta pronto'],
            ['de-hallo'],
            {
              id: 'de.ex.e19yrwfuhau9b0',
            },
          ),
          ex.translationChoice(
            'auf Wiedersehen',
            'adiós',
            ['hola', 'buenas noches (al llegar)', 'buen día'],
            ['de-auf-wiedersehen'],
            { id: 'de.ex.j0a92isorayno6' },
          ),
          ex.matchPairs(
            [
              ['guten Morgen', 'buenos días'],
              ['guten Abend', 'buenas noches (al llegar)'],
              ['tschüss', 'chao'],
              ['bis bald', 'hasta pronto'],
            ],
            ['de-guten-morgen', 'de-guten-abend', 'de-tschuss', 'de-bis-bald'],
            { id: 'de.ex.5n3stvhvvaozoa' },
          ),
          ex.listenChoice(
            'Guten Abend, Frau Weber.',
            [
              'Guten Morgen, Frau Weber.',
              'Guten Abend, Herr Weber.',
              'Auf Wiedersehen, Frau Weber.',
            ],
            ['de-guten-abend', 'de-frau'],
            { id: 'de.ex.5l17bpma49fiyw' },
          ),
          ex.fillBlank(
            '___, Max!',
            '¡Hola, Max!',
            'Hallo',
            ['Herr', 'Frau', 'Abend'],
            ['de-hallo'],
            {
              id: 'de.ex.ytq9zvqlmg9bh5',
              skill: 'vocabulary',
              explanation: 'Con un amigo se saluda con hallo.',
            },
          ),
          ex.fillBlank(
            'Guten Tag, ___ Müller!',
            '¡Buen día, señor Müller!',
            'Herr',
            ['Frau', 'hallo', 'Morgen'],
            ['de-guten-tag', 'de-herr'],
            {
              id: 'de.ex.5wqbqq2y92ng87',
              skill: 'vocabulary',
              explanation: 'Herr es señor y Frau, señora. Van delante del apellido.',
            },
          ),
          ex.translationChoice(
            'guten Tag',
            'buen día',
            ['chao', 'señora', 'hasta pronto'],
            ['de-guten-tag'],
            { id: 'de.ex.e4eyfxsn0707o6' },
          ),
          ex.listenChoice(
            'Tschüss, Anna! Bis bald!',
            ['Hallo, Anna! Bis bald!', 'Auf Wiedersehen, Anna!', 'Guten Morgen, Anna!'],
            ['de-tschuss', 'de-bis-bald'],
            { id: 'de.ex.5aewr9pw8ccz64' },
          ),
          ex.translateWrite(
            'Buenos días, señora Müller.',
            'Guten Morgen, Frau Müller.',
            ['de-guten-morgen', 'de-frau'],
            { id: 'de.ex.ka6n9qj3weh04l' },
          ),
          ex.translateWrite(
            'Adiós, señor Schmidt.',
            'Auf Wiedersehen, Herr Schmidt.',
            ['de-auf-wiedersehen', 'de-herr'],
            { id: 'de.ex.fklvenonwk0g0w' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Danke, bitte',
        objective: 'Agradecer, pedir por favor y responder sí o no.',
        intro: {
          explanation:
            'Danke es gracias. Bitte sirve para dos cosas: por favor (ja, bitte) y de nada, cuando alguien te agradece (danke! — bitte!). Ja es sí y nein, no. La j alemana suena como la y de «yo»: ja se dice «ya».',
          examples: [
            { target: 'Danke! — Bitte!', base: '¡Gracias! — ¡De nada!' },
            { target: 'Nein, danke.', base: 'No, gracias.' },
          ],
        },
        takeaways: [
          'Agradeces con danke y respondes bitte.',
          'Dices sí y no con ja y nein, y pides algo con bitte.',
        ],
        exercises: [
          ex.translationChoice('danke', 'gracias', ['por favor', 'adiós', 'sí'], ['de-danke'], {
            id: 'de.ex.6svlz1obbxohci',
          }),
          ex.translationChoice(
            'bitte',
            'por favor',
            ['gracias', 'hasta pronto', 'no'],
            ['de-bitte'],
            {
              id: 'de.ex.07gg803aehges2',
              explanation: 'Bitte es por favor y también la respuesta a danke: de nada.',
            },
          ),
          ex.matchPairs(
            [
              ['danke', 'gracias'],
              ['bitte', 'por favor'],
              ['ja', 'sí'],
              ['nein', 'no'],
            ],
            ['de-danke', 'de-bitte', 'de-ja', 'de-nein'],
            { id: 'de.ex.nbqz74cljg6btz' },
          ),
          ex.listenChoice(
            'Danke, Herr Müller! — Bitte!',
            [
              'Danke, Frau Müller! — Bitte!',
              'Nein, danke, Herr Müller.',
              'Ja, bitte, Herr Müller.',
            ],
            ['de-danke', 'de-bitte'],
            { id: 'de.ex.sklb8ijvgnlhve' },
          ),
          ex.fillBlank(
            'Danke! — ___!',
            '¡Gracias! — ¡De nada!',
            'Bitte',
            ['Danke', 'Nein', 'Hallo'],
            ['de-bitte'],
            {
              id: 'de.ex.kpgi4a8prqmtz8',
              explanation: 'A danke se responde bitte (de nada).',
            },
          ),
          ex.fillBlank(
            '___, danke.',
            'No, gracias.',
            'Nein',
            ['Ja', 'Bitte', 'Gut'],
            ['de-nein', 'de-danke'],
            { id: 'de.ex.ion5gd5a3a10cx', skill: 'vocabulary' },
          ),
          ex.translationChoice('ja', 'sí', ['no', 'gracias', 'hola'], ['de-ja', 'de-nein'], {
            id: 'de.ex.8r7cv9r1l3ucqe',
          }),
          ex.listenChoice(
            'Ja, bitte!',
            ['Nein, danke!', 'Ja, danke!', 'Bitte, Frau Weber!'],
            ['de-ja', 'de-bitte'],
            { id: 'de.ex.1m7ylluvik0vjv' },
          ),
          ex.translateWrite('Sí, gracias.', 'Ja, danke.', ['de-ja', 'de-danke'], {
            id: 'de.ex.nt1i5kwkl67lq6',
          }),
          ex.shortAnswer(
            'Vielen Dank!',
            '¡Muchas gracias! (Responde «de nada».)',
            'Bitte!',
            ['Bitte.', 'Bitte'],
            ['de-bitte'],
            { id: 'de.ex.2azlscdazonlvs' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: "Wie geht's?",
        objective: 'Preguntar y responder cómo está alguien.',
        intro: {
          explanation:
            "Wie geht's? (¿cómo estás?) es la pregunta de todos los días; se responde gut, danke. Para devolver la pregunta: und dir? a un amigo y und Ihnen? a alguien que tratas de Sie. Ihnen va con mayúscula, como Sie. Con Sie también se pregunta completo: wie geht es Ihnen?",
          examples: [
            {
              target: "Wie geht's? — Gut, danke. Und dir?",
              base: '¿Cómo estás? — Bien, gracias. ¿Y tú?',
            },
            { target: 'Gut, danke. Und Ihnen?', base: 'Bien, gracias. ¿Y usted?' },
          ],
        },
        takeaways: [
          "Preguntas wie geht's? y respondes gut, danke.",
          'Devuelves la pregunta con und dir? o und Ihnen?',
        ],
        exercises: [
          ex.translationChoice(
            "wie geht's?",
            '¿cómo estás?',
            ['¿y tú?', '¿cómo te llamas?', 'bien'],
            ['de-wie-gehts'],
            { id: 'de.ex.94u0ktnk82993a' },
          ),
          ex.translationChoice(
            'und Ihnen?',
            '¿y usted?',
            ['¿y tú?', '¿cómo estás?', 'gracias'],
            ['de-und-ihnen'],
            {
              id: 'de.ex.pp43gbxh02nb7n',
              explanation: 'Und Ihnen? es para alguien que tratas de Sie; und dir?, para un amigo.',
            },
          ),
          ex.listenChoice(
            'Gut, danke. Und dir?',
            ['Gut, danke. Und Ihnen?', "Wie geht's? Und dir?", 'Ja, gut, danke.'],
            ['de-gut', 'de-und-dir'],
            { id: 'de.ex.n3gnujdwey8rpn' },
          ),
          ex.fillBlank(
            "Hallo, Lena! Wie geht's? — Gut, danke. Und ___?",
            '¡Hola, Lena! ¿Cómo estás? — Bien, gracias. ¿Y tú?',
            'dir',
            ['Ihnen', 'Herr', 'gut'],
            ['de-und-dir'],
            {
              id: 'de.ex.klqiphw5dmpmh7',
              explanation: 'Entre amigos (hallo) se pregunta und dir?',
            },
          ),
          ex.fillBlank(
            'Guten Tag, Herr Schmidt. Gut, danke. Und ___?',
            'Buen día, señor Schmidt. Bien, gracias. ¿Y usted?',
            'Ihnen',
            ['dir', 'Frau', 'gut'],
            ['de-und-ihnen'],
            {
              id: 'de.ex.7pqnimq1yceb2f',
              explanation: 'Con Herr o Frau se usa Sie: und Ihnen?',
            },
          ),
          ex.matchPairs(
            [
              ["wie geht's?", '¿cómo estás?'],
              ['gut', 'bien'],
              ['und dir?', '¿y tú?'],
              ['und Ihnen?', '¿y usted?'],
            ],
            ['de-wie-gehts', 'de-gut', 'de-und-dir', 'de-und-ihnen'],
            { id: 'de.ex.uokbghjccipvfo' },
          ),
          question(
            'de.ex.ifbg280crwfkqo',
            BAECKEREI,
            '¿Cómo está el señor Schmidt?',
            'Bien.',
            ['Mal.', 'No lo dice.', 'Cansado.'],
            ['de-gut'],
            'El señor Schmidt responde «Gut, danke»: está bien.',
          ),
          question(
            'de.ex.7x1c41ixid2md3',
            BAECKEREI,
            '¿Cómo se tratan la señora Weber y el señor Schmidt?',
            'De usted (Sie): se dicen Herr y Frau.',
            ['De tú (du): son amigos.', 'Ella usa du y él, Sie.', 'No se saludan.'],
            ['de-und-ihnen', 'de-herr', 'de-frau'],
            'Se saludan con «Herr Schmidt» y «Frau Weber» y se preguntan «Und Ihnen?».',
          ),
          ex.translateWrite(
            'Bien, gracias. ¿Y usted?',
            'Gut, danke. Und Ihnen?',
            ['de-gut', 'de-und-ihnen'],
            {
              id: 'de.ex.u0t0cm0fwvpbw1',
              acceptedAnswers: ['Gut, danke, und Ihnen?', 'Danke, gut. Und Ihnen?'],
            },
          ),
          ex.shortAnswer(
            "Hallo! Wie geht's?",
            '¡Hola! ¿Cómo estás? (Responde que estás bien y pregúntale a tu amigo.)',
            'Gut, danke. Und dir?',
            [
              'Gut, und dir?',
              'Danke, gut. Und dir?',
              'Gut, danke, und dir?',
              'Ja, gut, danke. Und dir?',
            ],
            ['de-gut', 'de-und-dir'],
            { id: 'de.ex.7b30tt3k4f50cs' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich heiße…',
        objective: 'Presentarse y preguntar el nombre.',
        intro: {
          explanation:
            'Para decir tu nombre: ich heiße + nombre. Para preguntar a un amigo: wie heißt du? Al conocer a alguien se dice freut mich (mucho gusto). La ß suena como una s y ei, como «ai»: heiße se dice «jaise». Si no tienes ß en el teclado, puedes escribir ss: ich heisse.',
          examples: [
            { target: 'Ich heiße Anna.', base: 'Me llamo Anna.' },
            { target: 'Wie heißt du?', base: '¿Cómo te llamas?' },
          ],
        },
        takeaways: [
          'Dices tu nombre con ich heiße.',
          'Preguntas el nombre con wie heißt du? y respondes freut mich.',
        ],
        exercises: [
          ex.translationChoice(
            'ich heiße',
            'me llamo',
            ['¿cómo te llamas?', 'mucho gusto', 'bien'],
            ['de-ich-heisse'],
            { id: 'de.ex.29540xdkhjh20d' },
          ),
          ex.translationChoice(
            'freut mich',
            'mucho gusto',
            ['por favor', 'hasta pronto', 'me llamo'],
            ['de-freut-mich'],
            { id: 'de.ex.deiihxe0vkbpo1' },
          ),
          ex.listenChoice(
            'Wie heißt du?',
            ['Ich heiße Jonas.', "Wie geht's? Und dir?", 'Freut mich, Jonas!'],
            ['de-wie-heisst-du'],
            { id: 'de.ex.01d1u1um9jgl2j' },
          ),
          ex.fillBlank(
            'Ich ___ Lukas.',
            'Me llamo Lukas.',
            'heiße',
            ['heißt', 'gut', 'danke'],
            ['de-ich-heisse'],
            {
              id: 'de.ex.gkkvq4km1cywo0',
              explanation: 'Con ich: ich heiße. Con du: du heißt.',
            },
          ),
          ex.fillBlank(
            'Ich heiße Paul. — ___ mich, Paul!',
            'Me llamo Paul. — ¡Mucho gusto, Paul!',
            'Freut',
            ['Danke', 'Bitte', 'Gut'],
            ['de-freut-mich'],
            { id: 'de.ex.cmmj5aoimnesxk', skill: 'vocabulary' },
          ),
          ex.orderWords('Wie heißt du?', '¿Cómo te llamas?', ['de-wie-heisst-du'], {
            id: 'de.ex.kud4qvjzpye0sn',
          }),
          question(
            'de.ex.qfuhifqppin1nn',
            PARTY,
            '¿Cómo se llama el chico?',
            'Jonas.',
            ['Lena.', 'Paul.', 'No lo dice.'],
            ['de-ich-heisse'],
            'Él responde «Ich heiße Jonas».',
          ),
          question(
            'de.ex.8hdu502ze7w1eg',
            PARTY,
            '¿Cómo se tratan Lena y Jonas?',
            'De tú (du), como amigos.',
            [
              'De usted (Sie), porque no se conocen.',
              'Lena usa Sie y Jonas, du.',
              'Con Herr y Frau.',
            ],
            ['de-und-dir', 'de-hallo'],
            'Se saludan con «Hallo» y Lena pregunta «Wie heißt du?» y «Und dir?»: es el registro informal.',
          ),
          ex.translateWrite('Me llamo Sophie.', 'Ich heiße Sophie.', ['de-ich-heisse'], {
            id: 'de.ex.x5v8xm7fs1ubmn',
            acceptedAnswers: ['Ich heisse Sophie.'],
          }),
          ex.shortAnswer(
            'Wie heißt du?',
            '¿Cómo te llamas? (Responde que te llamas Ana.)',
            'Ich heiße Ana.',
            ['Ich heisse Ana.', 'Hallo! Ich heiße Ana.', 'Hallo, ich heiße Ana.'],
            ['de-ich-heisse'],
            { id: 'de.ex.3ren7u7lbwggc6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Una conversación completa',
        objective: 'Saludar, presentarse y despedirse en una conversación.',
        intro: {
          explanation:
            "Una conversación corta en alemán: saludo (guten Tag / hallo), pregunta (wie geht's?), presentación (ich heiße…) y despedida (tschüss, auf Wiedersehen, bis bald). Recuerda el registro: du con amigos, Sie con desconocidos. Y vielen Dank es muchas gracias.",
          examples: [
            {
              target: "Guten Abend, Frau Weber! Wie geht's?",
              base: '¡Buenas noches, señora Weber! ¿Cómo está?',
            },
            { target: 'Vielen Dank! Bis bald!', base: '¡Muchas gracias! ¡Hasta pronto!' },
          ],
        },
        takeaways: [
          'Armas una conversación corta del saludo a la despedida.',
          'Usas du o Sie según con quién hablas.',
        ],
        exercises: [
          question(
            'de.ex.efgggj06iqoktk',
            NACHRICHT,
            '¿Cómo se despide Sophie?',
            'Con «hasta pronto».',
            ['Con «buenas noches».', 'Con «adiós, señor».', 'No se despide.'],
            ['de-bis-bald'],
            'El mensaje termina con «Bis bald!», hasta pronto.',
          ),
          question(
            'de.ex.qeo6l788trsxmy',
            NACHRICHT,
            '¿Qué le dice Sophie a Max?',
            'Le pregunta cómo está y le da las gracias.',
            [
              'Le dice su nombre por primera vez.',
              'Le pide algo por favor.',
              'Le dice que está mal.',
            ],
            ['de-wie-gehts', 'de-danke'],
            "Escribe «Wie geht's?» y «Vielen Dank!».",
          ),
          ex.listenChoice(
            'Hallo, Max! Bis bald!',
            ["Hallo, Max! Wie geht's?", 'Auf Wiedersehen, Max!', 'Guten Abend, Max!'],
            ['de-hallo', 'de-bis-bald'],
            { id: 'de.ex.vjnm6l8hg6vorb' },
          ),
          ex.fillBlank(
            'Guten Morgen, Frau Müller! Und ___?',
            '¡Buenos días, señora Müller! ¿Y usted?',
            'Ihnen',
            ['dir', 'Herr', 'mich'],
            ['de-und-ihnen', 'de-frau'],
            {
              id: 'de.ex.hyxx871rpkj9vu',
              explanation: 'Con Frau se usa Sie: und Ihnen?',
            },
          ),
          ex.translationChoice(
            'bis bald',
            'hasta pronto',
            ['buenas noches (al llegar)', 'hola', 'gracias'],
            ['de-bis-bald'],
            { id: 'de.ex.gxpn5os8f6a3nx' },
          ),
          ex.translationChoice(
            'wie heißt du?',
            '¿cómo te llamas?',
            ['¿cómo estás?', '¿y usted?', 'me llamo'],
            ['de-wie-heisst-du'],
            { id: 'de.ex.vq0d1v9nnz8krk' },
          ),
          ex.orderWords('Ich heiße Carlos.', 'Me llamo Carlos.', ['de-ich-heisse'], {
            id: 'de.ex.z8smjpsy2ebr5s',
          }),
          ex.translationChoice('nein', 'no', ['sí', 'gracias', 'hola'], ['de-nein', 'de-ja'], {
            id: 'de.ex.2ht37ov9ij0cmm',
          }),
          ex.translateWrite(
            'Hola, me llamo Lukas. ¿Cómo te llamas?',
            'Hallo, ich heiße Lukas. Wie heißt du?',
            ['de-hallo', 'de-ich-heisse', 'de-wie-heisst-du'],
            {
              id: 'de.ex.xhmkkfjbv4ue7b',
              acceptedAnswers: [
                'Hallo! Ich heiße Lukas. Wie heißt du?',
                'Hallo, ich heisse Lukas. Wie heisst du?',
              ],
            },
          ),
          ex.translateWrite(
            '¡Muchas gracias, señora Weber! ¡Hasta pronto!',
            'Vielen Dank, Frau Weber! Bis bald!',
            ['de-frau', 'de-bis-bald'],
            { id: 'de.ex.o6wm6akyy8lyap', acceptedAnswers: ['Danke, Frau Weber! Bis bald!'] },
          ),
        ],
      },
    ],
  },
};
