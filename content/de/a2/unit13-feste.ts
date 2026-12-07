import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U13 «Fiestas y cultura» (docs/DE_A1_A2.md): las fiestas del año en Alemania (Advent,
 * Weihnachten, Silvester, Ostern, Oktoberfest) y sus costumbres (Adventskalender, Weihnachtsmarkt,
 * Glühwein, Feuerwerk, Gemütlichkeit), en el hemisferio norte (Navidad en invierno, Pascua en
 * primavera). Gramática: wenn (si / cada vez que) con el verbo al final y la frase principal que
 * empieza por el verbo; wenn frente a als (una sola vez en el pasado); el adjetivo delante del
 * sustantivo (ein gemütlicher Abend, eine rote Kerze, ein schönes Fest).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MARKT = dialogue(
  'de.stim.a2-u13-markt',
  'Carlos, un estudiante español en Alemania, le pregunta a Lena por el mercado navideño.',
  [
    ['Carlos', 'Lena, was ist ein Weihnachtsmarkt?'],
    ['Lena', 'Im Dezember gibt es in vielen Städten einen Weihnachtsmarkt.'],
    ['Carlos', 'Und was macht ihr dort?'],
    ['Lena', 'Wir trinken Glühwein, essen Lebkuchen und kaufen kleine Geschenke.'],
    ['Carlos', 'Glühwein? Ist der warm?'],
    ['Lena', 'Ja, sehr warm! Es ist kalt, aber auf dem Weihnachtsmarkt ist es sehr gemütlich.'],
    [
      'Lena',
      'Der Weihnachtsmarkt in Nürnberg ist sehr berühmt. Am Samstag fahren wir zusammen nach Nürnberg!',
    ],
  ],
);

const SILVESTER = reading(
  'de.stim.a2-u13-silvester',
  'post',
  'Sophie cuenta en una red social cómo festeja el fin de año.',
  [
    'Um Mitternacht gibt es ein großes Feuerwerk.',
    'Wir feiern immer mit Freunden.',
    'Wenn das Wetter gut ist, gehen wir um Mitternacht auf die Straße.',
    'Wenn es regnet, feiern wir zu Hause. Das ist auch schön!',
    'Guten Rutsch!',
  ],
  { title: 'Silvester in Berlin', from: 'Sophie' },
);

const POSTKARTE = reading(
  'de.stim.a2-u13-postkarte',
  'postcard',
  'Carlos le escribe una postal a su amiga Ana desde Múnich.',
  [
    'Hallo Ana!',
    'Ich bin in München, auf dem Oktoberfest. Das Oktoberfest ist ein sehr berühmtes Fest.',
    'Es gibt viel Bier und typisches Essen aus Bayern.',
    'Ich trinke nicht viel Bier, aber ich finde das Fest sehr lustig.',
    'Wenn du Lust hast, fahren wir zusammen nach München!',
    'Bis bald!',
  ],
  { from: 'Carlos', to: 'Ana' },
);

export const DE_A2_U13: DeUnitDef = {
  names: ['Carlos', 'Lena', 'Sophie', 'Ana', 'Nürnberg', 'München', 'Bayern', 'Berlin'],
  support: ['lebkuchen', 'mitternacht', 'rutsch', 'türchen', 'schokolade', 'oktoberfest'],
  unit: {
    position: 13,
    title: 'Fiestas y cultura',
    titleEn: 'Frohe Feste!',
    description:
      'Navidad, Nochevieja, Pascua y el Oktoberfest: costumbres alemanas, wenn (si / cada vez que) y el adjetivo delante del sustantivo (ein schönes Fest).',
    emoji: '🎄',
    objective:
      'Puedes contar cómo se festejan las fiestas en Alemania y en tu país, decir qué haces si pasa algo y describir una fiesta con adjetivos.',
    grammar: {
      title: 'Wenn · el adjetivo delante del sustantivo',
      explanation:
        'Wenn es «si» (condición) o «cada vez que»: manda el verbo al final de su frase, y la frase siguiente empieza por el verbo: wenn es regnet, feiern wir zu Hause. Para una sola vez en el pasado se usa als: als ich ein Kind war. Delante del sustantivo, el adjetivo lleva terminación: con ein, -er para der (ein gemütlicher Abend), -e para die (eine rote Kerze) y -es para das (ein schönes Fest); con der / die / das, casi siempre -e (der berühmte Weihnachtsmarkt).',
      examples: [
        { target: 'Wenn es regnet, feiern wir zu Hause.', base: 'Si llueve, festejamos en casa.' },
        { target: 'Das ist ein schönes Fest.', base: 'Es una fiesta linda.' },
        {
          target: 'Der berühmte Weihnachtsmarkt ist in Nürnberg.',
          base: 'El famoso mercado navideño está en Núremberg.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U13). Sin revisión nativa: revisar «zu Weihnachten» frente a «an Weihnachten» (regional), «an Silvester» / «zu Silvester», la explicación de «Guten Rutsch!», «auf dem Oktoberfest» (los muniqueses dicen «auf der Wiesn») y la regla simplificada de las terminaciones del adjetivo. Ojo: la unidad usa «im» (im Dezember, im Garten, im Frühling), que hoy cuenta como enseñado por el apoyo de A2 U5.',
    },
    words: [
      w(
        'de-weihnachten',
        'Weihnachten',
        'la Navidad',
        'Zu Weihnachten schenken wir uns Bücher.',
        'Para Navidad nos regalamos libros.',
        ['festivals'],
        { emoji: '🎄', acceptedTranslations: ['Navidad'] },
      ),
      w(
        'de-ostern',
        'Ostern',
        'la Pascua',
        'Zu Ostern suchen die Kinder Eier im Garten.',
        'En Pascua, los niños buscan huevos en el jardín.',
        ['festivals'],
        { emoji: '🐣', acceptedTranslations: ['Pascua'] },
      ),
      w(
        'de-silvester',
        'Silvester',
        'la Nochevieja',
        'An Silvester gibt es ein Feuerwerk.',
        'En Nochevieja hay fuegos artificiales.',
        ['festivals'],
        { acceptedTranslations: ['Nochevieja', 'el fin de año'] },
      ),
      w(
        'de-adventskalender',
        'der Adventskalender',
        'el calendario de Adviento',
        'Im Dezember haben die Kinder einen Adventskalender.',
        'En diciembre, los niños tienen un calendario de Adviento.',
        ['festivals', 'culture'],
        { emoji: '📅' },
      ),
      w(
        'de-weihnachtsmarkt',
        'der Weihnachtsmarkt',
        'el mercado navideño',
        'Der Weihnachtsmarkt in Nürnberg ist sehr berühmt.',
        'El mercado navideño de Núremberg es muy famoso.',
        ['festivals', 'culture'],
        { acceptedTranslations: ['el mercado de Navidad', 'la feria de Navidad'] },
      ),
      w(
        'de-fest',
        'das Fest',
        'la fiesta',
        'Das Oktoberfest ist ein berühmtes Fest.',
        'El Oktoberfest es una fiesta famosa.',
        ['festivals'],
        { acceptedTranslations: ['la celebración'] },
      ),
      w(
        'de-tradition',
        'die Tradition',
        'la tradición',
        'Das ist eine alte Tradition.',
        'Es una tradición antigua.',
        ['culture'],
      ),
      w(
        'de-brauch',
        'der Brauch',
        'la costumbre',
        'Das ist ein typischer Brauch.',
        'Es una costumbre típica.',
        ['culture'],
      ),
      w(
        'de-kerze',
        'die Kerze',
        'la vela',
        'Auf dem Tisch ist eine rote Kerze.',
        'Sobre la mesa hay una vela roja.',
        ['festivals'],
        { emoji: '🕯️' },
      ),
      w(
        'de-bier',
        'das Bier',
        'la cerveza',
        'Wenn es heiß ist, trinke ich ein kaltes Bier.',
        'Cuando hace calor, tomo una cerveza fría.',
        ['food'],
        { emoji: '🍺' },
      ),
      w(
        'de-schenken',
        'schenken',
        'regalar',
        'Was schenkst du deiner Schwester?',
        '¿Qué le regalas a tu hermana?',
        ['festivals'],
        { emoji: '🎁' },
      ),
      w(
        'de-typisch',
        'typisch',
        'típico',
        'Der Adventskalender ist typisch deutsch.',
        'El calendario de Adviento es típico de Alemania.',
        ['culture'],
      ),
      w(
        'de-beruhmt',
        'berühmt',
        'famoso',
        'Das Oktoberfest in München ist sehr berühmt.',
        'El Oktoberfest de Múnich es muy famoso.',
        ['culture'],
        { acceptedTranslations: ['conocido'], acceptedTexts: ['beruehmt'] },
      ),
      w(
        'de-gemutlich',
        'gemütlich',
        'acogedor',
        'Das ist ein gemütlicher Abend.',
        'Es una noche acogedora.',
        ['culture'],
        { acceptedTranslations: ['agradable', 'cómodo'], acceptedTexts: ['gemuetlich'] },
      ),
      w(
        'de-wenn',
        'wenn',
        'si / cuando',
        'Wenn es regnet, feiern wir zu Hause.',
        'Si llueve, festejamos en casa.',
        ['connectors'],
        { acceptedTranslations: ['si', 'cada vez que'] },
      ),
      w(
        'de-feuerwerk',
        'das Feuerwerk',
        'los fuegos artificiales',
        'Um Mitternacht gibt es ein großes Feuerwerk.',
        'A medianoche hay grandes fuegos artificiales.',
        ['festivals'],
        { emoji: '🎆' },
      ),
      w(
        'de-gluhwein',
        'der Glühwein',
        'el vino caliente',
        'Auf dem Weihnachtsmarkt trinken wir Glühwein.',
        'En el mercado navideño tomamos vino caliente.',
        ['festivals', 'food'],
        { acceptedTexts: ['Gluehwein'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Advent und Weihnachten',
        objective: 'Hablar de la Navidad, del Adviento y de los regalos.',
        intro: {
          explanation:
            'En Alemania la Navidad es en invierno: hace frío y a veces nieva. En Adviento (las cuatro semanas antes de Navidad) los niños abren cada día una puertita (Türchen) del Adventskalender, del 1 al 24 de diciembre, y en casa se encienden velas (Kerzen). Los regalos se abren el 24 a la noche. Schenken es regalar: ich schenke meiner Mutter ein Buch (a quién, en dativo: meiner Mutter, meinem Bruder).',
          examples: [
            {
              target: 'Im Dezember haben die Kinder einen Adventskalender.',
              base: 'En diciembre, los niños tienen un calendario de Adviento.',
            },
            {
              target: 'Zu Weihnachten schenken wir uns Bücher.',
              base: 'Para Navidad nos regalamos libros.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué se hace en Adviento y en Navidad.',
          'Dices qué le regalas a alguien con schenken.',
        ],
        exercises: [
          ex.translationChoice(
            'Weihnachten',
            'la Navidad',
            ['la Pascua', 'la Nochevieja', 'el cumpleaños'],
            ['de-weihnachten'],
            { id: 'de.ex.ye6wvcvvtr9feb' },
          ),
          ex.translationChoice(
            'schenken',
            'regalar',
            ['comprar', 'festejar', 'invitar'],
            ['de-schenken'],
            { id: 'de.ex.iax4cnf30xi55q' },
          ),
          ex.matchPairs(
            [
              ['Weihnachten', 'la Navidad'],
              ['der Adventskalender', 'el calendario de Adviento'],
              ['die Kerze', 'la vela'],
              ['schenken', 'regalar'],
            ],
            ['de-weihnachten', 'de-adventskalender', 'de-kerze', 'de-schenken'],
            { id: 'de.ex.ef08mix09221f8' },
          ),
          ex.listenChoice(
            'Zu Weihnachten schenke ich meiner Mutter ein Buch.',
            [
              'Zu Weihnachten schenke ich meinem Vater ein Buch.',
              'Zu Weihnachten kaufe ich meiner Mutter ein Buch.',
              'Zum Geburtstag schenke ich meiner Mutter ein Buch.',
            ],
            ['de-weihnachten', 'de-schenken'],
            { id: 'de.ex.pfobfnbc5ri8ee' },
          ),
          ex.fillBlank(
            'Auf dem Tisch ist eine rote ___.',
            'Sobre la mesa hay una vela roja.',
            'Kerze',
            ['Tasche', 'Uhr', 'Tür'],
            ['de-kerze'],
            { id: 'de.ex.xtwxbwh0j0vh9q', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Was ___ du deiner Schwester zu Weihnachten?',
            '¿Qué le regalas a tu hermana para Navidad?',
            'schenkst',
            ['schenke', 'schenkt', 'schenken'],
            ['de-schenken'],
            {
              id: 'de.ex.lg8tj7v9kpgz6p',
              explanation: 'Con du, el verbo termina en -st: du schenkst.',
            },
          ),
          ex.fillBlank(
            'Der Adventskalender hat 24 ___.',
            'El calendario de Adviento tiene 24 puertitas.',
            'Türchen',
            ['Kerzen', 'Stühle', 'Betten'],
            ['de-adventskalender'],
            {
              id: 'de.ex.49f3wb32j8sh3l',
              skill: 'vocabulary',
              explanation:
                'Del 1 al 24 de diciembre se abre cada día un Türchen (una puertita) con una sorpresa.',
            },
          ),
          ex.orderWords(
            'Zu Weihnachten schenken wir uns Bücher.',
            'Para Navidad nos regalamos libros.',
            ['de-weihnachten', 'de-schenken'],
            { id: 'de.ex.dlw5o2wnr7tmxl' },
          ),
          ex.translateWrite(
            'Para Navidad le regalo un libro a mi hermano.',
            'Zu Weihnachten schenke ich meinem Bruder ein Buch.',
            ['de-weihnachten', 'de-schenken'],
            {
              id: 'de.ex.tzb2o2z859zqvg',
              acceptedAnswers: [
                'Ich schenke meinem Bruder zu Weihnachten ein Buch.',
                'An Weihnachten schenke ich meinem Bruder ein Buch.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was schenkst du deiner Mutter zu Weihnachten?',
            '¿Qué le regalas a tu mamá para Navidad? (Responde que le regalas una vela.)',
            'Ich schenke ihr eine Kerze.',
            ['Ich schenke meiner Mutter eine Kerze.', 'Ich schenke ihr eine Kerze!', 'Eine Kerze.'],
            ['de-schenken', 'de-kerze'],
            { id: 'de.ex.5h3a2delxajsmn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Auf dem Weihnachtsmarkt',
        objective: 'Describir el mercado navideño con adjetivos delante del sustantivo.',
        intro: {
          explanation:
            'En diciembre, muchas ciudades tienen un Weihnachtsmarkt: puestos de madera, luces, Glühwein (vino caliente con especias) y Lebkuchen. El de Núremberg es muy berühmt (famoso). Gemütlich es una palabra muy alemana: acogedor, cálido, a gusto. Delante del sustantivo, el adjetivo lleva terminación: ein gemütlicher Abend (der), eine rote Kerze (die); en acusativo masculino, -en: ich trinke einen warmen Glühwein.',
          examples: [
            {
              target: 'Der Weihnachtsmarkt in Nürnberg ist sehr berühmt.',
              base: 'El mercado navideño de Núremberg es muy famoso.',
            },
            { target: 'Das ist ein gemütlicher Abend.', base: 'Es una noche acogedora.' },
          ],
        },
        takeaways: [
          'Describes el Weihnachtsmarkt con gemütlich y berühmt.',
          'Pones la terminación del adjetivo delante del sustantivo: ein gemütlicher Abend.',
        ],
        exercises: [
          ex.translationChoice(
            'gemütlich',
            'acogedor',
            ['famoso', 'típico', 'caro'],
            ['de-gemutlich'],
            { id: 'de.ex.j1e45zey0nklfu' },
          ),
          ex.translationChoice(
            'berühmt',
            'famoso',
            ['acogedor', 'típico', 'barato'],
            ['de-beruhmt'],
            { id: 'de.ex.zu6b6gdff9kc2j' },
          ),
          ex.matchPairs(
            [
              ['der Weihnachtsmarkt', 'el mercado navideño'],
              ['der Glühwein', 'el vino caliente'],
              ['gemütlich', 'acogedor'],
              ['berühmt', 'famoso'],
            ],
            ['de-weihnachtsmarkt', 'de-gluhwein', 'de-gemutlich', 'de-beruhmt'],
            { id: 'de.ex.6kx1bwbzmia51s' },
          ),
          ex.listenChoice(
            'Der Weihnachtsmarkt ist sehr gemütlich.',
            [
              'Der Weihnachtsmarkt ist sehr berühmt.',
              'Der Supermarkt ist sehr gemütlich.',
              'Die Wohnung ist sehr gemütlich.',
            ],
            ['de-weihnachtsmarkt', 'de-gemutlich'],
            { id: 'de.ex.0aoi5q4r17ryka' },
          ),
          ex.fillBlank(
            'Das ist ein ___ Abend.',
            'Es una noche acogedora.',
            'gemütlicher',
            ['gemütliche', 'gemütliches', 'gemütlichen'],
            ['de-gemutlich'],
            {
              id: 'de.ex.e8361s71owbaxi',
              explanation: 'Der Abend es masculino: con ein, el adjetivo termina en -er.',
            },
          ),
          ex.fillBlank(
            'Ich trinke einen ___ Glühwein.',
            'Tomo un vino caliente bien calentito.',
            'warmen',
            ['warme', 'warmer', 'warmes'],
            ['de-gluhwein'],
            {
              id: 'de.ex.cp0lrmv30br47k',
              explanation:
                'Der Glühwein es masculino y aquí va en acusativo (einen): el adjetivo termina en -en.',
            },
          ),
          question(
            'de.ex.u4wix8iukqpxbs',
            MARKT,
            '¿Cómo es el Glühwein, según Lena?',
            'Muy caliente.',
            ['Muy frío.', 'Muy caro.', 'Muy dulce.'],
            ['de-gluhwein'],
            'Carlos pregunta «Ist der warm?» y Lena responde «Ja, sehr warm!».',
          ),
          question(
            'de.ex.xtm50iw42wf2h8',
            MARKT,
            '¿Qué van a hacer el sábado?',
            'Ir juntos a Núremberg, a su famoso mercado navideño.',
            [
              'Comprar regalos en el supermercado.',
              'Quedarse en casa porque hace frío.',
              'Ir a una fiesta en Berlín.',
            ],
            ['de-weihnachtsmarkt', 'de-beruhmt'],
            'Lena dice «Der Weihnachtsmarkt in Nürnberg ist sehr berühmt. Am Samstag fahren wir zusammen nach Nürnberg!».',
          ),
          ex.translateWrite(
            'El mercado navideño de Núremberg es muy famoso.',
            'Der Weihnachtsmarkt in Nürnberg ist sehr berühmt.',
            ['de-weihnachtsmarkt', 'de-beruhmt'],
            {
              id: 'de.ex.jxk7mdk014mugi',
              acceptedAnswers: ['Der Nürnberger Weihnachtsmarkt ist sehr berühmt.'],
            },
          ),
          ex.shortAnswer(
            'Wie findest du den Weihnachtsmarkt?',
            '¿Qué te parece el mercado navideño? (Responde que te parece muy acogedor.)',
            'Ich finde ihn sehr gemütlich.',
            [
              'Ich finde den Weihnachtsmarkt sehr gemütlich.',
              'Er ist sehr gemütlich.',
              'Sehr gemütlich!',
            ],
            ['de-gemutlich'],
            { id: 'de.ex.km3nes65epb44f' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Silvester',
        objective: 'Contar el fin de año y decir qué haces si pasa algo, con wenn.',
        intro: {
          explanation:
            'Silvester es la Nochevieja: a medianoche (um Mitternacht) hay Feuerwerk (fuegos artificiales) en las calles. Antes de Año Nuevo se desea Guten Rutsch! (literalmente, «¡buen deslizamiento!» al año nuevo). Wenn es «si» o «cada vez que» y manda el verbo al final; la frase siguiente empieza por el verbo: wenn es regnet, feiern wir zu Hause. Ojo: para una sola vez en el pasado no se usa wenn sino als (als ich ein Kind war).',
          examples: [
            {
              target: 'Um Mitternacht gibt es ein großes Feuerwerk.',
              base: 'A medianoche hay grandes fuegos artificiales.',
            },
            {
              target: 'Wenn es regnet, feiern wir zu Hause.',
              base: 'Si llueve, festejamos en casa.',
            },
          ],
        },
        takeaways: [
          'Cuentas cómo se festeja Silvester.',
          'Dices qué haces si pasa algo con wenn y el verbo al final.',
        ],
        exercises: [
          ex.translationChoice(
            'Silvester',
            'la Nochevieja',
            ['la Navidad', 'la Pascua', 'el cumpleaños'],
            ['de-silvester'],
            { id: 'de.ex.g3shfkmimbvt6p' },
          ),
          ex.translationChoice('wenn', 'si / cuando', ['porque', 'que', 'aun así'], ['de-wenn'], {
            id: 'de.ex.lzfb0y77nx44td',
            explanation:
              'Wenn es si (condición) o cuando, cada vez que; porque es weil y que, dass.',
          }),
          ex.listenChoice(
            'Wenn es regnet, feiern wir zu Hause.',
            [
              'Wenn es schneit, feiern wir zu Hause.',
              'Weil es regnet, feiern wir zu Hause.',
              'Wenn es regnet, feiern wir nicht.',
            ],
            ['de-wenn'],
            { id: 'de.ex.zd4ip0l8ybuutm' },
          ),
          ex.fillBlank(
            'Wenn das Wetter gut ___, gehen wir auf die Straße.',
            'Si hace buen tiempo, salimos a la calle.',
            'ist',
            ['sind', 'bin', 'bist'],
            ['de-wenn'],
            {
              id: 'de.ex.hxl87atox4noe6',
              explanation: 'Wenn manda el verbo al final de su frase: wenn das Wetter gut ist.',
            },
          ),
          ex.fillBlank(
            'Wenn es zwölf Uhr ist, ___ es ein Feuerwerk.',
            'Cuando son las doce, hay fuegos artificiales.',
            'gibt',
            ['ist', 'hat', 'sind'],
            ['de-wenn', 'de-feuerwerk'],
            {
              id: 'de.ex.amf0osmjqkpxpe',
              explanation:
                'Hay = es gibt. Después de la frase con wenn, la otra frase empieza por el verbo: gibt es.',
            },
          ),
          ex.fillBlank(
            '___ ich ein Kind war, hatte ich einen Hund.',
            'Cuando era niño, tenía un perro.',
            'Als',
            ['Wenn', 'Weil', 'Dass'],
            ['de-wenn'],
            {
              id: 'de.ex.3ex4i2uirjchgo',
              explanation:
                'Para algo que pasó una sola vez o en una época del pasado se usa als, no wenn.',
            },
          ),
          question(
            'de.ex.4qy2cb9zncs7rx',
            SILVESTER,
            '¿Qué hay en Berlín a medianoche?',
            'Grandes fuegos artificiales.',
            ['Un mercado navideño.', 'Una fiesta en casa de Sophie.', 'Nada especial.'],
            ['de-silvester', 'de-feuerwerk'],
            'Sophie escribe «Um Mitternacht gibt es ein großes Feuerwerk».',
          ),
          question(
            'de.ex.5ouko9tdndhqyv',
            SILVESTER,
            '¿Qué hacen Sophie y sus amigos si llueve?',
            'Festejan en casa.',
            ['Salen igual a la calle.', 'No festejan.', 'Van a otra ciudad.'],
            ['de-wenn'],
            'Escribe «Wenn es regnet, feiern wir zu Hause».',
          ),
          ex.translateWrite(
            'Si llueve, festejamos en casa.',
            'Wenn es regnet, feiern wir zu Hause.',
            ['de-wenn'],
            { id: 'de.ex.p44rc1tcjtlv51' },
          ),
          ex.shortAnswer(
            'Was machst du an Silvester?',
            '¿Qué haces en Nochevieja? (Responde que festejas con amigos.)',
            'Ich feiere mit Freunden.',
            [
              'Ich feiere mit Freunden!',
              'Ich feiere mit meinen Freunden.',
              'An Silvester feiere ich mit Freunden.',
              'Mit Freunden.',
            ],
            ['de-silvester'],
            { id: 'de.ex.7szx3nm4ekmqs5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ostern und Traditionen',
        objective: 'Hablar de la Pascua y de costumbres típicas.',
        intro: {
          explanation:
            'Ostern (la Pascua) es en primavera en el hemisferio norte. Una costumbre (der Brauch) típica: los niños buscan en el jardín huevos de colores que, según la tradición, trae el conejo de Pascua. Die Tradition y der Brauch son casi sinónimos; typisch es típico: typisch deutsch. Con immer wenn hablas de lo que pasa cada vez: immer wenn Ostern ist, essen wir viel Schokolade.',
          examples: [
            {
              target: 'Zu Ostern suchen die Kinder Eier im Garten.',
              base: 'En Pascua, los niños buscan huevos en el jardín.',
            },
            { target: 'Das ist ein typischer Brauch.', base: 'Es una costumbre típica.' },
          ],
        },
        takeaways: [
          'Cuentas costumbres de Pascua con Brauch, Tradition y typisch.',
          'Dices qué pasa cada vez con immer wenn.',
        ],
        exercises: [
          ex.translationChoice(
            'Ostern',
            'la Pascua',
            ['la Navidad', 'la Nochevieja', 'el fin de semana'],
            ['de-ostern'],
            { id: 'de.ex.bhoa4jpwk07ut2' },
          ),
          ex.translationChoice(
            'der Brauch',
            'la costumbre',
            ['la vela', 'la fiesta', 'el regalo'],
            ['de-brauch'],
            { id: 'de.ex.qvp5mmyzqfl02j' },
          ),
          ex.matchPairs(
            [
              ['Ostern', 'la Pascua'],
              ['die Tradition', 'la tradición'],
              ['der Brauch', 'la costumbre'],
              ['typisch', 'típico'],
            ],
            ['de-ostern', 'de-tradition', 'de-brauch', 'de-typisch'],
            { id: 'de.ex.90rbbximvaqaug' },
          ),
          ex.listenChoice(
            'Zu Ostern suchen die Kinder Eier im Garten.',
            [
              'Zu Ostern suchen die Kinder Eier im Haus.',
              'Zu Weihnachten suchen die Kinder Eier im Garten.',
              'Zu Ostern essen die Kinder Eier im Garten.',
            ],
            ['de-ostern'],
            { id: 'de.ex.svcep41xdgu3kw' },
          ),
          ex.fillBlank(
            'Der Adventskalender ist ein typisch deutscher ___.',
            'El calendario de Adviento es una costumbre típicamente alemana.',
            'Brauch',
            ['Tradition', 'Kerze', 'Feuerwerk'],
            ['de-brauch', 'de-typisch'],
            {
              id: 'de.ex.jmy0342sldm0mn',
              explanation:
                'Deutscher (con -er después de ein) pide un sustantivo masculino: der Brauch.',
            },
          ),
          ex.fillBlank(
            'Das ist eine alte ___.',
            'Es una tradición antigua.',
            'Tradition',
            ['Brauch', 'Feuerwerk', 'Glühwein'],
            ['de-tradition'],
            {
              id: 'de.ex.44vzbmdz5p8sm3',
              explanation: 'Eine alte pide un sustantivo femenino: die Tradition.',
            },
          ),
          ex.fillBlank(
            'Immer wenn Ostern ist, ___ wir viel Schokolade.',
            'Cada vez que es Pascua, comemos mucho chocolate.',
            'essen',
            ['isst', 'esst', 'esse'],
            ['de-wenn', 'de-ostern'],
            {
              id: 'de.ex.zyjwpxsf4t7zqp',
              explanation: 'Después de la frase con wenn va el verbo y luego el sujeto: essen wir.',
            },
          ),
          ex.orderWords(
            'Ostern ist eine schöne Tradition.',
            'La Pascua es una linda tradición.',
            ['de-ostern', 'de-tradition'],
            { id: 'de.ex.nm1rffm6dubltg' },
          ),
          ex.translateWrite(
            'Es una costumbre típica.',
            'Das ist ein typischer Brauch.',
            ['de-brauch', 'de-typisch'],
            {
              id: 'de.ex.dpz7wad4pyprfv',
              acceptedAnswers: ['Es ist ein typischer Brauch.'],
            },
          ),
          ex.shortAnswer(
            'Wann ist Ostern in Deutschland?',
            '¿Cuándo es la Pascua en Alemania? (Responde que es en primavera.)',
            'Ostern ist im Frühling.',
            ['Im Frühling.', 'Im Frühling!', 'Es ist im Frühling.'],
            ['de-ostern'],
            { id: 'de.ex.oddgk89r4hvph6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ein schönes Fest',
        objective: 'Describir una fiesta con adjetivos y repasar la unidad.',
        intro: {
          explanation:
            'Das Fest es una fiesta grande o tradicional (das Oktoberfest, das Weihnachtsfest); die Party, una fiesta con amigos. El Oktoberfest de Múnich, con mucha cerveza (das Bier), empieza en septiembre. Con das y ein, el adjetivo termina en -es: ein schönes Fest, ein kaltes Bier.',
          examples: [
            {
              target: 'Das Oktoberfest ist ein berühmtes Fest.',
              base: 'El Oktoberfest es una fiesta famosa.',
            },
            {
              target: 'Wenn es heiß ist, trinke ich ein kaltes Bier.',
              base: 'Cuando hace calor, tomo una cerveza fría.',
            },
          ],
        },
        takeaways: [
          'Describes una fiesta con un adjetivo delante: ein schönes Fest.',
          'Combinas wenn, los adjetivos y el vocabulario de las fiestas.',
        ],
        exercises: [
          question(
            'de.ex.o6dc90fnjdqlh7',
            POSTKARTE,
            '¿Qué hay en el Oktoberfest, según Carlos?',
            'Mucha cerveza y comida típica de Baviera.',
            ['Un mercado navideño.', 'Fuegos artificiales a medianoche.', 'Huevos de Pascua.'],
            ['de-bier', 'de-typisch'],
            'Carlos escribe «Es gibt viel Bier und typisches Essen aus Bayern».',
          ),
          question(
            'de.ex.vfptuwudnnln4g',
            POSTKARTE,
            '¿Qué le propone Carlos a Ana?',
            'Ir juntos a Múnich, si ella tiene ganas.',
            [
              'Tomar mucha cerveza.',
              'Ir a Núremberg en diciembre.',
              'Festejar Nochevieja en Berlín.',
            ],
            ['de-wenn', 'de-fest'],
            'Escribe «Wenn du Lust hast, fahren wir zusammen nach München!».',
          ),
          ex.translationChoice(
            'das Fest',
            'la fiesta',
            ['la costumbre', 'la cerveza', 'la vela'],
            ['de-fest'],
            {
              id: 'de.ex.b2vagr10nzuc9z',
              explanation:
                'Das Fest es una fiesta grande o tradicional; die Party, una fiesta con amigos.',
            },
          ),
          ex.translationChoice(
            'das Bier',
            'la cerveza',
            ['el vino caliente', 'el agua', 'el jugo'],
            ['de-bier'],
            { id: 'de.ex.6ckvik4iylfhzp' },
          ),
          ex.listenChoice(
            'Das ist ein schönes Fest.',
            [
              'Das ist ein schönes Geschenk.',
              'Das ist ein berühmtes Fest.',
              'Das ist ein typisches Fest.',
            ],
            ['de-fest'],
            { id: 'de.ex.ekv3d7erml75va' },
          ),
          ex.fillBlank(
            'Das Oktoberfest ist ein sehr ___ Fest.',
            'El Oktoberfest es una fiesta muy famosa.',
            'berühmtes',
            ['berühmter', 'berühmte', 'berühmten'],
            ['de-fest', 'de-beruhmt'],
            {
              id: 'de.ex.6hy6oaujqf2j72',
              explanation: 'Das Fest es neutro: con ein, el adjetivo termina en -es.',
            },
          ),
          ex.fillBlank(
            'Wenn es heiß ist, trinke ich ein ___ Bier.',
            'Cuando hace calor, tomo una cerveza fría.',
            'kaltes',
            ['kalter', 'kalte', 'kalten'],
            ['de-bier', 'de-wenn'],
            { id: 'de.ex.l7psjzqpjilm8h', explanation: 'Das Bier es neutro: ein kaltes Bier.' },
          ),
          ex.orderWords('Wir feiern ein großes Fest.', 'Festejamos una gran fiesta.', ['de-fest'], {
            id: 'de.ex.5ie8qx6t2rrkaw',
          }),
          ex.translateWrite(
            'Cuando nieva, la Navidad es muy acogedora.',
            'Wenn es schneit, ist Weihnachten sehr gemütlich.',
            ['de-wenn', 'de-weihnachten', 'de-gemutlich'],
            { id: 'de.ex.gywaewlt38swhp' },
          ),
          ex.translateWrite(
            'El Oktoberfest es una fiesta famosa.',
            'Das Oktoberfest ist ein berühmtes Fest.',
            ['de-fest', 'de-beruhmt'],
            { id: 'de.ex.gbzyan0460wafo' },
          ),
        ],
      },
    ],
  },
};
