import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U5 «¿Qué pasó?» (docs/DE_A1_A2.md): preguntar qué pasó y contar un hecho (una pérdida,
 * un olvido, un accidente) con conectores del relato y la causa.
 * Gramática: weil y dass mandan el verbo conjugado al final (weil ich krank war; dass er im Auto war),
 * con coma delante; zuerst / danach / dann / endlich empujan el verbo al segundo lugar (Danach habe ich…);
 * Perfekt de passieren con sein (was ist passiert?) y de verlieren, finden, vergessen con haben.
 * Contraste con el español: «tener miedo» = Angst haben (sin artículo); weil no puede empezar una
 * respuesta con el verbo en segundo lugar como «porque»: el verbo va siempre al final.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GELDBOERSE = dialogue(
  'de.stim.a2-u5-geldboerse',
  'Anna se encuentra con su amigo Max, que está preocupado.',
  [
    ['Anna', 'Hallo, Max! Was ist passiert?'],
    ['Max', 'Ich habe meine Geldbörse verloren! Meine Fahrkarte ist auch in der Geldbörse.'],
    ['Anna', 'Oh nein! Wo warst du heute?'],
    ['Max', 'Im Supermarkt und dann im Bus.'],
    ['Anna', 'Komm, wir gehen zusammen zum Supermarkt.'],
  ],
);

const UNFALL = reading(
  'de.stim.a2-u5-unfall',
  'message',
  'Jonas le escribe a su compañera de trabajo Lena.',
  [
    'Hallo, Lena!',
    'Ich bin heute nicht im Büro, weil ich einen Unfall hatte.',
    'Ich bin mit dem Fahrrad zur Arbeit gefahren. Plötzlich ist ein Hund auf die Straße gelaufen.',
    'Ich hatte Angst und bin vom Fahrrad gefallen.',
    'Zum Glück ist nicht viel passiert. Ich bin zu Hause, weil ich ein bisschen müde bin.',
    'Bis morgen! Jonas',
  ],
  { from: 'Jonas', to: 'Lena' },
);

const SCHLUESSEL = dialogue(
  'de.stim.a2-u5-schluessel',
  'Paul busca su llave antes de salir; Sophie lo ayuda.',
  [
    ['Paul', 'Sophie, weißt du, wo mein Schlüssel ist?'],
    ['Sophie', 'Nein. Aber ich weiß, dass er gestern im Auto war.'],
    ['Paul', 'Im Auto ist er nicht. Und in der Küche? Ja! Hier ist er!'],
    ['Sophie', 'Schön, dass du den Schlüssel gefunden hast!'],
  ],
);

const TAG = reading(
  'de.stim.a2-u5-tag',
  'post',
  'Una publicación de Lukas en una red social.',
  [
    'Gestern war kein guter Tag.',
    'Zuerst habe ich meinen Schlüssel vergessen.',
    'Danach habe ich im Zug meine Geldbörse verloren.',
    'Dann bin ich zur Polizei gegangen, aber die Polizei hatte die Geldbörse nicht.',
    'Am Abend ist eine Frau gekommen: Sie hat meine Geldbörse gefunden!',
    'Endlich! Zum Glück gibt es nette Leute.',
  ],
  { from: 'Lukas' },
);

export const DE_A2_U05: DeUnitDef = {
  names: ['Anna', 'Max', 'Jonas', 'Lena', 'Paul', 'Sophie', 'Lukas', 'Müller', 'Berlin'],
  support: [
    'oh',
    'komm',
    'vom',
    'gelaufen',
    'gefallen',
    'gerufen',
    'leute',
    'weißt',
    'warum',
    'gefrühstückt',
    'sagt',
  ],
  unit: {
    position: 5,
    title: '¿Qué pasó?',
    titleEn: 'Was ist passiert?',
    description:
      'Contar un hecho: was ist passiert?, verloren, gefunden, vergessen; weil y dass con el verbo al final; zuerst, danach, endlich.',
    emoji: '🚨',
    objective:
      'Puedes preguntar qué pasó y contar un hecho (una pérdida, un olvido, un accidente): qué pasó primero y después, por qué y cómo terminó.',
    grammar: {
      title: 'Weil y dass: el verbo al final',
      explanation:
        'Weil (porque) y dass (que) abren una oración subordinada y mandan el verbo conjugado al final, con una coma delante: Ich bin zu Hause, weil ich krank bin (literalmente «porque yo enfermo estoy»). En el Perfekt, el auxiliar va al final de todo: …, weil ich meinen Schlüssel vergessen habe. En español el orden no cambia; en alemán es la regla más visible de la subordinada. En cambio, después de zuerst, danach, dann o plötzlich el verbo va en segundo lugar: Danach habe ich… Passieren arma el Perfekt con sein: Was ist passiert?',
      examples: [
        {
          target: 'Ich bin zu Hause geblieben, weil ich krank war.',
          base: 'Me quedé en casa porque estaba enfermo.',
        },
        {
          target: 'Ich weiß, dass du deine Geldbörse verloren hast.',
          base: 'Sé que perdiste tu billetera.',
        },
        {
          target: 'Zuerst hatte ich Angst. Danach habe ich die Polizei gerufen.',
          base: 'Primero tuve miedo. Después llamé a la policía.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U5). Sin revisión nativa: revisar «Geldbörse» frente a «Portemonnaie» / «Geldbeutel» (se aceptan como sinónimos de uso, sin enseñarlos), «vom Fahrrad gefallen», «ich weiß» (homógrafo de weiß, blanco, que el validador acepta), y si «Zum Glück gibt es nette Leute» suena natural como cierre.',
    },
    words: [
      w(
        'de-was-ist-passiert',
        'was ist passiert?',
        '¿qué pasó?',
        'Hallo, Max! Was ist passiert?',
        '¡Hola, Max! ¿Qué pasó?',
        ['questions', 'past'],
        { acceptedTranslations: ['¿qué ha pasado?', '¿qué sucedió?'] },
      ),
      w(
        'de-weil',
        'weil',
        'porque',
        'Ich bin zu Hause, weil ich krank bin.',
        'Estoy en casa porque estoy enfermo.',
        ['connectors'],
      ),
      w(
        'de-dass',
        'dass',
        'que (conjunción)',
        'Ich weiß, dass du müde bist.',
        'Sé que estás cansado.',
        ['connectors'],
        { acceptedTranslations: ['que'] },
      ),
      w(
        'de-plotzlich',
        'plötzlich',
        'de repente',
        'Plötzlich ist ein Hund auf die Straße gelaufen.',
        'De repente, un perro corrió a la calle.',
        ['sequence'],
        { acceptedTranslations: ['de pronto'] },
      ),
      w('de-zuerst', 'zuerst', 'primero', 'Zuerst habe ich gefrühstückt.', 'Primero desayuné.', [
        'sequence',
      ]),
      w(
        'de-danach',
        'danach',
        'después',
        'Danach bin ich zur Arbeit gegangen.',
        'Después fui al trabajo.',
        ['sequence'],
        { acceptedTranslations: ['luego'] },
      ),
      w(
        'de-endlich',
        'endlich',
        'por fin',
        'Endlich habe ich meinen Schlüssel gefunden!',
        '¡Por fin encontré mi llave!',
        ['sequence'],
        { acceptedTranslations: ['finalmente'] },
      ),
      w(
        'de-unfall',
        'der Unfall',
        'el accidente',
        'Ich hatte einen Unfall mit dem Fahrrad.',
        'Tuve un accidente con la bicicleta.',
        ['events'],
        { emoji: '💥' },
      ),
      w(
        'de-verloren',
        'verloren',
        'perdido',
        'Ich habe meine Geldbörse verloren.',
        'Perdí mi billetera.',
        ['past', 'events'],
        { acceptedTranslations: ['perdí', 'perder'] },
      ),
      w(
        'de-gefunden',
        'gefunden',
        'encontrado',
        'Eine Frau hat meine Geldbörse gefunden.',
        'Una mujer encontró mi billetera.',
        ['past', 'events'],
        { acceptedTranslations: ['encontré', 'encontrar'] },
      ),
      w(
        'de-vergessen',
        'vergessen',
        'olvidado',
        'Ich habe meinen Schlüssel vergessen.',
        'Olvidé mi llave.',
        ['past', 'events'],
        { acceptedTranslations: ['olvidar', 'olvidé'] },
      ),
      w(
        'de-polizei',
        'die Polizei',
        'la policía',
        'Ich bin zur Polizei gegangen.',
        'Fui a la policía.',
        ['events'],
        { emoji: '🚓' },
      ),
      w(
        'de-hilfe',
        'die Hilfe',
        'la ayuda',
        'Hilfe! Ich brauche Hilfe!',
        '¡Ayuda! ¡Necesito ayuda!',
        ['events'],
        { acceptedTranslations: ['¡socorro!'] },
      ),
      w(
        'de-leider',
        'leider',
        'lamentablemente',
        'Leider habe ich die Fahrkarte verloren.',
        'Lamentablemente, perdí el boleto.',
        ['comments'],
        { acceptedTranslations: ['por desgracia', 'desafortunadamente'] },
      ),
      w(
        'de-zum-gluck',
        'zum Glück',
        'por suerte',
        'Zum Glück ist nicht viel passiert.',
        'Por suerte no pasó mucho.',
        ['comments'],
        { acceptedTranslations: ['afortunadamente', 'menos mal'] },
      ),
      w(
        'de-geldborse',
        'die Geldbörse',
        'la billetera',
        'Meine Geldbörse ist in der Tasche.',
        'Mi billetera está en el bolso.',
        ['things'],
        { emoji: '👛', acceptedTranslations: ['el monedero', 'la cartera'] },
      ),
      w('de-angst', 'die Angst', 'el miedo', 'Ich hatte Angst.', 'Tuve miedo.', ['feelings'], {
        emoji: '😨',
      }),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Was ist passiert?',
        objective: 'Preguntar qué pasó y hablar de un accidente.',
        intro: {
          explanation:
            'Was ist passiert? es «¿qué pasó?». Passieren arma el Perfekt con sein, como los verbos de movimiento: ist passiert. Para un accidente: der Unfall (ich hatte einen Unfall, tuve un accidente). Si alguien necesita ayuda: Hilfe! Y para avisar a la policía: die Polizei. En Alemania el número de la policía es el 110.',
          examples: [
            { target: 'Was ist passiert?', base: '¿Qué pasó?' },
            { target: 'Ich hatte einen Unfall.', base: 'Tuve un accidente.' },
          ],
        },
        takeaways: [
          'Preguntas qué pasó con was ist passiert?',
          'Hablas de un accidente con der Unfall, die Polizei y die Hilfe.',
        ],
        exercises: [
          ex.translationChoice(
            'was ist passiert?',
            '¿qué pasó?',
            ['¿cómo estás?', '¿dónde estás?', '¿qué es eso?'],
            ['de-was-ist-passiert'],
            { id: 'de.ex.pj6nb6kjfwclf3' },
          ),
          ex.translationChoice(
            'der Unfall',
            'el accidente',
            ['la ayuda', 'la policía', 'la calle'],
            ['de-unfall'],
            { id: 'de.ex.8uzt35dszbz6bx' },
          ),
          ex.matchPairs(
            [
              ['der Unfall', 'el accidente'],
              ['die Polizei', 'la policía'],
              ['die Hilfe', 'la ayuda'],
              ['was ist passiert?', '¿qué pasó?'],
            ],
            ['de-unfall', 'de-polizei', 'de-hilfe', 'de-was-ist-passiert'],
            { id: 'de.ex.n5ddo6d6a9zq13' },
          ),
          ex.listenChoice(
            'Was ist passiert? — Ich hatte einen Unfall.',
            [
              'Was ist das? — Das ist ein Unfall.',
              'Wie geht es? — Ich hatte einen Unfall.',
              'Was ist passiert? — Ich habe einen Hund.',
            ],
            ['de-was-ist-passiert', 'de-unfall'],
            { id: 'de.ex.nhzxjy55qqxehy' },
          ),
          ex.fillBlank(
            'Was ist ___?',
            '¿Qué pasó?',
            'passiert',
            ['gemacht', 'gegessen', 'gekauft'],
            ['de-was-ist-passiert'],
            {
              id: 'de.ex.t1qsb50u1mjfu4',
              explanation: 'Passieren arma el Perfekt con sein: was ist passiert?',
            },
          ),
          ex.fillBlank(
            'Hilfe! Ich brauche die ___!',
            '¡Ayuda! ¡Necesito a la policía!',
            'Polizei',
            ['Unfall', 'Hilfe', 'Straße'],
            ['de-polizei', 'de-hilfe'],
            { id: 'de.ex.bm43ytgyd5zbmt', skill: 'vocabulary' },
          ),
          ex.listenChoice(
            'Ich brauche Hilfe!',
            ['Ich brauche Wasser!', 'Ich habe Hunger!', 'Ich brauche die Polizei!'],
            ['de-hilfe'],
            { id: 'de.ex.8e25tc75vd0e4h' },
          ),
          ex.orderWords(
            'Ich hatte gestern einen Unfall',
            'Ayer tuve un accidente.',
            ['de-unfall'],
            { id: 'de.ex.50fcawg1s9bans' },
          ),
          ex.translateWrite('¿Qué pasó?', 'Was ist passiert?', ['de-was-ist-passiert'], {
            id: 'de.ex.0k2cll0padco9g',
          }),
          ex.translateWrite(
            'Tuve un accidente con la bicicleta.',
            'Ich hatte einen Unfall mit dem Fahrrad.',
            ['de-unfall'],
            { id: 'de.ex.fauohegrf43o3y' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Verloren, gefunden, vergessen',
        objective: 'Contar que perdiste, encontraste u olvidaste algo.',
        intro: {
          explanation:
            'Tres participios irregulares para contar problemas: verloren (de verlieren, perder), gefunden (de finden, encontrar) y vergessen (igual que el infinitivo: olvidar). Van con haben y al final de la oración: Ich habe meine Geldbörse verloren. Para comentar: leider (lamentablemente) y zum Glück (por suerte). Después de leider o zum Glück, el verbo va en segundo lugar: Zum Glück hat eine Frau…',
          examples: [
            {
              target: 'Leider habe ich meine Geldbörse verloren.',
              base: 'Lamentablemente, perdí mi billetera.',
            },
            {
              target: 'Zum Glück hat eine Frau die Geldbörse gefunden.',
              base: 'Por suerte, una mujer encontró la billetera.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué perdiste, encontraste u olvidaste con verloren, gefunden y vergessen.',
          'Comentas con leider o zum Glück y el verbo en segundo lugar.',
        ],
        exercises: [
          ex.translationChoice(
            'verloren',
            'perdido',
            ['encontrado', 'olvidado', 'comprado'],
            ['de-verloren'],
            { id: 'de.ex.9jkzomzdj3rvfh' },
          ),
          ex.matchPairs(
            [
              ['verloren', 'perdido'],
              ['gefunden', 'encontrado'],
              ['vergessen', 'olvidado'],
              ['die Geldbörse', 'la billetera'],
            ],
            ['de-verloren', 'de-gefunden', 'de-vergessen', 'de-geldborse'],
            { id: 'de.ex.c5b1er8y8hwtck' },
          ),
          ex.translationChoice(
            'zum Glück',
            'por suerte',
            ['lamentablemente', 'de nada', 'hasta pronto'],
            ['de-zum-gluck', 'de-leider'],
            {
              id: 'de.ex.kgkm9u2vwhaiq9',
              explanation: 'Zum Glück es por suerte; leider, lamentablemente.',
            },
          ),
          ex.listenChoice(
            'Ich habe meinen Schlüssel vergessen.',
            [
              'Ich habe meinen Schlüssel gefunden.',
              'Ich habe meine Geldbörse vergessen.',
              'Ich habe meinen Schlüssel verloren.',
            ],
            ['de-vergessen'],
            { id: 'de.ex.agjkzq94awt4oy' },
          ),
          ex.fillBlank(
            'Ich habe meine Geldbörse ___.',
            'Perdí mi billetera.',
            'verloren',
            ['gefunden', 'vergessen', 'gekauft'],
            ['de-verloren', 'de-geldborse'],
            {
              id: 'de.ex.ygaowohpo0kvoo',
              explanation: 'Perder es verlieren; el participio es verloren y va al final.',
            },
          ),
          ex.fillBlank(
            '___ habe ich die Fahrkarte vergessen.',
            'Lamentablemente, olvidé el boleto.',
            'Leider',
            ['Zum Glück', 'Danke', 'Bitte'],
            ['de-leider', 'de-vergessen'],
            {
              id: 'de.ex.y4mk3dr8ee902g',
              skill: 'vocabulary',
              explanation: 'Olvidar el boleto es una mala noticia: leider.',
            },
          ),
          question(
            'de.ex.iljplxn863tcpv',
            GELDBOERSE,
            '¿Qué perdió Max?',
            'Su billetera.',
            ['Su llave.', 'Su celular.', 'Su bolso.'],
            ['de-verloren', 'de-geldborse'],
            'Max dice «Ich habe meine Geldbörse verloren!».',
          ),
          question(
            'de.ex.jliqj1i3hf3yll',
            GELDBOERSE,
            '¿Dónde estuvo Max hoy?',
            'En el supermercado y después en el autobús.',
            [
              'En la estación y en el tren.',
              'En la oficina y en el carro.',
              'En la panadería y en el parque.',
            ],
            ['de-was-ist-passiert'],
            'Max responde «Im Supermarkt und dann im Bus».',
          ),
          ex.translateWrite(
            'Por suerte, encontré mi billetera.',
            'Zum Glück habe ich meine Geldbörse gefunden.',
            ['de-zum-gluck', 'de-gefunden', 'de-geldborse'],
            {
              id: 'de.ex.6hqf93rgsxix26',
              acceptedAnswers: ['Zum Glück habe ich meine Geldbörse gefunden!'],
            },
          ),
          ex.shortAnswer(
            'Was ist passiert?',
            '¿Qué pasó? (Responde que olvidaste tu llave.)',
            'Ich habe meinen Schlüssel vergessen.',
            ['Ich habe meinen Schlüssel vergessen!', 'Leider habe ich meinen Schlüssel vergessen.'],
            ['de-vergessen'],
            { id: 'de.ex.3eealue6y43jkp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Weil…',
        objective: 'Dar la causa de algo con weil y contar un susto.',
        intro: {
          explanation:
            'Weil es «porque», pero cambia el orden: el verbo conjugado va al final de la oración, después de una coma. Ich bin zu Hause, weil ich krank bin. En el Perfekt, el auxiliar queda al final de todo: weil ich einen Unfall gehabt habe, o más corto con hatte: weil ich einen Unfall hatte. Plötzlich (de repente) es un adverbio: el verbo va en segundo lugar (Plötzlich ist ein Hund…). Tener miedo es Angst haben, sin artículo: ich hatte Angst.',
          examples: [
            {
              target: 'Ich bin zu Hause, weil ich krank bin.',
              base: 'Estoy en casa porque estoy enfermo.',
            },
            { target: 'Plötzlich hatte ich Angst.', base: 'De repente tuve miedo.' },
          ],
        },
        takeaways: [
          'Das la causa con weil y el verbo al final.',
          'Cuentas un susto con plötzlich y Angst haben.',
        ],
        exercises: [
          ex.translationChoice('weil', 'porque', ['que', 'pero', 'también'], ['de-weil'], {
            id: 'de.ex.jt5ovk6wvnstrj',
          }),
          ex.translationChoice(
            'plötzlich',
            'de repente',
            ['por fin', 'siempre', 'por suerte'],
            ['de-plotzlich'],
            { id: 'de.ex.wdpi8l3r515dyq' },
          ),
          ex.fillBlank(
            'Ich bin zu Hause, weil ich krank ___.',
            'Estoy en casa porque estoy enfermo.',
            'bin',
            ['ist', 'bist', 'sind'],
            ['de-weil'],
            {
              id: 'de.ex.yxkey5hutv23yv',
              explanation: 'Con weil el verbo conjugado va al final: weil ich krank bin.',
            },
          ),
          ex.fillBlank(
            'Ich hatte ___, weil der Hund groß war.',
            'Tuve miedo porque el perro era grande.',
            'Angst',
            ['Hunger', 'Durst', 'Hilfe'],
            ['de-angst', 'de-weil'],
            {
              id: 'de.ex.d9q2z8dvt83gh6',
              skill: 'vocabulary',
              explanation: 'Tener miedo es Angst haben, sin artículo, como Hunger haben.',
            },
          ),
          ex.listenChoice(
            'Ich komme nicht, weil ich müde bin.',
            [
              'Ich komme nicht, weil ich krank bin.',
              'Ich komme, weil ich müde bin.',
              'Ich komme nicht, aber ich bin müde.',
            ],
            ['de-weil'],
            { id: 'de.ex.pitilpzbv2wq4w' },
          ),
          ex.orderWords(
            'Plötzlich ist ein Hund auf die Straße gelaufen',
            'De repente, un perro corrió a la calle.',
            ['de-plotzlich'],
            { id: 'de.ex.xa8hdb9r1tbtuz' },
          ),
          question(
            'de.ex.2jv6jrjwf8a8r7',
            UNFALL,
            '¿Por qué Jonas no está en la oficina?',
            'Porque tuvo un accidente.',
            [
              'Porque perdió su billetera.',
              'Porque está de vacaciones.',
              'Porque olvidó su llave.',
            ],
            ['de-weil', 'de-unfall'],
            'Escribe «Ich bin heute nicht im Büro, weil ich einen Unfall hatte».',
          ),
          question(
            'de.ex.bgy4rdqmd5zm4d',
            UNFALL,
            '¿Qué pasó de repente?',
            'Un perro corrió a la calle.',
            ['Un carro chocó la bicicleta.', 'Empezó a llover.', 'Llegó la policía.'],
            ['de-plotzlich', 'de-angst'],
            'Escribe «Plötzlich ist ein Hund auf die Straße gelaufen» y después «Ich hatte Angst».',
          ),
          ex.translateWrite(
            'Me quedé en casa porque estaba enfermo.',
            'Ich bin zu Hause geblieben, weil ich krank war.',
            ['de-weil'],
            {
              id: 'de.ex.qn8jtel30illhl',
              acceptedAnswers: ['Ich bin zu Hause geblieben, weil ich krank gewesen bin.'],
            },
          ),
          ex.shortAnswer(
            'Warum warst du nicht im Büro?',
            '¿Por qué no estuviste en la oficina? (Responde: porque tuve un accidente.)',
            'Weil ich einen Unfall hatte.',
            [
              'Ich war nicht im Büro, weil ich einen Unfall hatte.',
              'Weil ich einen Unfall gehabt habe.',
            ],
            ['de-weil', 'de-unfall'],
            { id: 'de.ex.um44dvrhu4sbc2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich weiß, dass…',
        objective: 'Contar lo que sabes o lo que dice alguien con dass.',
        intro: {
          explanation:
            'Dass es «que» cuando une dos oraciones: Ich weiß, dass… (sé que…), Er sagt, dass… (dice que…). Como con weil, el verbo conjugado va al final y siempre hay coma: Ich weiß, dass er im Auto war. Ojo: dass (conjunción) se escribe con ss; das con una s es el artículo o «eso». Una exclamación muy común: Schön, dass du da bist! (¡Qué bueno que estés aquí!).',
          examples: [
            { target: 'Ich weiß, dass er im Auto war.', base: 'Sé que estaba en el carro.' },
            {
              target: 'Er sagt, dass er den Schlüssel gefunden hat.',
              base: 'Dice que encontró la llave.',
            },
          ],
        },
        takeaways: [
          'Unes dos oraciones con dass y el verbo al final.',
          'Distingues dass (que) de das (el artículo o «eso»).',
        ],
        exercises: [
          ex.translationChoice(
            'dass',
            'que (conjunción)',
            ['porque', 'de repente', 'pero'],
            ['de-dass'],
            { id: 'de.ex.585l13bso1vtqv' },
          ),
          ex.fillBlank(
            'Ich weiß, ___ du müde bist.',
            'Sé que estás cansado.',
            'dass',
            ['das', 'weil', 'aber'],
            ['de-dass'],
            {
              id: 'de.ex.yvt3imr280avnc',
              explanation: 'La conjunción «que» es dass, con ss. Das es el artículo.',
            },
          ),
          ex.fillBlank(
            'Er sagt, dass er den Schlüssel gefunden ___.',
            'Dice que encontró la llave.',
            'hat',
            ['ist', 'habe', 'hast'],
            ['de-dass', 'de-gefunden'],
            {
              id: 'de.ex.5s9kvuazhyqwyx',
              explanation: 'Con dass el auxiliar va al final: dass er … gefunden hat.',
            },
          ),
          ex.listenChoice(
            'Ich weiß, dass er gestern im Auto war.',
            [
              'Ich weiß, dass er heute im Auto war.',
              'Ich weiß, das Auto war gestern hier.',
              'Ich weiß, dass er gestern im Zug war.',
            ],
            ['de-dass'],
            { id: 'de.ex.x6i30dgjy60f0q' },
          ),
          ex.orderWords(
            'Er hat die Geldbörse im Bus gefunden',
            'Encontró la billetera en el autobús.',
            ['de-gefunden', 'de-geldborse'],
            { id: 'de.ex.gyp1lyhcj6otpw' },
          ),
          ex.matchPairs(
            [
              ['dass', 'que'],
              ['weil', 'porque'],
              ['plötzlich', 'de repente'],
              ['leider', 'lamentablemente'],
            ],
            ['de-dass', 'de-weil', 'de-plotzlich', 'de-leider'],
            { id: 'de.ex.xdnmxsiht71gzg' },
          ),
          question(
            'de.ex.gz0gkct1772m3k',
            SCHLUESSEL,
            'Según Sophie, ¿dónde estaba la llave ayer?',
            'En el carro.',
            ['En la cocina.', 'En el bolso.', 'En la oficina.'],
            ['de-dass'],
            'Sophie dice «Ich weiß, dass er gestern im Auto war».',
          ),
          question(
            'de.ex.swlgiki0kdby36',
            SCHLUESSEL,
            '¿Dónde encuentra Paul la llave?',
            'En la cocina.',
            ['En el carro.', 'En el jardín.', 'No la encuentra.'],
            ['de-gefunden'],
            'Paul pregunta «Und in der Küche?» y dice «Ja! Hier ist er!».',
          ),
          ex.translateWrite(
            'Sé que perdiste tu billetera.',
            'Ich weiß, dass du deine Geldbörse verloren hast.',
            ['de-dass', 'de-verloren', 'de-geldborse'],
            { id: 'de.ex.fp5o2qosxj3hyp' },
          ),
          ex.translateWrite(
            'Él dice que tuvo un accidente.',
            'Er sagt, dass er einen Unfall hatte.',
            ['de-dass', 'de-unfall'],
            {
              id: 'de.ex.mv1ec94l0y1qrp',
              acceptedAnswers: ['Er sagt, dass er einen Unfall gehabt hat.'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Zuerst, danach, endlich',
        objective: 'Contar un hecho en orden, del principio al final.',
        intro: {
          explanation:
            'Para ordenar un relato: zuerst (primero), danach o dann (después) y endlich (por fin, cuando algo esperado llega). Son adverbios: ocupan el primer lugar y el verbo va segundo, antes del sujeto: Zuerst habe ich…, Danach bin ich…, Endlich hat… En español decimos «después yo fui»; en alemán, «después fui yo»: Danach bin ich gegangen.',
          examples: [
            {
              target: 'Zuerst habe ich meinen Schlüssel vergessen.',
              base: 'Primero olvidé mi llave.',
            },
            {
              target: 'Danach bin ich zur Polizei gegangen.',
              base: 'Después fui a la policía.',
            },
          ],
        },
        takeaways: [
          'Ordenas un relato con zuerst, danach, dann y endlich.',
          'Después de esos adverbios pones el verbo en segundo lugar.',
        ],
        exercises: [
          question(
            'de.ex.rm0gfokbpwx2eb',
            TAG,
            '¿Qué le pasó primero a Lukas?',
            'Olvidó su llave.',
            ['Perdió su billetera.', 'Tuvo un accidente.', 'Fue a la policía.'],
            ['de-zuerst', 'de-vergessen'],
            'Escribe «Zuerst habe ich meinen Schlüssel vergessen».',
          ),
          question(
            'de.ex.nlotabide6cric',
            TAG,
            '¿Cómo termina la historia?',
            'Una mujer encontró su billetera.',
            [
              'La policía encontró su billetera.',
              'No encuentra su billetera.',
              'Lukas encontró su llave en el tren.',
            ],
            ['de-endlich', 'de-gefunden'],
            'Escribe «Am Abend ist eine Frau gekommen: Sie hat meine Geldbörse gefunden!» y «Endlich!».',
          ),
          ex.matchPairs(
            [
              ['zuerst', 'primero'],
              ['danach', 'después'],
              ['endlich', 'por fin'],
              ['zum Glück', 'por suerte'],
            ],
            ['de-zuerst', 'de-danach', 'de-endlich', 'de-zum-gluck'],
            { id: 'de.ex.5824j2n7ogicte' },
          ),
          ex.translationChoice(
            'endlich',
            'por fin',
            ['primero', 'de repente', 'nunca'],
            ['de-endlich'],
            { id: 'de.ex.6ijeo7aio4m0qj' },
          ),
          ex.fillBlank(
            'Zuerst habe ich gefrühstückt. ___ bin ich zur Arbeit gegangen.',
            'Primero desayuné. Después fui al trabajo.',
            'Danach',
            ['Zuerst', 'Weil', 'Dass'],
            ['de-danach', 'de-zuerst'],
            { id: 'de.ex.tuevriqbj24ejk', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Danach ___ ich zur Polizei gegangen.',
            'Después fui a la policía.',
            'bin',
            ['habe', 'ist', 'hat'],
            ['de-danach', 'de-polizei'],
            {
              id: 'de.ex.f2n4xuagr8efc6',
              explanation:
                'Gehen arma el Perfekt con sein, y después de danach el verbo va en segundo lugar: Danach bin ich…',
            },
          ),
          ex.listenChoice(
            'Endlich habe ich meine Geldbörse gefunden!',
            [
              'Leider habe ich meine Geldbörse verloren!',
              'Endlich habe ich meinen Schlüssel gefunden!',
              'Zuerst habe ich meine Geldbörse gefunden!',
            ],
            ['de-endlich', 'de-gefunden'],
            { id: 'de.ex.2uv4dylnysl6ab' },
          ),
          ex.orderWords(
            'Zuerst hatte ich Angst',
            'Primero tuve miedo.',
            ['de-zuerst', 'de-angst'],
            { id: 'de.ex.mv68wsvnu8489j' },
          ),
          ex.translateWrite(
            'Primero perdí mi llave. Después fui a la policía.',
            'Zuerst habe ich meinen Schlüssel verloren. Danach bin ich zur Polizei gegangen.',
            ['de-zuerst', 'de-danach', 'de-polizei'],
            {
              id: 'de.ex.1a668krdevo58d',
              acceptedAnswers: [
                'Zuerst habe ich meinen Schlüssel verloren. Dann bin ich zur Polizei gegangen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was ist passiert?',
            '¿Qué pasó? (Cuenta que perdiste tu billetera y que, por suerte, una mujer la encontró.)',
            'Ich habe meine Geldbörse verloren. Zum Glück hat eine Frau die Geldbörse gefunden.',
            [
              'Ich habe meine Geldbörse verloren, aber zum Glück hat eine Frau die Geldbörse gefunden.',
              'Ich habe meine Geldbörse verloren. Zum Glück hat eine Frau sie gefunden.',
              'Ich habe meine Geldbörse verloren, aber zum Glück hat eine Frau sie gefunden.',
            ],
            ['de-verloren', 'de-zum-gluck', 'de-gefunden'],
            { id: 'de.ex.s0oebgrxio97dw' },
          ),
        ],
      },
    ],
  },
};
