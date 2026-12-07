import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U9 «Comprar y comparar» (docs/DE_A1_A2.md): el comparativo con -er + als (kleiner als,
 * billiger als), con diéresis en los adjetivos cortos (groß → größer, alt → älter, jung → jünger) y
 * con irregulares (gut → besser, teuer → teurer); el superlativo con am + -sten (am billigsten, am
 * besten); gern → lieber → am liebsten para las preferencias; mehr / weniger als y genauso … wie
 * para la igualdad. Contraste con el español: «más grande que» = größer als (una sola palabra, als
 * en vez de «que»), «tan … como» = genauso … wie; no se mezclan als y wie. Cultura: ofertas de la
 * semana en el supermercado (Angebot), pagar en efectivo, el Handy.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ANGEBOT = reading(
  'de.stim.a2-u9-angebot',
  'notice',
  'Un cartel en la entrada de un supermercado.',
  [
    'Diese Woche: Äpfel nur 1,99 Euro!',
    'Der Käse ist billiger als letzte Woche.',
    'Der Kaffee ist genauso günstig wie im Supermarkt in der Nähe, aber die Qualität ist besser.',
    'Am Samstag ist alles noch günstiger!',
  ],
  { title: 'Das Angebot der Woche' },
);

const HANDY = dialogue('de.stim.a2-u9-handy', 'Sophie quiere comprar un celular nuevo.', [
  ['Sophie', 'Guten Tag! Ich brauche ein neues Handy. Was ist besser: das hier oder das dort?'],
  [
    'Verkäufer',
    'Das hier ist größer und die Kamera ist besser. Aber es ist auch teurer: 500 Euro.',
  ],
  ['Sophie', 'Hm, das ist teuer. Und das dort?'],
  ['Verkäufer', 'Das ist kleiner und billiger, nur 200 Euro. Und diese Woche ist es im Angebot.'],
  ['Sophie', 'Ist die Qualität gut?'],
  ['Verkäufer', 'Ja, für den Preis ist es am besten.'],
  ['Sophie', 'Gut, dann nehme ich das kleine Handy.'],
]);

const REISE = dialogue('de.stim.a2-u9-reise', 'Max y Lena planean un viaje de Berlín a Múnich.', [
  ['Max', 'Fahren wir mit dem Zug oder mit dem Bus?'],
  ['Lena', 'Der Bus ist billiger, aber der Zug ist besser. Ich fahre lieber mit dem Zug.'],
  ['Max', 'Und das Flugzeug?'],
  ['Lena', 'Das Flugzeug ist am teuersten. Und ich fliege nicht gern.'],
  ['Max', 'Ich fahre am liebsten mit dem Auto, aber wir haben kein Auto.'],
  ['Lena', 'Also nehmen wir den Zug!'],
]);

export const DE_A2_U09: DeUnitDef = {
  names: ['Max', 'Lena', 'Sophie', 'Anna', 'Paul', 'Jonas', 'Berlin', 'München'],
  support: ['nur', 'größten', 'billigsten', 'teuersten', 'kamera', 'preis', 'hm', 'also'],
  unit: {
    position: 9,
    title: 'Comprar y comparar',
    titleEn: 'Vergleiche',
    description:
      'El comparativo (größer, billiger als), el superlativo (am besten, am billigsten), gern → lieber → am liebsten, mehr / weniger y genauso … wie. Ofertas, precios y calidad.',
    emoji: '⚖️',
    objective:
      'Puedes comparar productos, precios y opciones, decir qué prefieres y qué te gusta más, y entender una oferta en una tienda o un supermercado.',
    grammar: {
      title: 'Größer als · am besten · genauso … wie',
      explanation:
        'El comparativo se forma con -er, en una sola palabra: klein → kleiner (más pequeño). «Que» se dice als: das Handy ist kleiner als die Uhr. Muchos adjetivos cortos ponen diéresis: groß → größer, alt → älter, jung → jünger. Teuer pierde la e: teurer. El superlativo después del verbo se dice con am + -sten: am billigsten, am größten. Hay irregulares, como en español «bueno → mejor»: gut → besser → am besten, gern → lieber → am liebsten, viel → mehr. Para decir que dos cosas son iguales se usa genauso … wie (tan … como): ojo, con igualdad va wie y con diferencia, als.',
      examples: [
        {
          target: 'Der Bus ist billiger als der Zug.',
          base: 'El autobús es más barato que el tren.',
        },
        { target: 'Das Handy ist am besten.', base: 'Este celular es el mejor.' },
        {
          target: 'Die Jacke ist genauso teuer wie die Hose.',
          base: 'La chaqueta es tan cara como el pantalón.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U9). Sin revisión nativa: revisar «Das Handy ist am besten» traducido como «es el mejor» (en alemán también se diría «das beste»), «für den Preis ist es am besten», «günstig» frente a «billig» (günstig sin el matiz de mala calidad) y «Also nehmen wir den Zug!» con also = entonces (falso amigo). Los superlativos (am größten, am billigsten, am teuersten, am kleinsten) van en el apoyo.',
    },
    words: [
      w(
        'de-grosser',
        'größer',
        'más grande',
        'Berlin ist größer als München.',
        'Berlín es más grande que Múnich.',
        ['comparison'],
        { acceptedTexts: ['grösser'], acceptedTranslations: ['mayor'] },
      ),
      w(
        'de-kleiner',
        'kleiner',
        'más pequeño',
        'Mein Bruder ist kleiner als ich.',
        'Mi hermano es más bajo que yo.',
        ['comparison'],
        { acceptedTranslations: ['más chico', 'más bajo'] },
      ),
      w(
        'de-teurer',
        'teurer',
        'más caro',
        'Die Jacke ist teurer als der Pullover.',
        'La chaqueta es más cara que el suéter.',
        ['comparison', 'shopping'],
      ),
      w(
        'de-billiger',
        'billiger',
        'más barato',
        'Der Bus ist billiger als der Zug.',
        'El autobús es más barato que el tren.',
        ['comparison', 'shopping'],
      ),
      w('de-besser', 'besser', 'mejor', 'Heute geht es mir besser.', 'Hoy me siento mejor.', [
        'comparison',
      ]),
      w(
        'de-am-besten',
        'am besten',
        'lo mejor',
        'Dieses Handy ist am besten.',
        'Este celular es el mejor.',
        ['comparison'],
        { acceptedTranslations: ['el mejor'] },
      ),
      w(
        'de-lieber',
        'lieber',
        'con más gusto',
        'Ich trinke lieber Tee als Kaffee.',
        'Prefiero el té al café.',
        ['comparison', 'preferences'],
        { acceptedTranslations: ['prefiero'] },
      ),
      w(
        'de-am-liebsten',
        'am liebsten',
        'lo que más me gusta',
        'Am liebsten esse ich Käse.',
        'Lo que más me gusta comer es queso.',
        ['comparison', 'preferences'],
      ),
      w(
        'de-mehr',
        'mehr',
        'más',
        'Ich möchte mehr Zeit für meine Familie.',
        'Quiero más tiempo para mi familia.',
        ['comparison'],
      ),
      w(
        'de-weniger',
        'weniger',
        'menos',
        'Der Bus kostet weniger als der Zug.',
        'El autobús cuesta menos que el tren.',
        ['comparison'],
      ),
      w(
        'de-als',
        'als',
        'que (al comparar)',
        'Anna ist älter als Paul.',
        'Anna es mayor que Paul.',
        ['comparison'],
      ),
      w(
        'de-genauso',
        'genauso',
        'igual de',
        'Der Tee ist genauso gut wie der Kaffee.',
        'El té es igual de bueno que el café.',
        ['comparison'],
        { acceptedTranslations: ['tan'] },
      ),
      w(
        'de-gunstig',
        'günstig',
        'económico',
        'Das Zimmer ist klein, aber günstig.',
        'La habitación es pequeña, pero económica.',
        ['shopping'],
        { acceptedTexts: ['guenstig'], acceptedTranslations: ['conveniente'] },
      ),
      w(
        'de-angebot',
        'das Angebot',
        'la oferta',
        'Die Schuhe sind im Angebot.',
        'Los zapatos están en oferta.',
        ['shopping', 'n'],
        { emoji: '🏷️' },
      ),
      w(
        'de-qualitat',
        'die Qualität',
        'la calidad',
        'Die Qualität ist sehr gut.',
        'La calidad es muy buena.',
        ['shopping', 'f'],
        { acceptedTexts: ['die Qualitaet'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Größer als, kleiner als',
        objective: 'Comparar dos cosas o personas con el comparativo y als.',
        intro: {
          explanation:
            'En alemán «más grande» es una sola palabra: groß → größer. Se agrega -er al adjetivo: klein → kleiner, schön → schöner. Y «que» se dice als: Berlin ist größer als München. Muchos adjetivos cortos con a, o, u ponen diéresis: groß → größer, alt → älter, jung → jünger, warm → wärmer. Si no tienes ß en el teclado, escribe grösser.',
          examples: [
            { target: 'Berlin ist größer als München.', base: 'Berlín es más grande que Múnich.' },
            { target: 'Anna ist älter als Paul.', base: 'Anna es mayor que Paul.' },
          ],
        },
        takeaways: [
          'Formas el comparativo con -er: kleiner, größer, älter.',
          'Comparas dos cosas con als: größer als.',
        ],
        exercises: [
          ex.translationChoice(
            'größer',
            'más grande',
            ['más pequeño', 'el más grande', 'grande'],
            ['de-grosser'],
            { id: 'de.ex.yqorbq1l23knnv' },
          ),
          ex.translationChoice(
            'kleiner',
            'más pequeño',
            ['más grande', 'pequeño', 'más barato'],
            ['de-kleiner'],
            { id: 'de.ex.kj4l8w3jp08n89' },
          ),
          ex.listenChoice(
            'Mein Bruder ist größer als ich.',
            [
              'Mein Bruder ist kleiner als ich.',
              'Meine Schwester ist größer als ich.',
              'Mein Bruder ist älter als ich.',
            ],
            ['de-grosser', 'de-als'],
            { id: 'de.ex.kuy3uinicsx6a9' },
          ),
          ex.fillBlank(
            'Die Küche ist kleiner ___ das Wohnzimmer.',
            'La cocina es más pequeña que la sala.',
            'als',
            ['wie', 'und', 'aber'],
            ['de-als', 'de-kleiner'],
            {
              id: 'de.ex.rc2a7o3wun9kpn',
              explanation: 'Con el comparativo, «que» se dice als: kleiner als.',
            },
          ),
          ex.fillBlank(
            'Anna ist ___ als Paul.',
            'Anna es mayor que Paul.',
            'älter',
            ['alt', 'jünger', 'größer'],
            ['de-als'],
            {
              id: 'de.ex.akygytbur21rgi',
              explanation: 'Alt pone diéresis en el comparativo: älter.',
            },
          ),
          ex.matchPairs(
            [
              ['größer', 'más grande'],
              ['kleiner', 'más pequeño'],
              ['älter', 'mayor'],
              ['jünger', 'menor'],
            ],
            ['de-grosser', 'de-kleiner'],
            { id: 'de.ex.j3rv3pnmuamzlg' },
          ),
          ex.orderWords(
            'Das Haus ist größer als die Wohnung.',
            'La casa es más grande que el departamento.',
            ['de-grosser', 'de-als'],
            { id: 'de.ex.wh7k8dzc99kkaj' },
          ),
          ex.listenChoice(
            'Im Sommer ist es wärmer als im Frühling.',
            [
              'Im Winter ist es kälter als im Herbst.',
              'Im Sommer ist es kälter als im Frühling.',
              'Im Frühling ist es wärmer als im Winter.',
            ],
            ['de-als'],
            { id: 'de.ex.hocd6wcg3716uq' },
          ),
          ex.translateWrite(
            'Mi hermana es más pequeña que yo.',
            'Meine Schwester ist kleiner als ich.',
            ['de-kleiner', 'de-als'],
            { id: 'de.ex.ddpqmdz2s33j5l' },
          ),
          ex.translateWrite(
            'Berlín es más grande que Múnich.',
            'Berlin ist größer als München.',
            ['de-grosser', 'de-als'],
            { id: 'de.ex.k1epobjz74rg2q', acceptedAnswers: ['Berlin ist grösser als München.'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Teurer oder billiger?',
        objective: 'Comparar precios y entender una oferta.',
        intro: {
          explanation:
            'Para comparar precios: teuer → teurer (pierde la e: no se dice «teuerer») y billig → billiger. Günstig también es barato, pero suena mejor: algo günstig tiene buen precio, y billig puede sonar a «de mala calidad». Das Angebot es la oferta: im Angebot (en oferta). En Alemania los supermercados publican cada semana sus ofertas (Angebote der Woche), y muchas personas todavía pagan en efectivo.',
          examples: [
            {
              target: 'Die Jacke ist teurer als der Pullover.',
              base: 'La chaqueta es más cara que el suéter.',
            },
            { target: 'Die Schuhe sind im Angebot.', base: 'Los zapatos están en oferta.' },
          ],
        },
        takeaways: [
          'Comparas precios con teurer y billiger als.',
          'Entiendes günstig e im Angebot en una tienda.',
        ],
        exercises: [
          ex.translationChoice(
            'teurer',
            'más caro',
            ['más barato', 'caro', 'económico'],
            ['de-teurer'],
            { id: 'de.ex.1wi18lsv0zzvi1' },
          ),
          ex.translationChoice(
            'das Angebot',
            'la oferta',
            ['la calidad', 'la cuenta', 'el negocio'],
            ['de-angebot'],
            { id: 'de.ex.r3v4tk9soo05ux' },
          ),
          ex.matchPairs(
            [
              ['teurer', 'más caro'],
              ['billiger', 'más barato'],
              ['günstig', 'económico'],
              ['das Angebot', 'la oferta'],
            ],
            ['de-teurer', 'de-billiger', 'de-gunstig', 'de-angebot'],
            { id: 'de.ex.mzfxh4r9y2j37q' },
          ),
          ex.listenChoice(
            'Die Hose ist billiger als das Kleid.',
            [
              'Die Hose ist teurer als das Kleid.',
              'Das Kleid ist billiger als die Hose.',
              'Die Jacke ist billiger als das Kleid.',
            ],
            ['de-billiger'],
            { id: 'de.ex.vswehx0s42lhkp' },
          ),
          ex.fillBlank(
            'Die Jacke ist ___ als der Pullover.',
            'La chaqueta es más cara que el suéter.',
            'teurer',
            ['teuerer', 'teuer', 'billig'],
            ['de-teurer'],
            {
              id: 'de.ex.eilryowht6fsvz',
              explanation: 'Teuer pierde la e en el comparativo: teurer, no «teuerer».',
            },
          ),
          ex.fillBlank(
            'Die Schuhe sind im ___.',
            'Los zapatos están en oferta.',
            'Angebot',
            ['Geschäft', 'Größe', 'Rechnung'],
            ['de-angebot'],
            { id: 'de.ex.33vtefphdtmt9o', skill: 'vocabulary' },
          ),
          question(
            'de.ex.x0sftp9i8g0jed',
            ANGEBOT,
            '¿Cuál es la oferta del supermercado esta semana?',
            'Las manzanas a 1,99 euros y el queso más barato que la semana pasada.',
            [
              'El café a mitad de precio.',
              'Todo más barato solo el lunes.',
              'El queso más caro que la semana pasada.',
            ],
            ['de-angebot', 'de-billiger'],
            'El cartel dice «Äpfel nur 1,99 Euro» y «Der Käse ist billiger als letzte Woche».',
          ),
          question(
            'de.ex.ofafm8q91979yd',
            ANGEBOT,
            '¿Cómo es el café comparado con el del otro supermercado?',
            'Igual de económico, pero de mejor calidad.',
            ['Más caro, pero mejor.', 'Más barato y de peor calidad.', 'No lo compara.'],
            ['de-gunstig', 'de-qualitat', 'de-genauso', 'de-besser'],
            'Dice «genauso günstig wie im Supermarkt in der Nähe, aber die Qualität ist besser».',
          ),
          ex.translateWrite(
            'El autobús es más barato que el tren.',
            'Der Bus ist billiger als der Zug.',
            ['de-billiger', 'de-als'],
            { id: 'de.ex.inb56usi6v1cfe' },
          ),
          ex.translateWrite(
            'La chaqueta está en oferta.',
            'Die Jacke ist im Angebot.',
            ['de-angebot'],
            { id: 'de.ex.1bgfdlg8uw1mjp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Besser, am besten',
        objective: 'Decir qué es mejor y qué es lo mejor.',
        intro: {
          explanation:
            'Gut es irregular, como «bueno → mejor» en español: gut → besser → am besten. El superlativo después del verbo se dice con am + -sten: am billigsten, am teuersten, am größten (con la misma diéresis del comparativo). Die Qualität es la calidad: die Qualität ist besser. Para preguntar en una tienda: Was ist besser? (¿qué es mejor?).',
          examples: [
            {
              target: 'Das Handy ist besser, aber teurer.',
              base: 'El celular es mejor, pero más caro.',
            },
            { target: 'Der Zug ist am besten.', base: 'El tren es lo mejor.' },
          ],
        },
        takeaways: [
          'Usas el irregular gut → besser → am besten.',
          'Formas el superlativo con am + -sten: am billigsten.',
        ],
        exercises: [
          ex.translationChoice('besser', 'mejor', ['más', 'bien', 'lo mejor'], ['de-besser'], {
            id: 'de.ex.7tsx1wu09sqygh',
          }),
          ex.translationChoice(
            'die Qualität',
            'la calidad',
            ['la oferta', 'la talla', 'la cuenta'],
            ['de-qualitat'],
            { id: 'de.ex.jk6m7l2aoxkvd7' },
          ),
          ex.listenChoice(
            'Die Qualität ist besser.',
            ['Die Qualität ist gut.', 'Das Angebot ist besser.', 'Die Qualität ist am besten.'],
            ['de-qualitat', 'de-besser'],
            { id: 'de.ex.f5fnpheh1c3jnn' },
          ),
          ex.fillBlank(
            'Das Brot hier ist ___ als im Supermarkt.',
            'El pan de aquí es mejor que el del supermercado.',
            'besser',
            ['guter', 'am besten', 'gut'],
            ['de-besser', 'de-als'],
            {
              id: 'de.ex.bqc4s5mizk57tx',
              explanation: 'Gut es irregular: el comparativo es besser, no «guter».',
            },
          ),
          ex.fillBlank(
            'Das Handy hier ist am ___.',
            'Este celular es el mejor.',
            'besten',
            ['besser', 'größten', 'gut'],
            ['de-am-besten'],
            {
              id: 'de.ex.xrp0zqj1nkmrb4',
              explanation: 'El superlativo de gut es am besten.',
            },
          ),
          ex.matchPairs(
            [
              ['gut', 'bueno'],
              ['besser', 'mejor'],
              ['am besten', 'lo mejor'],
              ['die Qualität', 'la calidad'],
            ],
            ['de-besser', 'de-am-besten', 'de-qualitat'],
            { id: 'de.ex.2hgfji7w1adukk' },
          ),
          question(
            'de.ex.85gfth8e2lc6wv',
            HANDY,
            '¿Cómo es el celular de 500 euros?',
            'Más grande, con mejor cámara y más caro.',
            [
              'Más pequeño y más barato.',
              'Igual de caro que el otro.',
              'Está en oferta esta semana.',
            ],
            ['de-grosser', 'de-besser', 'de-teurer'],
            'El vendedor dice «Das hier ist größer und die Kamera ist besser. Aber es ist auch teurer».',
          ),
          question(
            'de.ex.uaafuu9k81uwzy',
            HANDY,
            '¿Qué celular compra Sophie y por qué?',
            'El pequeño: es más barato, está en oferta y la calidad es buena.',
            [
              'El grande, porque la cámara es mejor.',
              'Ninguno: los dos son muy caros.',
              'El grande, porque está en oferta.',
            ],
            ['de-kleiner', 'de-billiger', 'de-angebot', 'de-am-besten'],
            'El pequeño cuesta «nur 200 Euro», está «im Angebot» y «für den Preis ist es am besten»; Sophie dice «dann nehme ich das kleine Handy».',
          ),
          ex.translateWrite(
            'La calidad es mejor.',
            'Die Qualität ist besser.',
            ['de-qualitat', 'de-besser'],
            { id: 'de.ex.v5yalj8qjvvii0', acceptedAnswers: ['Die Qualitaet ist besser.'] },
          ),
          ex.shortAnswer(
            'Was ist am billigsten: der Bus, der Zug oder das Flugzeug?',
            '¿Qué es lo más barato: el autobús, el tren o el avión? (Responde que el autobús.)',
            'Der Bus ist am billigsten.',
            ['Der Bus.', 'Der Bus ist am billigsten!', 'Am billigsten ist der Bus.'],
            ['de-am-besten'],
            { id: 'de.ex.l0x6swebt7q61t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Lieber, am liebsten',
        objective: 'Decir qué prefieres y qué te gusta más.',
        intro: {
          explanation:
            'En español se dice «prefiero»; en alemán se usa gern en comparativo: gern → lieber → am liebsten. Ich trinke gern Tee (me gusta tomar té), ich trinke lieber Kaffee (prefiero tomar café), am liebsten trinke ich Saft (lo que más me gusta tomar es jugo). Lieber va después del verbo, como gern. Si am liebsten va primero, el verbo sigue en segundo lugar: Am liebsten esse ich Käse.',
          examples: [
            { target: 'Ich trinke lieber Tee als Kaffee.', base: 'Prefiero el té al café.' },
            {
              target: 'Am liebsten fahre ich mit dem Fahrrad.',
              base: 'Lo que más me gusta es ir en bicicleta.',
            },
          ],
        },
        takeaways: [
          'Dices qué prefieres con lieber: ich trinke lieber Tee.',
          'Dices qué te gusta más con am liebsten, con el verbo en segundo lugar.',
        ],
        exercises: [
          ex.translationChoice(
            'am liebsten',
            'lo que más me gusta',
            ['lo mejor', 'con gusto', 'menos'],
            ['de-am-liebsten'],
            { id: 'de.ex.61tmvuoh59735i' },
          ),
          ex.translationChoice(
            'lieber',
            'con más gusto',
            ['mejor', 'más grande', 'igual de'],
            ['de-lieber'],
            {
              id: 'de.ex.tyu3ysduslvcad',
              explanation:
                'Lieber es el comparativo de gern: ich trinke lieber Tee = prefiero tomar té.',
            },
          ),
          ex.listenChoice(
            'Ich fahre lieber mit dem Zug.',
            [
              'Ich fahre gern mit dem Zug.',
              'Ich fahre lieber mit dem Bus.',
              'Ich fahre am liebsten mit dem Zug.',
            ],
            ['de-lieber'],
            { id: 'de.ex.9vworqwsc0htti' },
          ),
          ex.fillBlank(
            'Ich trinke gern Tee, aber ich trinke ___ Kaffee.',
            'Me gusta el té, pero prefiero el café.',
            'lieber',
            ['besser', 'am besten', 'gern'],
            ['de-lieber'],
            {
              id: 'de.ex.k7ifziwnvua68n',
              explanation: 'Para preferencias se usa lieber (de gern), no besser (de gut).',
            },
          ),
          ex.fillBlank(
            'Am liebsten ___ ich Fußball.',
            'Lo que más me gusta es jugar al fútbol.',
            'spiele',
            ['spielen', 'ich spiele', 'spielst'],
            ['de-am-liebsten'],
            {
              id: 'de.ex.msidpibco55xec',
              explanation:
                'Si am liebsten va primero, el verbo va en segundo lugar: am liebsten spiele ich.',
            },
          ),
          ex.orderWords(
            'Am liebsten esse ich Käse.',
            'Lo que más me gusta comer es queso.',
            ['de-am-liebsten'],
            { id: 'de.ex.gwlxcbvazor6gx' },
          ),
          question(
            'de.ex.srtpdxl8lppqly',
            REISE,
            '¿Por qué prefiere Lena el tren?',
            'Porque es mejor, aunque el autobús es más barato.',
            [
              'Porque es más barato que el autobús.',
              'Porque es más rápido que el avión.',
              'Porque no tienen auto.',
            ],
            ['de-lieber', 'de-besser', 'de-billiger'],
            'Dice «Der Bus ist billiger, aber der Zug ist besser. Ich fahre lieber mit dem Zug».',
          ),
          question(
            'de.ex.nc3icitk6gyf4v',
            REISE,
            '¿Cómo le gusta viajar más a Max?',
            'En auto, pero no tienen uno.',
            ['En avión.', 'En tren.', 'En autobús.'],
            ['de-am-liebsten'],
            'Max dice «Ich fahre am liebsten mit dem Auto, aber wir haben kein Auto».',
          ),
          ex.translateWrite(
            'Prefiero el té al café.',
            'Ich trinke lieber Tee als Kaffee.',
            ['de-lieber', 'de-als'],
            { id: 'de.ex.cumdnjp47bz8st', acceptedAnswers: ['Ich trinke lieber Tee.'] },
          ),
          ex.shortAnswer(
            'Was trinkst du am liebsten?',
            '¿Qué es lo que más te gusta tomar? (Responde que el té.)',
            'Am liebsten trinke ich Tee.',
            ['Ich trinke am liebsten Tee.', 'Tee.', 'Am liebsten Tee.'],
            ['de-am-liebsten'],
            { id: 'de.ex.duzpd4ndqzukz8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Mehr, weniger, genauso',
        objective: 'Comparar cantidades y decir que dos cosas son iguales.',
        intro: {
          explanation:
            'Viel es irregular: viel → mehr (más); lo contrario es weniger (menos): der Bus kostet weniger als der Zug. Para la igualdad se usa genauso + adjetivo + wie (tan … como): die Jacke ist genauso teuer wie die Hose. Ojo con un error típico: con diferencia va als (größer als) y con igualdad, wie (genauso groß wie). En español usamos «que» y «como»; en alemán, als y wie.',
          examples: [
            { target: 'Ich arbeite mehr als du.', base: 'Trabajo más que tú.' },
            {
              target: 'Paul ist genauso alt wie Anna.',
              base: 'Paul tiene la misma edad que Anna.',
            },
          ],
        },
        takeaways: [
          'Comparas cantidades con mehr als y weniger als.',
          'Dices que dos cosas son iguales con genauso … wie.',
        ],
        exercises: [
          ex.translationChoice('weniger', 'menos', ['más', 'mejor', 'igual de'], ['de-weniger'], {
            id: 'de.ex.teu0arypzqz954',
          }),
          ex.translationChoice(
            'mehr',
            'más',
            ['menos', 'mejor', 'que (al comparar)'],
            ['de-mehr'],
            {
              id: 'de.ex.rzujimowmgfqwc',
            },
          ),
          ex.matchPairs(
            [
              ['mehr', 'más'],
              ['weniger', 'menos'],
              ['genauso', 'igual de'],
              ['als', 'que (al comparar)'],
            ],
            ['de-mehr', 'de-weniger', 'de-genauso', 'de-als'],
            { id: 'de.ex.5f7usgiky2bayj' },
          ),
          ex.listenChoice(
            'Paul ist genauso alt wie Anna.',
            [
              'Paul ist älter als Anna.',
              'Paul ist genauso groß wie Anna.',
              'Paul ist jünger als Anna.',
            ],
            ['de-genauso'],
            { id: 'de.ex.kddsveooj40p6p' },
          ),
          ex.fillBlank(
            'Die Jacke ist genauso teuer ___ die Hose.',
            'La chaqueta es tan cara como el pantalón.',
            'wie',
            ['als', 'und', 'oder'],
            ['de-genauso'],
            {
              id: 'de.ex.ryabhhkpm90jck',
              explanation: 'Con genauso (igualdad) va wie; als es para la diferencia.',
            },
          ),
          ex.fillBlank(
            'Der Bus kostet ___ als der Zug.',
            'El autobús cuesta menos que el tren.',
            'weniger',
            ['genauso', 'am besten', 'wie'],
            ['de-weniger', 'de-als'],
            { id: 'de.ex.fjh7y2ztyckf48', skill: 'vocabulary' },
          ),
          ex.orderWords('Ich arbeite mehr als du.', 'Trabajo más que tú.', ['de-mehr', 'de-als'], {
            id: 'de.ex.8ro5oknd6gyif4',
          }),
          ex.listenChoice(
            'Im Winter schlafe ich mehr.',
            [
              'Im Winter schlafe ich weniger.',
              'Im Sommer schlafe ich mehr.',
              'Im Winter arbeite ich mehr.',
            ],
            ['de-mehr'],
            { id: 'de.ex.dub7qau3xywdcv' },
          ),
          ex.translateWrite(
            'El té es tan bueno como el café.',
            'Der Tee ist genauso gut wie der Kaffee.',
            ['de-genauso'],
            { id: 'de.ex.vba0snn0nek10g' },
          ),
          ex.translateWrite(
            'Quiero trabajar menos.',
            'Ich will weniger arbeiten.',
            ['de-weniger'],
            { id: 'de.ex.8mf3in6z5yaunw', acceptedAnswers: ['Ich möchte weniger arbeiten.'] },
          ),
        ],
      },
    ],
  },
};
