import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U8 «Un día normal» (docs/DE_A1_A2.md): contar la rutina con el presente regular
 * (ich arbeite, du arbeitest, er arbeitet), los verbos separables (aufstehen → ich stehe auf;
 * einkaufen, fernsehen), el verbo en segundo lugar (Morgens stehe ich auf), los momentos del día
 * (morgens, mittags, abends) y la frecuencia (immer, oft, nie). Contraste: nie va solo («no… nunca»
 * es sólo nie); zu Hause (en casa) frente a nach Hause (a casa). Cultura: Feierabend, el final de
 * la jornada de trabajo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ARBEIT = dialogue(
  'de.stim.a1-u8-arbeit',
  'Jonas se encuentra con Anna por la mañana.',
  [
    ['Jonas', 'Hallo, Anna! Gehst du zur Arbeit?'],
    ['Anna', 'Nein, ich arbeite zu Hause.'],
    ['Jonas', 'Zu Hause? Und lernst du auch Deutsch?'],
    ['Anna', 'Ja! Morgens arbeite ich, dann lerne ich Deutsch.'],
  ],
  DE_A1_RATE,
);

const OFT = dialogue(
  'de.stim.a1-u8-oft',
  'Lena le pregunta a Max por sus costumbres.',
  [
    ['Lena', 'Max, kochst du oft?'],
    ['Max', 'Nein, ich koche nie. Aber ich kaufe immer ein.'],
    ['Lena', 'Und abends?'],
    ['Max', 'Abends sehe ich oft fern. Dann schlafe ich.'],
  ],
  DE_A1_RATE,
);

const TAG = reading(
  'de.stim.a1-u8-tag',
  'description',
  'Lukas cuenta cómo es un día normal para él.',
  [
    'Morgens stehe ich auf und frühstücke.',
    'Dann gehe ich zur Arbeit.',
    'Mittags esse ich nie zu Hause.',
    'Abends koche ich oft.',
    'Dann sehe ich fern und schlafe.',
  ],
  { title: 'Mein Tag', from: 'Lukas' },
);

export const DE_A1_U08: DeUnitDef = {
  names: ['Anna', 'Jonas', 'Lena', 'Max', 'Lukas'],
  support: ['stehe', 'sehe', 'sieht', 'fern', 'kaufe', 'zur', 'nach', 'mache'],
  unit: {
    position: 8,
    title: 'Un día normal',
    titleEn: 'Mein Tag',
    description:
      'La rutina: aufstehen, arbeiten, kochen, schlafen. Verbos separables, el verbo en segundo lugar, immer, oft y nie.',
    emoji: '⏰',
    objective:
      'Puedes contar qué haces en un día normal, en qué momento del día y con qué frecuencia.',
    grammar: {
      title: 'Verbos separables · el verbo en segundo lugar',
      explanation:
        'Los verbos regulares cambian la terminación: ich lerne, du lernst, er lernt, wir lernen (arbeiten agrega una e: du arbeitest, er arbeitet). Algunos verbos se separan: aufstehen → ich stehe auf; einkaufen → ich kaufe ein; fernsehen → ich sehe fern (du siehst, er sieht). La parte corta (auf, ein, fern) va al final. Y la regla de oro: el verbo va siempre en segundo lugar. Si empiezas con morgens o dann, el sujeto pasa detrás del verbo: Morgens stehe ich auf.',
      examples: [
        { target: 'Ich stehe auf.', base: 'Me levanto.' },
        { target: 'Morgens stehe ich auf.', base: 'Por la mañana me levanto.' },
        { target: 'Abends sehe ich fern.', base: 'Por la noche veo televisión.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U8). Sin revisión nativa: revisar «Morgens stehe ich auf und dann frühstücke ich» frente a «… und frühstücke dann», «Mittags esse ich nie zu Hause» y si gehen (ir a pie) para «ir al trabajo» no confunde: fahren llega en U17. einkaufen se traduce «hacer las compras»; lernen, «aprender» (acepta estudiar).',
    },
    words: [
      w(
        'de-aufstehen',
        'aufstehen',
        'levantarse',
        'Morgens stehe ich auf.',
        'Por la mañana me levanto.',
        ['verbs', 'routine'],
      ),
      w(
        'de-fruhstucken',
        'frühstücken',
        'desayunar',
        'Ich frühstücke zu Hause.',
        'Desayuno en casa.',
        ['verbs', 'routine'],
      ),
      w('de-arbeiten', 'arbeiten', 'trabajar', 'Anna arbeitet zu Hause.', 'Anna trabaja en casa.', [
        'verbs',
        'routine',
      ]),
      w('de-lernen', 'lernen', 'aprender', 'Ich lerne Deutsch.', 'Aprendo alemán.', ['verbs'], {
        acceptedTranslations: ['estudiar'],
      }),
      w('de-kochen', 'kochen', 'cocinar', 'Abends koche ich.', 'Por la noche cocino.', ['verbs'], {
        emoji: '🍳',
      }),
      w(
        'de-schlafen',
        'schlafen',
        'dormir',
        'Max schläft immer gut.',
        'Max siempre duerme bien.',
        ['verbs', 'routine'],
        { emoji: '😴' },
      ),
      w(
        'de-fernsehen',
        'fernsehen',
        'ver televisión',
        'Abends sehe ich fern.',
        'Por la noche veo televisión.',
        ['verbs', 'routine'],
        { emoji: '📺', acceptedTranslations: ['ver la tele', 'ver tele', 'ver la televisión'] },
      ),
      w(
        'de-einkaufen',
        'einkaufen',
        'hacer las compras',
        'Mittags kaufe ich ein.',
        'Al mediodía hago las compras.',
        ['verbs', 'routine'],
        { emoji: '🛒', acceptedTranslations: ['ir de compras', 'hacer la compra'] },
      ),
      w(
        'de-morgens',
        'morgens',
        'por la mañana',
        'Morgens trinke ich Kaffee.',
        'Por la mañana tomo café.',
        ['time'],
        { acceptedTranslations: ['en la mañana', 'a la mañana'] },
      ),
      w('de-mittags', 'mittags', 'al mediodía', 'Mittags esse ich Brot.', 'Al mediodía como pan.', [
        'time',
      ]),
      w(
        'de-abends',
        'abends',
        'por la noche',
        'Abends bin ich zu Hause.',
        'Por la noche estoy en casa.',
        ['time'],
        { acceptedTranslations: ['en la noche', 'a la noche'] },
      ),
      w(
        'de-dann',
        'dann',
        'luego',
        'Dann gehe ich zur Arbeit.',
        'Luego voy al trabajo.',
        ['time'],
        { acceptedTranslations: ['después', 'entonces'] },
      ),
      w('de-immer', 'immer', 'siempre', 'Ich frühstücke immer.', 'Siempre desayuno.', [
        'frequency',
      ]),
      w('de-oft', 'oft', 'a menudo', 'Ich koche oft.', 'Cocino a menudo.', ['frequency'], {
        acceptedTranslations: ['seguido', 'muchas veces', 'con frecuencia'],
      }),
      w('de-nie', 'nie', 'nunca', 'Ich trinke nie Milch.', 'Nunca tomo leche.', ['frequency']),
      w('de-zu-hause', 'zu Hause', 'en casa', 'Ich bin zu Hause.', 'Estoy en casa.', [
        'places',
        'routine',
      ]),
      w(
        'de-arbeit',
        'die Arbeit',
        'el trabajo',
        'Ich gehe zur Arbeit.',
        'Voy al trabajo.',
        ['routine'],
        { emoji: '💼' },
      ),
      w('de-gehen', 'gehen', 'ir', 'Wir gehen nach Hause.', 'Vamos a casa.', ['verbs'], {
        emoji: '🚶',
        acceptedTranslations: ['ir a pie'],
      }),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Morgens stehe ich auf',
        objective: 'Contar cómo empieza tu día.',
        intro: {
          explanation:
            'Aufstehen (levantarse) es un verbo separable: en la frase, auf se separa y va al final: ich stehe auf. Frühstücken (desayunar) es un verbo normal: ich frühstücke. En alemán el verbo va siempre en segundo lugar: si empiezas con morgens (por la mañana) o dann (luego), el sujeto va después del verbo: Morgens stehe ich auf. Dann frühstücke ich.',
          examples: [
            { target: 'Ich stehe auf.', base: 'Me levanto.' },
            { target: 'Morgens frühstücke ich.', base: 'Por la mañana desayuno.' },
          ],
        },
        takeaways: [
          'Separas aufstehen: ich stehe auf, du stehst auf.',
          'Con morgens o dann al principio, el verbo va segundo: Dann frühstücke ich.',
        ],
        exercises: [
          ex.translationChoice(
            'aufstehen',
            'levantarse',
            ['desayunar', 'dormir', 'trabajar'],
            ['de-aufstehen'],
            { id: 'de.ex.ax3hrbcaar9jzz' },
          ),
          ex.translationChoice(
            'morgens',
            'por la mañana',
            ['por la noche', 'al mediodía', 'luego'],
            ['de-morgens'],
            {
              id: 'de.ex.dwxrr4zpapgeqd',
              explanation: 'Morgens viene de der Morgen (la mañana), como en guten Morgen.',
            },
          ),
          ex.matchPairs(
            [
              ['aufstehen', 'levantarse'],
              ['frühstücken', 'desayunar'],
              ['morgens', 'por la mañana'],
              ['dann', 'luego'],
            ],
            ['de-aufstehen', 'de-fruhstucken', 'de-morgens', 'de-dann'],
            { id: 'de.ex.97v26k3eumqa5x' },
          ),
          ex.listenChoice(
            'Ich stehe auf.',
            ['Ich frühstücke.', 'Du stehst auf.', 'Er steht auf.'],
            ['de-aufstehen'],
            { id: 'de.ex.tsrkzh71l72ut6' },
          ),
          ex.fillBlank('Ich stehe ___.', 'Me levanto.', 'auf', ['aus', 'in'], ['de-aufstehen'], {
            id: 'de.ex.asnrpy5eszs4ie',
            explanation: 'Aufstehen se separa: ich stehe auf. Auf va al final de la frase.',
          }),
          ex.fillBlank(
            'Morgens ___ ich.',
            'Por la mañana desayuno.',
            'frühstücke',
            ['frühstückst', 'frühstückt'],
            ['de-fruhstucken', 'de-morgens'],
            {
              id: 'de.ex.nuh21n9obvca0v',
              explanation:
                'El verbo va segundo y concuerda con ich, aunque ich venga después: Morgens frühstücke ich.',
            },
          ),
          ex.orderWords(
            'Morgens stehe ich auf.',
            'Por la mañana me levanto.',
            ['de-aufstehen', 'de-morgens'],
            { id: 'de.ex.lp83asvuqoout6', acceptedAnswers: ['Ich stehe morgens auf.'] },
          ),
          ex.listenChoice(
            'Dann frühstücke ich.',
            ['Dann stehe ich auf.', 'Morgens frühstücke ich.', 'Dann frühstückst du.'],
            ['de-dann', 'de-fruhstucken'],
            { id: 'de.ex.63w27hojyud4nx' },
          ),
          ex.translateWrite(
            'Por la mañana me levanto y luego desayuno.',
            'Morgens stehe ich auf und dann frühstücke ich.',
            ['de-morgens', 'de-aufstehen', 'de-dann', 'de-fruhstucken'],
            {
              id: 'de.ex.am6g9trjmyzgyz',
              acceptedAnswers: [
                'Morgens stehe ich auf, dann frühstücke ich.',
                'Morgens stehe ich auf und frühstücke dann.',
                'Ich stehe morgens auf und dann frühstücke ich.',
                'Ich stehe morgens auf und frühstücke dann.',
              ],
            },
          ),
          ex.shortAnswer(
            'Frühstückst du morgens?',
            '¿Desayunas por la mañana? (Responde que sí.)',
            'Ja, ich frühstücke morgens.',
            ['Ja, morgens frühstücke ich.', 'Ja, ich frühstücke morgens'],
            ['de-fruhstucken', 'de-morgens'],
            { id: 'de.ex.jud5zwu2wpp4ms' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ich arbeite und lerne',
        objective: 'Decir dónde trabajas y qué estudias.',
        intro: {
          explanation:
            'Arbeiten (trabajar) agrega una e para poder pronunciarse: ich arbeite, du arbeitest, er arbeitet. Lernen es aprender o estudiar: ich lerne Deutsch. Gehen es ir (caminando): ich gehe zur Arbeit (al trabajo). Ojo con la casa: zu Hause es «en casa» (dónde estás) y nach Hause, «a casa» (adónde vas).',
          examples: [
            { target: 'Ich gehe zur Arbeit.', base: 'Voy al trabajo.' },
            { target: 'Anna arbeitet zu Hause.', base: 'Anna trabaja en casa.' },
          ],
        },
        takeaways: [
          'Conjugas arbeiten y lernen: du arbeitest, er lernt.',
          'Distingues zu Hause (en casa) de nach Hause (a casa).',
        ],
        exercises: [
          ex.translationChoice(
            'arbeiten',
            'trabajar',
            ['aprender', 'ir', 'cocinar'],
            ['de-arbeiten'],
            { id: 'de.ex.6m3gx5p09e9pxt' },
          ),
          ex.translationChoice(
            'zu Hause',
            'en casa',
            ['a casa', 'el trabajo', 'la casa'],
            ['de-zu-hause'],
            {
              id: 'de.ex.wxxvhv85yas3ie',
              explanation: 'Zu Hause es «en casa» (dónde estás); «a casa» se dice nach Hause.',
            },
          ),
          ex.matchPairs(
            [
              ['lernen', 'aprender'],
              ['die Arbeit', 'el trabajo'],
              ['gehen', 'ir'],
              ['arbeiten', 'trabajar'],
            ],
            ['de-lernen', 'de-arbeit', 'de-gehen', 'de-arbeiten'],
            { id: 'de.ex.g9e3ohimg95cs0' },
          ),
          ex.listenChoice(
            'Ich gehe zur Arbeit.',
            ['Ich gehe nach Hause.', 'Ich bin zu Hause.', 'Du gehst zur Arbeit.'],
            ['de-gehen', 'de-arbeit'],
            { id: 'de.ex.6tovbwxklk3qr8' },
          ),
          ex.fillBlank(
            'Du ___ zu Hause.',
            'Trabajas en casa.',
            'arbeitest',
            ['arbeitst', 'arbeite'],
            ['de-arbeiten', 'de-zu-hause'],
            {
              id: 'de.ex.u5udi0cpxty92o',
              explanation: 'Arbeiten agrega una e antes de -st y -t: du arbeitest, er arbeitet.',
            },
          ),
          ex.fillBlank(
            'Ich ___ Deutsch.',
            'Aprendo alemán.',
            'lerne',
            ['lernst', 'lernt'],
            ['de-lernen'],
            { id: 'de.ex.vxim5u7gn9f4u8' },
          ),
          question(
            'de.ex.gsx4nn8mg5x2lf',
            ARBEIT,
            '¿Dónde trabaja Anna?',
            'En casa.',
            ['En una oficina.', 'No trabaja.', 'No lo dice.'],
            ['de-arbeiten', 'de-zu-hause'],
            'Anna dice «Nein, ich arbeite zu Hause».',
          ),
          question(
            'de.ex.4cioa9j2brhmxo',
            ARBEIT,
            '¿Qué hace Anna después de trabajar?',
            'Estudia alemán.',
            ['Va al trabajo.', 'Cocina.', 'Duerme.'],
            ['de-lernen', 'de-dann'],
            'Dice «Morgens arbeite ich, dann lerne ich Deutsch».',
          ),
          ex.translateWrite('Voy al trabajo.', 'Ich gehe zur Arbeit.', ['de-gehen', 'de-arbeit'], {
            id: 'de.ex.mkwgq7zbvocfcc',
          }),
          ex.shortAnswer(
            'Wo arbeitest du?',
            '¿Dónde trabajas? (Responde que trabajas en casa.)',
            'Ich arbeite zu Hause.',
            ['Zu Hause.', 'Ich arbeite zu Hause'],
            ['de-arbeiten', 'de-zu-hause'],
            { id: 'de.ex.zglwy62gr31oq3' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Abends sehe ich fern',
        objective: 'Contar qué haces al mediodía y por la noche.',
        intro: {
          explanation:
            'Einkaufen (hacer las compras) y fernsehen (ver televisión) también se separan: ich kaufe ein, ich sehe fern. Fernsehen cambia la vocal con du y er: du siehst fern, er sieht fern. Mittags es al mediodía y abends, por la noche. Al terminar la jornada, los alemanes celebran el Feierabend: el momento en que se acaba el trabajo y empieza el tiempo propio.',
          examples: [
            { target: 'Abends sehe ich fern.', base: 'Por la noche veo televisión.' },
            { target: 'Mittags kaufe ich ein.', base: 'Al mediodía hago las compras.' },
          ],
        },
        takeaways: [
          'Separas einkaufen y fernsehen: ich kaufe ein, er sieht fern.',
          'Dices el momento del día con mittags y abends.',
        ],
        exercises: [
          ex.translationChoice(
            'fernsehen',
            'ver televisión',
            ['cocinar', 'hacer las compras', 'dormir'],
            ['de-fernsehen'],
            { id: 'de.ex.0i27qgius7g8iq' },
          ),
          ex.translationChoice(
            'einkaufen',
            'hacer las compras',
            ['cocinar', 'ver televisión', 'trabajar'],
            ['de-einkaufen'],
            { id: 'de.ex.y4sp83dp4elykw' },
          ),
          ex.matchPairs(
            [
              ['kochen', 'cocinar'],
              ['mittags', 'al mediodía'],
              ['abends', 'por la noche'],
              ['einkaufen', 'hacer las compras'],
            ],
            ['de-kochen', 'de-mittags', 'de-abends', 'de-einkaufen'],
            { id: 'de.ex.ppmlrpq1y34v0r' },
          ),
          ex.listenChoice(
            'Abends sehe ich fern.',
            ['Abends koche ich.', 'Mittags sehe ich fern.', 'Abends kaufe ich ein.'],
            ['de-abends', 'de-fernsehen'],
            { id: 'de.ex.od1hs637l1jtjh' },
          ),
          ex.fillBlank(
            'Mittags kaufe ich ___.',
            'Al mediodía hago las compras.',
            'ein',
            ['auf', 'aus'],
            ['de-einkaufen', 'de-mittags'],
            {
              id: 'de.ex.wjgfxr7qy0dwqk',
              explanation: 'Einkaufen se separa: ich kaufe ein. Ein va al final.',
            },
          ),
          ex.fillBlank(
            'Er ___ abends fern.',
            'Él ve televisión por la noche.',
            'sieht',
            ['sehe', 'seht'],
            ['de-fernsehen', 'de-abends'],
            {
              id: 'de.ex.xhpbz09uig8ie8',
              explanation: 'Fernsehen cambia la vocal con er: er sieht fern (ich sehe fern).',
            },
          ),
          ex.orderWords(
            'Ich sehe abends fern.',
            'Veo televisión por la noche.',
            ['de-fernsehen', 'de-abends'],
            { id: 'de.ex.hht498irk7p284', acceptedAnswers: ['Abends sehe ich fern.'] },
          ),
          ex.listenChoice(
            'Mittags koche ich.',
            ['Abends koche ich.', 'Mittags kaufe ich ein.', 'Mittags kochst du.'],
            ['de-kochen', 'de-mittags'],
            { id: 'de.ex.jjtp720tq1ii2c' },
          ),
          ex.translateWrite(
            'Por la noche cocino y luego veo televisión.',
            'Abends koche ich und dann sehe ich fern.',
            ['de-abends', 'de-kochen', 'de-fernsehen'],
            {
              id: 'de.ex.j05katpuu6pfen',
              acceptedAnswers: [
                'Abends koche ich, dann sehe ich fern.',
                'Abends koche ich und sehe dann fern.',
                'Ich koche abends und dann sehe ich fern.',
                'Ich koche abends und sehe dann fern.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was machst du mittags?',
            '¿Qué haces al mediodía? (Responde que al mediodía haces las compras.)',
            'Mittags kaufe ich ein.',
            ['Ich kaufe mittags ein.', 'Mittags kaufe ich ein'],
            ['de-einkaufen', 'de-mittags'],
            { id: 'de.ex.r9fjlps3hxk75d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Immer, oft, nie',
        objective: 'Decir con qué frecuencia haces algo.',
        intro: {
          explanation:
            'Immer es siempre, oft es a menudo y nie es nunca. Van después del verbo: ich koche oft. Ojo: nie va solo. En español decimos «no cocino nunca», pero en alemán no se agrega nicht: ich koche nie. Schlafen (dormir) cambia la vocal con du y er: du schläfst, er schläft.',
          examples: [
            { target: 'Ich koche nie.', base: 'No cocino nunca.' },
            { target: 'Max schläft immer gut.', base: 'Max siempre duerme bien.' },
          ],
        },
        takeaways: [
          'Dices la frecuencia con immer, oft o nie, después del verbo.',
          'Usas nie sin nicht: ich koche nie.',
        ],
        exercises: [
          ex.translationChoice('nie', 'nunca', ['siempre', 'a menudo', 'luego'], ['de-nie'], {
            id: 'de.ex.vg3sq02zkowvfl',
          }),
          ex.translationChoice(
            'oft',
            'a menudo',
            ['nunca', 'siempre', 'por la noche'],
            ['de-oft'],
            { id: 'de.ex.5t8i1encaf7vzw' },
          ),
          ex.matchPairs(
            [
              ['immer', 'siempre'],
              ['oft', 'a menudo'],
              ['nie', 'nunca'],
              ['schlafen', 'dormir'],
            ],
            ['de-immer', 'de-oft', 'de-nie', 'de-schlafen'],
            { id: 'de.ex.iz4bx30npfbvn3' },
          ),
          ex.listenChoice(
            'Ich koche nie.',
            ['Ich koche oft.', 'Ich koche immer.', 'Du kochst nie.'],
            ['de-nie', 'de-kochen'],
            { id: 'de.ex.e6mq0k5o51fxx8' },
          ),
          ex.fillBlank(
            'Er ___ immer gut.',
            'Él siempre duerme bien.',
            'schläft',
            ['schlafe', 'schlafst'],
            ['de-schlafen', 'de-immer'],
            {
              id: 'de.ex.y82gnqe1z0y83s',
              explanation: 'Schlafen cambia la vocal con du y er: du schläfst, er schläft.',
            },
          ),
          ex.fillBlank(
            'Ich trinke ___ Kaffee.',
            'Nunca tomo café.',
            'nie',
            ['oft', 'immer'],
            ['de-nie'],
            {
              id: 'de.ex.y4gji12k40or75',
              skill: 'vocabulary',
              explanation: 'Nunca = nie, sin nicht: ich trinke nie Kaffee.',
            },
          ),
          question(
            'de.ex.xzaaxvy7yph4r1',
            OFT,
            '¿Max cocina?',
            'No, nunca.',
            ['Sí, siempre.', 'Sí, a menudo.', 'Sólo por la noche.'],
            ['de-nie', 'de-kochen'],
            'Max dice «Nein, ich koche nie».',
          ),
          question(
            'de.ex.ypfeb5jo4fsmfl',
            OFT,
            '¿Qué hace Max a menudo por la noche?',
            'Ve televisión.',
            ['Cocina.', 'Hace las compras.', 'Trabaja.'],
            ['de-oft', 'de-fernsehen', 'de-abends'],
            'Max dice «Abends sehe ich oft fern».',
          ),
          ex.translateWrite(
            'Siempre desayuno en casa.',
            'Ich frühstücke immer zu Hause.',
            ['de-immer', 'de-fruhstucken', 'de-zu-hause'],
            { id: 'de.ex.fpu38vyjs03uoz' },
          ),
          ex.shortAnswer(
            'Kochst du oft?',
            '¿Cocinas a menudo? (Responde que no, que nunca cocinas.)',
            'Nein, ich koche nie.',
            ['Nein. Ich koche nie.', 'Nein, nie.', 'Nein, ich koche nie'],
            ['de-nie', 'de-kochen', 'de-oft'],
            { id: 'de.ex.ytcjd6qvw9l84g' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Mein Tag',
        objective: 'Contar un día completo, de la mañana a la noche.',
        intro: {
          explanation:
            'Para contar tu día, ordena con morgens, mittags, abends y dann, y recuerda que el verbo va segundo: Morgens stehe ich auf. Dann gehe ich zur Arbeit. Abends bin ich zu Hause. Si vas a casa, nach Hause; si ya estás, zu Hause.',
          examples: [
            { target: 'Dann gehe ich zur Arbeit.', base: 'Luego voy al trabajo.' },
            { target: 'Abends bin ich zu Hause.', base: 'Por la noche estoy en casa.' },
          ],
        },
        takeaways: [
          'Cuentas tu día con morgens, mittags, abends y dann.',
          'Mantienes el verbo en segundo lugar en cada frase.',
        ],
        exercises: [
          question(
            'de.ex.1dln0e58bk8eb5',
            TAG,
            '¿Dónde almuerza Lukas?',
            'Nunca en casa.',
            ['Siempre en casa.', 'A menudo en casa.', 'No lo dice.'],
            ['de-mittags', 'de-nie', 'de-zu-hause'],
            'Lukas escribe «Mittags esse ich nie zu Hause».',
          ),
          question(
            'de.ex.uwwrx4c7esiwzd',
            TAG,
            '¿Qué hace Lukas por la noche?',
            'Cocina, ve televisión y duerme.',
            ['Trabaja y estudia.', 'Hace las compras.', 'Desayuna.'],
            ['de-abends', 'de-kochen', 'de-fernsehen', 'de-schlafen'],
            'Escribe «Abends koche ich oft. Dann sehe ich fern und schlafe».',
          ),
          ex.listenChoice(
            'Dann gehe ich nach Hause.',
            ['Dann gehe ich zur Arbeit.', 'Dann bin ich zu Hause.', 'Dann sehe ich fern.'],
            ['de-gehen', 'de-dann'],
            { id: 'de.ex.gfumwll60th25c' },
          ),
          ex.translationChoice(
            'abends',
            'por la noche',
            ['por la mañana', 'al mediodía', 'siempre'],
            ['de-abends'],
            { id: 'de.ex.77at9zihua0tna' },
          ),
          ex.translationChoice(
            'lernen',
            'aprender',
            ['trabajar', 'dormir', 'cocinar'],
            ['de-lernen'],
            { id: 'de.ex.aajdy4qsstn1pe' },
          ),
          ex.fillBlank(
            'Morgens ___ ich auf.',
            'Por la mañana me levanto.',
            'stehe',
            ['gehe', 'kaufe'],
            ['de-aufstehen'],
            { id: 'de.ex.ej0og1w0g3337t', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Abends bin ich immer zu Hause.',
            'Por la noche siempre estoy en casa.',
            ['de-abends', 'de-immer', 'de-zu-hause'],
            { id: 'de.ex.r6ijqpl152imqb', acceptedAnswers: ['Ich bin abends immer zu Hause.'] },
          ),
          ex.fillBlank(
            'Ich bin ___ Hause.',
            'Estoy en casa.',
            'zu',
            ['nach', 'zur'],
            ['de-zu-hause'],
            {
              id: 'de.ex.j28q0k46h7cm4t',
              explanation: 'Zu Hause = en casa (dónde estás); nach Hause = a casa (adónde vas).',
            },
          ),
          ex.translateWrite(
            'Por la mañana trabajo y por la noche estudio alemán.',
            'Morgens arbeite ich und abends lerne ich Deutsch.',
            ['de-morgens', 'de-arbeiten', 'de-abends', 'de-lernen'],
            {
              id: 'de.ex.k6m1k9j5qhnrb9',
              acceptedAnswers: [
                'Morgens arbeite ich, abends lerne ich Deutsch.',
                'Ich arbeite morgens und lerne abends Deutsch.',
                'Ich arbeite morgens und abends lerne ich Deutsch.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was machst du abends?',
            '¿Qué haces por la noche? (Responde que ves televisión.)',
            'Abends sehe ich fern.',
            ['Ich sehe abends fern.', 'Ich sehe fern.', 'Abends sehe ich fern'],
            ['de-fernsehen', 'de-abends'],
            { id: 'de.ex.ofvlf3x424hqek' },
          ),
        ],
      },
    ],
  },
};
