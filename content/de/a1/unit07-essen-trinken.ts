import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U7 «Comer y beber» (docs/DE_A1_A2.md): nombrar comidas y bebidas, trinken (regular) y
 * essen (ich esse, du isst, er isst), pedir con ich möchte + acusativo (einen Kaffee, ein Wasser),
 * ich habe Hunger / Durst (como «tengo hambre / sed») y kein → keinen Hunger, y pedir la cuenta.
 * Géneros que no coinciden: das Wasser (el agua), der Apfel (la manzana), der Durst (la sed).
 * Cultura: Brötchen de la panadería en el desayuno; se paga en la mesa y se redondea la propina.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CAFE = dialogue(
  'de.stim.a1-u7-cafe',
  'Anna pide algo en un café. Paul trabaja ahí.',
  [
    ['Paul', 'Guten Morgen! Was möchten Sie?'],
    ['Anna', 'Einen Kaffee, bitte.'],
    ['Paul', 'Und ein Brötchen?'],
    ['Anna', 'Nein, danke. Aber ich möchte auch ein Wasser.'],
  ],
  DE_A1_RATE,
);

const FRUEHSTUECK = reading(
  'de.stim.a1-u7-fruehstueck',
  'post',
  'Max cuenta en una red social qué desayuna.',
  [
    'Zum Frühstück esse ich zwei Brötchen.',
    'Ich esse auch ein Ei und einen Apfel.',
    'Ich trinke Kaffee ohne Milch.',
    'Das Frühstück ist lecker!',
  ],
  { title: 'Mein Frühstück', from: 'Max' },
);

const RECHNUNG = dialogue(
  'de.stim.a1-u7-rechnung',
  'Jonas termina de desayunar en un café y pide la cuenta.',
  [
    ['Jonas', 'Die Rechnung, bitte!'],
    ['Frau Weber', 'Zwei Kaffee und zwei Brötchen?'],
    ['Jonas', 'Ja, und ein Wasser.'],
    ['Frau Weber', 'Das macht zwölf Euro.'],
    ['Jonas', 'Danke! Das Frühstück ist lecker!'],
  ],
  DE_A1_RATE,
);

export const DE_A1_U07: DeUnitDef = {
  names: ['Anna', 'Paul', 'Max', 'Lena', 'Jonas', 'Weber'],
  support: ['isst', 'eier', 'zum', 'ohne', 'macht', 'euro'],
  unit: {
    position: 7,
    title: 'Comer y beber',
    titleEn: 'Essen und Trinken',
    description:
      'Comidas y bebidas, essen y trinken, ich möchte einen Kaffee, ich habe Hunger, la cuenta.',
    emoji: '🥨',
    objective:
      'Puedes decir qué comes y qué tomas, pedir en un café con ich möchte, decir que tienes hambre o sed y pedir la cuenta.',
    grammar: {
      title: 'Ich möchte + einen · essen (isst) · Hunger haben',
      explanation:
        'Para pedir con cortesía: ich möchte (quisiera), du möchtest, Sie möchten. Lo que pides va en acusativo: sólo cambia el masculino (einen Kaffee, einen Apfel); ein Wasser y ein Brötchen no cambian. Trinken es regular (ich trinke, du trinkst, er trinkt), pero essen cambia la vocal: ich esse, du isst, er isst. Hambre y sed se «tienen», como en español: ich habe Hunger, ich habe Durst; y para negar, keinen: ich habe keinen Hunger.',
      examples: [
        { target: 'Ich möchte einen Kaffee, bitte.', base: 'Quisiera un café, por favor.' },
        { target: 'Was isst du?', base: '¿Qué comes?' },
        { target: 'Ich habe Hunger.', base: 'Tengo hambre.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U7). Sin revisión nativa: revisar «Zwei Kaffee und zwei Brötchen?» (plural de pedido sin -s), «ein Wasser» para pedir una botella o un vaso, «Ich trinke Kaffee ohne Milch» y si «Das Frühstück ist lecker» suena natural. Brötchen se traduce «el panecillo» (acepta pancito y bolillo); Saft, «el jugo» (acepta zumo); lecker, «delicioso» (acepta rico).',
    },
    words: [
      w('de-kaffee', 'der Kaffee', 'el café', 'Ich trinke Kaffee.', 'Tomo café.', ['drinks'], {
        emoji: '☕',
      }),
      w('de-tee', 'der Tee', 'el té', 'Möchtest du einen Tee?', '¿Quisieras un té?', ['drinks'], {
        emoji: '🍵',
      }),
      w(
        'de-wasser',
        'das Wasser',
        'el agua',
        'Ein Wasser, bitte.',
        'Un agua, por favor.',
        ['drinks'],
        { emoji: '💧' },
      ),
      w('de-milch', 'die Milch', 'la leche', 'Trinkst du Milch?', '¿Tomas leche?', ['drinks'], {
        emoji: '🥛',
      }),
      w('de-brot', 'das Brot', 'el pan', 'Das Brot ist lecker.', 'El pan está rico.', ['food'], {
        emoji: '🍞',
      }),
      w(
        'de-brotchen',
        'das Brötchen',
        'el panecillo',
        'Ich esse ein Brötchen.',
        'Como un panecillo.',
        ['food'],
        { emoji: '🥖', acceptedTranslations: ['el pancito', 'el bolillo'] },
      ),
      w(
        'de-kase',
        'der Käse',
        'el queso',
        'Ich esse Brot und Käse.',
        'Como pan y queso.',
        ['food'],
        { emoji: '🧀' },
      ),
      w(
        'de-apfel',
        'der Apfel',
        'la manzana',
        'Der Apfel ist rot.',
        'La manzana es roja.',
        ['food'],
        { emoji: '🍎' },
      ),
      w(
        'de-ei',
        'das Ei',
        'el huevo',
        'Zum Frühstück esse ich ein Ei.',
        'En el desayuno como un huevo.',
        ['food'],
        { emoji: '🥚' },
      ),
      w(
        'de-saft',
        'der Saft',
        'el jugo',
        'Ich möchte einen Saft.',
        'Quisiera un jugo.',
        ['drinks'],
        { emoji: '🧃', acceptedTranslations: ['el zumo'] },
      ),
      w('de-essen', 'essen', 'comer', 'Was isst du?', '¿Qué comes?', ['verbs'], { emoji: '🍽️' }),
      w('de-trinken', 'trinken', 'beber', 'Wir trinken Wasser.', 'Tomamos agua.', ['verbs'], {
        acceptedTranslations: ['tomar'],
      }),
      w(
        'de-ich-mochte',
        'ich möchte',
        'quisiera',
        'Ich möchte einen Kaffee, bitte.',
        'Quisiera un café, por favor.',
        ['verbs', 'courtesy'],
        { acceptedTranslations: ['me gustaría'] },
      ),
      w('de-hunger', 'der Hunger', 'el hambre', 'Ich habe Hunger.', 'Tengo hambre.', ['food']),
      w('de-durst', 'der Durst', 'la sed', 'Hast du Durst?', '¿Tienes sed?', ['drinks']),
      w(
        'de-lecker',
        'lecker',
        'delicioso',
        'Der Käse ist lecker!',
        '¡El queso está delicioso!',
        ['adjectives', 'food'],
        { emoji: '😋', acceptedTranslations: ['rico', 'sabroso', 'deliciosa'] },
      ),
      w(
        'de-rechnung',
        'die Rechnung',
        'la cuenta',
        'Die Rechnung, bitte!',
        '¡La cuenta, por favor!',
        ['restaurant'],
        { emoji: '🧾' },
      ),
      w('de-zahlen', 'zahlen', 'pagar', 'Ich möchte zahlen.', 'Quisiera pagar.', ['restaurant'], {
        emoji: '💶',
      }),
      w(
        'de-fruhstuck',
        'das Frühstück',
        'el desayuno',
        'Zum Frühstück trinke ich Tee.',
        'En el desayuno tomo té.',
        ['food'],
        { emoji: '🍳' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Kaffee, Tee, Wasser',
        objective: 'Nombrar bebidas y decir qué tomas.',
        intro: {
          explanation:
            'Der Kaffee, der Tee y der Saft son masculinos; die Milch es femenino, como «la leche». Ojo: das Wasser es neutro, aunque en español digamos «el agua». Trinken (beber, tomar) es regular: ich trinke, du trinkst, er / sie trinkt, wir trinken. Para hablar de la bebida en general no hace falta artículo: ich trinke Kaffee.',
          examples: [
            { target: 'Ich trinke Kaffee.', base: 'Tomo café.' },
            { target: 'Trinkst du Tee?', base: '¿Tomas té?' },
          ],
        },
        takeaways: [
          'Nombras der Kaffee, der Tee, das Wasser, die Milch y der Saft.',
          'Dices qué tomas con trinken: ich trinke, du trinkst, er trinkt.',
        ],
        exercises: [
          ex.translationChoice(
            'der Kaffee',
            'el café',
            ['el té', 'el agua', 'la leche'],
            ['de-kaffee'],
            { id: 'de.ex.7k1qns3e760ghd' },
          ),
          ex.translationChoice(
            'das Wasser',
            'el agua',
            ['la leche', 'el jugo', 'el té'],
            ['de-wasser'],
            {
              id: 'de.ex.va1vw4nmcm0n0o',
              explanation: 'Wasser es neutro: das Wasser, aunque en español digamos «el agua».',
            },
          ),
          ex.matchPairs(
            [
              ['der Tee', 'el té'],
              ['die Milch', 'la leche'],
              ['der Saft', 'el jugo'],
              ['trinken', 'beber'],
            ],
            ['de-tee', 'de-milch', 'de-saft', 'de-trinken'],
            { id: 'de.ex.ixn8aqqrn2ajth' },
          ),
          ex.listenChoice(
            'Ich trinke Tee.',
            ['Ich trinke Kaffee.', 'Du trinkst Tee.', 'Ich trinke Milch.'],
            ['de-trinken', 'de-tee'],
            { id: 'de.ex.hkmfric0bkavdd' },
          ),
          ex.fillBlank(
            'Du ___ Kaffee.',
            'Tú tomas café.',
            'trinkst',
            ['trinke', 'trinkt'],
            ['de-trinken', 'de-kaffee'],
            {
              id: 'de.ex.09d9a3vxx18y11',
              explanation: 'Con du el verbo termina en -st: du trinkst.',
            },
          ),
          ex.fillBlank(
            'Er ___ Wasser.',
            'Él toma agua.',
            'trinkt',
            ['trinkst', 'trinken'],
            ['de-trinken', 'de-wasser'],
            {
              id: 'de.ex.9m71q2a6llft88',
              explanation: 'Con er y sie el verbo termina en -t: er trinkt.',
            },
          ),
          ex.orderWords('Trinkst du Milch?', '¿Tomas leche?', ['de-trinken', 'de-milch'], {
            id: 'de.ex.nb2n2zi07day4i',
          }),
          ex.listenChoice(
            'Lena trinkt einen Saft.',
            ['Lena trinkt einen Tee.', 'Lena trinkt ein Wasser.', 'Max trinkt einen Saft.'],
            ['de-saft', 'de-trinken'],
            { id: 'de.ex.v1x3oeqkr6tvz6' },
          ),
          ex.translateWrite(
            'Tomo agua y café.',
            'Ich trinke Wasser und Kaffee.',
            ['de-trinken', 'de-wasser', 'de-kaffee'],
            { id: 'de.ex.q0ii83lriuioyd' },
          ),
          ex.shortAnswer(
            'Trinkst du Kaffee?',
            '¿Tomas café? (Responde que no, que tomas té.)',
            'Nein, ich trinke Tee.',
            [
              'Nein. Ich trinke Tee.',
              'Nein, ich trinke keinen Kaffee. Ich trinke Tee.',
              'Nein, Tee.',
            ],
            ['de-trinken', 'de-tee', 'de-kaffee'],
            { id: 'de.ex.7w64l6iqihxde9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Brot, Käse, Brötchen',
        objective: 'Nombrar comidas y decir qué comes.',
        intro: {
          explanation:
            'Essen (comer) cambia la vocal con du y er: ich esse, du isst, er isst (sin la e). El Brötchen es el panecillo que los alemanes compran por la mañana en la panadería: es la estrella del desayuno, con Käse o con un Ei. Ojo con el género: der Apfel (la manzana) es masculino; das Ei (el huevo) y das Brot (el pan), neutros. Plurales: zwei Äpfel, zwei Eier, zwei Brötchen.',
          examples: [
            { target: 'Ich esse ein Brötchen.', base: 'Como un panecillo.' },
            { target: 'Isst du Käse?', base: '¿Comes queso?' },
          ],
        },
        takeaways: [
          'Nombras das Brot, das Brötchen, der Käse, der Apfel y das Ei.',
          'Dices qué comes con essen: ich esse, du isst, er isst.',
        ],
        exercises: [
          ex.translationChoice(
            'das Brötchen',
            'el panecillo',
            ['el pan', 'el queso', 'el huevo'],
            ['de-brotchen'],
            {
              id: 'de.ex.ml6x18p2n4juql',
              explanation:
                'Brötchen es «pancito»: el panecillo de la panadería, típico del desayuno alemán.',
            },
          ),
          ex.translationChoice(
            'der Apfel',
            'la manzana',
            ['el huevo', 'el queso', 'el pan'],
            ['de-apfel'],
            {
              id: 'de.ex.uedmaeqvri08g2',
              explanation: 'Apfel es masculino: der Apfel. El plural es Äpfel.',
            },
          ),
          ex.matchPairs(
            [
              ['das Brot', 'el pan'],
              ['der Käse', 'el queso'],
              ['das Ei', 'el huevo'],
              ['essen', 'comer'],
            ],
            ['de-brot', 'de-kase', 'de-ei', 'de-essen'],
            { id: 'de.ex.3q2elf1a1ha6m9' },
          ),
          ex.listenChoice(
            'Ich esse einen Apfel.',
            ['Ich esse ein Ei.', 'Du isst einen Apfel.', 'Ich esse ein Brötchen.'],
            ['de-essen', 'de-apfel'],
            { id: 'de.ex.2fzqc4ythqh50l' },
          ),
          ex.fillBlank(
            'Max ___ Brot und Käse.',
            'Max come pan y queso.',
            'isst',
            ['esst', 'esse'],
            ['de-essen', 'de-brot', 'de-kase'],
            {
              id: 'de.ex.8ng87xvdptub6r',
              explanation: 'Essen cambia la vocal: er isst, du isst (no «esst»).',
            },
          ),
          ex.fillBlank(
            'Ich esse ___ Ei.',
            'Como un huevo.',
            'ein',
            ['einen', 'eine'],
            ['de-ei', 'de-essen'],
            {
              id: 'de.ex.mjtu9tek9hupja',
              explanation: 'Ei es neutro (das Ei): ein Ei, sin cambio en acusativo.',
            },
          ),
          ex.orderWords(
            'Isst du ein Brötchen?',
            '¿Comes un panecillo?',
            ['de-essen', 'de-brotchen'],
            { id: 'de.ex.80kt9x5awd03pa' },
          ),
          ex.listenChoice(
            'Zwei Eier und zwei Brötchen.',
            [
              'Zwei Eier und ein Brötchen.',
              'Drei Eier und zwei Brötchen.',
              'Zwei Äpfel und zwei Brötchen.',
            ],
            ['de-ei', 'de-brotchen', 'de-apfel'],
            { id: 'de.ex.zgy98sudd55w60' },
          ),
          ex.translateWrite(
            'Como pan y queso.',
            'Ich esse Brot und Käse.',
            ['de-essen', 'de-brot', 'de-kase'],
            { id: 'de.ex.md84ynvlm1c7jn' },
          ),
          ex.shortAnswer(
            'Was isst du?',
            '¿Qué comes? (Responde que comes una manzana.)',
            'Ich esse einen Apfel.',
            ['Einen Apfel.', 'Ich esse einen Apfel'],
            ['de-essen', 'de-apfel'],
            { id: 'de.ex.x1l522w26fpyxt' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich möchte einen Kaffee',
        objective: 'Pedir algo para comer o tomar con cortesía.',
        intro: {
          explanation:
            'Ich möchte es «quisiera»: la forma amable de pedir. Con du: was möchtest du?; con Sie: was möchten Sie? Lo que pides va en acusativo, y sólo cambia el masculino: einen Kaffee, einen Tee, einen Saft. Neutro y femenino quedan igual: ein Wasser, ein Brötchen. En un café basta con decir «einen Kaffee, bitte».',
          examples: [
            { target: 'Ich möchte einen Kaffee, bitte.', base: 'Quisiera un café, por favor.' },
            { target: 'Was möchten Sie?', base: '¿Qué desea?' },
          ],
        },
        takeaways: [
          'Pides con ich möchte… bitte.',
          'Usas einen con los masculinos: einen Kaffee, einen Saft.',
        ],
        exercises: [
          ex.translationChoice(
            'ich möchte',
            'quisiera',
            ['como', 'tomo', 'tengo'],
            ['de-ich-mochte'],
            { id: 'de.ex.ycu87r1dzbs4hk' },
          ),
          ex.listenChoice(
            'Ich möchte einen Tee, bitte.',
            [
              'Ich möchte einen Kaffee, bitte.',
              'Ich trinke einen Tee.',
              'Ich möchte ein Wasser, bitte.',
            ],
            ['de-ich-mochte', 'de-tee'],
            { id: 'de.ex.rj5sqeoypodl7i' },
          ),
          ex.fillBlank(
            'Ich möchte ___ Kaffee.',
            'Quisiera un café.',
            'einen',
            ['ein', 'eine'],
            ['de-ich-mochte', 'de-kaffee'],
            {
              id: 'de.ex.6zi15hn21pv1sy',
              explanation: 'Kaffee es masculino (der Kaffee): ich möchte einen Kaffee.',
            },
          ),
          ex.fillBlank(
            'Ich möchte ___ Wasser.',
            'Quisiera un agua.',
            'ein',
            ['einen', 'eine'],
            ['de-ich-mochte', 'de-wasser'],
            {
              id: 'de.ex.p27eryrwdhxsz3',
              explanation: 'Wasser es neutro (das Wasser): ein no cambia.',
            },
          ),
          ex.fillBlank(
            'Was ___ du?',
            '¿Qué quisieras?',
            'möchtest',
            ['möchte', 'möchten'],
            ['de-ich-mochte'],
            {
              id: 'de.ex.pkg7cvlnzdybfj',
              explanation: 'Con du: du möchtest. Ich möchte no lleva -e extra.',
            },
          ),
          ex.orderWords(
            'Ich möchte ein Brötchen.',
            'Quisiera un panecillo.',
            ['de-ich-mochte', 'de-brotchen'],
            { id: 'de.ex.dxv13plwhehkra' },
          ),
          question(
            'de.ex.oeixooimo2ux3t',
            CAFE,
            '¿Qué pide Anna para tomar?',
            'Un café y un agua.',
            ['Un té y un jugo.', 'Sólo un café.', 'Un café con leche.'],
            ['de-kaffee', 'de-wasser', 'de-ich-mochte'],
            'Anna dice «Einen Kaffee, bitte» y después «ich möchte auch ein Wasser».',
          ),
          question(
            'de.ex.iu1inixqr4fefp',
            CAFE,
            '¿Anna pide un panecillo?',
            'No, no quiere panecillo.',
            ['Sí, pide uno.', 'Sí, pide dos.', 'No lo dice.'],
            ['de-brotchen'],
            'Paul le ofrece «ein Brötchen?» y Anna responde «Nein, danke».',
          ),
          ex.translateWrite(
            'Quisiera un jugo, por favor.',
            'Ich möchte einen Saft, bitte.',
            ['de-ich-mochte', 'de-saft'],
            { id: 'de.ex.3qtn6zcz36pran', acceptedAnswers: ['Ich möchte bitte einen Saft.'] },
          ),
          ex.shortAnswer(
            'Was möchten Sie?',
            '¿Qué desea? (Pide un té, por favor.)',
            'Ich möchte einen Tee, bitte.',
            ['Einen Tee, bitte.', 'Ich möchte einen Tee.', 'Einen Tee, bitte!'],
            ['de-ich-mochte', 'de-tee'],
            { id: 'de.ex.gba8s2i6m0xesl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich habe Hunger',
        objective: 'Decir que tienes hambre o sed y hablar del desayuno.',
        intro: {
          explanation:
            'Como en español, el hambre y la sed se «tienen»: ich habe Hunger, ich habe Durst (nunca con bin). Los dos son masculinos (der Hunger, der Durst), aunque «la sed» sea femenino. Para negar: ich habe keinen Hunger. Lecker es «rico, delicioso». Das Frühstück es el desayuno; zum Frühstück, «en el desayuno».',
          examples: [
            { target: 'Ich habe Hunger!', base: '¡Tengo hambre!' },
            {
              target: 'Zum Frühstück esse ich ein Brötchen.',
              base: 'En el desayuno como un panecillo.',
            },
          ],
        },
        takeaways: [
          'Dices ich habe Hunger, ich habe Durst o ich habe keinen Hunger.',
          'Hablas del desayuno con zum Frühstück y dices que algo es lecker.',
        ],
        exercises: [
          ex.translationChoice(
            'der Durst',
            'la sed',
            ['el hambre', 'el desayuno', 'el agua'],
            ['de-durst'],
            { id: 'de.ex.7z6ihvx4keddpw' },
          ),
          ex.translationChoice(
            'lecker',
            'delicioso',
            ['nuevo', 'bonito', 'grande'],
            ['de-lecker'],
            { id: 'de.ex.qlxo4mnbiwn5ey' },
          ),
          ex.matchPairs(
            [
              ['der Hunger', 'el hambre'],
              ['der Durst', 'la sed'],
              ['das Frühstück', 'el desayuno'],
              ['lecker', 'delicioso'],
            ],
            ['de-hunger', 'de-durst', 'de-fruhstuck', 'de-lecker'],
            { id: 'de.ex.7083rhvqyluxdw' },
          ),
          ex.listenChoice(
            'Ich habe Hunger.',
            ['Ich habe Durst.', 'Ich habe keinen Hunger.', 'Hast du Hunger?'],
            ['de-hunger'],
            { id: 'de.ex.6z1pz0veyqw86z' },
          ),
          ex.fillBlank(
            'Ich habe ___ Hunger.',
            'No tengo hambre.',
            'keinen',
            ['nicht', 'kein'],
            ['de-hunger'],
            {
              id: 'de.ex.f1yr5k9omv0gbm',
              explanation:
                'Un sustantivo se niega con kein. Hunger es masculino: ich habe keinen Hunger.',
            },
          ),
          ex.fillBlank('Ich ___ Durst.', 'Tengo sed.', 'habe', ['bin', 'hast'], ['de-durst'], {
            id: 'de.ex.km7b1a6osn5h6r',
            explanation: 'Como en español, la sed se tiene: ich habe Durst, no «ich bin Durst».',
          }),
          question(
            'de.ex.8da65utzxc15at',
            FRUEHSTUECK,
            '¿Qué come Max en el desayuno?',
            'Dos panecillos, un huevo y una manzana.',
            ['Pan con queso.', 'Un panecillo y un huevo.', 'No come nada.'],
            ['de-brotchen', 'de-ei', 'de-apfel', 'de-fruhstuck'],
            'Escribe «zwei Brötchen» y «auch ein Ei und einen Apfel».',
          ),
          question(
            'de.ex.msqciodo33xiy1',
            FRUEHSTUECK,
            '¿Cómo toma Max el café?',
            'Sin leche.',
            ['Con leche.', 'Con jugo.', 'No toma café.'],
            ['de-kaffee', 'de-milch'],
            'Escribe «Ich trinke Kaffee ohne Milch»: ohne es «sin».',
          ),
          ex.translateWrite(
            'El desayuno está delicioso.',
            'Das Frühstück ist lecker.',
            ['de-fruhstuck', 'de-lecker'],
            { id: 'de.ex.xh2mpoyf77f80b', acceptedAnswers: ['Das Frühstück ist lecker!'] },
          ),
          ex.shortAnswer(
            'Hast du Hunger?',
            '¿Tienes hambre? (Responde que no, pero que tienes sed.)',
            'Nein, aber ich habe Durst.',
            [
              'Nein, ich habe keinen Hunger, aber ich habe Durst.',
              'Nein. Aber ich habe Durst.',
              'Nein, aber ich habe Durst!',
            ],
            ['de-hunger', 'de-durst'],
            { id: 'de.ex.ckn1dbax66wf0b' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Die Rechnung, bitte!',
        objective: 'Pedir la cuenta y pagar en un café.',
        intro: {
          explanation:
            'Para terminar: die Rechnung, bitte! (la cuenta, por favor) o ich möchte zahlen (quisiera pagar). Te dirán cuánto es con das macht… Euro. En Alemania normalmente se paga en la mesa, a la persona que te atendió, y la propina se suma al pagar redondeando, no se deja sobre la mesa.',
          examples: [
            { target: 'Die Rechnung, bitte!', base: '¡La cuenta, por favor!' },
            { target: 'Das macht acht Euro.', base: 'Son ocho euros.' },
          ],
        },
        takeaways: [
          'Pides la cuenta con die Rechnung, bitte o ich möchte zahlen.',
          'Entiendes el precio con das macht… Euro.',
        ],
        exercises: [
          question(
            'de.ex.5x9wh6ubqfjt16',
            RECHNUNG,
            '¿Cuánto paga Jonas?',
            'Doce euros.',
            ['Dos euros.', 'Diez euros.', 'Veinte euros.'],
            ['de-rechnung', 'de-zahlen'],
            'La señora Weber dice «Das macht zwölf Euro».',
          ),
          question(
            'de.ex.0ml1e9lgglu2aw',
            RECHNUNG,
            '¿Qué opina Jonas del desayuno?',
            'Que está delicioso.',
            ['Que es caro.', 'Que es poco.', 'No dice nada.'],
            ['de-lecker', 'de-fruhstuck'],
            'Jonas dice «Das Frühstück ist lecker!».',
          ),
          ex.translationChoice(
            'die Rechnung',
            'la cuenta',
            ['el desayuno', 'el agua', 'la sed'],
            ['de-rechnung'],
            { id: 'de.ex.9mis64dsl19lw3' },
          ),
          ex.translationChoice('zahlen', 'pagar', ['comer', 'beber', 'quisiera'], ['de-zahlen'], {
            id: 'de.ex.nhbdrlb9wm74fi',
          }),
          ex.listenChoice(
            'Die Rechnung, bitte!',
            ['Die Milch, bitte!', 'Zahlen, bitte!', 'Ein Wasser, bitte!'],
            ['de-rechnung'],
            { id: 'de.ex.nwiwspbl0i4apl' },
          ),
          ex.fillBlank(
            'Ich möchte ___.',
            'Quisiera pagar.',
            'zahlen',
            ['essen', 'trinken'],
            ['de-zahlen', 'de-ich-mochte'],
            { id: 'de.ex.8e0m45sxe5ujx0', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Ich möchte die Rechnung.',
            'Quisiera la cuenta.',
            ['de-rechnung', 'de-ich-mochte'],
            { id: 'de.ex.2a9g0cr7gzditn' },
          ),
          ex.fillBlank(
            'Das Brötchen ist ___!',
            '¡El panecillo está delicioso!',
            'lecker',
            ['Hunger', 'Durst'],
            ['de-lecker', 'de-brotchen'],
            { id: 'de.ex.sydjm4a9t8z77j', skill: 'vocabulary' },
          ),
          ex.translateWrite('La cuenta, por favor.', 'Die Rechnung, bitte.', ['de-rechnung'], {
            id: 'de.ex.6g7xbcctvrzmna',
            acceptedAnswers: ['Die Rechnung, bitte!', 'Die Rechnung bitte.'],
          }),
          ex.translateWrite(
            'Quisiera un café y un panecillo, por favor.',
            'Ich möchte einen Kaffee und ein Brötchen, bitte.',
            ['de-ich-mochte', 'de-kaffee', 'de-brotchen'],
            {
              id: 'de.ex.cg80gvyqdss3rj',
              acceptedAnswers: ['Ich möchte bitte einen Kaffee und ein Brötchen.'],
            },
          ),
        ],
      },
    ],
  },
};
