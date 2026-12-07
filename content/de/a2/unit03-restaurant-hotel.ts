import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U3 «Restaurante y hotel» (docs/DE_A1_A2.md): pedir con cortesía (ich hätte gern +
 * acusativo, könnten Sie…? + infinitivo al final), leer la carta (Vorspeise, Hauptgericht,
 * Nachtisch), pagar (zusammen oder getrennt?, stimmt so) y reservar una habitación (Einzelzimmer,
 * Doppelzimmer, für zwei Nächte). Contraste: ich hätte gern es nuestro «quisiera»; könnten Sie, «¿podría
 * usted…?». Cultura: en Alemania es normal pagar cada uno lo suyo (getrennt); la propina (Trinkgeld,
 * alrededor del 5–10 %) se da redondeando al pagar, diciendo el total o stimmt so. frei es «libre»,
 * no «gratis».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ZAHLEN = dialogue('de.stim.a2-u3-zahlen', 'Anna y Max terminan de comer en un restaurante.', [
  ['Kellner', 'Möchten Sie zahlen? Zusammen oder getrennt?'],
  ['Anna', 'Getrennt, bitte. Ich zahle die Suppe und den Tee.'],
  ['Kellner', 'Das sind neun Euro.'],
  ['Anna', 'Zehn Euro. Stimmt so!'],
  ['Kellner', 'Danke schön! Und Sie?'],
  ['Max', 'Ich zahle das Schnitzel und den Saft.'],
  ['Kellner', 'Das sind zwölf Euro.'],
  ['Max', 'Hier, bitte. Zwölf Euro.'],
]);

const HOTEL = dialogue('de.stim.a2-u3-hotel', 'El señor Costa llama por teléfono a un hotel.', [
  ['Rezeption', 'Hotel Sonne, guten Tag!'],
  ['Herr Costa', 'Guten Tag! Ich möchte ein Zimmer für Freitag reservieren.'],
  ['Rezeption', 'Gern. Ein Einzelzimmer oder ein Doppelzimmer?'],
  ['Herr Costa', 'Ein Doppelzimmer, bitte. Für zwei Nächte. Was kostet eine Nacht?'],
  ['Rezeption', '90 Euro, mit Frühstück.'],
  ['Herr Costa', 'Gut. Ich heiße Carlos Costa.'],
]);

const KARTE = reading(
  'de.stim.a2-u3-karte',
  'menu',
  'La carta de un restaurante de Múnich.',
  [
    'Vorspeise: Suppe oder Salat',
    'Hauptgericht: Schnitzel mit Salat oder Fisch',
    'Nachtisch: Eis oder Kuchen',
    'Kaffee oder Tee',
    'Am Wochenende bitte reservieren!',
  ],
  { title: 'Speisekarte' },
);

export const DE_A2_U03: DeUnitDef = {
  names: ['Anna', 'Max', 'Costa', 'Carlos', 'Lena', 'Paul'],
  support: [
    'suppe',
    'salat',
    'schnitzel',
    'fisch',
    'eis',
    'kuchen',
    'oder',
    'bringen',
    'für',
    'hotel',
    'taxi',
  ],
  unit: {
    position: 3,
    title: 'Restaurante y hotel',
    titleEn: 'Im Restaurant und im Hotel',
    description:
      'Pedir con ich hätte gern y könnten Sie…?, la carta (Vorspeise, Hauptgericht, Nachtisch), pagar getrennt o zusammen, el Trinkgeld y reservar un Einzelzimmer o un Doppelzimmer.',
    emoji: '🍽️',
    objective:
      'Puedes pedir la carta y la comida con cortesía, pagar juntos o por separado y dejar propina, y reservar una habitación por teléfono.',
    grammar: {
      title: 'Ich hätte gern · könnten Sie…?',
      explanation:
        'Para pedir con cortesía se usa ich hätte gern + acusativo (es nuestro «quisiera»): ich hätte gern einen Kaffee, eine Suppe, ein Wasser. Ich möchte también sirve. Para pedirle algo a otra persona, könnten Sie…? («¿podría…?»), con el infinitivo al final: Könnten Sie bitte die Rechnung bringen? Al pagar, el mesero pregunta zusammen oder getrennt? (¿juntos o por separado?): en Alemania es muy normal que cada uno pague lo suyo. La propina se da al pagar: se dice el total que quieres pagar o stimmt so (quédese con el cambio).',
      examples: [
        { target: 'Ich hätte gern einen Kaffee, bitte.', base: 'Quisiera un café, por favor.' },
        {
          target: 'Könnten Sie bitte die Rechnung bringen?',
          base: '¿Podría traer la cuenta, por favor?',
        },
        { target: 'Zusammen oder getrennt?', base: '¿Juntos o por separado?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U3). Sin revisión nativa: revisar el porcentaje de propina (5–10 %), «Ich zahle die Suppe» frente a «Ich bezahle…», «Zum Nachtisch hätte ich gern ein Eis» y la carta sin precios. «reservieren» es casi transparente (reservar) pero está en el programa. Apoyo: comidas (Suppe, Salat, Schnitzel, Fisch, Eis, Kuchen), Hotel, Taxi, bringen, oder y für; für y oder pueden quedar enseñado por A1 U7–U17.',
    },
    words: [
      w(
        'de-ich-hatte-gern',
        'ich hätte gern',
        'quisiera',
        'Ich hätte gern einen Kaffee.',
        'Quisiera un café.',
        ['restaurant', 'courtesy'],
        { acceptedTexts: ['ich haette gern'], acceptedTranslations: ['me gustaría'] },
      ),
      w(
        'de-konnten-sie',
        'könnten Sie',
        '¿podría usted…?',
        'Könnten Sie bitte die Rechnung bringen?',
        '¿Podría traer la cuenta, por favor?',
        ['courtesy'],
        { acceptedTexts: ['koennten Sie'], acceptedTranslations: ['podría'] },
      ),
      w(
        'de-speisekarte',
        'die Speisekarte',
        'la carta',
        'Die Speisekarte, bitte!',
        '¡La carta, por favor!',
        ['restaurant'],
        { acceptedTranslations: ['el menú'], emoji: '📋' },
      ),
      w(
        'de-bestellen',
        'bestellen',
        'pedir (en un restaurante)',
        'Möchten Sie bestellen?',
        '¿Quiere pedir?',
        ['restaurant'],
        { acceptedTranslations: ['ordenar'] },
      ),
      w(
        'de-vorspeise',
        'die Vorspeise',
        'la entrada',
        'Die Vorspeise ist eine Suppe.',
        'La entrada es una sopa.',
        ['restaurant'],
        { acceptedTranslations: ['el primer plato'] },
      ),
      w(
        'de-hauptgericht',
        'das Hauptgericht',
        'el plato principal',
        'Das Hauptgericht ist Schnitzel mit Salat.',
        'El plato principal es escalope con ensalada.',
        ['restaurant'],
        { acceptedTranslations: ['el plato fuerte'] },
      ),
      w(
        'de-nachtisch',
        'der Nachtisch',
        'el postre',
        'Zum Nachtisch hätte ich gern ein Eis.',
        'De postre quisiera un helado.',
        ['restaurant'],
        { emoji: '🍨' },
      ),
      w(
        'de-trinkgeld',
        'das Trinkgeld',
        'la propina',
        'Das Trinkgeld ist für den Kellner.',
        'La propina es para el mesero.',
        ['restaurant'],
      ),
      w(
        'de-getrennt',
        'getrennt',
        'por separado',
        'Wir zahlen getrennt.',
        'Pagamos por separado.',
        ['restaurant'],
      ),
      w(
        'de-stimmt-so',
        'stimmt so',
        'quédese con el cambio',
        'Zwölf Euro. Stimmt so!',
        'Doce euros. ¡Quédese con el cambio!',
        ['restaurant'],
        { acceptedTranslations: ['así está bien'] },
      ),
      w(
        'de-reservieren',
        'reservieren',
        'reservar',
        'Ich möchte einen Tisch reservieren.',
        'Quisiera reservar una mesa.',
        ['hotel', 'restaurant'],
      ),
      w(
        'de-einzelzimmer',
        'das Einzelzimmer',
        'la habitación individual',
        'Ich hätte gern ein Einzelzimmer.',
        'Quisiera una habitación individual.',
        ['hotel'],
        { emoji: '🛏️' },
      ),
      w(
        'de-doppelzimmer',
        'das Doppelzimmer',
        'la habitación doble',
        'Wir möchten ein Doppelzimmer reservieren.',
        'Queremos reservar una habitación doble.',
        ['hotel'],
      ),
      w(
        'de-nacht',
        'die Nacht',
        'la noche',
        'Was kostet eine Nacht?',
        '¿Cuánto cuesta una noche?',
        ['hotel', 'time'],
        { emoji: '🌃' },
      ),
      w(
        'de-frei',
        'frei',
        'libre',
        'Ist der Tisch hier frei?',
        '¿Está libre esta mesa?',
        ['restaurant', 'hotel'],
        { acceptedTranslations: ['desocupado'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich hätte gern…',
        objective: 'Pedir la carta y la bebida con cortesía.',
        intro: {
          explanation:
            'En un restaurante puedes decir ich möchte, pero ich hätte gern es más amable: es nuestro «quisiera». Lo que pides va en acusativo: ich hätte gern einen Kaffee (der Kaffee), eine Suppe, ein Wasser. Para pedir la carta: die Speisekarte, bitte. El mesero pregunta: Möchten Sie bestellen? (¿Quiere pedir?).',
          examples: [
            { target: 'Ich hätte gern einen Kaffee, bitte.', base: 'Quisiera un café, por favor.' },
            { target: 'Die Speisekarte, bitte!', base: '¡La carta, por favor!' },
          ],
        },
        takeaways: [
          'Pides con cortesía con ich hätte gern + einen, eine o ein.',
          'Pides la carta y entiendes Möchten Sie bestellen?',
        ],
        exercises: [
          ex.translationChoice(
            'die Speisekarte',
            'la carta',
            ['la cuenta', 'la mesa', 'la propina'],
            ['de-speisekarte'],
            { id: 'de.ex.p05c44g8sew40j' },
          ),
          ex.translationChoice(
            'ich hätte gern',
            'quisiera',
            ['tengo', 'me gusta', 'pagué'],
            ['de-ich-hatte-gern'],
            {
              id: 'de.ex.1wmb62mhv8ap4l',
              explanation: 'Ich hätte gern es la forma más cortés de pedir: «quisiera».',
            },
          ),
          ex.matchPairs(
            [
              ['ich hätte gern', 'quisiera'],
              ['die Speisekarte', 'la carta'],
              ['bestellen', 'pedir (en un restaurante)'],
              ['die Rechnung', 'la cuenta'],
            ],
            ['de-ich-hatte-gern', 'de-speisekarte', 'de-bestellen'],
            { id: 'de.ex.jovf1h6nhjr8ze' },
          ),
          ex.listenChoice(
            'Ich hätte gern ein Wasser, bitte.',
            [
              'Ich hätte gern einen Tee, bitte.',
              'Ich habe gern Wasser.',
              'Ich hätte gern ein Brot, bitte.',
            ],
            ['de-ich-hatte-gern'],
            { id: 'de.ex.40rc79fsk5rs2c' },
          ),
          ex.fillBlank(
            'Ich hätte gern ___ Kaffee.',
            'Quisiera un café.',
            'einen',
            ['ein', 'eine', 'einem'],
            ['de-ich-hatte-gern'],
            {
              id: 'de.ex.i7mlpdacqyacz7',
              explanation: 'der Kaffee es masculino: lo que pides va en acusativo, einen Kaffee.',
            },
          ),
          ex.fillBlank(
            'Möchten Sie jetzt ___?',
            '¿Quiere pedir ahora?',
            'bestellen',
            ['bestellt', 'zahlen', 'essen'],
            ['de-bestellen'],
            {
              id: 'de.ex.a39kx3ip3ejz2p',
              explanation: 'Después de möchten va el infinitivo al final: Möchten Sie bestellen?',
            },
          ),
          ex.orderWords(
            'Ich hätte gern die Speisekarte.',
            'Quisiera la carta.',
            ['de-ich-hatte-gern', 'de-speisekarte'],
            { id: 'de.ex.x3la2fyi0anf3p' },
          ),
          ex.translationChoice(
            'bestellen',
            'pedir (en un restaurante)',
            ['pagar', 'reservar', 'comer'],
            ['de-bestellen'],
            { id: 'de.ex.l25ellzkthxszu' },
          ),
          ex.translateWrite(
            'Quisiera un té, por favor.',
            'Ich hätte gern einen Tee, bitte.',
            ['de-ich-hatte-gern'],
            {
              id: 'de.ex.q9khj3omty16jl',
              acceptedAnswers: ['Ich hätte gern einen Tee.', 'Ich haette gern einen Tee, bitte.'],
            },
          ),
          ex.shortAnswer(
            'Was möchten Sie trinken?',
            '¿Qué quiere tomar? (Pide un jugo con ich hätte gern.)',
            'Ich hätte gern einen Saft.',
            ['Ich hätte gern einen Saft, bitte.', 'Ich haette gern einen Saft.'],
            ['de-ich-hatte-gern'],
            { id: 'de.ex.tujjl38pfoqnmh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Vorspeise, Hauptgericht, Nachtisch',
        objective: 'Pedir los platos de la carta y pedir algo con könnten Sie…?',
        intro: {
          explanation:
            'La carta se ordena en die Vorspeise (la entrada), das Hauptgericht (el plato principal) y der Nachtisch (el postre). «De postre» se dice zum Nachtisch. Para pedirle algo al mesero con cortesía: könnten Sie…? («¿podría…?»), con el infinitivo al final, como con möchten: Könnten Sie bitte die Speisekarte bringen?',
          examples: [
            {
              target: 'Zum Nachtisch hätte ich gern ein Eis.',
              base: 'De postre quisiera un helado.',
            },
            {
              target: 'Könnten Sie bitte die Speisekarte bringen?',
              base: '¿Podría traer la carta, por favor?',
            },
          ],
        },
        takeaways: [
          'Nombras los platos: Vorspeise, Hauptgericht y Nachtisch.',
          'Pides algo con könnten Sie…? y el infinitivo al final.',
        ],
        exercises: [
          ex.translationChoice(
            'der Nachtisch',
            'el postre',
            ['la entrada', 'el plato principal', 'la propina'],
            ['de-nachtisch'],
            { id: 'de.ex.ahx9fstui1upj3' },
          ),
          ex.translationChoice(
            'könnten Sie…?',
            '¿podría usted…?',
            ['¿quiere usted…?', '¿tiene usted…?', '¿es usted…?'],
            ['de-konnten-sie'],
            { id: 'de.ex.74v4afiosd68wv' },
          ),
          ex.matchPairs(
            [
              ['die Vorspeise', 'la entrada'],
              ['das Hauptgericht', 'el plato principal'],
              ['der Nachtisch', 'el postre'],
              ['könnten Sie', 'podría usted'],
            ],
            ['de-vorspeise', 'de-hauptgericht', 'de-nachtisch', 'de-konnten-sie'],
            { id: 'de.ex.qyo3pewxt5plj4' },
          ),
          ex.listenChoice(
            'Zum Nachtisch hätte ich gern ein Eis.',
            [
              'Zum Nachtisch hätte ich gern einen Kuchen.',
              'Zum Frühstück hätte ich gern ein Ei.',
              'Zum Nachtisch habe ich ein Eis gegessen.',
            ],
            ['de-nachtisch', 'de-ich-hatte-gern'],
            { id: 'de.ex.9lx78c1s4ikx48' },
          ),
          ex.fillBlank(
            'Zum ___ hätte ich gern ein Eis.',
            'De postre quisiera un helado.',
            'Nachtisch',
            ['Hauptgericht', 'Vorspeise', 'Rechnung'],
            ['de-nachtisch'],
            { id: 'de.ex.fqf54lgganjdw9', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '___ Sie bitte die Speisekarte bringen?',
            '¿Podría traer la carta, por favor?',
            'Könnten',
            ['Hätte', 'Möchte', 'Kann'],
            ['de-konnten-sie'],
            {
              id: 'de.ex.mpvdzd0z5nf6yq',
              explanation: 'Con Sie: Könnten Sie…? y el infinitivo (bringen) al final.',
            },
          ),
          ex.orderWords(
            'Könnten Sie bitte die Rechnung bringen?',
            '¿Podría traer la cuenta, por favor?',
            ['de-konnten-sie'],
            { id: 'de.ex.s29yzproxw1odx' },
          ),
          ex.translationChoice(
            'das Hauptgericht',
            'el plato principal',
            ['el postre', 'la entrada', 'la carta'],
            ['de-hauptgericht'],
            { id: 'de.ex.i2eu0ddsbvaukq' },
          ),
          ex.translateWrite(
            'De postre quisiera un helado.',
            'Zum Nachtisch hätte ich gern ein Eis.',
            ['de-nachtisch', 'de-ich-hatte-gern'],
            {
              id: 'de.ex.ib5zp7afzptnhz',
              acceptedAnswers: [
                'Ich hätte gern ein Eis zum Nachtisch.',
                'Als Nachtisch hätte ich gern ein Eis.',
                'Zum Nachtisch haette ich gern ein Eis.',
              ],
            },
          ),
          ex.shortAnswer(
            'Möchten Sie eine Vorspeise?',
            '¿Quiere una entrada? (Responde que sí, que quisieras una sopa.)',
            'Ja, ich hätte gern eine Suppe.',
            [
              'Ja, ich hätte gern eine Suppe, bitte.',
              'Ja, eine Suppe, bitte.',
              'Ja, ich haette gern eine Suppe.',
            ],
            ['de-vorspeise', 'de-ich-hatte-gern'],
            { id: 'de.ex.rmd7ysv2h1p1mj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Zusammen oder getrennt?',
        objective: 'Pagar juntos o por separado y dejar propina.',
        intro: {
          explanation:
            'Para pagar: die Rechnung, bitte o simplemente zahlen, bitte. El mesero suele preguntar zusammen oder getrennt? (¿juntos o por separado?): en Alemania es muy normal que cada uno pague lo suyo. La propina (das Trinkgeld) es de alrededor del 5 al 10 % y no se deja en la mesa: al pagar dices el total que quieres dar o stimmt so (quédese con el cambio).',
          examples: [
            {
              target: 'Zusammen oder getrennt? — Getrennt, bitte.',
              base: '¿Juntos o por separado? — Por separado, por favor.',
            },
            { target: 'Zwölf Euro. Stimmt so!', base: 'Doce euros. ¡Quédese con el cambio!' },
          ],
        },
        takeaways: [
          'Respondes zusammen o getrennt cuando pagas.',
          'Das la propina diciendo el total o stimmt so.',
        ],
        exercises: [
          ex.translationChoice(
            'das Trinkgeld',
            'la propina',
            ['la cuenta', 'el postre', 'la carta'],
            ['de-trinkgeld'],
            { id: 'de.ex.kgwgmcdd9kug88' },
          ),
          ex.translationChoice(
            'getrennt',
            'por separado',
            ['juntos', 'gratis', 'caro'],
            ['de-getrennt'],
            { id: 'de.ex.hc1nya2urop3hr' },
          ),
          ex.matchPairs(
            [
              ['das Trinkgeld', 'la propina'],
              ['getrennt', 'por separado'],
              ['zusammen', 'juntos'],
              ['stimmt so', 'quédese con el cambio'],
            ],
            ['de-trinkgeld', 'de-getrennt', 'de-stimmt-so'],
            { id: 'de.ex.45hd0t7mhe93vb' },
          ),
          ex.listenChoice(
            'Zusammen oder getrennt?',
            ['Zusammen, bitte.', 'Getrennt, bitte.', 'Die Rechnung, bitte.'],
            ['de-getrennt'],
            { id: 'de.ex.fcs5j3gzflxiav' },
          ),
          ex.fillBlank(
            'Das sind elf Euro. — Zwölf, ___ so!',
            'Son once euros. — ¡Doce, quédese con el cambio!',
            'stimmt',
            ['zahlt', 'kostet', 'hätte'],
            ['de-stimmt-so'],
            {
              id: 'de.ex.8lekevlljdwd1z',
              skill: 'vocabulary',
              explanation: 'Stimmt so: el mesero se queda con el cambio como propina.',
            },
          ),
          ex.fillBlank(
            'Wir zahlen ___, bitte.',
            'Pagamos por separado, por favor.',
            'getrennt',
            ['Trinkgeld', 'Speisekarte', 'Nachtisch'],
            ['de-getrennt'],
            { id: 'de.ex.x5xc3chp6s1unw', skill: 'vocabulary' },
          ),
          question(
            'de.ex.7qn0t9l1fy1ny5',
            ZAHLEN,
            '¿Cómo pagan Anna y Max?',
            'Por separado.',
            ['Juntos.', 'Paga Anna todo.', 'Paga Max todo.'],
            ['de-getrennt'],
            'El mesero pregunta «Zusammen oder getrennt?» y Anna responde «Getrennt, bitte».',
          ),
          question(
            'de.ex.3kggscd66soy6w',
            ZAHLEN,
            '¿Quién deja propina?',
            'Anna: un euro.',
            ['Max: un euro.', 'Los dos.', 'Ninguno.'],
            ['de-stimmt-so', 'de-trinkgeld'],
            'La cuenta de Anna es de nueve euros; ella da diez y dice «Stimmt so!». Max paga justo doce.',
          ),
          ex.translateWrite(
            'La cuenta, por favor. Pagamos juntos.',
            'Die Rechnung, bitte. Wir zahlen zusammen.',
            ['de-getrennt'],
            {
              id: 'de.ex.wu6r1tu9a5yaws',
              acceptedAnswers: [
                'Die Rechnung bitte. Wir zahlen zusammen.',
                'Zahlen, bitte. Wir zahlen zusammen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Zusammen oder getrennt?',
            '¿Juntos o por separado? (Responde que por separado.)',
            'Getrennt, bitte.',
            ['Getrennt.', 'Wir zahlen getrennt.', 'Getrennt bitte.'],
            ['de-getrennt'],
            { id: 'de.ex.ci4k56322nkh41' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ein Doppelzimmer, bitte',
        objective: 'Reservar una habitación de hotel por teléfono.',
        intro: {
          explanation:
            'Das Einzelzimmer es la habitación individual y das Doppelzimmer, la doble. Para reservar: Ich möchte ein Doppelzimmer reservieren (el infinitivo va al final). Cuántas noches: für eine Nacht, für zwei Nächte (el plural lleva diéresis). Los verbos en -ieren hacen el participio sin ge-: ich habe reserviert.',
          examples: [
            {
              target: 'Ich möchte ein Doppelzimmer reservieren.',
              base: 'Quisiera reservar una habitación doble.',
            },
            {
              target: 'Ich habe ein Einzelzimmer für zwei Nächte reserviert.',
              base: 'Reservé una habitación individual por dos noches.',
            },
          ],
        },
        takeaways: [
          'Reservas un Einzelzimmer o un Doppelzimmer für … Nächte.',
          'Usas reserviert, sin ge-, en el Perfekt.',
        ],
        exercises: [
          ex.translationChoice(
            'das Einzelzimmer',
            'la habitación individual',
            ['la habitación doble', 'la noche', 'la cama'],
            ['de-einzelzimmer'],
            { id: 'de.ex.gb7najwlzqqmv7' },
          ),
          ex.translationChoice(
            'die Nacht',
            'la noche',
            ['el día', 'la semana', 'la mañana'],
            ['de-nacht'],
            { id: 'de.ex.u4megx7rns0b5q' },
          ),
          ex.matchPairs(
            [
              ['das Einzelzimmer', 'la habitación individual'],
              ['das Doppelzimmer', 'la habitación doble'],
              ['die Nacht', 'la noche'],
              ['reservieren', 'reservar'],
            ],
            ['de-einzelzimmer', 'de-doppelzimmer', 'de-nacht', 'de-reservieren'],
            { id: 'de.ex.i7b2hxa0db8oe9' },
          ),
          ex.listenChoice(
            'Ich möchte ein Doppelzimmer reservieren.',
            [
              'Ich möchte ein Einzelzimmer reservieren.',
              'Ich habe ein Doppelzimmer reserviert.',
              'Ich möchte zwei Doppelzimmer reservieren.',
            ],
            ['de-doppelzimmer', 'de-reservieren'],
            { id: 'de.ex.lcbuo8rn6jbwpc' },
          ),
          ex.fillBlank(
            'Ich habe ein Zimmer für drei ___ reserviert.',
            'Reservé una habitación por tres noches.',
            'Nächte',
            ['Nacht', 'Nächten', 'Tag'],
            ['de-nacht'],
            {
              id: 'de.ex.gdisgf56pm0quc',
              explanation: 'El plural de die Nacht es die Nächte: für drei Nächte.',
            },
          ),
          ex.fillBlank(
            'Wir haben einen Tisch ___.',
            'Reservamos una mesa.',
            'reserviert',
            ['reservieren', 'bestellt', 'besichtigt'],
            ['de-reservieren'],
            {
              id: 'de.ex.rpoohl608jqzyi',
              explanation: 'Los verbos en -ieren no llevan ge-: reservieren → reserviert.',
            },
          ),
          question(
            'de.ex.wgtt8sf37x81iq',
            HOTEL,
            '¿Qué reserva el señor Costa?',
            'Una habitación doble por dos noches.',
            [
              'Una habitación individual por una noche.',
              'Una habitación doble por una semana.',
              'Una mesa para el viernes.',
            ],
            ['de-doppelzimmer', 'de-nacht'],
            'Dice «Ein Doppelzimmer, bitte. Für zwei Nächte».',
          ),
          question(
            'de.ex.clrj0jpvn85xai',
            HOTEL,
            '¿Qué incluye el precio de 90 euros?',
            'El desayuno.',
            ['La cena.', 'Nada más.', 'El taxi.'],
            ['de-nacht'],
            'La recepcionista responde «90 Euro, mit Frühstück».',
          ),
          ex.translateWrite(
            'Quisiera reservar una habitación individual.',
            'Ich möchte ein Einzelzimmer reservieren.',
            ['de-einzelzimmer', 'de-reservieren'],
            {
              id: 'de.ex.4t9bdpr32esofv',
              acceptedAnswers: [
                'Ich hätte gern ein Einzelzimmer.',
                'Ich möchte gern ein Einzelzimmer reservieren.',
              ],
            },
          ),
          ex.shortAnswer(
            'Für wie viele Nächte?',
            '¿Por cuántas noches? (Responde: por dos noches.)',
            'Für zwei Nächte.',
            ['Zwei Nächte.', 'Für zwei Nächte, bitte.', 'Fuer zwei Naechte.'],
            ['de-nacht'],
            { id: 'de.ex.6qhhsjglpjaip1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ist hier noch frei?',
        objective: 'Preguntar si hay lugar libre y repasar el restaurante y el hotel.',
        intro: {
          explanation:
            'Frei es «libre» (desocupado), no «gratis»: Ist der Tisch hier frei? (¿Está libre esta mesa?), Haben Sie noch ein Zimmer frei? (¿Le queda una habitación libre?). En un café alemán es normal sentarse a una mesa con desconocidos si preguntas antes. Recuerda: ich hätte gern para pedir y könnten Sie…? para pedirle algo a alguien.',
          examples: [
            { target: 'Ist der Tisch hier frei?', base: '¿Está libre esta mesa?' },
            { target: 'Haben Sie noch ein Zimmer frei?', base: '¿Le queda una habitación libre?' },
          ],
        },
        takeaways: [
          'Preguntas si un lugar está libre con frei.',
          'Pides, pagas y reservas con cortesía.',
        ],
        exercises: [
          question(
            'de.ex.7fod6qcx9g9w06',
            KARTE,
            '¿Qué hay de postre?',
            'Helado o pastel.',
            ['Sopa o ensalada.', 'Escalope o pescado.', 'Café o té.'],
            ['de-nachtisch'],
            'La carta dice «Nachtisch: Eis oder Kuchen».',
          ),
          question(
            'de.ex.rdcmbiloq1o6cd',
            KARTE,
            '¿Qué pide el restaurante para el fin de semana?',
            'Que reserves.',
            ['Que pagues por separado.', 'Que dejes propina.', 'Que pidas entrada.'],
            ['de-reservieren'],
            'Al final dice «Am Wochenende bitte reservieren!».',
          ),
          ex.translationChoice('frei', 'libre', ['gratis', 'caro', 'lleno'], ['de-frei'], {
            id: 'de.ex.n3m4dqeob7g04z',
            explanation: 'Frei es libre o desocupado; no significa gratis.',
          }),
          ex.listenChoice(
            'Ist der Tisch hier frei?',
            ['Ist das Zimmer hier frei?', 'Ist der Stuhl hier frei?', 'Ist der Tisch hier neu?'],
            ['de-frei'],
            { id: 'de.ex.8z53ks6lqdkd9o' },
          ),
          ex.fillBlank(
            'Haben Sie noch ein Zimmer ___?',
            '¿Le queda una habitación libre?',
            'frei',
            ['getrennt', 'teuer', 'zusammen'],
            ['de-frei'],
            { id: 'de.ex.sbsxl83nzcredv', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich ___ gern die Suppe.',
            'Quisiera la sopa.',
            'hätte',
            ['habe', 'hat', 'bin'],
            ['de-ich-hatte-gern'],
            {
              id: 'de.ex.q13z7vjxrqq075',
              explanation: '«Quisiera» es ich hätte gern; ich habe gern sería «me gusta tener».',
            },
          ),
          ex.orderWords(
            'Könnten Sie bitte ein Taxi bestellen?',
            '¿Podría pedir un taxi, por favor?',
            ['de-konnten-sie', 'de-bestellen'],
            { id: 'de.ex.udyk32jye5a9mn' },
          ),
          ex.matchPairs(
            [
              ['frei', 'libre'],
              ['das Trinkgeld', 'la propina'],
              ['bestellen', 'pedir (en un restaurante)'],
              ['die Speisekarte', 'la carta'],
            ],
            ['de-frei', 'de-trinkgeld', 'de-bestellen', 'de-speisekarte'],
            { id: 'de.ex.dfo49z7xk4ekab' },
          ),
          ex.translateWrite(
            '¿Podría traer la cuenta, por favor?',
            'Könnten Sie bitte die Rechnung bringen?',
            ['de-konnten-sie'],
            {
              id: 'de.ex.1vnc073gh1i72z',
              acceptedAnswers: [
                'Könnten Sie die Rechnung bringen, bitte?',
                'Könnten Sie die Rechnung bringen?',
                'Koennten Sie bitte die Rechnung bringen?',
              ],
            },
          ),
          ex.shortAnswer(
            'Guten Abend! Was möchten Sie?',
            '¡Buenas noches! ¿Qué desea? (Pide la carta con ich hätte gern.)',
            'Ich hätte gern die Speisekarte.',
            [
              'Ich hätte gern die Speisekarte, bitte.',
              'Guten Abend! Ich hätte gern die Speisekarte.',
              'Ich haette gern die Speisekarte.',
            ],
            ['de-ich-hatte-gern', 'de-speisekarte'],
            { id: 'de.ex.93az1d6dtaf5fd' },
          ),
        ],
      },
    ],
  },
};
