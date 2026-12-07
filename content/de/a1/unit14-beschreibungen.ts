import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U14 «Cómo es, cómo está» (docs/DE_A1_A2.md): decir cómo está alguien (müde, krank,
 * glücklich) y cómo es (nett, lustig, jung, hübsch), describir el pelo y los ojos con haben y graduar
 * con sehr, ziemlich y ein bisschen. Contraste: sein cubre ser y estar; el adjetivo después de sein no
 * cambia (er / sie / wir … müde); die Haare es plural (die Haare sind lang); delante del sustantivo en
 * plural el adjetivo lleva -e (lange Haare, blaue Augen). Falso amigo: nett = amable.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const TELEFON = dialogue(
  'de.stim.a1-u14-telefon',
  'La abuela llama por teléfono a su nieto Max.',
  [
    ['Oma', "Hallo, Max! Wie geht's?"],
    ['Max', 'Nicht gut, Oma. Ich bin krank.'],
    ['Oma', 'Bist du sehr krank?'],
    ['Max', 'Nein, aber ich bin sehr müde.'],
    ['Oma', 'Dann schlaf viel! Bis bald!'],
  ],
  DE_A1_RATE,
);

const LEHRERIN = dialogue(
  'de.stim.a1-u14-lehrerin',
  'Dos estudiantes hablan de la profesora nueva.',
  [
    ['Emma', 'Wie ist die neue Lehrerin?'],
    ['Felix', 'Sie ist jung und sehr nett.'],
    ['Emma', 'Ist sie auch lustig?'],
    ['Felix', 'Ja, ziemlich lustig!'],
  ],
  DE_A1_RATE,
);

const NACHRICHT = reading(
  'de.stim.a1-u14-nachricht',
  'message',
  'Mia le escribe a Tim para que reconozca a su hermana.',
  [
    'Hallo, Tim!',
    'Meine Schwester Klara kommt heute um zwölf Uhr.',
    'Sie ist jung und ziemlich groß.',
    'Sie hat lange, braune Haare und grüne Augen.',
    'Sie ist sehr nett!',
    'Danke! Mia',
  ],
  { from: 'Mia', to: 'Tim' },
);

export const DE_A1_U14: DeUnitDef = {
  names: ['Mia', 'Tim', 'Emma', 'Felix', 'Klara'],
  support: ['blond'],
  unit: {
    position: 14,
    title: 'Cómo es, cómo está',
    titleEn: 'Wie ist er?',
    description:
      'Cómo está alguien (müde, krank) y cómo es (nett, jung), el pelo y los ojos, y sehr, ziemlich, ein bisschen.',
    emoji: '🙂',
    objective:
      'Puedes decir cómo estás y cómo es una persona, describir su pelo y sus ojos y matizar con muy, bastante o un poco.',
    grammar: {
      title: 'Sein + adjetivo · sehr, ziemlich, ein bisschen',
      explanation:
        'En alemán no hay ser y estar: sein sirve para los dos. Ich bin jung (soy joven) y ich bin müde (estoy cansado). Después de sein el adjetivo no cambia nunca: er ist müde, sie ist müde, wir sind müde (en español: cansado, cansada, cansados). Para matizar, delante del adjetivo: sehr (muy), ziemlich (bastante), ein bisschen (un poco). El pelo es plural, die Haare: meine Haare sind lang. Con haben se describe el aspecto, y el adjetivo delante del sustantivo en plural lleva -e: sie hat lange Haare und blaue Augen.',
      examples: [
        { target: 'Ich bin heute ein bisschen müde.', base: 'Hoy estoy un poco cansado.' },
        {
          target: 'Mein Opa ist alt, aber sehr lustig.',
          base: 'Mi abuelo es mayor, pero muy divertido.',
        },
        {
          target: 'Lena hat lange Haare und braune Augen.',
          base: 'Lena tiene el pelo largo y los ojos marrones.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U14). Sin revisión nativa: revisar hübsch = guapo / lindo (registro y si suena anticuado para hombres), braun = castaño para el pelo, «Dann schlaf viel!» como consejo de la abuela, y si conviene enseñar «Wie sieht er aus?» para el aspecto en lugar de «Wie ist er?». «Blond» va como apoyo (cognado).',
    },
    words: [
      w('de-mude', 'müde', 'cansado', 'Ich bin heute müde.', 'Hoy estoy cansado.', ['feelings'], {
        acceptedTranslations: ['cansada'],
        emoji: '😴',
      }),
      w(
        'de-krank',
        'krank',
        'enfermo',
        'Mein Bruder ist krank.',
        'Mi hermano está enfermo.',
        ['feelings', 'health'],
        { acceptedTranslations: ['enferma'], emoji: '🤒' },
      ),
      w(
        'de-gesund',
        'gesund',
        'sano',
        'Meine Oma ist alt, aber gesund.',
        'Mi abuela es mayor, pero está sana.',
        ['health'],
        { acceptedTranslations: ['sana', 'saludable'] },
      ),
      w(
        'de-glucklich',
        'glücklich',
        'feliz',
        'Lena ist sehr glücklich.',
        'Lena está muy feliz.',
        ['feelings'],
        { acceptedTranslations: ['contento', 'contenta'], emoji: '😊' },
      ),
      w(
        'de-traurig',
        'traurig',
        'triste',
        'Max ist heute traurig.',
        'Max está triste hoy.',
        ['feelings'],
        { emoji: '😢' },
      ),
      w(
        'de-nett',
        'nett',
        'amable',
        'Mein Kollege ist sehr nett.',
        'Mi compañero de trabajo es muy amable.',
        ['character'],
        { acceptedTranslations: ['simpático', 'simpática'] },
      ),
      w(
        'de-lustig',
        'lustig',
        'divertido',
        'Mein Opa ist lustig.',
        'Mi abuelo es divertido.',
        ['character'],
        { acceptedTranslations: ['divertida', 'gracioso', 'graciosa'] },
      ),
      w('de-jung', 'jung', 'joven', 'Die Lehrerin ist jung.', 'La profesora es joven.', [
        'appearance',
      ]),
      w(
        'de-hubsch',
        'hübsch',
        'guapo',
        'Deine Schwester ist hübsch.',
        'Tu hermana es guapa.',
        ['appearance'],
        { acceptedTranslations: ['guapa', 'lindo', 'linda', 'bonito', 'bonita'] },
      ),
      w(
        'de-haare',
        'die Haare',
        'el pelo',
        'Anna hat lange Haare.',
        'Anna tiene el pelo largo.',
        ['appearance', 'body'],
        { acceptedTranslations: ['el cabello'] },
      ),
      w(
        'de-augen',
        'die Augen',
        'los ojos',
        'Max hat blaue Augen.',
        'Max tiene los ojos azules.',
        ['appearance', 'body'],
        { emoji: '👀' },
      ),
      w(
        'de-lang',
        'lang',
        'largo',
        'Meine Haare sind lang.',
        'Tengo el pelo largo.',
        ['appearance'],
        { acceptedTranslations: ['larga'] },
      ),
      w(
        'de-kurz',
        'kurz',
        'corto',
        'Paul hat kurze Haare.',
        'Paul tiene el pelo corto.',
        ['appearance'],
        { acceptedTranslations: ['corta'] },
      ),
      w(
        'de-ein-bisschen',
        'ein bisschen',
        'un poco',
        'Ich bin ein bisschen müde.',
        'Estoy un poco cansado.',
        ['degree'],
      ),
      w(
        'de-ziemlich',
        'ziemlich',
        'bastante',
        'Das Buch ist ziemlich lang.',
        'El libro es bastante largo.',
        ['degree'],
      ),
      w(
        'de-braun',
        'braun',
        'castaño',
        'Lena hat braune Haare.',
        'Lena tiene el pelo castaño.',
        ['appearance', 'colors'],
        { acceptedTranslations: ['marrón', 'café'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich bin müde',
        objective: 'Decir cómo estás: cansado, enfermo, sano, feliz o triste.',
        intro: {
          explanation:
            'En alemán no hay ser y estar: sein sirve para los dos. Ich bin müde = estoy cansado; ich bin krank = estoy enfermo. Y el adjetivo después de sein no cambia nunca: er ist müde, sie ist müde, wir sind müde. Para negar: ich bin nicht krank. Glücklich lleva ü: pon los labios como para decir u y di i.',
          examples: [
            { target: 'Ich bin heute müde.', base: 'Hoy estoy cansado.' },
            { target: 'Meine Mutter ist krank.', base: 'Mi madre está enferma.' },
          ],
        },
        takeaways: [
          'Dices cómo estás con ich bin + adjetivo: müde, krank, gesund, glücklich, traurig.',
          'El adjetivo después de sein no cambia: er ist müde, sie ist müde.',
        ],
        exercises: [
          ex.translationChoice('müde', 'cansado', ['enfermo', 'triste', 'sano'], ['de-mude'], {
            id: 'de.ex.lv7inqsi6z4xh4',
          }),
          ex.translationChoice('krank', 'enfermo', ['sano', 'cansado', 'feliz'], ['de-krank'], {
            id: 'de.ex.f6pmsxwk85kqps',
          }),
          ex.matchPairs(
            [
              ['müde', 'cansado'],
              ['gesund', 'sano'],
              ['glücklich', 'feliz'],
              ['traurig', 'triste'],
            ],
            ['de-mude', 'de-gesund', 'de-glucklich', 'de-traurig'],
            { id: 'de.ex.pdxg4z5d3y9qc6' },
          ),
          ex.listenChoice(
            'Ich bin heute sehr müde.',
            ['Ich bin heute sehr krank.', 'Ich bin heute nicht müde.', 'Bist du heute sehr müde?'],
            ['de-mude', 'de-krank'],
            { id: 'de.ex.jvmsvp1wdbmvfy' },
          ),
          ex.fillBlank(
            'Meine Mutter ist ___.',
            'Mi madre está enferma.',
            'krank',
            ['gesund', 'müde', 'traurig'],
            ['de-krank'],
            {
              id: 'de.ex.350diqdxzku68z',
              skill: 'vocabulary',
              explanation: 'Krank es enfermo, y no cambia con una mujer: sie ist krank.',
            },
          ),
          ex.fillBlank(
            'Wir ___ glücklich.',
            'Estamos felices.',
            'sind',
            ['ist', 'bin', 'bist'],
            ['de-glucklich'],
            {
              id: 'de.ex.el6tr8kls5z62c',
              explanation: 'Con wir: wir sind. Glücklich no cambia en plural.',
            },
          ),
          question(
            'de.ex.top1wir0tib6ci',
            TELEFON,
            '¿Qué le pasa a Max?',
            'Está enfermo y muy cansado.',
            ['Está triste.', 'Está sano y feliz.', 'Tiene hambre.'],
            ['de-krank', 'de-mude'],
            'Max dice «Ich bin krank» y «ich bin sehr müde».',
          ),
          question(
            'de.ex.u1z3mhp3w4l7mv',
            TELEFON,
            '¿Qué le dice la abuela al final?',
            'Que duerma mucho.',
            ['Que coma algo.', 'Que vaya al médico.', 'Que la llame mañana.'],
            ['de-mude'],
            'La abuela dice «Dann schlaf viel!»: entonces duerme mucho.',
          ),
          ex.translateWrite(
            'Estoy cansado, pero no estoy enfermo.',
            'Ich bin müde, aber ich bin nicht krank.',
            ['de-mude', 'de-krank'],
            { id: 'de.ex.ms1xzsuwyczi5t', acceptedAnswers: ['Ich bin müde, aber nicht krank.'] },
          ),
          ex.shortAnswer(
            "Wie geht's? Bist du krank?",
            '¿Cómo estás? ¿Estás enfermo? (Responde que no, que estás sano y feliz.)',
            'Nein, ich bin gesund und glücklich.',
            [
              'Nein, ich bin gesund und glücklich!',
              'Nein. Ich bin gesund und glücklich.',
              'Nein, ich bin nicht krank. Ich bin gesund und glücklich.',
            ],
            ['de-gesund', 'de-glucklich'],
            { id: 'de.ex.3ul2c89yworolw' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Nett, lustig, jung',
        objective: 'Decir cómo es una persona: su carácter y su aspecto.',
        intro: {
          explanation:
            'Para decir cómo es alguien también se usa sein: er ist nett (es amable), sie ist jung (es joven). La pregunta es wie ist …? (¿cómo es…?). Ojo con el falso amigo: nett no es «neto», es amable o simpático. Lustig es divertido o gracioso. Hübsch es guapo o lindo, para personas; schön sirve para todo: das Haus ist schön.',
          examples: [
            {
              target: 'Wie ist dein Bruder? — Er ist sehr nett.',
              base: '¿Cómo es tu hermano? — Es muy amable.',
            },
            {
              target: 'Meine Oma ist alt, aber lustig.',
              base: 'Mi abuela es mayor, pero divertida.',
            },
          ],
        },
        takeaways: [
          'Describes a alguien con wie ist …? y er / sie ist + adjetivo.',
          'Usas nett, lustig, jung y hübsch para el carácter y el aspecto.',
        ],
        exercises: [
          ex.translationChoice('nett', 'amable', ['divertido', 'joven', 'triste'], ['de-nett'], {
            id: 'de.ex.8lzakfols41iye',
            explanation: 'Falso amigo: nett es amable o simpático, no «neto».',
          }),
          ex.translationChoice(
            'lustig',
            'divertido',
            ['amable', 'guapo', 'cansado'],
            ['de-lustig'],
            {
              id: 'de.ex.dafz04yku6dcie',
            },
          ),
          ex.matchPairs(
            [
              ['jung', 'joven'],
              ['hübsch', 'guapo'],
              ['nett', 'amable'],
              ['lustig', 'divertido'],
            ],
            ['de-jung', 'de-hubsch', 'de-nett', 'de-lustig'],
            { id: 'de.ex.5sdw6nk3ce6c9u' },
          ),
          ex.listenChoice(
            'Mein Opa ist alt, aber sehr lustig.',
            [
              'Mein Opa ist jung und sehr lustig.',
              'Meine Oma ist alt, aber sehr lustig.',
              'Mein Opa ist alt, aber sehr nett.',
            ],
            ['de-lustig'],
            { id: 'de.ex.03u9ukj0j6svmu' },
          ),
          ex.fillBlank(
            'Die Lehrerin ist ___ und sehr nett.',
            'La profesora es joven y muy amable.',
            'jung',
            ['alt', 'krank', 'müde'],
            ['de-jung', 'de-nett'],
            { id: 'de.ex.n75pqqkl9xw5te', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Wie ___ dein Bruder? — Er ist lustig.',
            '¿Cómo es tu hermano? — Es divertido.',
            'ist',
            ['bist', 'sind', 'hat'],
            ['de-lustig'],
            {
              id: 'de.ex.r5fhjqrdh4fmtj',
              explanation: 'Wie ist …? pregunta cómo es alguien. Dein Bruder es er: ist.',
            },
          ),
          ex.translationChoice('hübsch', 'guapo', ['triste', 'viejo', 'sano'], ['de-hubsch'], {
            id: 'de.ex.i4l5kc3jsxti89',
            explanation: 'Hübsch es guapo o lindo, sobre todo para personas.',
          }),
          ex.orderWords(
            'Meine Schwester ist sehr hübsch.',
            'Mi hermana es muy guapa.',
            ['de-hubsch'],
            {
              id: 'de.ex.8r2mtp3odfebwx',
            },
          ),
          ex.translateWrite(
            'Mi compañero de trabajo es joven y muy amable.',
            'Mein Kollege ist jung und sehr nett.',
            ['de-jung', 'de-nett'],
            { id: 'de.ex.adcjc2nnpvwwto' },
          ),
          ex.shortAnswer(
            'Wie ist dein Vater?',
            '¿Cómo es tu padre? (Responde que es divertido y amable.)',
            'Er ist lustig und nett.',
            [
              'Mein Vater ist lustig und nett.',
              'Er ist nett und lustig.',
              'Er ist sehr lustig und nett.',
            ],
            ['de-lustig', 'de-nett'],
            { id: 'de.ex.73ojni6ulrtt1s' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Haare und Augen',
        objective: 'Describir el pelo y los ojos de una persona.',
        intro: {
          explanation:
            'El pelo en alemán es plural: die Haare (literalmente «los pelos»), así que el verbo va en plural: meine Haare sind lang. Para describir a alguien se usa haben: sie hat lange Haare und blaue Augen. Cuando el adjetivo va delante del sustantivo en plural, lleva -e: lange Haare, kurze Haare, braune Augen. Después de sein, no: die Haare sind kurz. Blond (rubio) funciona igual: blonde Haare.',
          examples: [
            {
              target: 'Anna hat lange Haare und blaue Augen.',
              base: 'Anna tiene el pelo largo y los ojos azules.',
            },
            { target: 'Meine Haare sind kurz.', base: 'Tengo el pelo corto.' },
          ],
        },
        takeaways: [
          'Describes el pelo y los ojos con haben: er hat kurze Haare und braune Augen.',
          'Die Haare es plural: die Haare sind lang.',
        ],
        exercises: [
          ex.translationChoice(
            'die Haare',
            'el pelo',
            ['los ojos', 'la cabeza', 'la mano'],
            ['de-haare'],
            {
              id: 'de.ex.w0trr7h8dtey3d',
              explanation: 'Die Haare es plural en alemán; en español decimos el pelo.',
            },
          ),
          ex.translationChoice(
            'die Augen',
            'los ojos',
            ['el pelo', 'las orejas', 'las manos'],
            ['de-augen'],
            { id: 'de.ex.gyiinisqh750az' },
          ),
          ex.matchPairs(
            [
              ['lang', 'largo'],
              ['kurz', 'corto'],
              ['braun', 'castaño'],
              ['die Augen', 'los ojos'],
            ],
            ['de-lang', 'de-kurz', 'de-braun', 'de-augen'],
            { id: 'de.ex.pkeg0izry3qe4e' },
          ),
          ex.listenChoice(
            'Paul hat kurze Haare und braune Augen.',
            [
              'Paul hat lange Haare und braune Augen.',
              'Paul hat kurze Haare und blaue Augen.',
              'Paul hat kurze, blonde Haare.',
            ],
            ['de-kurz', 'de-haare', 'de-braun', 'de-augen'],
            { id: 'de.ex.u9qpk1bhuptzgh' },
          ),
          ex.fillBlank(
            'Lena hat ___ Haare.',
            'Lena tiene el pelo largo.',
            'lange',
            ['lang', 'kurze', 'kurz'],
            ['de-lang', 'de-haare'],
            {
              id: 'de.ex.izvqa63sbiwsyj',
              explanation:
                'Delante de Haare el adjetivo lleva -e: lange Haare. Lang sin -e va después de sein: die Haare sind lang.',
            },
          ),
          ex.fillBlank(
            'Meine Haare ___ kurz.',
            'Tengo el pelo corto.',
            'sind',
            ['ist', 'hat', 'bin'],
            ['de-haare', 'de-kurz'],
            {
              id: 'de.ex.xx6f49f2eyxt8b',
              explanation: 'Die Haare es plural: sind, como «los pelos son».',
            },
          ),
          ex.translationChoice('braun', 'castaño', ['rubio', 'negro', 'azul'], ['de-braun'], {
            id: 'de.ex.2txgp9mj4ukwi7',
            explanation: 'Braun es marrón; para el pelo se traduce castaño.',
          }),
          ex.listenChoice(
            'Sie hat blonde Haare und grüne Augen.',
            [
              'Sie hat braune Haare und grüne Augen.',
              'Sie hat blonde Haare und blaue Augen.',
              'Er hat blonde Haare und grüne Augen.',
            ],
            ['de-haare', 'de-augen'],
            { id: 'de.ex.8k8imjbcmv71zp' },
          ),
          ex.translateWrite(
            'Mi hermana tiene el pelo largo y los ojos azules.',
            'Meine Schwester hat lange Haare und blaue Augen.',
            ['de-lang', 'de-haare', 'de-augen'],
            { id: 'de.ex.okkjx3m7zkczpb' },
          ),
          ex.shortAnswer(
            'Wie sind deine Haare?',
            '¿Cómo es tu pelo? (Responde que es corto y castaño.)',
            'Meine Haare sind kurz und braun.',
            [
              'Sie sind kurz und braun.',
              'Kurz und braun.',
              'Ich habe kurze, braune Haare.',
              'Ich habe kurze braune Haare.',
            ],
            ['de-haare', 'de-kurz', 'de-braun'],
            { id: 'de.ex.t5zjiyw5saobws' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Sehr, ziemlich, ein bisschen',
        objective: 'Matizar un adjetivo: muy, bastante, un poco.',
        intro: {
          explanation:
            'Para matizar un adjetivo se pone una palabra delante: sehr (muy), ziemlich (bastante), ein bisschen (un poco). Ich bin ein bisschen müde: estoy un poco cansado. Ziemlich se usa muchísimo en alemán y suena muy natural: das ist ziemlich teuer. Ein bisschen es una expresión fija: no cambia nunca (nada de «eine bisschen»).',
          examples: [
            { target: 'Ich bin ein bisschen müde.', base: 'Estoy un poco cansada.' },
            { target: 'Die Jacke ist ziemlich teuer.', base: 'La chaqueta es bastante cara.' },
          ],
        },
        takeaways: [
          'Matizas un adjetivo con sehr, ziemlich o ein bisschen delante.',
          'Ein bisschen no cambia: ein bisschen müde, ein bisschen traurig.',
        ],
        exercises: [
          ex.translationChoice(
            'ziemlich',
            'bastante',
            ['muy', 'un poco', 'nunca'],
            ['de-ziemlich'],
            {
              id: 'de.ex.xp1xcf55x7ki6u',
            },
          ),
          ex.translationChoice(
            'ein bisschen',
            'un poco',
            ['bastante', 'muy', 'también'],
            ['de-ein-bisschen'],
            { id: 'de.ex.1k4r60jjmwcxyh' },
          ),
          ex.listenChoice(
            'Ich bin ein bisschen traurig.',
            ['Ich bin ziemlich traurig.', 'Ich bin sehr traurig.', 'Ich bin ein bisschen müde.'],
            ['de-ein-bisschen', 'de-traurig'],
            { id: 'de.ex.e1qed7gesw7jb7' },
          ),
          ex.fillBlank(
            'Das Buch ist ___ lang.',
            'El libro es bastante largo.',
            'ziemlich',
            ['sehr', 'ein bisschen', 'nicht'],
            ['de-ziemlich', 'de-lang'],
            { id: 'de.ex.87loeld81j5p0n', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Mein Opa ist ___ bisschen krank.',
            'Mi abuelo está un poco enfermo.',
            'ein',
            ['eine', 'einen', 'kein'],
            ['de-ein-bisschen', 'de-krank'],
            {
              id: 'de.ex.e6lwojaqzejbqz',
              explanation: 'Ein bisschen es una expresión fija: no cambia con el género.',
            },
          ),
          ex.matchPairs(
            [
              ['sehr', 'muy'],
              ['ziemlich', 'bastante'],
              ['ein bisschen', 'un poco'],
              ['nicht', 'no'],
            ],
            ['de-ziemlich', 'de-ein-bisschen'],
            { id: 'de.ex.4mwdhfjb3ft97c' },
          ),
          question(
            'de.ex.p0vkn00ssdmvvg',
            LEHRERIN,
            '¿Cómo es la profesora nueva?',
            'Joven y muy amable.',
            ['Mayor y muy amable.', 'Joven y un poco triste.', 'Alta y bastante seria.'],
            ['de-jung', 'de-nett'],
            'Felix dice «Sie ist jung und sehr nett».',
          ),
          question(
            'de.ex.imxw3kqpkfry7u',
            LEHRERIN,
            '¿Es divertida la profesora?',
            'Sí, bastante divertida.',
            ['No, nada divertida.', 'Sí, muy divertida.', 'No lo dice.'],
            ['de-ziemlich', 'de-lustig'],
            'Felix responde «Ja, ziemlich lustig!»: ziemlich es bastante, no muy.',
          ),
          ex.translateWrite(
            'Hoy estoy un poco cansado.',
            'Heute bin ich ein bisschen müde.',
            ['de-ein-bisschen', 'de-mude'],
            {
              id: 'de.ex.86x6ikasmq7gvd',
              acceptedAnswers: ['Ich bin heute ein bisschen müde.'],
              explanation: 'Con heute al principio, el verbo va segundo: heute bin ich…',
            },
          ),
          ex.shortAnswer(
            'Ist die Jacke teuer?',
            '¿La chaqueta es cara? (Responde que sí, que es bastante cara.)',
            'Ja, sie ist ziemlich teuer.',
            [
              'Ja, ziemlich teuer.',
              'Ja, die Jacke ist ziemlich teuer.',
              'Ja, sie ist ziemlich teuer!',
            ],
            ['de-ziemlich'],
            { id: 'de.ex.waemd1jomstrzz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'So ist meine Familie',
        objective: 'Describir a una persona completa: cómo es, cómo está y su aspecto.',
        intro: {
          explanation:
            'Para describir a alguien se combinan sein y haben: mein Bruder ist jung und lustig (cómo es), er hat kurze Haare und braune Augen (su aspecto). Para cómo está hoy, heute: heute ist er ein bisschen traurig. Recuerda el verbo en segundo lugar: si empiezas con heute, el sujeto va después del verbo.',
          examples: [
            {
              target: 'Mein Bruder ist jung und lustig.',
              base: 'Mi hermano es joven y divertido.',
            },
            { target: 'Heute ist er ein bisschen traurig.', base: 'Hoy está un poco triste.' },
          ],
        },
        takeaways: [
          'Describes a una persona con sein (cómo es) y haben (pelo y ojos).',
          'Con heute al principio, el verbo va segundo: heute ist sie müde.',
        ],
        exercises: [
          question(
            'de.ex.mw8cjzxiat1run',
            NACHRICHT,
            '¿Cómo es el pelo de Klara?',
            'Largo y castaño.',
            ['Corto y castaño.', 'Largo y rubio.', 'Corto y negro.'],
            ['de-haare', 'de-lang', 'de-braun'],
            'Mia escribe «Sie hat lange, braune Haare».',
          ),
          question(
            'de.ex.293wd7kszc4kav',
            NACHRICHT,
            '¿Cómo es Klara?',
            'Joven, bastante alta y muy amable.',
            [
              'Mayor, baja y divertida.',
              'Joven, baja y un poco triste.',
              'Mayor, alta y muy seria.',
            ],
            ['de-jung', 'de-ziemlich', 'de-nett'],
            'El mensaje dice «Sie ist jung und ziemlich groß» y «Sie ist sehr nett!».',
          ),
          ex.listenChoice(
            'Heute ist Tim ziemlich glücklich.',
            [
              'Heute ist Tim ziemlich traurig.',
              'Heute ist Tim sehr glücklich.',
              'Heute bin ich ziemlich glücklich.',
            ],
            ['de-ziemlich', 'de-glucklich'],
            { id: 'de.ex.nw50290x2842qu' },
          ),
          ex.fillBlank(
            'Heute ___ meine Mutter müde.',
            'Hoy mi madre está cansada.',
            'ist',
            ['sind', 'hat', 'bist'],
            ['de-mude'],
            {
              id: 'de.ex.dicmhp29h9nmpg',
              explanation:
                'Con heute al principio, el verbo va segundo: heute ist meine Mutter müde.',
            },
          ),
          ex.orderWords('Heute ist mein Vater krank.', 'Hoy mi padre está enfermo.', ['de-krank'], {
            id: 'de.ex.1t0rqqfwmii9rw',
          }),
          ex.translationChoice('gesund', 'sano', ['enfermo', 'joven', 'corto'], ['de-gesund'], {
            id: 'de.ex.bt7g52s0j9085a',
          }),
          ex.fillBlank(
            'Emma ist klein und hat ___ Haare.',
            'Emma es baja y tiene el pelo rubio.',
            'blonde',
            ['blond', 'braune', 'braun'],
            ['de-haare'],
            {
              id: 'de.ex.qdrdh1mz9avdly',
              explanation: 'Rubio es blond; delante de Haare lleva -e: blonde Haare.',
            },
          ),
          ex.matchPairs(
            [
              ['traurig', 'triste'],
              ['krank', 'enfermo'],
              ['jung', 'joven'],
              ['kurz', 'corto'],
            ],
            ['de-traurig', 'de-krank', 'de-jung', 'de-kurz'],
            { id: 'de.ex.cu6lx66wwf7oi7' },
          ),
          ex.translateWrite(
            'Mi abuela es mayor, pero está sana y feliz.',
            'Meine Oma ist alt, aber gesund und glücklich.',
            ['de-gesund', 'de-glucklich'],
            {
              id: 'de.ex.ana1zas5ubqebz',
              acceptedAnswers: ['Meine Oma ist alt, aber sie ist gesund und glücklich.'],
            },
          ),
          ex.shortAnswer(
            'Wie ist deine Mutter?',
            '¿Cómo es tu madre? (Responde que es bastante joven y tiene el pelo largo.)',
            'Sie ist ziemlich jung und hat lange Haare.',
            [
              'Meine Mutter ist ziemlich jung und hat lange Haare.',
              'Sie ist ziemlich jung. Sie hat lange Haare.',
              'Sie ist ziemlich jung und sie hat lange Haare.',
            ],
            ['de-ziemlich', 'de-jung', 'de-lang'],
            { id: 'de.ex.krhp9qkt28j3x7' },
          ),
        ],
      },
    ],
  },
};
