import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U9 «La hora y los días» (docs/DE_A1_A2.md): preguntar y decir la hora (wie spät ist
 * es? — es ist acht Uhr), um + hora (a las), halb (halb drei = 2:30, la trampa clásica), Viertel
 * nach / vor, die Stunde (duración) frente a Uhr (hora del reloj), los días con am (am Montag = el
 * lunes), heute, morgen (≠ der Morgen, morgens) y das Wochenende. Cultura: puntualidad y el domingo
 * con las tiendas cerradas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const UHRZEIT = dialogue(
  'de.stim.a1-u9-uhrzeit',
  'Max le pregunta la hora a Lena por la mañana.',
  [
    ['Max', 'Lena, wie spät ist es?'],
    ['Lena', 'Es ist acht Uhr.'],
    ['Max', 'Acht Uhr? Ich arbeite um acht! Tschüss!'],
  ],
  DE_A1_RATE,
);

const WOCHE = reading(
  'de.stim.a1-u9-woche',
  'schedule',
  'La agenda de la semana de Anna.',
  [
    'Am Montag arbeite ich bis zwölf Uhr.',
    'Am Dienstag lerne ich um halb sieben Deutsch.',
    'Am Mittwoch kaufe ich ein.',
    'Am Donnerstag kochen Oma und Opa.',
  ],
  { title: 'Meine Woche', from: 'Anna' },
);

const WOCHENENDE = dialogue(
  'de.stim.a1-u9-wochenende',
  'Jonas y Lena hablan el viernes de sus planes.',
  [
    ['Jonas', 'Heute ist Freitag! Was machst du am Wochenende?'],
    ['Lena', 'Am Samstag arbeite ich. Aber am Sonntag schlafe ich!'],
    ['Jonas', 'Und morgen Abend?'],
    ['Lena', 'Morgen Abend bin ich zu Hause.'],
    ['Jonas', 'Gut! Bis morgen!'],
  ],
  DE_A1_RATE,
);

const NACHRICHT = reading(
  'de.stim.a1-u9-nachricht',
  'message',
  'Un mensaje de Max a Lena.',
  [
    'Hallo, Lena!',
    'Heute arbeite ich bis halb acht.',
    'Morgen ist Samstag: Frühstück um zehn Uhr?',
    'Bis morgen!',
  ],
  { from: 'Max', to: 'Lena' },
);

export const DE_A1_U09: DeUnitDef = {
  names: ['Max', 'Lena', 'Anna', 'Jonas'],
  support: ['am', 'vor', 'von'],
  unit: {
    position: 9,
    title: 'La hora y los días',
    titleEn: 'Wie spät ist es?',
    description:
      'Wie spät ist es?, um acht Uhr, halb drei (= 2:30), Viertel nach y vor, los días de la semana con am.',
    emoji: '🕒',
    objective:
      'Puedes preguntar y decir la hora, decir a qué hora y qué día haces algo y hablar de hoy, mañana y el fin de semana.',
    grammar: {
      title: 'Wie spät ist es? · um · halb · am Montag',
      explanation:
        'Wie spät ist es? (¿qué hora es?) — Es ist acht Uhr. Para decir cuándo pasa algo: um + hora (um acht Uhr, a las ocho). La gran trampa: halb mira a la hora siguiente. Halb drei es media hora antes de las tres, o sea las 2:30. Viertel nach drei son las 3:15 y Viertel vor drei, las 2:45. Los días son masculinos y van con am: am Montag (el lunes), am Wochenende. Uhr es la hora del reloj (um drei Uhr); Stunde, la duración (drei Stunden).',
      examples: [
        {
          target: 'Wie spät ist es? — Es ist halb drei.',
          base: '¿Qué hora es? — Son las dos y media.',
        },
        { target: 'Um acht Uhr gehe ich zur Arbeit.', base: 'A las ocho voy al trabajo.' },
        { target: 'Am Montag arbeite ich.', base: 'El lunes trabajo.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U9). Sin revisión nativa: revisar «Ich arbeite um acht!» sin Uhr, «Morgen ist Samstag: Frühstück um zehn Uhr?» como mensaje, «morgen Abend» y si conviene mencionar Sonnabend (norte) y «viertel acht / dreiviertel acht» (este y sur). Se enseña sólo el reloj de 12 horas (los números llegan hasta zwölf y zwanzig).',
    },
    words: [
      w(
        'de-wie-spat-ist-es',
        'wie spät ist es?',
        '¿qué hora es?',
        'Wie spät ist es? — Es ist acht Uhr.',
        '¿Qué hora es? — Son las ocho.',
        ['time', 'questions'],
        { emoji: '🕗' },
      ),
      w(
        'de-um',
        'um',
        'a las',
        'Um sieben Uhr stehe ich auf.',
        'A las siete me levanto.',
        ['time'],
        { acceptedTranslations: ['a la'] },
      ),
      w('de-halb', 'halb', 'media', 'Es ist halb drei.', 'Son las dos y media.', ['time'], {
        acceptedTranslations: ['y media', 'medio'],
      }),
      w(
        'de-viertel',
        'Viertel',
        'cuarto (de hora)',
        'Es ist Viertel nach acht.',
        'Son las ocho y cuarto.',
        ['time'],
        { acceptedTranslations: ['un cuarto'] },
      ),
      w(
        'de-stunde',
        'die Stunde',
        'la hora',
        'Ich arbeite acht Stunden.',
        'Trabajo ocho horas.',
        ['time'],
        { emoji: '⏳', acceptedTranslations: ['una hora'] },
      ),
      w('de-montag', 'Montag', 'lunes', 'Am Montag arbeite ich.', 'El lunes trabajo.', ['days'], {
        acceptedTranslations: ['el lunes'],
      }),
      w(
        'de-dienstag',
        'Dienstag',
        'martes',
        'Am Dienstag lerne ich Deutsch.',
        'El martes estudio alemán.',
        ['days'],
        { acceptedTranslations: ['el martes'] },
      ),
      w(
        'de-mittwoch',
        'Mittwoch',
        'miércoles',
        'Am Mittwoch kaufe ich ein.',
        'El miércoles hago las compras.',
        ['days'],
        { acceptedTranslations: ['el miércoles'] },
      ),
      w(
        'de-donnerstag',
        'Donnerstag',
        'jueves',
        'Am Donnerstag koche ich.',
        'El jueves cocino.',
        ['days'],
        { acceptedTranslations: ['el jueves'] },
      ),
      w('de-freitag', 'Freitag', 'viernes', 'Heute ist Freitag.', 'Hoy es viernes.', ['days'], {
        acceptedTranslations: ['el viernes'],
      }),
      w(
        'de-samstag',
        'Samstag',
        'sábado',
        'Am Samstag schlafe ich.',
        'El sábado duermo.',
        ['days'],
        { acceptedTranslations: ['el sábado'] },
      ),
      w(
        'de-sonntag',
        'Sonntag',
        'domingo',
        'Am Sonntag bin ich zu Hause.',
        'El domingo estoy en casa.',
        ['days'],
        { acceptedTranslations: ['el domingo'] },
      ),
      w('de-heute', 'heute', 'hoy', 'Heute arbeite ich zu Hause.', 'Hoy trabajo en casa.', [
        'time',
      ]),
      w('de-morgen', 'morgen', 'mañana', 'Bis morgen!', '¡Hasta mañana!', ['time']),
      w(
        'de-woche',
        'die Woche',
        'la semana',
        'Die Woche hat sieben Tage.',
        'La semana tiene siete días.',
        ['time'],
        { emoji: '📅' },
      ),
      w(
        'de-wochenende',
        'das Wochenende',
        'el fin de semana',
        'Was machst du am Wochenende?',
        '¿Qué haces el fin de semana?',
        ['time'],
        { emoji: '🎉' },
      ),
      w('de-jetzt', 'jetzt', 'ahora', 'Jetzt gehe ich nach Hause.', 'Ahora voy a casa.', ['time']),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Wie spät ist es?',
        objective: 'Preguntar la hora y decir a qué hora haces algo.',
        intro: {
          explanation:
            'Wie spät ist es? es «¿qué hora es?» (literalmente, «¿qué tan tarde es?»). Se responde es ist + número + Uhr, siempre en singular: es ist acht Uhr. Para decir cuándo pasa algo se usa um: um acht Uhr (a las ocho). Jetzt es ahora. En Alemania la puntualidad importa: si te citan um acht, se espera que llegues a las ocho, no después.',
          examples: [
            {
              target: 'Wie spät ist es? — Es ist acht Uhr.',
              base: '¿Qué hora es? — Son las ocho.',
            },
            { target: 'Um sieben Uhr stehe ich auf.', base: 'A las siete me levanto.' },
          ],
        },
        takeaways: [
          'Preguntas wie spät ist es? y respondes es ist… Uhr.',
          'Dices a qué hora haces algo con um: um acht Uhr.',
        ],
        exercises: [
          ex.translationChoice(
            'wie spät ist es?',
            '¿qué hora es?',
            ['¿cómo estás?', '¿dónde está?', '¿qué es?'],
            ['de-wie-spat-ist-es'],
            { id: 'de.ex.jyokpu97fuhi81' },
          ),
          ex.translationChoice('jetzt', 'ahora', ['luego', 'siempre', 'nunca'], ['de-jetzt'], {
            id: 'de.ex.skardcpn8k4lci',
          }),
          ex.listenChoice(
            'Es ist neun Uhr.',
            ['Es ist zehn Uhr.', 'Es ist fünf Uhr.', 'Um neun Uhr.'],
            ['de-wie-spat-ist-es', 'de-um'],
            { id: 'de.ex.8dvvfmmzugs3i1' },
          ),
          ex.fillBlank(
            'Ich stehe ___ sieben Uhr auf.',
            'Me levanto a las siete.',
            'um',
            ['im', 'zu'],
            ['de-um', 'de-aufstehen'],
            {
              id: 'de.ex.nthpd8uhbt5mw6',
              explanation: '«A las» + hora se dice um: um sieben Uhr.',
            },
          ),
          ex.fillBlank(
            'Es ist zwölf ___.',
            'Son las doce.',
            'Uhr',
            ['Uhren', 'um'],
            ['de-wie-spat-ist-es'],
            {
              id: 'de.ex.om9cqht80cg97t',
              explanation: 'Después del número va Uhr, siempre en singular: zwölf Uhr.',
            },
          ),
          ex.orderWords(
            'Um acht Uhr gehe ich zur Arbeit.',
            'A las ocho voy al trabajo.',
            ['de-um'],
            {
              id: 'de.ex.q8zbkh3nd4nudo',
              acceptedAnswers: ['Ich gehe um acht Uhr zur Arbeit.'],
              explanation: 'Si empiezas con um acht Uhr, el verbo (gehe) va segundo.',
            },
          ),
          question(
            'de.ex.rtcafek1anmm1z',
            UHRZEIT,
            '¿Qué hora es?',
            'Las ocho.',
            ['Las siete.', 'Las nueve.', 'Las doce.'],
            ['de-wie-spat-ist-es'],
            'Lena responde «Es ist acht Uhr».',
          ),
          question(
            'de.ex.53v6fi33phq7v4',
            UHRZEIT,
            '¿Por qué se despide Max tan rápido?',
            'Porque trabaja a las ocho.',
            ['Porque tiene hambre.', 'Porque Lena se va.', 'Porque es domingo.'],
            ['de-um', 'de-arbeiten'],
            'Max dice «Ich arbeite um acht!»: ya es la hora de trabajar.',
          ),
          ex.translateWrite(
            '¿Qué hora es? — Son las diez.',
            'Wie spät ist es? — Es ist zehn Uhr.',
            ['de-wie-spat-ist-es'],
            {
              id: 'de.ex.u9jragw1iidb6q',
              acceptedAnswers: [
                'Wie spät ist es? Es ist zehn Uhr.',
                'Wie spät ist es? — Zehn Uhr.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wie spät ist es?',
            '¿Qué hora es? (Responde que ahora son las tres.)',
            'Es ist jetzt drei Uhr.',
            ['Jetzt ist es drei Uhr.', 'Es ist drei Uhr.', 'Drei Uhr.', 'Es ist jetzt drei.'],
            ['de-jetzt', 'de-wie-spat-ist-es'],
            { id: 'de.ex.s3n8d8krd0yf2y' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Halb drei',
        objective: 'Decir las medias horas, los cuartos y la duración.',
        intro: {
          explanation:
            'Cuidado: halb mira a la hora siguiente. Halb drei es media hora antes de las tres, o sea las 2:30 (no las 3:30). Los cuartos: Viertel nach acht (8:15) y Viertel vor neun (8:45). Los minutos funcionan igual: zehn nach acht (8:10), fünf vor zwölf (11:55). Die Stunde es la hora como duración (zwei Stunden); Uhr, la hora del reloj.',
          examples: [
            { target: 'Es ist halb drei.', base: 'Son las dos y media.' },
            { target: 'Es ist Viertel nach acht.', base: 'Son las ocho y cuarto.' },
          ],
        },
        takeaways: [
          'Dices las medias con halb + la hora siguiente: halb drei = 2:30.',
          'Dices los cuartos con Viertel nach y Viertel vor, y la duración con Stunden.',
        ],
        exercises: [
          ex.translationChoice(
            'halb drei',
            'las dos y media',
            ['las tres y media', 'las tres menos cuarto', 'las dos y cuarto'],
            ['de-halb'],
            {
              id: 'de.ex.ub97d5pfvc2o1b',
              explanation: 'Halb drei es media hora antes de las tres: las 2:30.',
            },
          ),
          ex.translationChoice(
            'Viertel nach acht',
            'las ocho y cuarto',
            ['las ocho menos cuarto', 'las ocho y media', 'las siete y media'],
            ['de-viertel'],
            { id: 'de.ex.i8zb2wtti1qwyi' },
          ),
          ex.matchPairs(
            [
              ['halb vier', 'las tres y media'],
              ['Viertel vor vier', 'las cuatro menos cuarto'],
              ['Viertel nach vier', 'las cuatro y cuarto'],
              ['die Stunde', 'la hora (duración)'],
            ],
            ['de-halb', 'de-viertel', 'de-stunde'],
            { id: 'de.ex.zo3ke0umf1oh3e' },
          ),
          ex.listenChoice(
            'Es ist halb sieben.',
            ['Es ist halb acht.', 'Es ist Viertel nach sieben.', 'Es ist sieben Uhr.'],
            ['de-halb'],
            { id: 'de.ex.vyhnz0p6npbgsp' },
          ),
          ex.fillBlank(
            'Es ist ___ zehn.',
            'Son las nueve y media.',
            'halb',
            ['Viertel', 'um'],
            ['de-halb'],
            {
              id: 'de.ex.i2y597b81xtgdv',
              explanation: 'Las 9:30 son halb zehn: media hora antes de las diez.',
            },
          ),
          ex.fillBlank(
            'Es ist Viertel ___ zwölf.',
            'Son las doce menos cuarto.',
            'vor',
            ['nach', 'um'],
            ['de-viertel'],
            {
              id: 'de.ex.ycu5auwz67a9ed',
              explanation: 'Menos cuarto = Viertel vor; y cuarto = Viertel nach.',
            },
          ),
          ex.translationChoice(
            'die Stunde',
            'la hora',
            ['la semana', 'el día', 'ahora'],
            ['de-stunde'],
            {
              id: 'de.ex.7oab3fv03ogrql',
              explanation:
                'Stunde es la hora como duración (zwei Stunden). La hora del reloj se dice con Uhr: um zwei Uhr.',
            },
          ),
          ex.listenChoice(
            'Ich arbeite acht Stunden.',
            ['Ich arbeite um acht Uhr.', 'Ich arbeite zwei Stunden.', 'Ich schlafe acht Stunden.'],
            ['de-stunde', 'de-arbeiten'],
            { id: 'de.ex.8yh2kv965tt5w9' },
          ),
          ex.translateWrite('Son las dos y media.', 'Es ist halb drei.', ['de-halb'], {
            id: 'de.ex.0nl1j849eos93c',
          }),
          ex.shortAnswer(
            'Wie spät ist es?',
            '¿Qué hora es? (Responde que son las cinco y cuarto.)',
            'Es ist Viertel nach fünf.',
            ['Viertel nach fünf.', 'Es ist Viertel nach fünf'],
            ['de-viertel'],
            { id: 'de.ex.ib72f55f7nor0n' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Am Montag',
        objective: 'Nombrar los días de lunes a jueves y decir qué haces cada día.',
        intro: {
          explanation:
            'Los días son masculinos (der Montag) y, como todo sustantivo, van con mayúscula. Donde el español dice «el lunes», el alemán dice am Montag: con días, am; con horas, um. Mittwoch significa «mitad de la semana». Die Woche es la semana.',
          examples: [
            { target: 'Am Montag arbeite ich.', base: 'El lunes trabajo.' },
            { target: 'Die Woche hat sieben Tage.', base: 'La semana tiene siete días.' },
          ],
        },
        takeaways: [
          'Nombras Montag, Dienstag, Mittwoch y Donnerstag con mayúscula.',
          'Dices qué día haces algo con am: am Montag.',
        ],
        exercises: [
          ex.translationChoice(
            'Montag',
            'lunes',
            ['martes', 'miércoles', 'jueves'],
            ['de-montag'],
            { id: 'de.ex.9eq55yjt2cc9vh' },
          ),
          ex.translationChoice(
            'Mittwoch',
            'miércoles',
            ['lunes', 'martes', 'jueves'],
            ['de-mittwoch'],
            {
              id: 'de.ex.gvpw1sdc2s7wv3',
              explanation: 'Mittwoch = Mitte (mitad) + Woche (semana): el día del medio.',
            },
          ),
          ex.matchPairs(
            [
              ['Montag', 'lunes'],
              ['Dienstag', 'martes'],
              ['Mittwoch', 'miércoles'],
              ['Donnerstag', 'jueves'],
            ],
            ['de-montag', 'de-dienstag', 'de-mittwoch', 'de-donnerstag'],
            { id: 'de.ex.ab9iuzl8ricteb' },
          ),
          ex.listenChoice(
            'Am Dienstag lerne ich Deutsch.',
            [
              'Am Donnerstag lerne ich Deutsch.',
              'Am Dienstag arbeite ich.',
              'Am Mittwoch lerne ich Deutsch.',
            ],
            ['de-dienstag'],
            { id: 'de.ex.335mil35wjwv1b' },
          ),
          ex.fillBlank(
            '___ Montag arbeite ich.',
            'El lunes trabajo.',
            'Am',
            ['Um', 'Im'],
            ['de-montag'],
            {
              id: 'de.ex.jne7kl9pfkemfc',
              explanation: 'Con los días se usa am (am Montag); con las horas, um (um acht Uhr).',
            },
          ),
          ex.fillBlank(
            'Die ___ hat sieben Tage.',
            'La semana tiene siete días.',
            'Woche',
            ['Stunde', 'Uhr'],
            ['de-woche'],
            { id: 'de.ex.2j5lm4uuv53dci', skill: 'vocabulary' },
          ),
          question(
            'de.ex.and8k9zx67whtq',
            WOCHE,
            '¿Cuándo estudia alemán Anna?',
            'El martes a las seis y media.',
            [
              'El martes a las siete y media.',
              'El lunes a las doce.',
              'El miércoles a las seis y media.',
            ],
            ['de-dienstag', 'de-halb'],
            'Dice «Am Dienstag lerne ich um halb sieben Deutsch»: halb sieben son las 6:30.',
          ),
          question(
            'de.ex.ku28tvak0krgaa',
            WOCHE,
            '¿Qué pasa el jueves?',
            'Cocinan los abuelos.',
            ['Anna hace las compras.', 'Anna trabaja hasta las doce.', 'Anna estudia alemán.'],
            ['de-donnerstag'],
            'Dice «Am Donnerstag kochen Oma und Opa».',
          ),
          ex.translateWrite('El jueves cocino.', 'Am Donnerstag koche ich.', ['de-donnerstag'], {
            id: 'de.ex.3myczlqs5pb9hv',
            acceptedAnswers: ['Ich koche am Donnerstag.'],
          }),
          ex.shortAnswer(
            'Arbeitest du am Montag?',
            '¿Trabajas el lunes? (Responde que sí, que trabajas el lunes y el martes.)',
            'Ja, ich arbeite am Montag und am Dienstag.',
            [
              'Ja, am Montag und am Dienstag.',
              'Ja, ich arbeite am Montag und Dienstag.',
              'Ja, am Montag und Dienstag.',
            ],
            ['de-montag', 'de-dienstag'],
            { id: 'de.ex.gth1nn2mg33laj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Das Wochenende',
        objective: 'Hablar de hoy, mañana y el fin de semana.',
        intro: {
          explanation:
            'Das Wochenende (el fin de semana) son Samstag y Sonntag: am Wochenende. Heute es hoy y morgen, mañana (el día siguiente), con minúscula: no lo confundas con der Morgen (la mañana) ni con morgens (por la mañana). Bis morgen! es ¡hasta mañana! Dato cultural: en Alemania casi todas las tiendas cierran el domingo, así que las compras se hacen el sábado.',
          examples: [
            { target: 'Heute ist Freitag.', base: 'Hoy es viernes.' },
            { target: 'Bis morgen!', base: '¡Hasta mañana!' },
          ],
        },
        takeaways: [
          'Nombras Freitag, Samstag y Sonntag y dices am Wochenende.',
          'Distingues heute (hoy) y morgen (mañana) de morgens (por la mañana).',
        ],
        exercises: [
          ex.translationChoice(
            'das Wochenende',
            'el fin de semana',
            ['la semana', 'el domingo', 'hoy'],
            ['de-wochenende'],
            { id: 'de.ex.fwt6q0z3xmd58f' },
          ),
          ex.translationChoice(
            'morgen',
            'mañana',
            ['hoy', 'ahora', 'por la mañana'],
            ['de-morgen', 'de-heute'],
            {
              id: 'de.ex.ieq7vzfmc5v5vt',
              explanation:
                'Morgen (con minúscula) es el día siguiente. «Por la mañana» se dice morgens.',
            },
          ),
          ex.matchPairs(
            [
              ['Freitag', 'viernes'],
              ['Samstag', 'sábado'],
              ['Sonntag', 'domingo'],
              ['heute', 'hoy'],
            ],
            ['de-freitag', 'de-samstag', 'de-sonntag', 'de-heute'],
            { id: 'de.ex.iohwwqjwj9jglk' },
          ),
          ex.listenChoice(
            'Heute ist Samstag.',
            ['Heute ist Sonntag.', 'Morgen ist Samstag.', 'Heute ist Freitag.'],
            ['de-heute', 'de-samstag'],
            { id: 'de.ex.lomw38tloabqyx' },
          ),
          ex.fillBlank(
            'Heute ist Freitag. ___ ist Samstag.',
            'Hoy es viernes. Mañana es sábado.',
            'Morgen',
            ['Heute', 'Jetzt'],
            ['de-morgen', 'de-freitag', 'de-samstag'],
            { id: 'de.ex.wr96siaon7da0m', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Am ___ kaufe ich ein.',
            'El sábado hago las compras.',
            'Samstag',
            ['Sonntag', 'Freitag'],
            ['de-samstag', 'de-einkaufen'],
            {
              id: 'de.ex.zliiol56rmyi8h',
              skill: 'vocabulary',
              explanation: 'Samstag es sábado. En Alemania, el domingo casi todo está cerrado.',
            },
          ),
          question(
            'de.ex.htc24dccc3xboj',
            WOCHENENDE,
            '¿Qué hace Lena el domingo?',
            'Duerme.',
            ['Trabaja.', 'Hace las compras.', 'Cocina.'],
            ['de-sonntag', 'de-wochenende'],
            'Lena dice «Aber am Sonntag schlafe ich!».',
          ),
          question(
            'de.ex.vxnnb3yry0ao83',
            WOCHENENDE,
            '¿Dónde va a estar Lena mañana por la noche?',
            'En casa.',
            ['En el trabajo.', 'No lo sabe.', 'En casa de Jonas.'],
            ['de-morgen'],
            'Dice «Morgen Abend bin ich zu Hause».',
          ),
          ex.translateWrite('¡Hasta mañana!', 'Bis morgen!', ['de-morgen'], {
            id: 'de.ex.mkr0xrev5a30tq',
            acceptedAnswers: ['Bis morgen.'],
          }),
          ex.shortAnswer(
            'Was machst du am Wochenende?',
            '¿Qué haces el fin de semana? (Responde que el sábado haces las compras y el domingo cocinas.)',
            'Am Samstag kaufe ich ein und am Sonntag koche ich.',
            [
              'Am Samstag kaufe ich ein, am Sonntag koche ich.',
              'Ich kaufe am Samstag ein und koche am Sonntag.',
              'Am Samstag kaufe ich ein und am Sonntag koche ich',
            ],
            ['de-samstag', 'de-sonntag', 'de-wochenende'],
            { id: 'de.ex.mlnqe2sioblwxx' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Bis morgen!',
        objective: 'Combinar días y horas para hacer planes.',
        intro: {
          explanation:
            'Ahora puedes combinar todo: el día con am y la hora con um: am Sonntag um zehn Uhr. Para un rango se usa von… bis…: von Montag bis Freitag (de lunes a viernes). Y bis sola marca el final: ich arbeite bis halb acht (hasta las siete y media).',
          examples: [
            { target: 'Am Sonntag um zehn Uhr.', base: 'El domingo a las diez.' },
            { target: 'Ich arbeite bis halb acht.', base: 'Trabajo hasta las siete y media.' },
          ],
        },
        takeaways: [
          'Combinas am + día y um + hora.',
          'Dices hasta cuándo con bis y un rango con von… bis…',
        ],
        exercises: [
          question(
            'de.ex.qjr2s2r646qtcf',
            NACHRICHT,
            '¿Hasta qué hora trabaja Max hoy?',
            'Hasta las siete y media.',
            ['Hasta las ocho y media.', 'Hasta las ocho.', 'Hasta las diez.'],
            ['de-heute', 'de-halb'],
            'Escribe «Heute arbeite ich bis halb acht»: halb acht son las 7:30.',
          ),
          question(
            'de.ex.prmxeem8u8viyc',
            NACHRICHT,
            '¿Qué le propone Max a Lena?',
            'Desayunar mañana a las diez.',
            ['Cenar hoy a las diez.', 'Trabajar el sábado.', 'Desayunar hoy a las ocho.'],
            ['de-morgen', 'de-samstag', 'de-um'],
            'Escribe «Morgen ist Samstag: Frühstück um zehn Uhr?».',
          ),
          ex.listenChoice(
            'Am Sonntag um Viertel vor elf.',
            [
              'Am Samstag um Viertel vor elf.',
              'Am Sonntag um Viertel nach elf.',
              'Am Sonntag um halb elf.',
            ],
            ['de-sonntag', 'de-viertel', 'de-um'],
            { id: 'de.ex.gnrlxtuz8recci' },
          ),
          ex.translationChoice(
            'die Woche',
            'la semana',
            ['el fin de semana', 'la hora', 'hoy'],
            ['de-woche'],
            { id: 'de.ex.tyofp73gli3nyt' },
          ),
          ex.translationChoice(
            'Donnerstag',
            'jueves',
            ['martes', 'viernes', 'domingo'],
            ['de-donnerstag'],
            { id: 'de.ex.j9mrcj56rdl172' },
          ),
          ex.fillBlank(
            'Ich arbeite von Montag ___ Freitag.',
            'Trabajo de lunes a viernes.',
            'bis',
            ['um', 'am'],
            ['de-montag', 'de-freitag'],
            {
              id: 'de.ex.xuaew2i6645rql',
              explanation: '«De… a…» se dice von… bis…: von Montag bis Freitag.',
            },
          ),
          ex.orderWords(
            'Am Wochenende schlafe ich oft.',
            'El fin de semana duermo a menudo.',
            ['de-wochenende'],
            {
              id: 'de.ex.jd3wodlkkry0kh',
              acceptedAnswers: ['Ich schlafe am Wochenende oft.', 'Ich schlafe oft am Wochenende.'],
            },
          ),
          ex.fillBlank(
            'Ich schlafe acht ___.',
            'Duermo ocho horas.',
            'Stunden',
            ['Uhr', 'Wochen'],
            ['de-stunde'],
            {
              id: 'de.ex.p1fqpj4snomjm3',
              explanation: 'Para la duración se usa Stunden; Uhr es la hora del reloj.',
            },
          ),
          ex.translateWrite(
            'Hoy es lunes y mañana es martes.',
            'Heute ist Montag und morgen ist Dienstag.',
            ['de-heute', 'de-montag', 'de-morgen', 'de-dienstag'],
            {
              id: 'de.ex.4ma2nki2nlkfzb',
              acceptedAnswers: ['Heute ist Montag, morgen ist Dienstag.'],
            },
          ),
          ex.shortAnswer(
            'Wie spät ist es jetzt?',
            '¿Qué hora es ahora? (Responde que son las dos y media.)',
            'Es ist jetzt halb drei.',
            ['Es ist halb drei.', 'Jetzt ist es halb drei.', 'Halb drei.'],
            ['de-halb', 'de-jetzt'],
            { id: 'de.ex.ywug5zbngmoowm' },
          ),
        ],
      },
    ],
  },
};
