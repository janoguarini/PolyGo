import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U12 «Preguntas y compras» (docs/DE_A1_A2.md): preguntar con wer y wann (verbo en
 * segundo lugar), nombrar la ropa con su artículo, decir qué necesitas con brauchen + einen / eine,
 * preguntar el precio con wie viel kostet das? (kosten en plural), decir si algo es teuer o billig y
 * elegir con ich nehme (du nimmst) + acusativo (den Pullover).
 * Contraste con el español: wer es «quién» y wo, «dónde»; die Hose (el pantalón) es femenino y
 * singular, das Hemd (la camisa) neutro; die Schuhe es plural. Cultura: las tiendas cierran los
 * domingos (sonntags ist das Geschäft zu); Euro se dice «óiro».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GESCHAEFT = dialogue(
  'de.stim.a1-u12-geschaeft',
  'Lukas entra a una tienda de ropa y lo atiende la señora Müller.',
  [
    ['Frau Müller', 'Guten Tag! Kann ich Ihnen helfen?'],
    ['Lukas', 'Ja, bitte. Ich brauche einen Pullover.'],
    ['Frau Müller', 'Wir haben Pullover in Blau, Grün und Schwarz.'],
    ['Lukas', 'Ich mag Blau. Aber der Pullover ist klein.'],
    ['Frau Müller', 'Hier ist eine andere Größe.'],
    ['Lukas', 'Danke, die Größe ist gut!'],
  ],
  DE_A1_RATE,
);

const MARKT = dialogue(
  'de.stim.a1-u12-markt',
  'Anna mira ropa usada en un mercado de pulgas.',
  [
    ['Anna', 'Entschuldigung, wie viel kostet die Jacke?'],
    ['Herr Schmidt', 'Die Jacke kostet zwanzig Euro.'],
    ['Anna', 'Zwanzig Euro? Das ist zu teuer!'],
    ['Herr Schmidt', 'Und das Kleid? Es kostet acht Euro.'],
    ['Anna', 'Acht Euro? Das ist billig!'],
  ],
  DE_A1_RATE,
);

const SCHILD = reading(
  'de.stim.a1-u12-schild',
  'notice',
  'Un cartel en la puerta de una tienda de ropa.',
  [
    'Jacken: zwanzig Euro',
    'Hemden: zehn Euro',
    'Schuhe: zwölf Euro',
    'Kleider: acht Euro',
    'Sonntags ist das Geschäft zu.',
  ],
  { title: 'Geschäft Weber' },
);

export const DE_A1_U12: DeUnitDef = {
  names: [],
  support: ['kosten', 'den', 'welche', 'helfen', 'andere', 'nimmst'],
  unit: {
    position: 12,
    title: 'Preguntas y compras',
    titleEn: 'Was kostet das?',
    description:
      'Wer y wann, la ropa con su artículo, brauchen y kaufen, wie viel kostet das?, teuer y billig, ich nehme den Pullover (du nimmst).',
    emoji: '🛍️',
    objective:
      'Puedes hacer preguntas con wer y wann, nombrar la ropa, decir qué necesitas, preguntar el precio, decir si algo es caro o barato y elegir qué te llevas.',
    grammar: {
      title: 'Wer, wann, wie viel · ich nehme den Pullover',
      explanation:
        'Las preguntas con palabra W llevan el verbo en segundo lugar: Wer kauft das Brot? Wann gehst du einkaufen? Ojo: wer es «quién», no «dónde» (wo). Para el precio: wie viel kostet das?, y en plural wie viel kosten die Schuhe? Con brauchen, kaufen y nehmen, el masculino cambia: der Pullover → ich brauche einen Pullover, ich nehme den Pullover. Die, das y el plural no cambian. Nehmen es irregular con du: du nimmst.',
      examples: [
        { target: 'Wer kauft das Brot?', base: '¿Quién compra el pan?' },
        { target: 'Wie viel kostet das? — Zehn Euro.', base: '¿Cuánto cuesta? — Diez euros.' },
        { target: 'Ich nehme den Pullover.', base: 'Me llevo el suéter.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U12). Sin revisión nativa: revisar «zu» como «cerrado» (Sonntags ist das Geschäft zu), «Wir haben Pullover in Blau, Grün und Schwarz», los precios bajos (sólo números hasta 20 de U3) y la traducción de ich nehme como «me llevo». den, welche, andere, helfen y nimmst van como apoyo.',
    },
    words: [
      w(
        'de-wer',
        'wer',
        'quién',
        'Wer ist das? — Das ist mein Bruder.',
        '¿Quién es? — Es mi hermano.',
        ['questions'],
      ),
      w('de-wann', 'wann', 'cuándo', 'Wann gehst du einkaufen?', '¿Cuándo vas de compras?', [
        'questions',
      ]),
      w(
        'de-wie-viel-kostet-das',
        'wie viel kostet das?',
        '¿cuánto cuesta?',
        'Wie viel kostet das? — Zehn Euro.',
        '¿Cuánto cuesta? — Diez euros.',
        ['shopping', 'questions'],
        {
          emoji: '💶',
          acceptedTexts: ['wieviel kostet das?', 'was kostet das?'],
          acceptedTranslations: ['¿cuánto vale?', '¿cuánto cuesta esto?'],
        },
      ),
      w(
        'de-teuer',
        'teuer',
        'caro',
        'Die Jacke ist zu teuer.',
        'La chaqueta es demasiado cara.',
        ['shopping'],
        { acceptedTranslations: ['cara'] },
      ),
      w(
        'de-billig',
        'billig',
        'barato',
        'Das Hemd ist billig.',
        'La camisa es barata.',
        ['shopping'],
        {
          acceptedTranslations: ['barata'],
        },
      ),
      w(
        'de-kaufen',
        'kaufen',
        'comprar',
        'Ich kaufe heute Brot.',
        'Hoy compro pan.',
        ['shopping'],
        {
          emoji: '🛒',
        },
      ),
      w(
        'de-brauchen',
        'brauchen',
        'necesitar',
        'Ich brauche einen Pullover.',
        'Necesito un suéter.',
        ['shopping'],
      ),
      w(
        'de-hose',
        'die Hose',
        'el pantalón',
        'Die Hose ist schwarz.',
        'El pantalón es negro.',
        ['clothes'],
        { emoji: '👖', acceptedTranslations: ['los pantalones'] },
      ),
      w(
        'de-hemd',
        'das Hemd',
        'la camisa',
        'Das Hemd ist weiß.',
        'La camisa es blanca.',
        ['clothes'],
        {
          emoji: '👔',
        },
      ),
      w(
        'de-jacke',
        'die Jacke',
        'la chaqueta',
        'Ich brauche eine Jacke.',
        'Necesito una chaqueta.',
        ['clothes'],
        { emoji: '🧥', acceptedTranslations: ['la campera', 'la chamarra'] },
      ),
      w(
        'de-schuhe',
        'die Schuhe',
        'los zapatos',
        'Die Schuhe sind neu.',
        'Los zapatos son nuevos.',
        ['clothes'],
        { emoji: '👞' },
      ),
      w(
        'de-kleid',
        'das Kleid',
        'el vestido',
        'Das Kleid ist sehr schön.',
        'El vestido es muy lindo.',
        ['clothes'],
        { emoji: '👗' },
      ),
      w(
        'de-pullover',
        'der Pullover',
        'el suéter',
        'Der Pullover ist blau.',
        'El suéter es azul.',
        ['clothes'],
        { emoji: '🧶', acceptedTranslations: ['el jersey', 'el pulóver', 'el buzo'] },
      ),
      w(
        'de-grosse',
        'die Größe',
        'la talla',
        'Welche Größe haben Sie?',
        '¿Qué talla tiene?',
        ['shopping'],
        { acceptedTexts: ['die Grösse'], acceptedTranslations: ['el talle'] },
      ),
      w(
        'de-geschaft',
        'das Geschäft',
        'la tienda',
        'Sonntags ist das Geschäft zu.',
        'Los domingos la tienda está cerrada.',
        ['shopping', 'city'],
        { emoji: '🏬', acceptedTranslations: ['el negocio'] },
      ),
      w(
        'de-ich-nehme',
        'ich nehme',
        'me llevo',
        'Ich nehme die Jacke.',
        'Me llevo la chaqueta.',
        ['shopping', 'verbs'],
        { acceptedTranslations: ['tomo', 'yo tomo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Wer? Wann?',
        objective: 'Preguntar quién y cuándo, y decir qué compras y qué necesitas.',
        intro: {
          explanation:
            'Las preguntas con palabra W ponen el verbo en segundo lugar: Wer kauft das Brot? Wann gehst du einkaufen? Cuidado: wer es «quién» (no «dónde», que es wo). Kaufen es comprar y einkaufen, hacer las compras. Brauchen es necesitar: ich brauche, du brauchst.',
          examples: [
            { target: 'Wer kauft das Brot?', base: '¿Quién compra el pan?' },
            { target: 'Wann gehst du einkaufen?', base: '¿Cuándo vas de compras?' },
          ],
        },
        takeaways: [
          'Preguntas con wer (quién) y wann (cuándo), con el verbo en segundo lugar.',
          'Dices qué compras y qué necesitas con kaufen y brauchen.',
        ],
        exercises: [
          ex.translationChoice('wer', 'quién', ['dónde', 'cuándo', 'qué'], ['de-wer'], {
            id: 'de.ex.e0lmc5qqx3y2n4',
            explanation: 'Wer es quién; dónde es wo. No lo confundas con el inglés where.',
          }),
          ex.translationChoice('wann', 'cuándo', ['quién', 'dónde', 'cuánto'], ['de-wann'], {
            id: 'de.ex.69hnxkfhl8hr1q',
          }),
          ex.matchPairs(
            [
              ['wer', 'quién'],
              ['wann', 'cuándo'],
              ['kaufen', 'comprar'],
              ['brauchen', 'necesitar'],
            ],
            ['de-wer', 'de-wann', 'de-kaufen', 'de-brauchen'],
            { id: 'de.ex.ctrv2qvg9f974f' },
          ),
          ex.listenChoice(
            'Wer kauft das Brot?',
            ['Wer kauft den Käse?', 'Wann kaufst du das Brot?', 'Wo kauft er das Brot?'],
            ['de-wer', 'de-kaufen'],
            { id: 'de.ex.37ujnvdwook0mw' },
          ),
          ex.fillBlank(
            '___ gehst du einkaufen? — Heute Abend.',
            '¿Cuándo vas de compras? — Esta noche.',
            'Wann',
            ['Wer', 'Wo', 'Was'],
            ['de-wann'],
            { id: 'de.ex.o6sw6m5z3qw8jv', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich ___ einen Tisch.',
            'Necesito una mesa.',
            'brauche',
            ['brauchst', 'braucht', 'brauchen'],
            ['de-brauchen'],
            {
              id: 'de.ex.lfgu3bgdf4vzgk',
              explanation:
                'Con ich: ich brauche. Tisch es der, así que después de brauchen va einen Tisch.',
            },
          ),
          ex.translationChoice(
            'kaufen',
            'comprar',
            ['necesitar', 'pagar', 'tomar'],
            ['de-kaufen'],
            { id: 'de.ex.5vy1zrsun3cnc0' },
          ),
          ex.listenChoice(
            'Was brauchst du?',
            ['Was kaufst du?', 'Wann brauchst du das?', 'Wer braucht das?'],
            ['de-brauchen'],
            { id: 'de.ex.46urv1xvukttgw' },
          ),
          ex.translateWrite(
            '¿Quién compra la leche?',
            'Wer kauft die Milch?',
            ['de-wer', 'de-kaufen'],
            { id: 'de.ex.ddaymcotn7muc1' },
          ),
          ex.shortAnswer(
            'Wann kaufst du das Brot?',
            '¿Cuándo compras el pan? (Responde que lo compras hoy.)',
            'Ich kaufe das Brot heute.',
            ['Heute.', 'Ich kaufe es heute.', 'Heute kaufe ich das Brot.'],
            ['de-wann', 'de-kaufen'],
            { id: 'de.ex.uhuhns0h2nkk3g' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Die Hose, das Hemd, die Jacke',
        objective: 'Nombrar la ropa con su artículo.',
        intro: {
          explanation:
            'La ropa también se aprende con su artículo, y no siempre coincide con el español: die Hose (el pantalón) es femenino y singular, das Hemd (la camisa) es neutro. Die Schuhe (los zapatos) es plural: en plural el artículo es siempre die y el verbo va en plural (die Schuhe sind…). Hemd se dice con una e corta y la d final suena como t.',
          examples: [
            { target: 'Ich brauche eine Jacke.', base: 'Necesito una chaqueta.' },
            { target: 'Die Schuhe sind schwarz.', base: 'Los zapatos son negros.' },
          ],
        },
        takeaways: [
          'Nombras la ropa con su artículo: die Hose, das Hemd, die Jacke, die Schuhe.',
          'Con el plural usas die y sind: die Schuhe sind neu.',
        ],
        exercises: [
          ex.imageChoice('👖', 'die Hose', ['das Hemd', 'die Jacke', 'die Schuhe'], ['de-hose'], {
            id: 'de.ex.7dqhkym67mfba3',
          }),
          ex.imageChoice('👞', 'die Schuhe', ['die Hose', 'das Hemd', 'die Jacke'], ['de-schuhe'], {
            id: 'de.ex.bt2g9ze29h4qud',
          }),
          ex.matchPairs(
            [
              ['die Hose', 'el pantalón'],
              ['das Hemd', 'la camisa'],
              ['die Jacke', 'la chaqueta'],
              ['die Schuhe', 'los zapatos'],
            ],
            ['de-hose', 'de-hemd', 'de-jacke', 'de-schuhe'],
            { id: 'de.ex.8ikrmdoauiif7h' },
          ),
          ex.listenChoice(
            'Ich brauche eine Jacke.',
            ['Ich brauche eine Hose.', 'Ich kaufe eine Jacke.', 'Ich brauche keine Jacke.'],
            ['de-jacke', 'de-brauchen'],
            { id: 'de.ex.oy9krdcwk9t21f' },
          ),
          ex.fillBlank(
            'Das ___ ist weiß.',
            'La camisa es blanca.',
            'Hemd',
            ['Hose', 'Jacke', 'Schuhe'],
            ['de-hemd'],
            {
              id: 'de.ex.qt8r637j9aa0xx',
              skill: 'vocabulary',
              explanation: 'Hemd es neutro: das Hemd.',
            },
          ),
          ex.fillBlank(
            'Die Schuhe ___ schwarz.',
            'Los zapatos son negros.',
            'sind',
            ['ist', 'bist', 'bin'],
            ['de-schuhe'],
            { id: 'de.ex.3p5ttk6yf9oqvh', explanation: 'Die Schuhe es plural: die Schuhe sind.' },
          ),
          ex.translationChoice(
            'die Hose',
            'el pantalón',
            ['la camisa', 'la chaqueta', 'los zapatos'],
            ['de-hose'],
            {
              id: 'de.ex.xcmlq9lr276qwu',
              explanation: 'Die Hose es femenino y singular: un pantalón es eine Hose.',
            },
          ),
          ex.listenChoice(
            'Die Jacke ist rot und das Hemd ist blau.',
            [
              'Die Jacke ist blau und das Hemd ist rot.',
              'Die Hose ist rot und das Hemd ist blau.',
              'Die Jacke ist rot und die Hose ist blau.',
            ],
            ['de-jacke', 'de-hemd'],
            { id: 'de.ex.akhx6tsxu10wbz' },
          ),
          ex.translateWrite(
            'Necesito zapatos.',
            'Ich brauche Schuhe.',
            ['de-brauchen', 'de-schuhe'],
            {
              id: 'de.ex.6evb4t4obagf9s',
            },
          ),
          ex.shortAnswer(
            'Was brauchst du?',
            '¿Qué necesitas? (Responde que necesitas una chaqueta.)',
            'Ich brauche eine Jacke.',
            ['Eine Jacke.', 'Ich brauche eine Jacke, bitte.'],
            ['de-brauchen', 'de-jacke'],
            { id: 'de.ex.74a51qhy9hr656' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Das Kleid, der Pullover, die Größe',
        objective: 'Pedir ropa en una tienda y hablar de la talla.',
        intro: {
          explanation:
            'En una tienda (das Geschäft) te preguntan Kann ich Ihnen helfen? (¿puedo ayudarle?) y Welche Größe haben Sie? (¿qué talla tiene?). Pullover es masculino, así que con brauchen y kaufen cambia: ich brauche einen Pullover. Cultura: en Alemania casi todas las tiendas cierran los domingos; en la calle se dice que están zu (cerradas).',
          examples: [
            {
              target: 'Kann ich Ihnen helfen? — Ja, ich brauche einen Pullover.',
              base: '¿Puedo ayudarle? — Sí, necesito un suéter.',
            },
            { target: 'Welche Größe haben Sie?', base: '¿Qué talla tiene?' },
          ],
        },
        takeaways: [
          'Nombras das Kleid, der Pullover, die Größe y das Geschäft.',
          'Pides lo que necesitas con ich brauche einen / eine / ein…',
        ],
        exercises: [
          ex.imageChoice(
            '👗',
            'das Kleid',
            ['der Pullover', 'das Hemd', 'die Hose'],
            ['de-kleid'],
            {
              id: 'de.ex.vws7zdzuxlc1ra',
            },
          ),
          ex.translationChoice(
            'die Größe',
            'la talla',
            ['la tienda', 'la chaqueta', 'el vestido'],
            ['de-grosse'],
            { id: 'de.ex.bhl2cgwkeyy73l' },
          ),
          ex.matchPairs(
            [
              ['das Kleid', 'el vestido'],
              ['der Pullover', 'el suéter'],
              ['die Größe', 'la talla'],
              ['das Geschäft', 'la tienda'],
            ],
            ['de-kleid', 'de-pullover', 'de-grosse', 'de-geschaft'],
            { id: 'de.ex.py0lm29c8v04ax' },
          ),
          ex.listenChoice(
            'Welche Größe haben Sie?',
            ['Welche Größe hast du?', 'Welche Jacke haben Sie?', 'Haben Sie eine andere Größe?'],
            ['de-grosse'],
            { id: 'de.ex.vje2okrww2zfz1' },
          ),
          ex.fillBlank(
            'Ich brauche ___ Pullover.',
            'Necesito un suéter.',
            'einen',
            ['eine', 'ein', 'der'],
            ['de-pullover', 'de-brauchen'],
            {
              id: 'de.ex.uoslvpva9i86aq',
              explanation: 'Pullover es masculino: con brauchen, ein → einen.',
            },
          ),
          ex.fillBlank(
            'Sonntags ist das ___ zu.',
            'Los domingos la tienda está cerrada.',
            'Geschäft',
            ['Kleid', 'Größe', 'Hemd'],
            ['de-geschaft'],
            {
              id: 'de.ex.be6igzj74v0kaq',
              skill: 'vocabulary',
              explanation:
                'En Alemania casi todas las tiendas cierran los domingos. En el habla de todos los días, zu es «cerrado».',
            },
          ),
          question(
            'de.ex.mpxgb3wgq57p8n',
            GESCHAEFT,
            '¿Qué necesita Lukas?',
            'Un suéter.',
            ['Una chaqueta.', 'Un pantalón.', 'Una camisa.'],
            ['de-pullover', 'de-brauchen'],
            'Lukas dice «Ich brauche einen Pullover».',
          ),
          question(
            'de.ex.etk7yydcxcay2c',
            GESCHAEFT,
            '¿Qué problema tiene el primer suéter?',
            'Es pequeño.',
            ['Es caro.', 'No le gusta el color.', 'Es grande.'],
            ['de-grosse', 'de-pullover'],
            'Lukas dice «der Pullover ist klein» y la señora Müller le trae otra talla (eine andere Größe).',
          ),
          ex.translateWrite('El vestido es rojo.', 'Das Kleid ist rot.', ['de-kleid'], {
            id: 'de.ex.qnme3cj53q64mv',
          }),
          ex.shortAnswer(
            'Kann ich Ihnen helfen?',
            '¿Puedo ayudarle? (Responde que sí, que necesitas un suéter.)',
            'Ja, bitte. Ich brauche einen Pullover.',
            [
              'Ja, ich brauche einen Pullover.',
              'Ja, bitte, ich brauche einen Pullover.',
              'Ich brauche einen Pullover.',
            ],
            ['de-pullover', 'de-brauchen'],
            { id: 'de.ex.910wa6l2v2a7b4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Wie viel kostet das?',
        objective: 'Preguntar el precio y decir si algo es caro o barato.',
        intro: {
          explanation:
            'Para preguntar el precio: wie viel kostet das? (también, más corto, was kostet das?). Con plural, kosten: wie viel kosten die Schuhe? Euro se pronuncia «óiro». Teuer es caro y billig, barato; zu teuer es «demasiado caro». Ojo: el mismo zu significa también «cerrado», y está en zu Hause; el contexto lo aclara.',
          examples: [
            {
              target: 'Wie viel kostet das? — Zwanzig Euro.',
              base: '¿Cuánto cuesta? — Veinte euros.',
            },
            { target: 'Die Jacke ist zu teuer.', base: 'La chaqueta es demasiado cara.' },
          ],
        },
        takeaways: [
          'Preguntas el precio con wie viel kostet das? / wie viel kosten…?',
          'Dices si algo es teuer, zu teuer o billig.',
        ],
        exercises: [
          ex.translationChoice(
            'wie viel kostet das?',
            '¿cuánto cuesta?',
            ['¿quién es?', '¿cuándo es?', '¿qué es esto?'],
            ['de-wie-viel-kostet-das'],
            { id: 'de.ex.fxy4wbmj0h8ul4' },
          ),
          ex.translationChoice('teuer', 'caro', ['barato', 'grande', 'nuevo'], ['de-teuer'], {
            id: 'de.ex.ldexpam2bp4t2l',
          }),
          ex.translationChoice('billig', 'barato', ['caro', 'pequeño', 'lindo'], ['de-billig'], {
            id: 'de.ex.5ayubjrxn4wog2',
          }),
          ex.listenChoice(
            'Die Schuhe kosten zwölf Euro.',
            [
              'Die Schuhe kosten zwanzig Euro.',
              'Die Schuhe kosten elf Euro.',
              'Das Hemd kostet zwölf Euro.',
            ],
            ['de-schuhe', 'de-wie-viel-kostet-das'],
            { id: 'de.ex.lr5xdo7p3yqrht' },
          ),
          ex.fillBlank(
            'Wie viel ___ die Schuhe?',
            '¿Cuánto cuestan los zapatos?',
            'kosten',
            ['kostet', 'koste', 'kostest'],
            ['de-wie-viel-kostet-das', 'de-schuhe'],
            { id: 'de.ex.tkm3srbffzf48g', explanation: 'Con plural: die Schuhe kosten.' },
          ),
          ex.fillBlank(
            'Zwanzig Euro? Das ist zu ___!',
            '¿Veinte euros? ¡Es demasiado caro!',
            'teuer',
            ['billig', 'klein', 'neu'],
            ['de-teuer'],
            { id: 'de.ex.hbfh46n11921xi', skill: 'vocabulary' },
          ),
          question(
            'de.ex.wch43o68otm75u',
            MARKT,
            '¿Por qué Anna no compra la chaqueta?',
            'Porque es demasiado cara.',
            ['Porque es pequeña.', 'Porque no le gusta el color.', 'Porque no hay su talla.'],
            ['de-teuer', 'de-jacke'],
            'Anna dice «Zwanzig Euro? Das ist zu teuer!».',
          ),
          question(
            'de.ex.o7xvcds03ukvjh',
            MARKT,
            '¿Cuánto cuesta el vestido y qué opina Anna?',
            'Ocho euros, y le parece barato.',
            [
              'Veinte euros, y le parece caro.',
              'Ocho euros, y le parece caro.',
              'Doce euros, y le parece barato.',
            ],
            ['de-wie-viel-kostet-das', 'de-kleid', 'de-billig'],
            'Herr Schmidt dice «Es kostet acht Euro» y Anna responde «Das ist billig!».',
          ),
          ex.translateWrite(
            'El pantalón es barato.',
            'Die Hose ist billig.',
            ['de-hose', 'de-billig'],
            {
              id: 'de.ex.mhc3me3r7ewfbn',
            },
          ),
          ex.shortAnswer(
            'Wie viel kostet das Hemd?',
            '¿Cuánto cuesta la camisa? (Responde que cuesta diez euros.)',
            'Das Hemd kostet zehn Euro.',
            ['Zehn Euro.', 'Es kostet zehn Euro.', 'Das kostet zehn Euro.'],
            ['de-wie-viel-kostet-das', 'de-hemd'],
            { id: 'de.ex.ulbma5o1d36bcb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ich nehme den Pullover',
        objective: 'Decir qué te llevas y entender un cartel de precios.',
        intro: {
          explanation:
            'En la tienda, para decidir: ich nehme… (me llevo…). Nehmen cambia con du: du nimmst. Después de nehmen el masculino cambia: der Pullover → ich nehme den Pullover (o einen Pullover). Die, das y el plural no cambian: ich nehme die Jacke, das Hemd, die Schuhe.',
          examples: [
            { target: 'Ich nehme den Pullover.', base: 'Me llevo el suéter.' },
            { target: 'Nimmst du die Jacke?', base: '¿Te llevas la chaqueta?' },
          ],
        },
        takeaways: [
          'Dices qué te llevas con ich nehme + den / die / das.',
          'Usas du nimmst para preguntarle a un amigo.',
        ],
        exercises: [
          question(
            'de.ex.2iwkyew7wagrur',
            SCHILD,
            '¿Qué es lo más caro de la tienda?',
            'Las chaquetas.',
            ['Las camisas.', 'Los zapatos.', 'Los vestidos.'],
            ['de-jacke', 'de-teuer'],
            'Las Jacken cuestan zwanzig Euro; lo demás cuesta entre ocho y doce euros.',
          ),
          question(
            'de.ex.rhpm7spik0tmcv',
            SCHILD,
            '¿Cuándo no puedes comprar en esa tienda?',
            'Los domingos.',
            ['Los sábados.', 'Los lunes.', 'Por la mañana.'],
            ['de-geschaft', 'de-kaufen'],
            'El cartel dice «Sonntags ist das Geschäft zu».',
          ),
          ex.translationChoice(
            'ich nehme',
            'me llevo',
            ['compro', 'necesito', 'cuesta'],
            ['de-ich-nehme'],
            { id: 'de.ex.1oh4f184j6mybx' },
          ),
          ex.fillBlank(
            'Ich nehme ___ Pullover.',
            'Me llevo el suéter.',
            'den',
            ['der', 'die', 'das'],
            ['de-ich-nehme', 'de-pullover'],
            {
              id: 'de.ex.lz1tesd68l3jsb',
              explanation: 'Pullover es masculino: después de nehmen, der → den.',
            },
          ),
          ex.fillBlank(
            '___ du die Jacke?',
            '¿Te llevas la chaqueta?',
            'Nimmst',
            ['Nehme', 'Nehmt'],
            ['de-ich-nehme', 'de-jacke'],
            { id: 'de.ex.4kmw8fn49b6w7p', explanation: 'Con du, nehmen cambia: du nimmst.' },
          ),
          ex.listenChoice(
            'Ich nehme die Schuhe.',
            ['Ich nehme das Hemd.', 'Ich brauche die Schuhe.', 'Ich kaufe die Schuhe nicht.'],
            ['de-ich-nehme', 'de-schuhe'],
            { id: 'de.ex.3x1c7t4tqkt7em' },
          ),
          ex.orderWords(
            'Das Kleid nehme ich.',
            'El vestido me lo llevo.',
            ['de-kleid', 'de-billig', 'de-ich-nehme'],
            { id: 'de.ex.0xkapcl7r0wt13' },
          ),
          ex.listenChoice(
            'Wann kaufst du die Jacke?',
            ['Wann kaufst du die Hose?', 'Wer kauft die Jacke?', 'Wann brauchst du die Jacke?'],
            ['de-wann', 'de-kaufen', 'de-jacke'],
            { id: 'de.ex.xg4uegppv5r8kr' },
          ),
          ex.translateWrite(
            'Me llevo el suéter y la chaqueta.',
            'Ich nehme den Pullover und die Jacke.',
            ['de-ich-nehme', 'de-pullover', 'de-jacke'],
            { id: 'de.ex.tveuu4vu3wmw76' },
          ),
          ex.shortAnswer(
            'Das Hemd kostet zehn Euro. Nehmen Sie das Hemd?',
            'La camisa cuesta diez euros. ¿Se la lleva? (Responde que sí, que te llevas la camisa.)',
            'Ja, ich nehme das Hemd.',
            ['Ja, ich nehme es.', 'Ja, das nehme ich.', 'Ja, ich nehme das Hemd, danke.'],
            ['de-ich-nehme', 'de-hemd'],
            { id: 'de.ex.g8sbet57ermkau' },
          ),
        ],
      },
    ],
  },
};
