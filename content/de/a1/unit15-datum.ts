import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U15 «Fechas y cumpleaños» (docs/DE_A1_A2.md): los meses (con mayúscula y masculinos),
 * im + mes (im Mai), la fecha con ordinales (der erste, der dritte; am ersten, am dritten), preguntar
 * la fecha y el cumpleaños (Wann hast du Geburtstag?) y felicitar. Contraste: en español «el uno de
 * mayo», en alemán siempre el ordinal (der erste Mai); el cumpleaños «se tiene» (ich habe am … Geburtstag).
 * Cultura: no se felicita antes de tiempo; el 3 de octubre es feriado nacional.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DATUM = dialogue(
  'de.stim.a1-u15-datum',
  'Paul le pregunta la fecha a Anna por la mañana.',
  [
    ['Paul', 'Entschuldigung, welches Datum ist heute?'],
    ['Anna', 'Heute ist der dritte Oktober.'],
    ['Paul', 'Der dritte Oktober? Dann arbeite ich heute nicht!'],
  ],
  DE_A1_RATE,
);

const GEBURTSTAG = dialogue(
  'de.stim.a1-u15-geburtstag',
  'Lena y Jonas hablan de sus cumpleaños.',
  [
    ['Lena', 'Jonas, wann hast du Geburtstag?'],
    ['Jonas', 'Am dritten Mai. Und du?'],
    ['Lena', 'Im Dezember. Am ersten Dezember.'],
    ['Jonas', 'Am ersten Dezember? Das ist heute!'],
  ],
  DE_A1_RATE,
);

const KARTE = reading(
  'de.stim.a1-u15-karte',
  'message',
  'Mia le escribe a su abuelo.',
  [
    'Hallo, Opa!',
    'Alles Gute zum Geburtstag!',
    'Am Samstag kochen wir zusammen.',
    'Bis Samstag!',
    'Deine Mia',
  ],
  { from: 'Mia', to: 'Opa' },
);

export const DE_A1_U15: DeUnitDef = {
  names: ['Mia'],
  support: ['april', 'juni', 'september', 'november', 'zweite', 'vierte', 'zehnte', 'zwanzigste'],
  unit: {
    position: 15,
    title: 'Fechas y cumpleaños',
    titleEn: 'Alles Gute!',
    description:
      'Los meses, im Mai, la fecha con ordinales (der erste, am dritten), wann hast du Geburtstag? y alles Gute.',
    emoji: '🎂',
    objective:
      'Puedes decir los meses y la fecha, preguntar y decir cuándo es un cumpleaños y felicitar a alguien.',
    grammar: {
      title: 'Im + mes · der / am + ordinal',
      explanation:
        'Los meses son masculinos y van con mayúscula. «En mayo» es im Mai (im = in + dem). Para la fecha se usa el ordinal: der erste (1.), der zweite (2.), der dritte (3.), der vierte (4.)… Hasta 19 se agrega -te (der zehnte) y desde 20, -ste (der zwanzigste); erste y dritte son irregulares. En español decimos «el uno de mayo»; en alemán siempre es el primero: der erste Mai. Con un día concreto se usa am y el ordinal termina en -en: am ersten Mai, am dritten Juli. El cumpleaños «se tiene»: ich habe am dritten Mai Geburtstag.',
      examples: [
        { target: 'Heute ist der erste Mai.', base: 'Hoy es el 1 de mayo.' },
        {
          target: 'Ich habe am dritten Juli Geburtstag.',
          base: 'Mi cumpleaños es el 3 de julio.',
        },
        { target: 'Im Dezember arbeite ich nicht.', base: 'En diciembre no trabajo.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U15). Sin revisión nativa: revisar «Welches Datum ist heute?» frente a «Der Wievielte ist heute?», si «Ich habe am … Geburtstag» y «Mein Geburtstag ist am …» quedan igual de naturales, la aceptación de fechas con cifra (3. Mai) en las respuestas y la nota cultural de no felicitar antes de tiempo. April, Juni, September, November y los ordinales zweite, vierte, zehnte, zwanzigste van como apoyo (am viene de U9; welches, de welche en U12).',
    },
    words: [
      w(
        'de-monat',
        'der Monat',
        'el mes',
        'Der Juli ist ein schöner Monat.',
        'Julio es un mes lindo.',
        ['time'],
        { emoji: '📅' },
      ),
      w('de-jahr', 'das Jahr', 'el año', 'Das Jahr hat zwölf Monate.', 'El año tiene doce meses.', [
        'time',
      ]),
      w(
        'de-tag',
        'der Tag',
        'el día',
        'Eine Woche hat sieben Tage.',
        'Una semana tiene siete días.',
        ['time'],
      ),
      w('de-datum', 'das Datum', 'la fecha', 'Welches Datum ist heute?', '¿Qué fecha es hoy?', [
        'time',
      ]),
      w(
        'de-geburtstag',
        'der Geburtstag',
        'el cumpleaños',
        'Heute ist mein Geburtstag.',
        'Hoy es mi cumpleaños.',
        ['time', 'celebrations'],
        { emoji: '🎂' },
      ),
      w('de-januar', 'Januar', 'enero', 'Im Januar arbeite ich viel.', 'En enero trabajo mucho.', [
        'months',
      ]),
      w(
        'de-februar',
        'Februar',
        'febrero',
        'Im Februar bin ich in Deutschland.',
        'En febrero estoy en Alemania.',
        ['months'],
      ),
      w('de-marz', 'März', 'marzo', 'Im März lerne ich Deutsch.', 'En marzo estudio alemán.', [
        'months',
      ]),
      w('de-mai', 'Mai', 'mayo', 'Ich habe im Mai Geburtstag.', 'Mi cumpleaños es en mayo.', [
        'months',
      ]),
      w('de-juli', 'Juli', 'julio', 'Im Juli bin ich in Spanien.', 'En julio estoy en España.', [
        'months',
      ]),
      w('de-august', 'August', 'agosto', 'Im August arbeite ich nicht.', 'En agosto no trabajo.', [
        'months',
      ]),
      w(
        'de-oktober',
        'Oktober',
        'octubre',
        'Heute ist der dritte Oktober.',
        'Hoy es el 3 de octubre.',
        ['months'],
      ),
      w(
        'de-dezember',
        'Dezember',
        'diciembre',
        'Lena hat am ersten Dezember Geburtstag.',
        'El cumpleaños de Lena es el 1 de diciembre.',
        ['months'],
      ),
      w(
        'de-der-erste',
        'der erste',
        'el primero',
        'Heute ist der erste März.',
        'Hoy es el 1 de marzo.',
        ['dates'],
        { acceptedTranslations: ['el uno', 'el 1'] },
      ),
      w(
        'de-der-dritte',
        'der dritte',
        'el tercero',
        'Ich habe am dritten Mai Geburtstag.',
        'Mi cumpleaños es el 3 de mayo.',
        ['dates'],
        { acceptedTranslations: ['el tres', 'el 3'] },
      ),
      w(
        'de-alles-gute-zum-geburtstag',
        'alles Gute zum Geburtstag',
        'feliz cumpleaños',
        'Alles Gute zum Geburtstag, Oma!',
        '¡Feliz cumpleaños, abuela!',
        ['celebrations'],
        { emoji: '🎉' },
      ),
      w(
        'de-wann-hast-du-geburtstag',
        'wann hast du Geburtstag?',
        '¿cuándo es tu cumpleaños?',
        'Hallo, Max! Wann hast du Geburtstag?',
        '¡Hola, Max! ¿Cuándo es tu cumpleaños?',
        ['celebrations', 'questions'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Januar, Februar, März',
        objective: 'Decir los meses de enero a mayo y decir «en enero».',
        intro: {
          explanation:
            'Los meses en alemán se parecen al español, pero son masculinos y van con mayúscula: der Januar, der Mai. Para decir «en enero» se usa im (in + dem): im Januar, im Mai. März lleva ä, que suena como la e de «mes», y Mai se pronuncia «mai».',
          examples: [
            { target: 'Im Januar arbeite ich viel.', base: 'En enero trabajo mucho.' },
            { target: 'Der Mai ist ein schöner Monat.', base: 'Mayo es un mes lindo.' },
          ],
        },
        takeaways: [
          'Dices los meses con mayúscula: Januar, Februar, März, April, Mai.',
          'Para «en enero» usas im: im Januar.',
        ],
        exercises: [
          ex.translationChoice('Januar', 'enero', ['junio', 'febrero', 'julio'], ['de-januar'], {
            id: 'de.ex.zrt4j2hxuzcys0',
          }),
          ex.translationChoice(
            'der Monat',
            'el mes',
            ['el año', 'el día', 'la semana'],
            ['de-monat'],
            {
              id: 'de.ex.ec0ck7k79y7buj',
            },
          ),
          ex.matchPairs(
            [
              ['Januar', 'enero'],
              ['Februar', 'febrero'],
              ['März', 'marzo'],
              ['Mai', 'mayo'],
            ],
            ['de-januar', 'de-februar', 'de-marz', 'de-mai'],
            { id: 'de.ex.h5b1a0esobxtor' },
          ),
          ex.listenChoice(
            'Im März lerne ich Deutsch.',
            [
              'Im Mai lerne ich Deutsch.',
              'Im März lernt sie Deutsch.',
              'Im Januar lerne ich Deutsch.',
            ],
            ['de-marz'],
            { id: 'de.ex.hha2es17bsl50l' },
          ),
          ex.fillBlank(
            'Ich arbeite ___ Februar.',
            'Trabajo en febrero.',
            'im',
            ['in', 'am', 'um'],
            ['de-februar'],
            { id: 'de.ex.b0gs2o93s5l3zu', explanation: 'Con los meses se dice im: im Februar.' },
          ),
          ex.fillBlank(
            'Januar, Februar, März, ___, Mai',
            'enero, febrero, marzo, abril, mayo',
            'April',
            ['Montag', 'Januar', 'Mai'],
            ['de-januar', 'de-mai'],
            { id: 'de.ex.rpz7wpa81mk35u', skill: 'vocabulary' },
          ),
          ex.orderWords('Im Mai wohne ich in Spanien.', 'En mayo vivo en España.', ['de-mai'], {
            id: 'de.ex.dx6413tdyef136',
          }),
          ex.listenChoice(
            'Im Februar bin ich in Deutschland.',
            [
              'Im Januar bin ich in Deutschland.',
              'Im Februar bin ich in Spanien.',
              'Im Februar bist du in Deutschland.',
            ],
            ['de-februar'],
            { id: 'de.ex.wf4psqh9tw16j6' },
          ),
          ex.translateWrite(
            'En enero trabajo mucho.',
            'Im Januar arbeite ich viel.',
            ['de-januar'],
            {
              id: 'de.ex.7e0jntl6yv4pfk',
              acceptedAnswers: ['Ich arbeite im Januar viel.'],
            },
          ),
          ex.shortAnswer(
            'Wann lernst du Deutsch?',
            '¿Cuándo estudias alemán? (Responde que en marzo.)',
            'Im März.',
            ['Ich lerne im März Deutsch.', 'Im März lerne ich Deutsch.', 'Im März'],
            ['de-marz'],
            { id: 'de.ex.sdbztbh7up6qfd' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Juli, August, Oktober, Dezember',
        objective: 'Decir todos los meses del año.',
        intro: {
          explanation:
            'Das Jahr (el año) tiene doce meses: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Juli se dice «iuli», porque la j alemana suena como la y de «yo», y August lleva el acento en la primera sílaba: «áugust». Cuidado con Juni y Juli: suenan parecido.',
          examples: [
            { target: 'Das Jahr hat zwölf Monate.', base: 'El año tiene doce meses.' },
            { target: 'Im Juli bin ich in Spanien.', base: 'En julio estoy en España.' },
          ],
        },
        takeaways: [
          'Dices los doce meses: Juni, Juli, August… Dezember.',
          'Das Jahr hat zwölf Monate: el plural de Monat es Monate.',
        ],
        exercises: [
          ex.translationChoice('Juli', 'julio', ['junio', 'enero', 'agosto'], ['de-juli'], {
            id: 'de.ex.8tq5xqw8muupgn',
            explanation: 'Juli es julio; junio es Juni. La j suena como y: «iuli».',
          }),
          ex.translationChoice('das Jahr', 'el año', ['el mes', 'el día', 'la hora'], ['de-jahr'], {
            id: 'de.ex.6p7icp78z8tfkf',
          }),
          ex.matchPairs(
            [
              ['August', 'agosto'],
              ['Oktober', 'octubre'],
              ['Dezember', 'diciembre'],
              ['Juli', 'julio'],
            ],
            ['de-august', 'de-oktober', 'de-dezember', 'de-juli'],
            { id: 'de.ex.co0udras95iqmc' },
          ),
          ex.listenChoice(
            'Im Juni und im Juli bin ich in Deutschland.',
            [
              'Im Juni und im August bin ich in Deutschland.',
              'Im Januar und im Juli bin ich in Deutschland.',
              'Im Juni und im Juli bin ich in Spanien.',
            ],
            ['de-juli'],
            { id: 'de.ex.faqdzzbpbz3707' },
          ),
          ex.fillBlank(
            'Das Jahr hat ___ Monate.',
            'El año tiene doce meses.',
            'zwölf',
            ['zehn', 'elf', 'zwanzig'],
            ['de-jahr', 'de-monat'],
            { id: 'de.ex.g8ckjbph5zcqgg', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'September, Oktober, ___, Dezember',
            'septiembre, octubre, noviembre, diciembre',
            'November',
            ['August', 'Juli', 'Juni'],
            ['de-oktober', 'de-dezember'],
            { id: 'de.ex.qmira73cxuzp2g', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'Dezember',
            'diciembre',
            ['noviembre', 'octubre', 'marzo'],
            ['de-dezember'],
            { id: 'de.ex.7hqie0wpy3gti8' },
          ),
          ex.orderWords('Im August arbeite ich nicht.', 'En agosto no trabajo.', ['de-august'], {
            id: 'de.ex.772mdtq4iqyz6k',
          }),
          ex.translateWrite(
            'El año tiene doce meses.',
            'Das Jahr hat zwölf Monate.',
            ['de-jahr', 'de-monat'],
            { id: 'de.ex.atcfbgmoziu6ne', acceptedAnswers: ['Ein Jahr hat zwölf Monate.'] },
          ),
          ex.shortAnswer(
            'Wann bist du in Deutschland?',
            '¿Cuándo estás en Alemania? (Responde que en octubre.)',
            'Im Oktober.',
            [
              'Ich bin im Oktober in Deutschland.',
              'Im Oktober bin ich in Deutschland.',
              'Im Oktober',
            ],
            ['de-oktober'],
            { id: 'de.ex.4gm2ah4lcm69zq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Der erste, der dritte',
        objective: 'Decir y preguntar la fecha con ordinales.',
        intro: {
          explanation:
            'Para la fecha se usan ordinales: der erste (1.), der zweite (2.), der dritte (3.), der vierte (4.)… Hasta 19 se agrega -te (der zehnte) y desde 20, -ste (der zwanzigste). Erste y dritte son irregulares. En español decimos «el uno de marzo»; en alemán siempre es el primero: der erste März. Se escribe con un punto: 3. Mai. La pregunta: welches Datum ist heute?',
          examples: [
            { target: 'Heute ist der erste März.', base: 'Hoy es el 1 de marzo.' },
            { target: 'Welches Datum ist heute?', base: '¿Qué fecha es hoy?' },
          ],
        },
        takeaways: [
          'Dices la fecha con un ordinal: der erste, der zweite, der dritte Mai.',
          'Preguntas welches Datum ist heute?',
        ],
        exercises: [
          ex.translationChoice(
            'der erste',
            'el primero',
            ['el tercero', 'el segundo', 'el mes'],
            ['de-der-erste'],
            { id: 'de.ex.f24ofxyhaw4i75' },
          ),
          ex.translationChoice(
            'das Datum',
            'la fecha',
            ['el día', 'el año', 'la hora'],
            ['de-datum'],
            {
              id: 'de.ex.kasns9c9gym34v',
            },
          ),
          ex.matchPairs(
            [
              ['der erste', 'el primero'],
              ['der zweite', 'el segundo'],
              ['der dritte', 'el tercero'],
              ['der vierte', 'el cuarto'],
            ],
            ['de-der-erste', 'de-der-dritte'],
            { id: 'de.ex.bm3c5ktt4h7mv6' },
          ),
          ex.listenChoice(
            'Heute ist der dritte Juli.',
            [
              'Heute ist der erste Juli.',
              'Heute ist der dritte Juni.',
              'Heute ist der zehnte Juli.',
            ],
            ['de-der-dritte', 'de-juli'],
            { id: 'de.ex.a647svhnof13cv' },
          ),
          ex.fillBlank(
            'Heute ist der ___ Januar.',
            'Hoy es el 1 de enero.',
            'erste',
            ['eins', 'dritte', 'zweite'],
            ['de-der-erste'],
            {
              id: 'de.ex.ufgwk2t9i66huf',
              explanation: 'Para la fecha se usa el ordinal: der erste, nunca «der eins».',
            },
          ),
          ex.fillBlank(
            'Eine Woche hat sieben ___.',
            'Una semana tiene siete días.',
            'Tage',
            ['Monate', 'Jahre', 'Stunden'],
            ['de-tag'],
            {
              id: 'de.ex.088dizzfmqtkwc',
              skill: 'vocabulary',
              explanation: 'Der Tag, die Tage: el plural lleva -e.',
            },
          ),
          question(
            'de.ex.r2qvyvgnln2hfa',
            DATUM,
            '¿Qué fecha es hoy?',
            'El 3 de octubre.',
            ['El 1 de octubre.', 'El 3 de diciembre.', 'El 3 de agosto.'],
            ['de-der-dritte', 'de-oktober', 'de-datum'],
            'Anna dice «Heute ist der dritte Oktober».',
          ),
          question(
            'de.ex.c6regpvgmuvqn6',
            DATUM,
            '¿Qué descubre Paul?',
            'Que hoy no trabaja.',
            ['Que hoy trabaja mucho.', 'Que hoy es su cumpleaños.', 'Que mañana es 3 de octubre.'],
            ['de-oktober'],
            'Paul dice «Dann arbeite ich heute nicht!». El 3 de octubre es el Día de la Unidad Alemana, feriado en todo el país.',
          ),
          ex.translateWrite(
            'Hoy es el 20 de agosto.',
            'Heute ist der zwanzigste August.',
            ['de-august'],
            { id: 'de.ex.zxu0fi9nnmpbiy', acceptedAnswers: ['Heute ist der 20. August.'] },
          ),
          ex.shortAnswer(
            'Welches Datum ist heute?',
            '¿Qué fecha es hoy? (Responde que hoy es el 4 de diciembre.)',
            'Heute ist der vierte Dezember.',
            ['Der vierte Dezember.', 'Heute ist der 4. Dezember.', 'Der 4. Dezember.'],
            ['de-datum', 'de-dezember'],
            { id: 'de.ex.zcijz32r4fq5kz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Wann hast du Geburtstag?',
        objective: 'Preguntar y decir cuándo es un cumpleaños.',
        intro: {
          explanation:
            'En alemán el cumpleaños «se tiene»: wann hast du Geburtstag? (¿cuándo es tu cumpleaños?) — ich habe am dritten Mai Geburtstag. Con un día concreto se usa am y el ordinal termina en -en: am ersten, am dritten, am zwanzigsten. Con el mes solo, im: ich habe im Mai Geburtstag. Para la edad, en cambio, se usa sein: ich bin zwanzig Jahre alt.',
          examples: [
            { target: 'Wann hast du Geburtstag?', base: '¿Cuándo es tu cumpleaños?' },
            {
              target: 'Ich habe am dritten Mai Geburtstag.',
              base: 'Mi cumpleaños es el 3 de mayo.',
            },
          ],
        },
        takeaways: [
          'Preguntas wann hast du Geburtstag? y respondes ich habe am … Geburtstag.',
          'Con el día usas am + ordinal en -en (am ersten Mai); con el mes solo, im (im Mai).',
        ],
        exercises: [
          ex.translationChoice(
            'der Geburtstag',
            'el cumpleaños',
            ['la fecha', 'el mes', 'el año'],
            ['de-geburtstag'],
            { id: 'de.ex.7pd9uc57r4yqta' },
          ),
          ex.translationChoice(
            'wann hast du Geburtstag?',
            '¿cuándo es tu cumpleaños?',
            ['¿cuántos años tienes?', '¿qué fecha es hoy?', '¿cómo estás?'],
            ['de-wann-hast-du-geburtstag'],
            { id: 'de.ex.4hm5j6d62bsdnh' },
          ),
          ex.listenChoice(
            'Ich habe am ersten August Geburtstag.',
            [
              'Ich habe am dritten August Geburtstag.',
              'Ich habe im August Geburtstag.',
              'Du hast am ersten August Geburtstag.',
            ],
            ['de-der-erste', 'de-august', 'de-geburtstag'],
            { id: 'de.ex.zxbgtthq0gjhv0' },
          ),
          ex.fillBlank(
            'Ich habe ___ dritten Juli Geburtstag.',
            'Mi cumpleaños es el 3 de julio.',
            'am',
            ['im', 'um', 'in'],
            ['de-der-dritte', 'de-geburtstag'],
            {
              id: 'de.ex.h1jqm9dzhrwk9l',
              explanation: 'Con un día concreto: am dritten Juli. Im va con el mes solo: im Juli.',
            },
          ),
          ex.fillBlank(
            'Mein Geburtstag ist am ___ Januar.',
            'Mi cumpleaños es el 1 de enero.',
            'ersten',
            ['erste', 'eins', 'dritten'],
            ['de-der-erste', 'de-geburtstag'],
            {
              id: 'de.ex.yv6acyz4gljag6',
              explanation: 'Después de am, el ordinal termina en -en: am ersten.',
            },
          ),
          ex.orderWords(
            'Wann hast du Geburtstag?',
            '¿Cuándo es tu cumpleaños?',
            ['de-wann-hast-du-geburtstag'],
            { id: 'de.ex.makva4vbewpmul' },
          ),
          question(
            'de.ex.84q4170cjnz368',
            GEBURTSTAG,
            '¿Cuándo es el cumpleaños de Jonas?',
            'El 3 de mayo.',
            ['El 1 de mayo.', 'El 3 de marzo.', 'El 1 de diciembre.'],
            ['de-der-dritte', 'de-mai'],
            'Jonas responde «Am dritten Mai».',
          ),
          question(
            'de.ex.4owytb9fxq00lj',
            GEBURTSTAG,
            '¿Qué descubre Jonas al final?',
            'Que hoy es el cumpleaños de Lena.',
            ['Que mañana es su cumpleaños.', 'Que Lena cumple en mayo.', 'Que hoy es 3 de mayo.'],
            ['de-der-erste', 'de-dezember'],
            'Lena cumple «am ersten Dezember» y Jonas dice «Das ist heute!».',
          ),
          ex.translateWrite(
            'Mi cumpleaños es el 3 de marzo.',
            'Ich habe am dritten März Geburtstag.',
            ['de-der-dritte', 'de-marz', 'de-geburtstag'],
            {
              id: 'de.ex.kg8zfuckmj9ra0',
              acceptedAnswers: [
                'Mein Geburtstag ist am dritten März.',
                'Ich habe am 3. März Geburtstag.',
                'Mein Geburtstag ist am 3. März.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wann hast du Geburtstag?',
            '¿Cuándo es tu cumpleaños? (Responde que es el 1 de octubre.)',
            'Ich habe am ersten Oktober Geburtstag.',
            [
              'Am ersten Oktober.',
              'Mein Geburtstag ist am ersten Oktober.',
              'Am 1. Oktober.',
              'Ich habe am 1. Oktober Geburtstag.',
            ],
            ['de-der-erste', 'de-oktober', 'de-geburtstag'],
            { id: 'de.ex.yjqjgrx087gmaw' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Alles Gute zum Geburtstag!',
        objective: 'Felicitar a alguien y repasar fechas y meses.',
        intro: {
          explanation:
            'Para felicitar: alles Gute zum Geburtstag! (literalmente «todo lo bueno para el cumpleaños»). En Alemania no se felicita antes del día: trae mala suerte. Y en el trabajo, quien cumple años suele llevar la torta para los demás. La fecha se escribe como en español, primero el día y después el mes: 3.5. es el 3 de mayo.',
          examples: [
            { target: 'Alles Gute zum Geburtstag, Oma!', base: '¡Feliz cumpleaños, abuela!' },
            { target: 'Heute ist mein Geburtstag.', base: 'Hoy es mi cumpleaños.' },
          ],
        },
        takeaways: [
          'Felicitas con alles Gute zum Geburtstag!',
          'Dices y preguntas fechas con ordinales: am ersten Mai, heute ist der dritte Juli.',
        ],
        exercises: [
          question(
            'de.ex.0qxkuhlw9dk63f',
            KARTE,
            '¿Por qué le escribe Mia a su abuelo?',
            'Para desearle feliz cumpleaños.',
            [
              'Para invitarlo a viajar.',
              'Para decirle que está enferma.',
              'Para preguntarle la fecha.',
            ],
            ['de-alles-gute-zum-geburtstag'],
            'Mia escribe «Alles Gute zum Geburtstag!».',
          ),
          question(
            'de.ex.30lcyglx33inib',
            KARTE,
            '¿Qué van a hacer el sábado?',
            'Cocinar juntos.',
            ['Comer en un restaurante.', 'Ir al cine.', 'Nada: Mia trabaja.'],
            ['de-geburtstag'],
            'El mensaje dice «Am Samstag kochen wir zusammen».',
          ),
          ex.translationChoice(
            'alles Gute zum Geburtstag',
            'feliz cumpleaños',
            ['buenos días', 'muchas gracias', 'hasta pronto'],
            ['de-alles-gute-zum-geburtstag'],
            { id: 'de.ex.wtqhs22g25n9xw' },
          ),
          ex.listenChoice(
            'Alles Gute zum Geburtstag, Opa!',
            ['Alles Gute zum Geburtstag, Oma!', 'Guten Tag, Opa!', 'Alles Gute, Opa! Bis bald!'],
            ['de-alles-gute-zum-geburtstag'],
            { id: 'de.ex.tbneok1h9kxvlu' },
          ),
          ex.fillBlank(
            'Alles Gute ___ Geburtstag!',
            '¡Feliz cumpleaños!',
            'zum',
            ['im', 'am', 'um'],
            ['de-alles-gute-zum-geburtstag'],
            { id: 'de.ex.qrs1fn02yk74jv', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['der Tag', 'el día'],
              ['der Monat', 'el mes'],
              ['das Jahr', 'el año'],
              ['das Datum', 'la fecha'],
            ],
            ['de-tag', 'de-monat', 'de-jahr', 'de-datum'],
            { id: 'de.ex.sbv5brspidvh23' },
          ),
          ex.fillBlank(
            'Heute ist ___ dritte Mai.',
            'Hoy es el 3 de mayo.',
            'der',
            ['die', 'das', 'am'],
            ['de-der-dritte', 'de-mai'],
            {
              id: 'de.ex.s1tftt3v2ai12g',
              explanation: 'La fecha va con der, porque se refiere a der Tag: der dritte Mai.',
            },
          ),
          ex.listenChoice(
            'Heute ist der erste Januar.',
            [
              'Heute ist der dritte Januar.',
              'Heute ist der erste Juni.',
              'Heute ist der erste Juli.',
            ],
            ['de-der-erste', 'de-januar'],
            { id: 'de.ex.p7b9x0iw7hi6io' },
          ),
          ex.translateWrite(
            '¡Feliz cumpleaños, Anna!',
            'Alles Gute zum Geburtstag, Anna!',
            ['de-alles-gute-zum-geburtstag'],
            { id: 'de.ex.q07rhm3sjfir1x' },
          ),
          ex.shortAnswer(
            'Heute habe ich Geburtstag!',
            '¡Hoy es mi cumpleaños! (Felicítalo.)',
            'Alles Gute zum Geburtstag!',
            ['Alles Gute!', 'Alles Gute zum Geburtstag.', 'Hallo! Alles Gute zum Geburtstag!'],
            ['de-alles-gute-zum-geburtstag'],
            { id: 'de.ex.a5f3wze74qa0ov' },
          ),
        ],
      },
    ],
  },
};
