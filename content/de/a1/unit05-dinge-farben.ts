import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U5 «Objetos y colores» (docs/DE_A1_A2.md): was ist das? / das ist…, los tres géneros
 * (der / die / das) que no coinciden con el español (der Tisch = la mesa, die Uhr = el reloj),
 * ein / eine, kein / keine frente a nicht, y el adjetivo después de sein sin terminación (die Tasche
 * ist rot). Pronunciación: ü de grün y Schlüssel, ß de weiß y groß, sch de schwarz.
 * Falso amigo: das Handy es el celular (en inglés no se dice así).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SACHEN = dialogue(
  'de.stim.a1-u5-sachen',
  'Lena y Jonas ordenan las cosas después de una clase.',
  [
    ['Lena', 'Jonas, was ist das? Ist das dein Schlüssel?'],
    ['Jonas', 'Nein, das ist nicht mein Schlüssel. Mein Schlüssel ist klein.'],
    ['Lena', 'Und die Tasche? Ist das deine Tasche?'],
    ['Jonas', 'Ja! Die Tasche ist schwarz. Das ist meine Tasche.'],
  ],
  DE_A1_RATE,
);

const NACHRICHT = reading(
  'de.stim.a1-u5-nachricht',
  'message',
  'Max le escribe a Anna, que olvidó algo en la clase.',
  [
    'Hallo, Anna!',
    'Ich habe deine Tasche. Sie ist blau und klein.',
    'Dein Handy ist auch in der Tasche.',
    'Dein Schlüssel ist nicht in der Tasche.',
    'Bis bald! Max',
  ],
  { from: 'Max', to: 'Anna' },
);

export const DE_A1_U05: DeUnitDef = {
  names: [],
  support: [],
  unit: {
    position: 5,
    title: 'Objetos y colores',
    titleEn: 'Was ist das?',
    description:
      'Was ist das? / das ist…, der / die / das, ein / eine, kein / keine y nicht, y los colores después de sein.',
    emoji: '🎨',
    objective:
      'Puedes preguntar qué es algo, nombrar objetos de todos los días con su artículo, decir de qué color y tamaño son, y negar con kein o nicht.',
    grammar: {
      title: 'Der / die / das · ein / kein · adjetivo con sein',
      explanation:
        'Cada sustantivo tiene género: der (masculino), die (femenino) o das (neutro), y muchas veces no coincide con el español: der Tisch (la mesa), die Uhr (el reloj). Por eso se aprenden con artículo. Ein (un, una) va con der y das; eine, con die. Kein / keine niega un sustantivo (das ist kein Buch); nicht niega lo demás (das ist nicht mein Buch). Das ist… no cambia con el género: das ist der Tisch, das ist die Tasche. Después de sein el adjetivo no lleva terminación: die Tasche ist rot, der Tisch ist groß.',
      examples: [
        { target: 'Was ist das? — Das ist ein Schlüssel.', base: '¿Qué es esto? — Es una llave.' },
        { target: 'Das ist kein Handy. Das ist eine Uhr.', base: 'No es un celular. Es un reloj.' },
        { target: 'Die Tasche ist rot.', base: 'El bolso es rojo.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U5). Sin revisión nativa: revisar «Das ist der Tisch» como respuesta a «Was ist das?» en L1 (antes de enseñar ein, se usa sobre todo con mein / dein), «Sie ist blau» para la Tasche en la lectura, y si la traducción «el bolso» de die Tasche es la mejor para Latinoamérica (se aceptan «la bolsa» y «la cartera»).',
    },
    words: [
      w(
        'de-das-ist',
        'das ist',
        'esto es',
        'Das ist mein Buch.',
        'Este es mi libro.',
        ['objects', 'basics'],
        { acceptedTranslations: ['eso es', 'este es', 'esta es'] },
      ),
      w(
        'de-was-ist-das',
        'was ist das?',
        '¿qué es esto?',
        'Was ist das? — Das ist ein Stuhl.',
        '¿Qué es esto? — Es una silla.',
        ['objects', 'questions'],
        { acceptedTranslations: ['¿qué es eso?'] },
      ),
      w('de-buch', 'das Buch', 'el libro', 'Das Buch ist rot.', 'El libro es rojo.', ['objects'], {
        emoji: '📖',
      }),
      w('de-tisch', 'der Tisch', 'la mesa', 'Der Tisch ist groß.', 'La mesa es grande.', [
        'objects',
      ]),
      w(
        'de-stuhl',
        'der Stuhl',
        'la silla',
        'Der Stuhl ist klein.',
        'La silla es pequeña.',
        ['objects'],
        { emoji: '🪑' },
      ),
      w(
        'de-tasche',
        'die Tasche',
        'el bolso',
        'Meine Tasche ist schwarz.',
        'Mi bolso es negro.',
        ['objects'],
        { emoji: '👜', acceptedTranslations: ['la bolsa', 'la cartera'] },
      ),
      w(
        'de-handy',
        'das Handy',
        'el celular',
        'Ist das dein Handy?',
        '¿Es tu celular?',
        ['objects'],
        {
          emoji: '📱',
          acceptedTranslations: ['el teléfono móvil', 'el móvil'],
        },
      ),
      w(
        'de-schlussel',
        'der Schlüssel',
        'la llave',
        'Das ist mein Schlüssel.',
        'Esta es mi llave.',
        ['objects'],
        { emoji: '🔑', acceptedTexts: ['der Schluessel'] },
      ),
      w('de-uhr', 'die Uhr', 'el reloj', 'Die Uhr ist weiß.', 'El reloj es blanco.', ['objects'], {
        emoji: '⌚',
      }),
      w('de-ein', 'ein', 'un', 'Das ist ein Tisch.', 'Es una mesa.', ['articles'], {
        acceptedTexts: ['eine'],
        acceptedTranslations: ['una'],
      }),
      w(
        'de-kein',
        'kein',
        'ningún (no… un)',
        'Das ist kein Handy.',
        'No es un celular.',
        ['articles'],
        {
          acceptedTexts: ['keine'],
          acceptedTranslations: ['ninguna'],
        },
      ),
      w('de-rot', 'rot', 'rojo', 'Die Tasche ist rot.', 'El bolso es rojo.', ['colors'], {
        emoji: '🟥',
        acceptedTranslations: ['roja'],
      }),
      w('de-blau', 'blau', 'azul', 'Mein Handy ist blau.', 'Mi celular es azul.', ['colors'], {
        emoji: '🟦',
      }),
      w('de-grun', 'grün', 'verde', 'Der Stuhl ist grün.', 'La silla es verde.', ['colors'], {
        emoji: '🟩',
        acceptedTexts: ['gruen'],
      }),
      w('de-gelb', 'gelb', 'amarillo', 'Das Buch ist gelb.', 'El libro es amarillo.', ['colors'], {
        emoji: '🟨',
        acceptedTranslations: ['amarilla'],
      }),
      w(
        'de-schwarz',
        'schwarz',
        'negro',
        'Die Uhr ist schwarz.',
        'El reloj es negro.',
        ['colors'],
        {
          emoji: '⬛',
          acceptedTranslations: ['negra'],
        },
      ),
      w('de-weiss', 'weiß', 'blanco', 'Der Tisch ist weiß.', 'La mesa es blanca.', ['colors'], {
        emoji: '⬜',
        acceptedTexts: ['weiss'],
        acceptedTranslations: ['blanca'],
      }),
      w(
        'de-gross',
        'groß',
        'grande',
        'Die Tasche ist groß.',
        'El bolso es grande.',
        ['adjectives'],
        {
          acceptedTexts: ['gross'],
        },
      ),
      w(
        'de-klein',
        'klein',
        'pequeño',
        'Mein Handy ist klein.',
        'Mi celular es pequeño.',
        ['adjectives'],
        { acceptedTranslations: ['pequeña', 'chico'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Was ist das?',
        objective: 'Preguntar qué es algo y responder con das ist.',
        intro: {
          explanation:
            'Was ist das? es ¿qué es esto? (la w suena v: «vas») y se responde das ist… Das no cambia: das ist der Tisch, das ist mein Buch. Cada sustantivo tiene su artículo y muchas veces no coincide con el español: der Tisch es masculino, pero la mesa es femenina; der Stuhl (la silla), también. Por eso conviene aprender siempre el artículo con la palabra.',
          examples: [
            { target: 'Was ist das? — Das ist der Tisch.', base: '¿Qué es esto? — Es la mesa.' },
            { target: 'Das ist mein Buch.', base: 'Este es mi libro.' },
          ],
        },
        takeaways: [
          'Preguntas was ist das? y respondes das ist…',
          'Aprendes cada sustantivo con su artículo: der Tisch, der Stuhl, das Buch.',
        ],
        exercises: [
          ex.translationChoice(
            'was ist das?',
            '¿qué es esto?',
            ['¿cómo estás?', '¿de dónde eres?', '¿dónde vives?'],
            ['de-was-ist-das'],
            { id: 'de.ex.fghs1qaco330rt' },
          ),
          ex.translationChoice(
            'der Tisch',
            'la mesa',
            ['la silla', 'el libro', 'la familia'],
            ['de-tisch'],
            {
              id: 'de.ex.j4qa0v8pa9fccw',
              explanation:
                'Der Tisch es masculino en alemán, aunque la mesa sea femenina en español.',
            },
          ),
          ex.matchPairs(
            [
              ['das Buch', 'el libro'],
              ['der Tisch', 'la mesa'],
              ['der Stuhl', 'la silla'],
              ['das ist', 'esto es'],
            ],
            ['de-buch', 'de-tisch', 'de-stuhl', 'de-das-ist'],
            { id: 'de.ex.rjyoejxhpsb29v' },
          ),
          ex.listenChoice(
            'Das ist mein Buch.',
            ['Das ist dein Buch.', 'Das ist mein Tisch.', 'Was ist das?'],
            ['de-das-ist', 'de-buch'],
            { id: 'de.ex.jyex3rc3kk14u0' },
          ),
          ex.fillBlank(
            '___ ist das? — Das ist der Stuhl.',
            '¿Qué es esto? — Es la silla.',
            'Was',
            ['Wo', 'Wie', 'Woher'],
            ['de-was-ist-das', 'de-stuhl'],
            {
              id: 'de.ex.4m9wceql8t120n',
              explanation: 'Was? es ¿qué?; wo?, ¿dónde?; wie?, ¿cómo?',
            },
          ),
          ex.fillBlank(
            'Das ist ___ Tisch.',
            'Esta es la mesa.',
            'der',
            ['die', 'das'],
            ['de-tisch', 'de-das-ist'],
            {
              id: 'de.ex.v68plmoe1wbzkf',
              explanation: 'Tisch es masculino en alemán: der Tisch (en español, la mesa).',
            },
          ),
          ex.fillBlank(
            'Das ist ___ Buch.',
            'Este es el libro.',
            'das',
            ['der', 'die'],
            ['de-buch'],
            { id: 'de.ex.4pdi2a0b7wjsp1', explanation: 'Buch es neutro: das Buch.' },
          ),
          ex.orderWords('Das ist mein Stuhl.', 'Esta es mi silla.', ['de-das-ist', 'de-stuhl'], {
            id: 'de.ex.av1kombffykz2z',
          }),
          ex.translateWrite(
            '¿Qué es esto? — Es mi libro.',
            'Was ist das? — Das ist mein Buch.',
            ['de-was-ist-das', 'de-das-ist', 'de-buch'],
            { id: 'de.ex.p8jhumvpkc0yg7', acceptedAnswers: ['Was ist das? Das ist mein Buch.'] },
          ),
          ex.shortAnswer(
            'Was ist das? 📖',
            '¿Qué es esto? (Responde que es el libro.)',
            'Das ist das Buch.',
            ['Das ist ein Buch.', 'Das Buch.', 'Das ist mein Buch.'],
            ['de-das-ist', 'de-buch'],
            { id: 'de.ex.bqx1xz3nb0w7cs' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ein Handy, eine Tasche',
        objective: 'Nombrar objetos de todos los días con ein / eine.',
        intro: {
          explanation:
            'Ein es un / una: ein con der y das (ein Schlüssel, ein Handy), eine con die (eine Tasche, eine Uhr). Das Handy es el celular: parece inglés, pero en inglés no se dice así. Otra vez el género cambia: der Schlüssel es la llave y die Uhr, el reloj (y también la hora).',
          examples: [
            { target: 'Das ist eine Tasche.', base: 'Es un bolso.' },
            { target: 'Ist das dein Handy?', base: '¿Es tu celular?' },
          ],
        },
        takeaways: [
          'Usas ein con der y das, y eine con die.',
          'Nombras la llave, el reloj, el bolso y el celular con su artículo.',
        ],
        exercises: [
          ex.translationChoice(
            'das Handy',
            'el celular',
            ['la llave', 'el reloj', 'el bolso'],
            ['de-handy'],
            {
              id: 'de.ex.8ihrb4hv6grwde',
              explanation: 'Handy es la palabra alemana para el celular, aunque parezca inglés.',
            },
          ),
          ex.translationChoice(
            'der Schlüssel',
            'la llave',
            ['la silla', 'el celular', 'la mesa'],
            ['de-schlussel'],
            { id: 'de.ex.wu5sft26l3ktlz' },
          ),
          ex.matchPairs(
            [
              ['die Tasche', 'el bolso'],
              ['die Uhr', 'el reloj'],
              ['der Schlüssel', 'la llave'],
              ['das Handy', 'el celular'],
            ],
            ['de-tasche', 'de-uhr', 'de-schlussel', 'de-handy'],
            { id: 'de.ex.4bf3odpurm5whu' },
          ),
          ex.listenChoice(
            'Das ist eine Uhr.',
            ['Das ist meine Uhr.', 'Das ist eine Tasche.', 'Das ist ein Buch.'],
            ['de-uhr', 'de-ein'],
            { id: 'de.ex.v3gvhepuctjssl' },
          ),
          ex.fillBlank(
            'Das ist ___ Tasche.',
            'Es un bolso.',
            'eine',
            ['ein', 'einen', 'der'],
            ['de-ein', 'de-tasche'],
            {
              id: 'de.ex.ydha9ajdj2na2u',
              explanation: 'Tasche es femenino (die Tasche): eine Tasche.',
            },
          ),
          ex.fillBlank(
            'Das ist ___ Schlüssel.',
            'Es una llave.',
            'ein',
            ['eine', 'einen', 'das'],
            ['de-ein', 'de-schlussel'],
            {
              id: 'de.ex.cfu845fr7n6jd2',
              explanation:
                'Schlüssel es masculino (der Schlüssel): ein Schlüssel, aunque «una» llave.',
            },
          ),
          ex.imageChoice(
            '🔑',
            'der Schlüssel',
            ['die Uhr', 'das Handy', 'die Tasche'],
            ['de-schlussel'],
            {
              id: 'de.ex.gyoaqextnjqdzn',
            },
          ),
          ex.listenChoice(
            'Ist das dein Handy?',
            ['Ist das mein Handy?', 'Das ist dein Handy.', 'Ist das deine Uhr?'],
            ['de-handy', 'de-dein'],
            { id: 'de.ex.51xzunl9786hys' },
          ),
          ex.translateWrite(
            'Esto es una llave y esto es un libro.',
            'Das ist ein Schlüssel und das ist ein Buch.',
            ['de-ein', 'de-schlussel', 'de-buch'],
            {
              id: 'de.ex.kqxodtoc0xw225',
              acceptedAnswers: ['Das ist ein Schluessel und das ist ein Buch.'],
            },
          ),
          ex.shortAnswer(
            'Was ist das? 📱',
            '¿Qué es esto? (Responde que es un celular.)',
            'Das ist ein Handy.',
            ['Ein Handy.', 'Das ist ein Handy!'],
            ['de-ein', 'de-handy'],
            { id: 'de.ex.go991tdogjsw0m' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Kein, groß, klein',
        objective: 'Negar con kein o nicht y decir si algo es grande o pequeño.',
        intro: {
          explanation:
            'Kein niega un sustantivo que iría con ein: das ist kein Buch (no es un libro); con die, keine: das ist keine Tasche. Nicht niega lo demás: das ist nicht mein Buch, der Tisch ist nicht groß. Después de sein el adjetivo no cambia: der Tisch ist groß, die Tasche ist groß. La ß de groß suena como una s.',
          examples: [
            {
              target: 'Das ist kein Handy. Das ist eine Uhr.',
              base: 'No es un celular. Es un reloj.',
            },
            {
              target: 'Der Tisch ist groß, aber der Stuhl ist klein.',
              base: 'La mesa es grande, pero la silla es pequeña.',
            },
          ],
        },
        takeaways: [
          'Niegas un sustantivo con kein / keine y lo demás con nicht.',
          'Dices el tamaño con ist groß / ist klein, sin terminación.',
        ],
        exercises: [
          ex.translationChoice(
            'Das ist kein Buch.',
            'No es un libro.',
            ['Es un libro.', 'No es mi libro.', 'No es una llave.'],
            ['de-kein', 'de-buch'],
            {
              id: 'de.ex.h6yd9cebgsve4x',
              explanation: 'Kein Buch = no… un libro. «No es mi libro» sería nicht mein Buch.',
            },
          ),
          ex.translationChoice('groß', 'grande', ['pequeño', 'rojo', 'casado'], ['de-gross'], {
            id: 'de.ex.2zulajgaz5jnwm',
          }),
          ex.matchPairs(
            [
              ['groß', 'grande'],
              ['klein', 'pequeño'],
              ['kein', 'ningún (no… un)'],
              ['ein', 'un'],
            ],
            ['de-gross', 'de-klein', 'de-kein', 'de-ein'],
            { id: 'de.ex.9jgb4xj5oqao5x' },
          ),
          ex.listenChoice(
            'Die Tasche ist klein.',
            ['Die Tasche ist groß.', 'Die Uhr ist klein.', 'Das ist keine Tasche.'],
            ['de-klein', 'de-tasche'],
            { id: 'de.ex.clyvlqrpda2ows' },
          ),
          ex.fillBlank(
            'Das ist ___ Handy. Das ist eine Uhr.',
            'No es un celular. Es un reloj.',
            'kein',
            ['nicht', 'keine', 'nein'],
            ['de-kein', 'de-handy'],
            {
              id: 'de.ex.pg13k84p083ex4',
              explanation: 'Un sustantivo con ein se niega con kein; Handy es neutro: kein Handy.',
            },
          ),
          ex.fillBlank(
            'Das ist ___ Tasche.',
            'No es un bolso.',
            'keine',
            ['kein', 'nicht', 'nein'],
            ['de-kein', 'de-tasche'],
            {
              id: 'de.ex.gr7jny7zs5ml1n',
              explanation: 'Tasche es femenino: eine Tasche → keine Tasche.',
            },
          ),
          ex.fillBlank(
            'Das ist ___ mein Schlüssel.',
            'No es mi llave.',
            'nicht',
            ['kein', 'keine', 'nein'],
            ['de-kein', 'de-nicht', 'de-schlussel'],
            {
              id: 'de.ex.uu40nkp6sqsm29',
              explanation: 'Con mein / dein no va kein: se niega con nicht (nicht mein Schlüssel).',
            },
          ),
          ex.orderWords(
            'Der Tisch ist nicht groß.',
            'La mesa no es grande.',
            ['de-tisch', 'de-gross', 'de-nicht'],
            { id: 'de.ex.rkhtb0r0wv9fg9' },
          ),
          ex.translateWrite(
            'La silla es pequeña, pero la mesa es grande.',
            'Der Stuhl ist klein, aber der Tisch ist groß.',
            ['de-stuhl', 'de-klein', 'de-tisch', 'de-gross'],
            {
              id: 'de.ex.6ao25zk0bn5ym6',
              acceptedAnswers: ['Der Stuhl ist klein, aber der Tisch ist gross.'],
            },
          ),
          ex.shortAnswer(
            'Ist das ein Buch? 🔑',
            '¿Es un libro? (Responde que no, que no es un libro: es una llave.)',
            'Nein, das ist kein Buch. Das ist ein Schlüssel.',
            [
              'Nein, das ist kein Buch, das ist ein Schlüssel.',
              'Nein, das ist kein Buch. Das ist ein Schluessel.',
              'Nein. Das ist ein Schlüssel.',
              'Nein, das ist ein Schlüssel.',
            ],
            ['de-kein', 'de-schlussel'],
            { id: 'de.ex.7apvcbwradjdk0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Rot, blau, grün',
        objective: 'Decir de qué color es algo.',
        intro: {
          explanation:
            'Después de sein los colores no cambian: der Stuhl ist rot, die Tasche ist rot, das Buch ist rot (en español cambia: rojo, roja). Pronunciación: grün lleva ü; weiß suena «vais» (w = v, ei = «ai», ß = s); en schwarz, sch suena «sh» y z, «ts». Cultura: en Alemania los buzones de correo son amarillos: gelb.',
          examples: [
            { target: 'Die Tasche ist rot.', base: 'El bolso es rojo.' },
            { target: 'Mein Handy ist schwarz und weiß.', base: 'Mi celular es negro y blanco.' },
          ],
        },
        takeaways: [
          'Nombras seis colores: rot, blau, grün, gelb, schwarz, weiß.',
          'Después de ist el color va sin terminación: die Uhr ist schwarz.',
        ],
        exercises: [
          ex.translationChoice('gelb', 'amarillo', ['verde', 'azul', 'rojo'], ['de-gelb'], {
            id: 'de.ex.8dy4mkq8e99zpo',
          }),
          ex.matchPairs(
            [
              ['rot', 'rojo'],
              ['blau', 'azul'],
              ['grün', 'verde'],
              ['schwarz', 'negro'],
            ],
            ['de-rot', 'de-blau', 'de-grun', 'de-schwarz'],
            { id: 'de.ex.8xk2wf882yloj9' },
          ),
          ex.imageChoice('🟩', 'grün', ['gelb', 'blau', 'rot'], ['de-grun'], {
            id: 'de.ex.i80z96elsyrlq0',
          }),
          ex.listenChoice(
            'Die Uhr ist weiß.',
            ['Die Uhr ist blau.', 'Das Buch ist weiß.', 'Die Uhr ist schwarz.'],
            ['de-weiss', 'de-uhr'],
            { id: 'de.ex.27393eh3fqh579' },
          ),
          ex.fillBlank(
            'Der Schlüssel ist ___.',
            'La llave es amarilla.',
            'gelb',
            ['gelbe', 'grün', 'rot'],
            ['de-gelb', 'de-schlussel'],
            {
              id: 'de.ex.1t7u00bjmqlgs7',
              explanation:
                'Después de ist el color no lleva terminación: ist gelb, nunca «ist gelbe».',
            },
          ),
          ex.fillBlank(
            'Mein Handy ist ___ und weiß.',
            'Mi celular es negro y blanco.',
            'schwarz',
            ['blau', 'rot', 'grün'],
            ['de-schwarz', 'de-weiss'],
            { id: 'de.ex.2u8kz9il2rj19z', skill: 'vocabulary' },
          ),
          ex.imageChoice('🟦', 'blau', ['grün', 'schwarz', 'weiß'], ['de-blau'], {
            id: 'de.ex.71cnekdq8hq4on',
          }),
          ex.listenChoice(
            'Der Stuhl ist rot.',
            ['Der Tisch ist rot.', 'Der Stuhl ist gelb.', 'Die Tasche ist rot.'],
            ['de-rot', 'de-stuhl'],
            { id: 'de.ex.n2fy34jzibzoeb' },
          ),
          ex.translateWrite(
            'La mesa es blanca y la silla es verde.',
            'Der Tisch ist weiß und der Stuhl ist grün.',
            ['de-tisch', 'de-weiss', 'de-stuhl', 'de-grun'],
            {
              id: 'de.ex.fw4j0f1lizf85b',
              acceptedAnswers: ['Der Tisch ist weiss und der Stuhl ist grün.'],
            },
          ),
          ex.shortAnswer(
            'Ist deine Tasche rot?',
            '¿Tu bolso es rojo? (Responde que no, que es azul.)',
            'Nein, meine Tasche ist blau.',
            ['Nein, sie ist blau.', 'Nein. Meine Tasche ist blau.', 'Nein, blau.'],
            ['de-blau', 'de-rot', 'de-tasche'],
            { id: 'de.ex.0qz03g1shu5537' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '¿Es tuyo?',
        objective: 'Reconocer y describir tus cosas: qué son, de quién, color y tamaño.',
        intro: {
          explanation:
            'Ya puedes describir tus cosas: qué son (das ist ein Schlüssel), de quién (mein, dein), cómo son (groß, klein, rot…). Para no repetir el sustantivo se usa el pronombre de su género: die Tasche → sie (sie ist blau), der Schlüssel → er, das Handy → es. Y recuerda: ist das dein Handy? — Nein, das ist nicht mein Handy.',
          examples: [
            { target: 'Ich habe deine Tasche. Sie ist blau.', base: 'Tengo tu bolso. Es azul.' },
            { target: 'Nein, das ist nicht mein Schlüssel.', base: 'No, no es mi llave.' },
          ],
        },
        takeaways: [
          'Describes un objeto: qué es, de quién es, su color y su tamaño.',
          'Reemplazas el sustantivo por er, sie o es según su género.',
        ],
        exercises: [
          question(
            'de.ex.xqed3a7xuwcyng',
            SACHEN,
            '¿La llave es de Jonas?',
            'No: la llave de Jonas es pequeña.',
            ['Sí, es su llave.', 'Sí, y es grande.', 'No lo dice.'],
            ['de-schlussel', 'de-klein', 'de-nicht'],
            'Jonas dice «Nein, das ist nicht mein Schlüssel. Mein Schlüssel ist klein».',
          ),
          question(
            'de.ex.sk7wthy105rj19',
            SACHEN,
            '¿De qué color es el bolso de Jonas?',
            'Negro.',
            ['Blanco.', 'Rojo.', 'Amarillo.'],
            ['de-schwarz', 'de-tasche'],
            'Jonas dice «Die Tasche ist schwarz. Das ist meine Tasche».',
          ),
          ex.listenChoice(
            'Was ist das? — Das ist ein Stuhl.',
            [
              'Was ist das? — Das ist ein Tisch.',
              'Wo ist das? — Das ist ein Stuhl.',
              'Was ist das? — Das ist kein Stuhl.',
            ],
            ['de-was-ist-das', 'de-stuhl', 'de-ein'],
            { id: 'de.ex.eywa7ec0a1w0b9' },
          ),
          question(
            'de.ex.g59q7cz53y86sh',
            NACHRICHT,
            '¿Cómo es el bolso de Anna?',
            'Azul y pequeño.',
            ['Negro y grande.', 'Azul y grande.', 'Rojo y pequeño.'],
            ['de-blau', 'de-klein', 'de-tasche'],
            'Max escribe «Sie ist blau und klein»: sie es la Tasche.',
          ),
          question(
            'de.ex.azcv6jb4ovwz6r',
            NACHRICHT,
            '¿Qué hay en el bolso?',
            'El celular de Anna.',
            ['La llave de Anna.', 'Un libro.', 'Nada.'],
            ['de-handy'],
            'Max escribe «Dein Handy ist auch in der Tasche» y que la llave no está.',
          ),
          ex.fillBlank(
            'Das Buch ist ___.',
            'El libro es grande.',
            'groß',
            ['große', 'großes', 'klein'],
            ['de-gross', 'de-buch'],
            {
              id: 'de.ex.qlm6au9zg9q528',
              explanation: 'Después de ist el adjetivo va sin terminación: ist groß.',
            },
          ),
          ex.translationChoice('klein', 'pequeño', ['grande', 'negro', 'blanco'], ['de-klein'], {
            id: 'de.ex.i5x28xbfsn8xy6',
          }),
          ex.orderWords(
            'Ist das dein Schlüssel?',
            '¿Es tu llave?',
            ['de-schlussel', 'de-das-ist'],
            {
              id: 'de.ex.523i0qbldoap12',
            },
          ),
          ex.translateWrite(
            'Mi celular es negro y mi bolso es rojo.',
            'Mein Handy ist schwarz und meine Tasche ist rot.',
            ['de-handy', 'de-schwarz', 'de-tasche', 'de-rot'],
            { id: 'de.ex.nxyxpejxxdx4xy' },
          ),
          ex.shortAnswer(
            'Ist das dein Handy?',
            '¿Es tu celular? (Responde que no, que tu celular es negro.)',
            'Nein, mein Handy ist schwarz.',
            [
              'Nein, das ist nicht mein Handy. Mein Handy ist schwarz.',
              'Nein. Mein Handy ist schwarz.',
              'Nein, das ist nicht mein Handy, mein Handy ist schwarz.',
            ],
            ['de-handy', 'de-schwarz'],
            { id: 'de.ex.iur7weprnzwc58' },
          ),
        ],
      },
    ],
  },
};
