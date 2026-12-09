import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, w } from '../helpers';

/**
 * Alemán A1 U3 «Números y edad» (docs/DE_A1_A2.md): del 0 al 20, las decenas, los -zehn (13–19) y
 * los -zig (20, 40, 50; 30 = dreißig), la unidad antes de la decena (einundzwanzig), la edad con sein
 * (ich bin 20 Jahre alt, nunca «ich habe 20 Jahre») y haben en presente (ich habe, du hast).
 * Pronunciación: z = «ts» (zwei, zehn), ei = «ai» (eins, drei), ie = «i» (vier, sieben), ch de acht,
 * ü de fünf y zwölf. Cultura: al teléfono se dice zwo para no confundir zwei con drei.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SPIEL = dialogue(
  'de.stim.a1-u3-spiel',
  'Dos amigos comparan sus puntos después de jugar.',
  [
    ['Jonas', 'Hallo, Lena! Ich habe achtzehn Punkte. Und du?'],
    ['Lena', 'Ich habe zwanzig Punkte.'],
    ['Jonas', 'Zwanzig? Gut, Lena! Bis bald!'],
  ],
  DE_A1_RATE,
);

const PARTY = dialogue(
  'de.stim.a1-u3-party',
  'En una fiesta, Sophie conversa con Paul.',
  [
    ['Sophie', 'Hallo! Ich bin Sophie. Wie alt bist du?'],
    ['Paul', 'Ich bin einundzwanzig. Und du?'],
    ['Sophie', 'Ich bin neunzehn Jahre alt.'],
    ['Paul', 'Und Lukas? Wie alt ist er?'],
    ['Sophie', 'Lukas ist dreißig.'],
  ],
  DE_A1_RATE,
);

export const DE_A1_U03: DeUnitDef = {
  names: [],
  support: [
    'dreizehn',
    'vierzehn',
    'sechzehn',
    'siebzehn',
    'achtzehn',
    'neunzehn',
    'vierzig',
    'fünfzig',
    'einundzwanzig',
    'punkte',
  ],
  unit: {
    position: 3,
    title: 'Números y edad',
    titleEn: 'Eins, zwei, drei',
    description:
      'Del 0 al 20, las decenas, -zehn y -zig, la edad con sein (ich bin 20 Jahre alt) y haben (ich habe, du hast).',
    emoji: '🔢',
    objective:
      'Puedes contar hasta 20 y por decenas, decir y preguntar la edad, y decir cuántos puntos tienes.',
    grammar: {
      title: 'Números · ich bin … Jahre alt · haben',
      explanation:
        'Del 13 al 19 se dice la unidad + zehn (dreizehn, vierzehn), con dos cambios: sechzehn y siebzehn. Las decenas terminan en -zig (zwanzig, vierzig, fünfzig), salvo dreißig (30). Desde el 21 se dice primero la unidad: einundzwanzig, «uno y veinte». La edad va con sein, no con haben: ich bin zwanzig Jahre alt (literalmente «soy veinte años viejo»). Haben (tener) se usa para lo que tienes: ich habe, du hast.',
      examples: [
        { target: 'Ich bin zwanzig Jahre alt.', base: 'Tengo veinte años.' },
        {
          target: 'Wie alt bist du? — Ich bin achtzehn.',
          base: '¿Cuántos años tienes? — Tengo dieciocho.',
        },
        { target: 'Ich habe zwölf Punkte. Und du?', base: 'Tengo doce puntos. ¿Y tú?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U3). Sin revisión nativa: revisar las cuentas con «und» («Zwei und drei ist fünf», registro infantil / coloquial; también se dice «plus» y «sind»), «Punkte» como contexto de haben (se evitaron sustantivos de U4–U7) y si se acepta «Nein, zwölf.» como respuesta corta.',
    },
    words: [
      w('de-null', 'null', 'cero', 'Null, eins, zwei.', 'Cero, uno, dos.', ['numbers'], {
        emoji: '0️⃣',
      }),
      w('de-eins', 'eins', 'uno', 'Eins, zwei, drei!', '¡Uno, dos, tres!', ['numbers'], {
        emoji: '1️⃣',
      }),
      w('de-zwei', 'zwei', 'dos', 'Ich habe zwei Punkte.', 'Tengo dos puntos.', ['numbers'], {
        emoji: '2️⃣',
        acceptedTexts: ['zwo'],
      }),
      w(
        'de-drei',
        'drei',
        'tres',
        'Zwei und eins ist drei.',
        'Dos más uno son tres.',
        ['numbers'],
        { emoji: '3️⃣' },
      ),
      w('de-vier', 'vier', 'cuatro', 'Ich habe vier Punkte.', 'Tengo cuatro puntos.', ['numbers'], {
        emoji: '4️⃣',
      }),
      w(
        'de-funf',
        'fünf',
        'cinco',
        'Zwei und drei ist fünf.',
        'Dos más tres son cinco.',
        ['numbers'],
        { emoji: '5️⃣' },
      ),
      w(
        'de-sechs',
        'sechs',
        'seis',
        'Lena ist sechs Jahre alt.',
        'Lena tiene seis años.',
        ['numbers'],
        { emoji: '6️⃣' },
      ),
      w(
        'de-sieben',
        'sieben',
        'siete',
        'Max ist sieben Jahre alt.',
        'Max tiene siete años.',
        ['numbers'],
        { emoji: '7️⃣' },
      ),
      w('de-acht', 'acht', 'ocho', 'Ich habe acht Punkte.', 'Tengo ocho puntos.', ['numbers'], {
        emoji: '8️⃣',
      }),
      w('de-neun', 'neun', 'nueve', 'Er ist neun Jahre alt.', 'Él tiene nueve años.', ['numbers'], {
        emoji: '9️⃣',
      }),
      w(
        'de-zehn',
        'zehn',
        'diez',
        'Fünf und fünf ist zehn.',
        'Cinco más cinco son diez.',
        ['numbers'],
        { emoji: '🔟' },
      ),
      w('de-elf', 'elf', 'once', 'Lukas ist elf Jahre alt.', 'Lukas tiene once años.', ['numbers']),
      w('de-zwolf', 'zwölf', 'doce', 'Ich habe zwölf Punkte.', 'Tengo doce puntos.', ['numbers'], {
        acceptedTexts: ['zwoelf'],
      }),
      w(
        'de-funfzehn',
        'fünfzehn',
        'quince',
        'Sie ist fünfzehn Jahre alt.',
        'Ella tiene quince años.',
        ['numbers'],
      ),
      w('de-zwanzig', 'zwanzig', 'veinte', 'Ich bin zwanzig Jahre alt.', 'Tengo veinte años.', [
        'numbers',
      ]),
      w(
        'de-dreissig',
        'dreißig',
        'treinta',
        'Frau Weber ist dreißig Jahre alt.',
        'La señora Weber tiene treinta años.',
        ['numbers'],
        { acceptedTexts: ['dreissig'] },
      ),
      w(
        'de-wie-alt-bist-du',
        'wie alt bist du?',
        '¿cuántos años tienes?',
        'Hallo, Max! Wie alt bist du?',
        '¡Hola, Max! ¿Cuántos años tienes?',
        ['age', 'questions'],
        { acceptedTranslations: ['¿qué edad tienes?'] },
      ),
      w(
        'de-jahre-alt',
        'Jahre alt',
        'años (de edad)',
        'Ich bin zwölf Jahre alt.',
        'Tengo doce años.',
        ['age'],
      ),
      w('de-ich-habe', 'ich habe', 'tengo', 'Ich habe zehn Punkte.', 'Tengo diez puntos.', [
        'verbs',
      ]),
      w('de-du-hast', 'du hast', 'tienes', 'Du hast zwanzig Punkte!', '¡Tienes veinte puntos!', [
        'verbs',
      ]),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Null, eins, zwei, drei',
        objective: 'Contar del 0 al 5.',
        intro: {
          explanation:
            'Del 0 al 5: null, eins, zwei, drei, vier, fünf. Ei suena «ai» (eins, zwei, drei), ie suena como una i (vier se dice «fir») y la z suena «ts»: zwei se dice «tsvai». La ü de fünf se dice con los labios redondeados como para una u, pero pensando en una i. Para sumar, en el habla de todos los días se usa und: zwei und drei ist fünf.',
          examples: [
            { target: 'Null, eins, zwei, drei, vier, fünf.', base: '0, 1, 2, 3, 4, 5.' },
            { target: 'Zwei und drei ist fünf.', base: 'Dos más tres son cinco.' },
          ],
        },
        takeaways: [
          'Cuentas del 0 al 5: null, eins, zwei, drei, vier, fünf.',
          'Pronuncias z como «ts» y ei como «ai».',
        ],
        exercises: [
          ex.translationChoice('drei', 'tres', ['dos', 'cuatro', 'seis'], ['de-drei'], {
            id: 'de.ex.i7wigo96tala8v',
          }),
          ex.translationChoice('zwei', 'dos', ['tres', 'diez', 'uno'], ['de-zwei'], {
            id: 'de.ex.m45uoluy64hscv',
            explanation: 'Zwei (2) se dice «tsvai»; drei (3), «drai».',
          }),
          ex.matchPairs(
            [
              ['eins', 'uno'],
              ['vier', 'cuatro'],
              ['fünf', 'cinco'],
              ['null', 'cero'],
            ],
            ['de-eins', 'de-vier', 'de-funf', 'de-null'],
            { id: 'de.ex.exptgapbwowqv5' },
          ),
          ex.listenChoice('zwei', ['drei', 'eins', 'vier'], ['de-zwei'], {
            id: 'de.ex.76okwtxnrlx251',
          }),
          ex.fillBlank(
            'Eins, zwei, ___, vier, fünf.',
            'Uno, dos, tres, cuatro, cinco.',
            'drei',
            ['null', 'zwei', 'fünf'],
            ['de-drei'],
            { id: 'de.ex.jbodtnrra918wh', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Zwei und zwei ist ___.',
            'Dos más dos son cuatro.',
            'vier',
            ['drei', 'fünf', 'eins'],
            ['de-vier', 'de-zwei'],
            { id: 'de.ex.flv7e4l4av4wpv', skill: 'vocabulary' },
          ),
          ex.imageChoice('5️⃣', 'fünf', ['vier', 'eins', 'zwei'], ['de-funf'], {
            id: 'de.ex.fdevun38f9916t',
          }),
          ex.listenChoice(
            'Null, eins, zwei.',
            ['Eins, zwei, drei.', 'Null, zwei, vier.', 'Vier, fünf, null.'],
            ['de-null', 'de-eins', 'de-zwei'],
            { id: 'de.ex.8ffwd9gzhcttvo' },
          ),
          ex.translateWrite(
            'Uno, dos, tres, cuatro, cinco.',
            'Eins, zwei, drei, vier, fünf.',
            ['de-eins', 'de-zwei', 'de-drei', 'de-vier', 'de-funf'],
            { id: 'de.ex.8gnsl98bd836bs', acceptedAnswers: ['eins zwei drei vier fünf'] },
          ),
          ex.shortAnswer(
            'Drei und zwei ist…?',
            'Tres más dos son… (Responde con el número en letras.)',
            'fünf',
            ['Fünf.', 'Drei und zwei ist fünf.'],
            ['de-funf'],
            { id: 'de.ex.n598rmd0w5g90a' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Sechs bis zwölf',
        objective: 'Contar del 6 al 12.',
        intro: {
          explanation:
            'Del 6 al 12: sechs, sieben, acht, neun, zehn, elf, zwölf. Sechs se dice «zeks»: la s del principio es zumbada y chs suena ks; la ch de acht es áspera, como la j de «ajo»; la s delante de vocal suena como una s zumbada: sieben. Elf (11) y zwölf (12) son irregulares, como once y doce. Ojo: elf es un número, no un duende.',
          examples: [
            { target: 'Sechs, sieben, acht, neun, zehn.', base: '6, 7, 8, 9, 10.' },
            { target: 'Elf und eins ist zwölf.', base: 'Once más uno son doce.' },
          ],
        },
        takeaways: [
          'Cuentas del 6 al 12: sechs, sieben, acht, neun, zehn, elf, zwölf.',
          'Elf y zwölf son irregulares, como once y doce.',
        ],
        exercises: [
          ex.translationChoice('acht', 'ocho', ['seis', 'siete', 'once'], ['de-acht'], {
            id: 'de.ex.lu0ijn99lufy0i',
          }),
          ex.translationChoice('elf', 'once', ['doce', 'diez', 'siete'], ['de-elf'], {
            id: 'de.ex.lz6dlkqhgz9dw9',
          }),
          ex.matchPairs(
            [
              ['sechs', 'seis'],
              ['sieben', 'siete'],
              ['neun', 'nueve'],
              ['zehn', 'diez'],
            ],
            ['de-sechs', 'de-sieben', 'de-neun', 'de-zehn'],
            { id: 'de.ex.2h0q83vrp9ncj1' },
          ),
          ex.listenChoice('zwölf', ['zwei', 'elf', 'zehn'], ['de-zwolf'], {
            id: 'de.ex.nhxizh36ycoids',
          }),
          ex.fillBlank(
            'Sechs, sieben, ___, neun.',
            'Seis, siete, ocho, nueve.',
            'acht',
            ['elf', 'zehn', 'drei'],
            ['de-acht'],
            { id: 'de.ex.ubl4hxkgdcpo21', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Fünf und fünf ist ___.',
            'Cinco más cinco son diez.',
            'zehn',
            ['zwölf', 'neun', 'elf'],
            ['de-zehn'],
            { id: 'de.ex.st2e7a2cp22evw', skill: 'vocabulary' },
          ),
          ex.imageChoice('7️⃣', 'sieben', ['sechs', 'neun', 'elf'], ['de-sieben'], {
            id: 'de.ex.v35zidwxctr30r',
          }),
          ex.orderWords(
            'Zehn und zwei ist zwölf.',
            'Diez más dos son doce.',
            ['de-zehn', 'de-zwolf'],
            { id: 'de.ex.ftunxhmx3wifa6' },
          ),
          ex.translateWrite(
            'Seis más seis son doce.',
            'Sechs und sechs ist zwölf.',
            ['de-sechs', 'de-zwolf'],
            { id: 'de.ex.cmscgnmdih3g6f', acceptedAnswers: ['Sechs und sechs sind zwölf.'] },
          ),
          ex.shortAnswer(
            'Vier und vier ist…?',
            'Cuatro más cuatro son… (Responde con el número en letras.)',
            'acht',
            ['Acht.', 'Vier und vier ist acht.'],
            ['de-acht'],
            { id: 'de.ex.vps3apzzzvnn4t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Fünfzehn, zwanzig, dreißig',
        objective: 'Contar del 13 al 20 y por decenas.',
        intro: {
          explanation:
            'Del 13 al 19 se dice la unidad + zehn: dreizehn (13), vierzehn (14), fünfzehn (15). Dos cambian un poco: sechzehn (16, pierde la s) y siebzehn (17, pierde el -en). Las decenas terminan en -zig: zwanzig (20), vierzig (40), fünfzig (50); sólo 30 es distinto: dreißig, con ß. Desde el 21 se dice primero la unidad: einundzwanzig es «uno y veinte».',
          examples: [
            { target: 'Dreizehn, vierzehn, fünfzehn.', base: '13, 14, 15.' },
            { target: 'Zwanzig, dreißig, vierzig.', base: '20, 30, 40.' },
          ],
        },
        takeaways: [
          'Formas del 13 al 19 con -zehn y las decenas con -zig (salvo dreißig).',
          'Desde el 21 dices primero la unidad: einundzwanzig.',
        ],
        exercises: [
          ex.translationChoice(
            'fünfzehn',
            'quince',
            ['cincuenta', 'cinco', 'catorce'],
            ['de-funfzehn'],
            {
              id: 'de.ex.rc92gbu6wy20ax',
              explanation: 'Fünf + zehn: 5 + 10 = 15. Cincuenta es fünfzig.',
            },
          ),
          ex.translationChoice('zwanzig', 'veinte', ['doce', 'dos', 'treinta'], ['de-zwanzig'], {
            id: 'de.ex.llwee7n2ggp0wm',
          }),
          ex.matchPairs(
            [
              ['fünfzehn', 'quince'],
              ['zwanzig', 'veinte'],
              ['dreißig', 'treinta'],
              ['zwölf', 'doce'],
            ],
            ['de-funfzehn', 'de-zwanzig', 'de-dreissig', 'de-zwolf'],
            { id: 'de.ex.g45ezn7a75pc9h' },
          ),
          ex.listenChoice('dreißig', ['dreizehn', 'zwanzig', 'drei'], ['de-dreissig'], {
            id: 'de.ex.kt2n9javyxn7ki',
          }),
          ex.listenChoice('sechzehn', ['sechs', 'siebzehn', 'fünfzehn'], ['de-sechs', 'de-zehn'], {
            id: 'de.ex.njt6wzb7gohztq',
            explanation: 'Sechzehn (16) pierde la s de sechs.',
          }),
          ex.fillBlank(
            'Zehn und fünf ist ___.',
            'Diez más cinco son quince.',
            'fünfzehn',
            ['fünfzig', 'fünf', 'vierzehn'],
            ['de-funfzehn'],
            {
              id: 'de.ex.1tb7rh9h9z6p7x',
              skill: 'vocabulary',
              explanation: '15 es fünfzehn; 50, fünfzig.',
            },
          ),
          ex.fillBlank(
            'Zehn und zehn ist ___.',
            'Diez más diez son veinte.',
            'zwanzig',
            ['zwölf', 'zehn', 'dreißig'],
            ['de-zwanzig'],
            { id: 'de.ex.sbmke7qofrk5v4', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Fünfzehn und fünfzehn ist ___.',
            'Quince más quince son treinta.',
            'dreißig',
            ['dreizehn', 'vierzig', 'zwanzig'],
            ['de-dreissig', 'de-funfzehn'],
            {
              id: 'de.ex.fug9gj4gieuhjx',
              skill: 'vocabulary',
              explanation: 'Treinta es dreißig, con ß: es la única decena que no termina en -zig.',
            },
          ),
          ex.translateWrite(
            'Diez, quince, veinte, treinta.',
            'Zehn, fünfzehn, zwanzig, dreißig.',
            ['de-zehn', 'de-funfzehn', 'de-zwanzig', 'de-dreissig'],
            { id: 'de.ex.fzi0jzo5e16qsq', acceptedAnswers: ['Zehn, fünfzehn, zwanzig, dreissig.'] },
          ),
          ex.shortAnswer(
            'Zehn und zwanzig ist…?',
            'Diez más veinte son… (Responde con el número en letras.)',
            'dreißig',
            ['dreissig', 'Dreißig.', 'Zehn und zwanzig ist dreißig.'],
            ['de-dreissig'],
            { id: 'de.ex.uj6bmm9iw6kc40' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich habe zwölf Punkte',
        objective: 'Decir cuántos puntos tienes y preguntarlo con haben.',
        intro: {
          explanation:
            'Haben es tener: ich habe (tengo), du hast (tienes). Como con sein, el pronombre no se omite y en la pregunta el verbo va primero: Hast du…? En un juego dirás ich habe zwölf Punkte: Punkte es el plural de Punkt (punto). Con du el verbo pierde la b: du hast, no «du habst».',
          examples: [
            { target: 'Ich habe zwölf Punkte.', base: 'Tengo doce puntos.' },
            { target: 'Hast du zwanzig Punkte?', base: '¿Tienes veinte puntos?' },
          ],
        },
        takeaways: [
          'Dices lo que tienes con ich habe y preguntas con hast du…?',
          'Usas los números para contar puntos: ich habe zehn Punkte.',
        ],
        exercises: [
          ex.translationChoice('ich habe', 'tengo', ['tienes', 'soy', 'hablo'], ['de-ich-habe'], {
            id: 'de.ex.twfcs61lo5hntj',
          }),
          ex.translationChoice('du hast', 'tienes', ['tengo', 'eres', 'vives'], ['de-du-hast'], {
            id: 'de.ex.22vt0zd5k21ws9',
          }),
          ex.listenChoice(
            'Ich habe zwölf Punkte.',
            ['Ich habe zwei Punkte.', 'Du hast zwölf Punkte.', 'Ich habe elf Punkte.'],
            ['de-ich-habe', 'de-zwolf'],
            { id: 'de.ex.q04cv9d4mf5yob' },
          ),
          ex.fillBlank(
            'Ich ___ zehn Punkte.',
            'Tengo diez puntos.',
            'habe',
            ['hast', 'bin', 'bist'],
            ['de-ich-habe'],
            { id: 'de.ex.arqglb4oaf3f4k', explanation: 'Con ich: ich habe. Con du: du hast.' },
          ),
          ex.fillBlank(
            '___ du acht Punkte?',
            '¿Tienes ocho puntos?',
            'Hast',
            ['Habe', 'Bist', 'Bin'],
            ['de-du-hast', 'de-acht'],
            {
              id: 'de.ex.edjnad3pkj1so8',
              explanation: 'Con du va hast; en la pregunta, primero: Hast du…?',
            },
          ),
          question(
            'de.ex.zjk074fio1ligb',
            SPIEL,
            '¿Cuántos puntos tiene Jonas?',
            '18.',
            ['20.', '8.', 'No lo dice.'],
            ['de-ich-habe'],
            'Jonas dice «Ich habe achtzehn Punkte»: acht + zehn = 18.',
          ),
          question(
            'de.ex.9r85g513ejdslm',
            SPIEL,
            '¿Quién tiene más puntos?',
            'Lena, con 20.',
            ['Jonas, con 18.', 'Tienen los mismos puntos.', 'No lo dice.'],
            ['de-ich-habe', 'de-zwanzig'],
            'Lena dice «Ich habe zwanzig Punkte» y Jonas tiene achtzehn (18).',
          ),
          ex.orderWords(
            'Hast du zwanzig Punkte?',
            '¿Tienes veinte puntos?',
            ['de-du-hast', 'de-zwanzig'],
            { id: 'de.ex.hsbgmrm50vgp1n' },
          ),
          ex.translateWrite(
            'Tengo quince puntos.',
            'Ich habe fünfzehn Punkte.',
            ['de-ich-habe', 'de-funfzehn'],
            { id: 'de.ex.ku9h28fvwjjgkx' },
          ),
          ex.shortAnswer(
            'Hast du zehn Punkte?',
            '¿Tienes diez puntos? (Responde que no, que tienes doce puntos.)',
            'Nein, ich habe zwölf Punkte.',
            ['Nein. Ich habe zwölf Punkte.', 'Nein, ich habe zwölf.', 'Nein, zwölf Punkte.'],
            ['de-ich-habe', 'de-zwolf'],
            { id: 'de.ex.456u2cxc52hnt2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Wie alt bist du?',
        objective: 'Preguntar y decir la edad.',
        intro: {
          explanation:
            'La edad en alemán va con sein, no con haben: ich bin zwanzig Jahre alt, literalmente «soy veinte años viejo». Decir «ich habe zwanzig Jahre» es el error típico de quien habla español. Se pregunta wie alt bist du? (o wie alt sind Sie? de usted) y se puede responder sólo con el número: ich bin achtzehn.',
          examples: [
            {
              target: 'Wie alt bist du? — Ich bin achtzehn.',
              base: '¿Cuántos años tienes? — Tengo dieciocho.',
            },
            { target: 'Er ist zwölf Jahre alt.', base: 'Él tiene doce años.' },
          ],
        },
        takeaways: [
          'Preguntas la edad con wie alt bist du? (o wie alt sind Sie?).',
          'Dices la edad con sein: ich bin … Jahre alt, nunca con haben.',
        ],
        exercises: [
          ex.translationChoice(
            'wie alt bist du?',
            '¿cuántos años tienes?',
            ['¿de dónde eres?', '¿dónde vives?', '¿tienes doce puntos?'],
            ['de-wie-alt-bist-du'],
            { id: 'de.ex.srfl8ghklqxvqk' },
          ),
          ex.translationChoice(
            'Ich bin zwanzig Jahre alt.',
            'Tengo veinte años.',
            ['Tengo doce años.', 'Tengo treinta años.', 'Tengo veinte puntos.'],
            ['de-jahre-alt', 'de-zwanzig'],
            {
              id: 'de.ex.h5go7zazx9ngsf',
              explanation: 'En alemán la edad se dice con sein: ich bin… Jahre alt.',
            },
          ),
          ex.listenChoice(
            'Ich bin neunzehn Jahre alt.',
            ['Ich bin neun Jahre alt.', 'Er ist neunzehn Jahre alt.', 'Ich bin zwanzig Jahre alt.'],
            ['de-jahre-alt', 'de-neun'],
            { id: 'de.ex.mm8wh3c976lb1h' },
          ),
          ex.fillBlank(
            'Ich ___ zwanzig Jahre alt.',
            'Tengo veinte años.',
            'bin',
            ['habe', 'hast', 'bist'],
            ['de-jahre-alt', 'de-ich-habe'],
            {
              id: 'de.ex.9yb6jey4n2vmlv',
              explanation:
                'Aunque en español «tengo» veinte años, en alemán la edad va con sein: ich bin zwanzig Jahre alt.',
            },
          ),
          ex.fillBlank(
            'Wie alt ___ Sie, Herr Weber?',
            '¿Cuántos años tiene usted, señor Weber?',
            'sind',
            ['bist', 'haben', 'ist'],
            ['de-wie-alt-bist-du'],
            {
              id: 'de.ex.a6s0ah62143l71',
              explanation: 'Con Sie (usted) va sind: wie alt sind Sie?',
            },
          ),
          question(
            'de.ex.36kzmc8mzwsf3x',
            PARTY,
            '¿Cuántos años tiene Paul?',
            '21.',
            ['19.', '12.', '30.'],
            ['de-wie-alt-bist-du'],
            'Paul dice «Ich bin einundzwanzig»: uno y veinte, 21.',
          ),
          question(
            'de.ex.dd7nh3o8h092tm',
            PARTY,
            '¿Quién tiene 30 años?',
            'Lukas.',
            ['Sophie.', 'Paul.', 'Nadie.'],
            ['de-dreissig'],
            'Sophie dice «Lukas ist dreißig». Ella tiene neunzehn (19).',
          ),
          ex.orderWords(
            'Er ist elf Jahre alt.',
            'Él tiene once años.',
            ['de-elf', 'de-jahre-alt'],
            { id: 'de.ex.5bi5uujgk9p4f9' },
          ),
          ex.translateWrite(
            'Tengo dieciocho años.',
            'Ich bin achtzehn Jahre alt.',
            ['de-jahre-alt', 'de-acht', 'de-zehn'],
            { id: 'de.ex.x4ih2x6ze86cq5', acceptedAnswers: ['Ich bin achtzehn.'] },
          ),
          ex.shortAnswer(
            'Wie alt bist du?',
            '¿Cuántos años tienes? (Responde que tienes veinte años.)',
            'Ich bin zwanzig Jahre alt.',
            ['Ich bin zwanzig.', 'Zwanzig.', 'Ich bin zwanzig Jahre alt!'],
            ['de-jahre-alt', 'de-zwanzig'],
            { id: 'de.ex.x5p8o9cz6mr47e' },
          ),
        ],
      },
    ],
  },
};
