import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U9 «Medio ambiente» (docs/DE_B1.md §3): separar la basura al estilo alemán (blaue und
 * gelbe Tonne, Pfandflaschen), ahorrar electricidad y agua, el cambio climático y el aire de las
 * ciudades. Gramática: conectores dobles (sowohl … als auch = tanto … como, weder … noch = ni … ni,
 * entweder … oder = o … o) y damit (para que) con el verbo al final, frente a um … zu.
 * Diferencia con el español: weder … noch ya es negativo (no lleva nicht ni kein); damit no es «con
 * eso» sino «para que» cuando une dos oraciones; der Müll y die Werbung van en singular.
 * Cultura: la separación de residuos y el Pfand (25 céntimos por botella de plástico descartable en
 * Alemania), los glaciares de los Alpes suizos; Friburgo, Dresde, Zúrich, Salzburgo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const WG = dialogue(
  'de.stim.b1-u9-wg',
  'En un departamento compartido de Friburgo, Marie le explica a Carlos, un estudiante de Perú, cómo se separa la basura.',
  [
    ['Carlos', 'Marie, wohin kommt die Verpackung von der Milch?'],
    [
      'Marie',
      'In die gelbe Tonne. In Deutschland trennen wir den Müll. Papier kommt in die blaue Tonne.',
    ],
    ['Carlos', 'Und die Flaschen hier? Die sind aus Plastik.'],
    [
      'Marie',
      'Das sind Pfandflaschen! Die bringst du in den Supermarkt, und du bekommst Geld zurück.',
    ],
    ['Carlos', 'Das ist kompliziert! Bei uns in Peru gibt es nur eine Tonne.'],
    ['Marie', 'Am Anfang ist es schwer, aber so schützen wir die Umwelt.'],
  ],
  DE_B1_RATE,
);

const PFAND = reading(
  'de.stim.b1-u9-pfand',
  'notice',
  'Un cartel en un supermercado de Dresde explica cómo devolver las botellas retornables.',
  [
    'Für Pfandflaschen aus Plastik bekommen Sie 25 Cent zurück.',
    'Der Automat ist am Eingang.',
    'Die Flaschen dürfen nicht kaputt sein.',
    'Bitte bringen Sie keine anderen Verpackungen.',
    'So verschwenden wir weder Plastik noch Glas.',
    'Mit Pfandflaschen schützen Sie sowohl die Umwelt als auch das Klima.',
    'Vielen Dank!',
  ],
  { title: 'Ihre Pfandflaschen' },
);

const KLIMA = reading(
  'de.stim.b1-u9-klima',
  'description',
  'Una revista suiza habla del cambio climático en los Alpes.',
  [
    'Der Klimawandel ist auch in der Schweiz ein großes Problem.',
    'Die Gletscher in den Alpen werden jedes Jahr kleiner.',
    'Im Sommer ist es oft sehr heiß, und es regnet nicht viel.',
    'Auch die Luft in den Städten wird schlechter.',
    'Deshalb fahren in Zürich viele Leute entweder mit dem Fahrrad oder mit dem Bus.',
    'In Zukunft sollen die Häuser weniger Strom verbrauchen.',
  ],
  { title: 'Klimawandel in den Alpen' },
);

const STROM = dialogue(
  'de.stim.b1-u9-strom',
  'En Salzburgo, Emma y su hermano Paul miran la factura de la luz.',
  [
    ['Emma', 'Paul, die Rechnung für den Strom ist so hoch!'],
    ['Paul', 'Ja, wir verbrauchen zu viel. Der Computer ist immer an.'],
    ['Emma', 'Und im Bad ist auch immer das Licht an.'],
    ['Paul', 'Gut, ab heute machen wir den Computer abends aus, damit wir Strom sparen.'],
    ['Emma', 'Und wir sollten weder so lange duschen noch so viel Wasser verschwenden.'],
    ['Paul', 'Einverstanden. Das ist gut für die Umwelt.'],
    ['Emma', 'Sowohl für die Umwelt als auch für unser Geld!'],
  ],
  DE_B1_RATE,
);

export const DE_B1_U09: DeUnitDef = {
  names: ['Marie', 'Peru', 'Freiburg', 'Dresden', 'Schweiz', 'Alpen', 'Salzburg'],
  support: [
    'tonne',
    'flasche',
    'plastik',
    'zurück',
    'kompliziert',
    'cent',
    'automat',
    'eingang',
    'glas',
    'klima',
    'gletscher',
    'licht',
    'duschen',
    'sauber',
    'geschützt',
  ],
  unit: {
    position: 9,
    title: 'Medio ambiente',
    titleEn: 'Umwelt',
    description:
      'Separar la basura, las botellas retornables, ahorrar electricidad y el cambio climático. Conectores dobles (sowohl … als auch, weder … noch, entweder … oder) y damit (para que).',
    emoji: '🌱',
    objective:
      'Puedes explicar cómo separas la basura, hablar del consumo de electricidad y agua y del cambio climático, y decir qué haces para cuidar el medio ambiente y para qué.',
    grammar: {
      title: 'sowohl … als auch · weder … noch · entweder … oder · damit',
      explanation:
        'Los conectores dobles unen dos partes: sowohl … als auch (tanto … como), weder … noch (ni … ni; ya es negativo, sin nicht ni kein) y entweder … oder (o … o, para elegir). Damit (para que) une dos oraciones y manda el verbo al final: …, damit die Luft sauber bleibt. Si el sujeto es el mismo en las dos partes, también se usa um … zu (…, um Strom zu sparen).',
      examples: [
        {
          target: 'Ich trenne sowohl Papier als auch Glas.',
          base: 'Separo tanto el papel como el vidrio.',
        },
        {
          target: 'Ich fahre entweder mit dem Fahrrad oder mit dem Bus.',
          base: 'Voy o en bicicleta o en autobús.',
        },
        {
          target: 'Ich fahre mit dem Fahrrad, damit die Luft sauber bleibt.',
          base: 'Voy en bicicleta para que el aire siga limpio.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U9). Sin revisión nativa. Dudas concretas: «sowohl», «weder» y «entweder» como palabras sueltas, traducidas con su par completo (tanto … como, ni … ni, o … o); «damit» sólo en su uso de conjunción (para que), no como adverbio («con eso»); «die Verpackung» como «el envase» (también embalaje, envoltorio); «nachhaltig» como «sostenible» (en Argentina y otros países, «sustentable»); «der Strom» como «la electricidad» (en el habla, «la luz»); el cartel del Pfand simplifica (25 céntimos sólo para botellas de plástico descartables en Alemania); si en Friburgo el envase de leche va a la gelbe Tonne o al gelber Sack según el barrio.',
    },
    words: [
      w(
        'de-umwelt',
        'die Umwelt',
        'el medio ambiente',
        'Wir müssen die Umwelt schützen.',
        'Tenemos que proteger el medio ambiente.',
        ['environment'],
        { emoji: '🌍', acceptedTranslations: ['el ambiente'] },
      ),
      w(
        'de-schutzen',
        'schützen',
        'proteger',
        'Wie kann man das Klima schützen?',
        '¿Cómo se puede proteger el clima?',
        ['environment'],
        { acceptedTexts: ['schuetzen'], acceptedTranslations: ['cuidar'] },
      ),
      w(
        'de-mull',
        'der Müll',
        'la basura',
        'In Deutschland trennen wir den Müll.',
        'En Alemania separamos la basura.',
        ['environment'],
        { emoji: '🗑️', acceptedTexts: ['der Muell'], acceptedTranslations: ['los residuos'] },
      ),
      w(
        'de-trennen',
        'trennen',
        'separar',
        'Ich trenne Papier und Plastik.',
        'Separo el papel y el plástico.',
        ['environment'],
        { acceptedTranslations: ['clasificar'] },
      ),
      w(
        'de-verschwenden',
        'verschwenden',
        'desperdiciar',
        'Man sollte kein Wasser verschwenden.',
        'No habría que desperdiciar agua.',
        ['environment'],
        { acceptedTranslations: ['malgastar', 'derrochar'] },
      ),
      w(
        'de-verbrauchen',
        'verbrauchen',
        'consumir',
        'Wir verbrauchen zu viel Strom.',
        'Consumimos demasiada electricidad.',
        ['environment'],
        { acceptedTranslations: ['gastar'] },
      ),
      w(
        'de-klimawandel',
        'der Klimawandel',
        'el cambio climático',
        'Der Klimawandel ist ein großes Problem.',
        'El cambio climático es un gran problema.',
        ['environment'],
        { emoji: '🌡️' },
      ),
      w(
        'de-verpackung',
        'die Verpackung',
        'el envase',
        'Die Verpackung kommt in die gelbe Tonne.',
        'El envase va en el contenedor amarillo.',
        ['environment'],
        { emoji: '📦', acceptedTranslations: ['el embalaje', 'el envoltorio'] },
      ),
      w(
        'de-nachhaltig',
        'nachhaltig',
        'sostenible',
        'Wir brauchen eine nachhaltige Lösung.',
        'Necesitamos una solución sostenible.',
        ['environment'],
        { acceptedTranslations: ['sustentable'] },
      ),
      w(
        'de-umweltfreundlich',
        'umweltfreundlich',
        'ecológico',
        'Das Fahrrad ist umweltfreundlich.',
        'La bicicleta es ecológica.',
        ['environment'],
        { emoji: '🚲', acceptedTranslations: ['ecológica', 'que no contamina'] },
      ),
      w(
        'de-luft',
        'die Luft',
        'el aire',
        'In den Bergen ist die Luft sauber.',
        'En la montaña el aire es limpio.',
        ['environment'],
        { emoji: '💨' },
      ),
      w(
        'de-strom',
        'der Strom',
        'la electricidad',
        'Der Computer braucht viel Strom.',
        'La computadora necesita mucha electricidad.',
        ['environment'],
        { emoji: '⚡', acceptedTranslations: ['la luz', 'la corriente'] },
      ),
      w(
        'de-pfandflasche',
        'die Pfandflasche',
        'la botella retornable',
        'Die Pfandflasche bringe ich in den Supermarkt.',
        'La botella retornable la llevo al supermercado.',
        ['environment'],
        { emoji: '🍾', acceptedTranslations: ['la botella con depósito', 'el envase retornable'] },
      ),
      w(
        'de-sowohl',
        'sowohl',
        'tanto … como',
        'Ich trenne sowohl Papier als auch Glas.',
        'Separo tanto el papel como el vidrio.',
        ['connectors'],
        { acceptedTranslations: ['tanto'] },
      ),
      w(
        'de-weder',
        'weder',
        'ni … ni',
        'Er hat weder ein Auto noch ein Fahrrad.',
        'No tiene ni auto ni bicicleta.',
        ['connectors'],
        { acceptedTranslations: ['ni'] },
      ),
      w(
        'de-entweder',
        'entweder',
        'o … o',
        'Ich fahre entweder mit dem Fahrrad oder mit dem Bus.',
        'Voy o en bicicleta o en autobús.',
        ['connectors'],
      ),
      w(
        'de-damit',
        'damit',
        'para que',
        'Ich fahre mit dem Fahrrad, damit die Luft sauber bleibt.',
        'Voy en bicicleta para que el aire siga limpio.',
        ['connectors'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Den Müll trennen',
        objective: 'Explicar cómo se separa la basura en Alemania.',
        intro: {
          explanation:
            'Die Umwelt es el medio ambiente; schützen, proteger (die Umwelt schützen). En Alemania se separa la basura (den Müll trennen): el papel va en la blaue Tonne, los envases (die Verpackung) en la gelbe Tonne, y las botellas retornables (die Pfandflasche) vuelven al supermercado, que te devuelve el depósito. Der Müll va en singular: viel Müll.',
          examples: [
            {
              target: 'In Deutschland trennen wir den Müll.',
              base: 'En Alemania separamos la basura.',
            },
            {
              target: 'Die Pfandflasche bringe ich in den Supermarkt.',
              base: 'La botella retornable la llevo al supermercado.',
            },
          ],
        },
        takeaways: [
          'Hablas de la basura y del medio ambiente: der Müll, die Verpackung, die Umwelt.',
          'Explicas cómo se separa la basura en Alemania (den Müll trennen).',
        ],
        exercises: [
          ex.translationChoice(
            'der Müll',
            'la basura',
            ['el envase', 'el aire', 'la electricidad'],
            ['de-mull'],
            { id: 'de.ex.wjrlxodpuaaqoi' },
          ),
          ex.translationChoice(
            'schützen',
            'proteger',
            ['separar', 'consumir', 'desperdiciar'],
            ['de-schutzen'],
            { id: 'de.ex.tmh6ybfwkrdswd' },
          ),
          ex.matchPairs(
            [
              ['die Umwelt', 'el medio ambiente'],
              ['der Müll', 'la basura'],
              ['die Verpackung', 'el envase'],
              ['trennen', 'separar'],
            ],
            ['de-umwelt', 'de-mull', 'de-verpackung', 'de-trennen'],
            { id: 'de.ex.e54xnkd1ag49ev' },
          ),
          ex.listenChoice(
            'In Deutschland trennen wir den Müll.',
            [
              'In Deutschland trennen wir das Papier.',
              'In Österreich trennen wir den Müll.',
              'In Deutschland trennen wir die Verpackung.',
            ],
            ['de-trennen', 'de-mull'],
            { id: 'de.ex.gy78dmdmln2ktr' },
          ),
          ex.fillBlank(
            'Die Verpackung von der Milch kommt in die gelbe ___.',
            'El envase de la leche va en el contenedor amarillo.',
            'Tonne',
            ['Flasche', 'Umwelt', 'Pfandflasche'],
            ['de-verpackung'],
            { id: 'de.ex.ctmcuplc4k2bwo', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Die ___ bringe ich in den Supermarkt.',
            'La botella retornable la llevo al supermercado.',
            'Pfandflasche',
            ['Verpackung', 'Tonne', 'Umwelt'],
            ['de-pfandflasche'],
            { id: 'de.ex.xp73drpgru02a1', skill: 'vocabulary' },
          ),
          question(
            'de.ex.2krb6aj59rb021',
            WG,
            '¿Dónde va el envase de la leche?',
            'En el contenedor amarillo.',
            ['En el contenedor azul.', 'En el supermercado.', 'En cualquier contenedor.'],
            ['de-verpackung', 'de-mull'],
            'Marie responde «In die gelbe Tonne»; el papel, en cambio, va en la blaue Tonne.',
          ),
          question(
            'de.ex.180nlpiuyy9ded',
            WG,
            '¿Qué se hace con las botellas retornables?',
            'Se llevan al supermercado y te devuelven dinero.',
            ['Van al contenedor azul.', 'Se tiran con el resto de la basura.', 'Se llevan a Perú.'],
            ['de-pfandflasche'],
            'Marie dice «Die bringst du in den Supermarkt, und du bekommst Geld zurück».',
          ),
          ex.translateWrite(
            'Tenemos que proteger el medio ambiente.',
            'Wir müssen die Umwelt schützen.',
            ['de-umwelt', 'de-schutzen'],
            { id: 'de.ex.x32jw9rzntsl1t' },
          ),
          ex.shortAnswer(
            'Trennst du den Müll?',
            '¿Separas la basura? (Responde que sí, siempre.)',
            'Ja, ich trenne den Müll immer.',
            ['Ja, immer.', 'Ja, ich trenne immer den Müll.', 'Ja, ich trenne ihn immer.'],
            ['de-trennen', 'de-mull'],
            { id: 'de.ex.qsto47q0gkenpl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Nicht verschwenden',
        objective: 'Hablar del consumo de electricidad y agua y de lo que es ecológico.',
        intro: {
          explanation:
            'Verbrauchen es consumir o gastar (Strom, Wasser): wir verbrauchen zu viel Strom. Verschwenden es desperdiciar: Wasser verschwenden, Essen verschwenden. Los dos llevan el prefijo inseparable ver-, así que el participio no lleva ge-: verbraucht, verschwendet. Umweltfreundlich (ecológico, que no daña el ambiente) y nachhaltig (sostenible, que dura en el tiempo) son adjetivos: eine nachhaltige Lösung.',
          examples: [
            {
              target: 'Wir verbrauchen zu viel Strom.',
              base: 'Consumimos demasiada electricidad.',
            },
            { target: 'Das Fahrrad ist umweltfreundlich.', base: 'La bicicleta es ecológica.' },
          ],
        },
        takeaways: [
          'Hablas del consumo con verbrauchen, verschwenden y der Strom.',
          'Describes algo con umweltfreundlich y nachhaltig.',
        ],
        exercises: [
          ex.translationChoice(
            'verschwenden',
            'desperdiciar',
            ['consumir', 'proteger', 'separar'],
            ['de-verschwenden'],
            { id: 'de.ex.1y3nv13eddrrsf' },
          ),
          ex.translationChoice(
            'der Strom',
            'la electricidad',
            ['el aire', 'la basura', 'el agua'],
            ['de-strom'],
            { id: 'de.ex.88jlofpyy5mm9z' },
          ),
          ex.matchPairs(
            [
              ['verbrauchen', 'consumir'],
              ['verschwenden', 'desperdiciar'],
              ['umweltfreundlich', 'ecológico'],
              ['nachhaltig', 'sostenible'],
            ],
            ['de-verbrauchen', 'de-verschwenden', 'de-umweltfreundlich', 'de-nachhaltig'],
            { id: 'de.ex.qu87mi3pcwbljw' },
          ),
          ex.listenChoice(
            'Wir verbrauchen zu viel Strom.',
            [
              'Wir verbrauchen zu viel Wasser.',
              'Wir verschwenden zu viel Strom.',
              'Ihr verbraucht zu viel Strom.',
            ],
            ['de-verbrauchen', 'de-strom'],
            { id: 'de.ex.b0bnsy8pd8kbnd' },
          ),
          ex.fillBlank(
            'Man sollte kein Essen ___.',
            'No habría que desperdiciar comida.',
            'verschwenden',
            ['trennen', 'schützen', 'sparen'],
            ['de-verschwenden'],
            { id: 'de.ex.bn5vkz5c2adgke', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Das Fahrrad ist sehr ___: Es braucht keinen Strom.',
            'La bicicleta es muy ecológica: no necesita electricidad.',
            'umweltfreundlich',
            ['teuer', 'kaputt', 'schwer'],
            ['de-umweltfreundlich'],
            { id: 'de.ex.ftpcg4nd0s5k03', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Wie viel Strom habt ihr letzten Monat ___?',
            '¿Cuánta electricidad consumieron el mes pasado?',
            'verbraucht',
            ['verbrauchen', 'verbrauche', 'verbrauchst'],
            ['de-verbrauchen'],
            {
              id: 'de.ex.jz841a9f2mioep',
              explanation: 'Ver- es inseparable: el participio es verbraucht, sin ge-.',
            },
          ),
          ex.orderWords(
            'Wir brauchen eine nachhaltige Lösung.',
            'Necesitamos una solución sostenible.',
            ['de-nachhaltig'],
            { id: 'de.ex.03chyt4dljon0s' },
          ),
          ex.translateWrite(
            'Consumimos demasiada electricidad.',
            'Wir verbrauchen zu viel Strom.',
            ['de-verbrauchen', 'de-strom'],
            { id: 'de.ex.3ug7o2tz26ygzv' },
          ),
          ex.shortAnswer(
            'Ist das Auto umweltfreundlich?',
            '¿El auto es ecológico? (Responde que no: la bicicleta es más ecológica.)',
            'Nein, das Fahrrad ist umweltfreundlicher.',
            [
              'Nein. Das Fahrrad ist umweltfreundlicher.',
              'Nein, das Fahrrad ist umweltfreundlicher!',
            ],
            ['de-umweltfreundlich'],
            { id: 'de.ex.c9mlgahklif7i6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Sowohl … als auch, weder … noch',
        objective: 'Sumar y negar dos cosas con conectores dobles.',
        intro: {
          explanation:
            'Los conectores dobles unen dos partes de la oración: sowohl … als auch es «tanto … como» (sowohl Papier als auch Glas); weder … noch es «ni … ni» (weder Plastik noch Glas). Weder ya es negativo: no lleva nicht ni kein. Si unen dos sujetos, el verbo suele ir en plural: sowohl Paul als auch Emma trennen den Müll.',
          examples: [
            {
              target: 'Ich trenne sowohl Papier als auch Glas.',
              base: 'Separo tanto el papel como el vidrio.',
            },
            {
              target: 'Er hat weder ein Auto noch ein Fahrrad.',
              base: 'No tiene ni auto ni bicicleta.',
            },
          ],
        },
        takeaways: [
          'Sumas dos cosas con sowohl … als auch (tanto … como).',
          'Niegas dos cosas con weder … noch (ni … ni), sin nicht.',
        ],
        exercises: [
          ex.translationChoice(
            'sowohl … als auch',
            'tanto … como',
            ['ni … ni', 'o … o', 'para que'],
            ['de-sowohl'],
            { id: 'de.ex.075m9nta2qxky0' },
          ),
          ex.translationChoice(
            'weder … noch',
            'ni … ni',
            ['tanto … como', 'o … o', 'todavía no'],
            ['de-weder'],
            { id: 'de.ex.wv9mfqqujm4jpd' },
          ),
          ex.fillBlank(
            'Ich trenne sowohl Papier ___ auch Glas.',
            'Separo tanto el papel como el vidrio.',
            'als',
            ['noch', 'oder', 'und'],
            ['de-sowohl'],
            {
              id: 'de.ex.mmgrypy35lvzs3',
              explanation: 'Sowohl va siempre con als auch: sowohl … als auch.',
            },
          ),
          ex.fillBlank(
            'Er hat weder ein Auto ___ ein Fahrrad.',
            'No tiene ni auto ni bicicleta.',
            'noch',
            ['als', 'oder', 'nicht'],
            ['de-weder'],
            {
              id: 'de.ex.cdcqh8cas4iwy2',
              explanation: 'Weder va con noch: weder … noch (ni … ni).',
            },
          ),
          ex.fillBlank(
            'Ich trinke ___ Kaffee noch Tee.',
            'No tomo ni café ni té.',
            'weder',
            ['sowohl', 'nicht', 'kein'],
            ['de-weder'],
            {
              id: 'de.ex.vd18cqjk5jfmg7',
              explanation: 'Weder … noch ya niega las dos cosas: no hace falta nicht ni kein.',
            },
          ),
          ex.listenChoice(
            'Wir trennen sowohl Papier als auch Plastik.',
            [
              'Wir trennen weder Papier noch Plastik.',
              'Wir trennen sowohl Papier als auch Glas.',
              'Ihr trennt sowohl Papier als auch Plastik.',
            ],
            ['de-sowohl'],
            { id: 'de.ex.xnxcs3ue0oip7c' },
          ),
          question(
            'de.ex.wd38tprpg3z8bi',
            PFAND,
            '¿Cuánto te devuelven por una botella retornable de plástico?',
            '25 céntimos.',
            ['15 céntimos.', 'Un euro.', 'Nada.'],
            ['de-pfandflasche'],
            'El cartel dice «Für Pfandflaschen aus Plastik bekommen Sie 25 Cent zurück».',
          ),
          question(
            'de.ex.aarlfqidq300ls',
            PFAND,
            'Según el cartel, ¿qué no se desperdicia con este sistema?',
            'Ni plástico ni vidrio.',
            ['Ni agua ni electricidad.', 'Ni papel ni comida.', 'Nada de dinero.'],
            ['de-weder', 'de-verschwenden'],
            '«So verschwenden wir weder Plastik noch Glas»: weder … noch es «ni … ni».',
          ),
          ex.translateWrite(
            'No tengo ni auto ni bicicleta.',
            'Ich habe weder ein Auto noch ein Fahrrad.',
            ['de-weder'],
            { id: 'de.ex.bd6acm4mz93dwz' },
          ),
          ex.shortAnswer(
            'Was trennst du?',
            '¿Qué separas? (Responde que separas tanto el papel como el vidrio.)',
            'Ich trenne sowohl Papier als auch Glas.',
            ['Sowohl Papier als auch Glas.', 'Ich trenne sowohl das Papier als auch das Glas.'],
            ['de-sowohl', 'de-trennen'],
            { id: 'de.ex.io1ggcpmk5dw0n' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Der Klimawandel',
        objective: 'Hablar del cambio climático y elegir entre dos opciones.',
        intro: {
          explanation:
            'Der Klimawandel es el cambio climático; die Luft, el aire (die Luft ist sauber, el aire está limpio). Entweder … oder es «o … o», para elegir entre dos opciones: entweder mit dem Fahrrad oder mit dem Bus. Oder no cambia el orden de la oración; entweder puede ir en cualquier lugar delante de la primera opción.',
          examples: [
            {
              target: 'Ich fahre entweder mit dem Fahrrad oder mit dem Bus.',
              base: 'Voy o en bicicleta o en autobús.',
            },
            {
              target: 'Der Klimawandel ist ein großes Problem.',
              base: 'El cambio climático es un gran problema.',
            },
          ],
        },
        takeaways: [
          'Hablas del cambio climático y del aire: der Klimawandel, die Luft.',
          'Das dos opciones con entweder … oder (o … o).',
        ],
        exercises: [
          ex.translationChoice(
            'der Klimawandel',
            'el cambio climático',
            ['el medio ambiente', 'el aire', 'el tiempo'],
            ['de-klimawandel'],
            { id: 'de.ex.4003guh2npr6jb' },
          ),
          ex.translationChoice(
            'entweder … oder',
            'o … o',
            ['ni … ni', 'tanto … como', 'para que'],
            ['de-entweder'],
            { id: 'de.ex.k01t7dqtrgxasv' },
          ),
          ex.matchPairs(
            [
              ['die Luft', 'el aire'],
              ['der Klimawandel', 'el cambio climático'],
              ['sowohl … als auch', 'tanto … como'],
              ['entweder … oder', 'o … o'],
            ],
            ['de-luft', 'de-klimawandel', 'de-sowohl', 'de-entweder'],
            { id: 'de.ex.g9h016dfzsegev' },
          ),
          ex.listenChoice(
            'Ich fahre entweder mit dem Fahrrad oder mit dem Bus.',
            [
              'Ich fahre weder mit dem Fahrrad noch mit dem Bus.',
              'Ich fahre sowohl mit dem Fahrrad als auch mit dem Bus.',
              'Ich fahre entweder mit dem Auto oder mit dem Bus.',
            ],
            ['de-entweder'],
            { id: 'de.ex.hmpe8rm8ulcw8p' },
          ),
          ex.fillBlank(
            'Wir fahren entweder mit dem Zug ___ mit dem Bus.',
            'Vamos o en tren o en autobús.',
            'oder',
            ['als', 'noch', 'und'],
            ['de-entweder'],
            {
              id: 'de.ex.ld2w6ypmc2m4xy',
              explanation: 'Entweder va con oder: entweder … oder (o … o).',
            },
          ),
          ex.fillBlank(
            'In der Stadt ist die ___ schlecht: Es gibt zu viele Autos.',
            'En la ciudad el aire es malo: hay demasiados autos.',
            'Luft',
            ['Pfandflasche', 'Verpackung', 'Tonne'],
            ['de-luft'],
            { id: 'de.ex.zgru07rlsp9xlb', skill: 'vocabulary' },
          ),
          question(
            'de.ex.ybj8nelbdtodxt',
            KLIMA,
            '¿Qué les pasa a los glaciares de los Alpes?',
            'Cada año son más chicos.',
            ['Cada año son más grandes.', 'No cambian.', 'En verano tienen más nieve.'],
            ['de-klimawandel'],
            'El artículo dice «Die Gletscher in den Alpen werden jedes Jahr kleiner».',
          ),
          question(
            'de.ex.1fv1pjk8b0v904',
            KLIMA,
            '¿Cómo se mueve mucha gente en Zúrich?',
            'O en bicicleta o en autobús.',
            ['En auto.', 'Sólo a pie.', 'En tren.'],
            ['de-entweder', 'de-luft'],
            'Como el aire está peor, «fahren in Zürich viele Leute entweder mit dem Fahrrad oder mit dem Bus».',
          ),
          ex.translateWrite(
            'El cambio climático es un gran problema.',
            'Der Klimawandel ist ein großes Problem.',
            ['de-klimawandel'],
            { id: 'de.ex.1iin2g09cazxgq' },
          ),
          ex.shortAnswer(
            'Wie fährst du zur Arbeit?',
            '¿Cómo vas al trabajo? (Responde que vas o en bicicleta o en autobús.)',
            'Entweder mit dem Fahrrad oder mit dem Bus.',
            [
              'Ich fahre entweder mit dem Fahrrad oder mit dem Bus.',
              'Entweder fahre ich mit dem Fahrrad oder mit dem Bus.',
              'Entweder mit dem Rad oder mit dem Bus.',
            ],
            ['de-entweder'],
            { id: 'de.ex.p14jt9i6lo4w1t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Damit die Luft sauber bleibt',
        objective: 'Decir para qué haces algo con damit y repasar la unidad.',
        intro: {
          explanation:
            'Damit (para que) expresa finalidad y manda el verbo al final: ich fahre mit dem Fahrrad, damit die Luft sauber bleibt. Si el sujeto de las dos partes es el mismo, también puedes usar um … zu: ich mache den Computer aus, um Strom zu sparen. No confundas damit con deshalb (por eso), que no manda el verbo al final.',
          examples: [
            {
              target: 'Ich fahre mit dem Fahrrad, damit die Luft sauber bleibt.',
              base: 'Voy en bicicleta para que el aire siga limpio.',
            },
            {
              target: 'Wir machen den Computer aus, damit wir Strom sparen.',
              base: 'Apagamos la computadora para ahorrar electricidad.',
            },
          ],
        },
        takeaways: [
          'Expresas finalidad con damit + verbo al final (para que).',
          'Das razones y propuestas para cuidar el medio ambiente.',
        ],
        exercises: [
          ex.translationChoice('damit', 'para que', ['por eso', 'aunque', 'porque'], ['de-damit'], {
            id: 'de.ex.2y4gvelxs9btzj',
          }),
          question(
            'de.ex.5gwnsyedzftvzd',
            STROM,
            '¿Por qué están preocupados Emma y Paul?',
            'Porque la factura de la electricidad es muy alta.',
            [
              'Porque no hay agua caliente.',
              'Porque la computadora está rota.',
              'Porque el baño está sucio.',
            ],
            ['de-strom', 'de-verbrauchen'],
            'Emma dice «die Rechnung für den Strom ist so hoch!» y Paul responde «wir verbrauchen zu viel».',
          ),
          question(
            'de.ex.tqb4k525d34ay0',
            STROM,
            '¿Para qué van a apagar la computadora a la noche?',
            'Para ahorrar electricidad.',
            ['Para dormir mejor.', 'Para que Emma pueda usarla.', 'Para no gastar agua.'],
            ['de-damit'],
            'Paul dice «ab heute machen wir den Computer abends aus, damit wir Strom sparen».',
          ),
          question(
            'de.ex.geo8eohw22e47q',
            STROM,
            'Según Emma, ¿para quién es bueno ahorrar?',
            'Tanto para el medio ambiente como para su dinero.',
            [
              'Sólo para el medio ambiente.',
              'Sólo para su dinero.',
              'Ni para el ambiente ni para ellos.',
            ],
            ['de-sowohl', 'de-umwelt'],
            'Emma termina con «Sowohl für die Umwelt als auch für unser Geld!».',
          ),
          ex.fillBlank(
            'Ich fahre mit dem Fahrrad, damit die Luft sauber ___.',
            'Voy en bicicleta para que el aire siga limpio.',
            'bleibt',
            ['bleiben', 'bleibe', 'bleibst'],
            ['de-damit', 'de-luft'],
            {
              id: 'de.ex.tzycjyx7875xen',
              explanation:
                'Después de damit el verbo va al final y concuerda con su sujeto: die Luft → bleibt.',
            },
          ),
          ex.fillBlank(
            'Wir trennen den Müll, ___ die Umwelt geschützt wird.',
            'Separamos la basura para que el medio ambiente esté protegido.',
            'damit',
            ['deshalb', 'trotzdem', 'außerdem'],
            ['de-damit'],
            {
              id: 'de.ex.fehv5266un637w',
              explanation: 'Para que = damit, con el verbo al final (… geschützt wird).',
            },
          ),
          ex.listenChoice(
            'Wir machen den Computer aus, damit wir Strom sparen.',
            [
              'Wir machen den Computer aus, weil wir Strom sparen.',
              'Wir machen das Licht aus, damit wir Strom sparen.',
              'Wir machen den Computer aus, damit wir Geld sparen.',
            ],
            ['de-damit', 'de-strom'],
            { id: 'de.ex.7qklzk8w4f6cht' },
          ),
          ex.matchPairs(
            [
              ['damit', 'para que'],
              ['weder … noch', 'ni … ni'],
              ['verbrauchen', 'consumir'],
              ['nachhaltig', 'sostenible'],
            ],
            ['de-damit', 'de-weder', 'de-verbrauchen', 'de-nachhaltig'],
            { id: 'de.ex.n3wdj8xyghdw3w' },
          ),
          ex.translateWrite(
            'Apago la computadora para ahorrar electricidad.',
            'Ich mache den Computer aus, damit ich Strom spare.',
            ['de-damit', 'de-strom'],
            {
              id: 'de.ex.85tmwbxcc035xq',
              acceptedAnswers: ['Ich mache den Computer aus, um Strom zu sparen.'],
            },
          ),
          ex.shortAnswer(
            'Warum fährst du mit dem Fahrrad?',
            '¿Por qué vas en bicicleta? (Responde: para que el aire siga limpio.)',
            'Damit die Luft sauber bleibt.',
            [
              'Damit die Luft sauber bleibt!',
              'Ich fahre mit dem Fahrrad, damit die Luft sauber bleibt.',
            ],
            ['de-damit', 'de-luft'],
            { id: 'de.ex.9cfujj8fq21r1l' },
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
export const DE_B1_U09_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.umwelt',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u09-l05',
    title: 'Lo que haces por el medio ambiente',
    instructions:
      'Cuenta qué haces (o podrías hacer) por el medio ambiente: cómo separas la basura, cómo te mueves por la ciudad y cómo ahorras electricidad o agua. Usa al menos un conector doble (sowohl … als auch, weder … noch, entweder … oder) y di para qué lo haces con damit.',
    prompts: ['Was machst du für die Umwelt?', 'Wie fährst du zur Arbeit oder zur Universität?'],
    requirements: [
      {
        id: 'double',
        label: 'Usas un conector doble (sowohl … als auch, weder … noch, entweder … oder)',
        kind: 'pattern',
        patterns: [['sowohl'], ['weder'], ['entweder']],
      },
      {
        id: 'damit',
        label: 'Dices para qué con damit (…, damit die Luft sauber bleibt)',
        kind: 'pattern',
        patterns: [['damit']],
      },
      {
        id: 'environment',
        label:
          'Usas palabras de la unidad (der Müll, trennen, der Strom, verbrauchen, die Umwelt…)',
        kind: 'pattern',
        patterns: [
          [
            'müll|umwelt|strom|luft|verpackung|verpackungen|pfandflasche|pfandflaschen|klimawandel|trenne|trennen|verbrauche|verbrauchen|verschwende|verschwenden|umweltfreundlich|nachhaltig',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      'Ich versuche, die Umwelt zu schützen. Zu Hause trenne ich den Müll: Papier kommt in die blaue Tonne und Verpackungen in die gelbe Tonne. Die Pfandflaschen bringe ich in den Supermarkt. Zur Arbeit fahre ich entweder mit dem Fahrrad oder mit dem Bus, damit die Luft sauber bleibt. Ich habe weder ein Auto noch einen Fernseher. Abends mache ich den Computer aus, damit ich weniger Strom verbrauche. Das ist sowohl gut für die Umwelt als auch für mein Geld.',
    checklist: [
      'Uso un conector doble completo: sowohl … als auch, weder … noch o entweder … oder.',
      'Después de damit pongo el verbo al final (…, damit die Luft sauber bleibt).',
      'Con weder … noch no agrego nicht ni kein.',
    ],
  },
];
