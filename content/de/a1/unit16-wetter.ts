import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U16 «El clima y las estaciones» (docs/DE_A1_A2.md): preguntar por el tiempo (wie ist das
 * Wetter?), responder con es ist + adjetivo (warm, kalt, heiß, bewölkt), es regnet / es schneit, la
 * temperatura (zwanzig Grad) y las estaciones con im (im Sommer). Contraste: «hace frío» = es ist kalt
 * (con sein); el es de es regnet es obligatorio; die Sonne es femenina; heiß / ich heiße. Cultura: el
 * hemisferio norte (diciembre = invierno, julio = verano), grados Celsius.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ANRUF = dialogue(
  'de.stim.a1-u16-anruf',
  'Carlos, en Madrid, llama por teléfono a Sophie, que vive en Berlín.',
  [
    ['Carlos', 'Hallo, Sophie! Wie ist das Wetter in Berlin?'],
    ['Sophie', 'Nicht gut. Es ist kalt und es regnet.'],
    ['Carlos', 'Hier in Madrid ist es warm und die Sonne scheint.'],
    ['Sophie', 'Schön! Und morgen schneit es hier!'],
  ],
  DE_A1_RATE,
);

const WETTERBERICHT = reading(
  'de.stim.a1-u16-wetterbericht',
  'notice',
  'El pronóstico del tiempo de hoy en tres ciudades alemanas.',
  [
    'Berlin: bewölkt, zwölf Grad.',
    'Hamburg: Regen und viel Wind, zehn Grad.',
    'München: Sonne, zwanzig Grad. Es ist warm!',
  ],
  { title: 'Das Wetter heute' },
);

const POSTKARTE = reading(
  'de.stim.a1-u16-postkarte',
  'postcard',
  'Lukas le escribe a su abuela desde Argentina.',
  [
    'Hallo, Oma!',
    'Ich bin jetzt in Argentinien.',
    'Hier ist im Juli Winter!',
    'Es ist kalt und bewölkt, zehn Grad.',
    'Im Dezember ist es hier heiß.',
    'Bis bald!',
    'Lukas',
  ],
  { from: 'Lukas', to: 'Oma' },
);

export const DE_A1_U16: DeUnitDef = {
  names: ['Berlin', 'Hamburg', 'München', 'Madrid'],
  support: ['grad', 'scheint'],
  unit: {
    position: 16,
    title: 'El clima y las estaciones',
    titleEn: 'Wie ist das Wetter?',
    description:
      'Wie ist das Wetter?, es ist kalt, es regnet, es schneit, los grados y las estaciones: im Sommer, im Winter.',
    emoji: '⛅',
    objective:
      'Puedes preguntar y decir qué tiempo hace, decir la temperatura, nombrar las estaciones y explicar que en el hemisferio norte van al revés.',
    grammar: {
      title: 'Es ist kalt · es regnet · im Sommer',
      explanation:
        'Para el clima, el alemán usa es con sein: es ist kalt (hace frío), es ist warm (hace calor), es ist bewölkt (está nublado). Llover y nevar son verbos con es obligatorio: es regnet, es schneit; en español no hay sujeto. Si la frase empieza con otra palabra, es va detrás del verbo: heute regnet es. La temperatura: es sind zwanzig Grad. Las estaciones son masculinas y, como los meses, van con im: im Sommer, im Winter.',
      examples: [
        { target: 'Wie ist das Wetter? — Es ist kalt.', base: '¿Qué tiempo hace? — Hace frío.' },
        { target: 'Heute regnet es.', base: 'Hoy llueve.' },
        { target: 'Im Sommer ist es heiß.', base: 'En verano hace mucho calor.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U16). Sin revisión nativa: revisar warm = cálido / hace calor frente a heiß = mucho calor, «es gibt viel Wind» frente a «es ist windig», «Hier ist im Juli Winter» sin es, y la traducción de das Wetter como «el tiempo» (acepta «el clima»). «Mir ist kalt» se dejó fuera a propósito (dativo, A2). Grad y scheint van como apoyo.',
    },
    words: [
      w(
        'de-wetter',
        'das Wetter',
        'el tiempo',
        'Das Wetter ist heute schön.',
        'Hoy hace buen tiempo.',
        ['weather'],
        { acceptedTranslations: ['el clima'] },
      ),
      w(
        'de-wie-ist-das-wetter',
        'wie ist das Wetter?',
        '¿qué tiempo hace?',
        'Wie ist das Wetter in Berlin?',
        '¿Qué tiempo hace en Berlín?',
        ['weather', 'questions'],
        { acceptedTranslations: ['¿cómo está el clima?', '¿cómo está el tiempo?'] },
      ),
      w('de-es-regnet', 'es regnet', 'llueve', 'Heute regnet es.', 'Hoy llueve.', ['weather'], {
        acceptedTranslations: ['está lloviendo'],
        emoji: '🌧️',
      }),
      w(
        'de-es-schneit',
        'es schneit',
        'nieva',
        'Im Winter schneit es.',
        'En invierno nieva.',
        ['weather'],
        { acceptedTranslations: ['está nevando'], emoji: '🌨️' },
      ),
      w('de-regen', 'der Regen', 'la lluvia', 'Der Regen ist kalt.', 'La lluvia está fría.', [
        'weather',
      ]),
      w(
        'de-schnee',
        'der Schnee',
        'la nieve',
        'Der Schnee ist weiß.',
        'La nieve es blanca.',
        ['weather'],
        { emoji: '❄️' },
      ),
      w('de-sonne', 'die Sonne', 'el sol', 'Die Sonne scheint.', 'Hay sol.', ['weather'], {
        emoji: '☀️',
      }),
      w(
        'de-wind',
        'der Wind',
        'el viento',
        'Heute gibt es viel Wind.',
        'Hoy hay mucho viento.',
        ['weather'],
        { emoji: '💨' },
      ),
      w('de-warm', 'warm', 'cálido', 'Im Mai ist es warm.', 'En mayo hace calor.', ['weather'], {
        acceptedTranslations: ['templado', 'caluroso'],
      }),
      w('de-kalt', 'kalt', 'frío', 'Im Januar ist es kalt.', 'En enero hace frío.', ['weather'], {
        acceptedTranslations: ['fría'],
        emoji: '🥶',
      }),
      w(
        'de-heiss',
        'heiß',
        'muy caluroso',
        'Im August ist es heiß.',
        'En agosto hace mucho calor.',
        ['weather'],
        {
          acceptedTexts: ['heiss'],
          acceptedTranslations: ['caliente', 'muy caliente'],
          emoji: '🥵',
        },
      ),
      w(
        'de-bewolkt',
        'bewölkt',
        'nublado',
        'Heute ist es bewölkt.',
        'Hoy está nublado.',
        ['weather'],
        { emoji: '☁️' },
      ),
      w(
        'de-fruhling',
        'der Frühling',
        'la primavera',
        'Im Frühling ist das Wetter schön.',
        'En primavera hace buen tiempo.',
        ['seasons'],
        { emoji: '🌷' },
      ),
      w(
        'de-sommer',
        'der Sommer',
        'el verano',
        'Im Sommer schwimme ich oft.',
        'En verano nado a menudo.',
        ['seasons'],
      ),
      w(
        'de-herbst',
        'der Herbst',
        'el otoño',
        'Im Herbst regnet es oft.',
        'En otoño llueve a menudo.',
        ['seasons'],
        { emoji: '🍂' },
      ),
      w(
        'de-winter',
        'der Winter',
        'el invierno',
        'Im Winter ist es kalt.',
        'En invierno hace frío.',
        ['seasons'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Wie ist das Wetter?',
        objective: 'Preguntar qué tiempo hace y decir si hace calor o frío.',
        intro: {
          explanation:
            'Para preguntar por el clima: wie ist das Wetter? (¿qué tiempo hace?). Se responde con es ist + adjetivo: es ist warm, es ist kalt. En español «hace calor»; en alemán «es ist warm», con sein. Die Sonne (el sol) es femenina y der Mond (la luna), masculino: al revés que en español. Para decir que hay sol: die Sonne scheint.',
          examples: [
            {
              target: 'Wie ist das Wetter? — Es ist warm.',
              base: '¿Qué tiempo hace? — Hace calor.',
            },
            { target: 'Heute ist es kalt.', base: 'Hoy hace frío.' },
          ],
        },
        takeaways: [
          'Preguntas wie ist das Wetter? y respondes es ist warm o es ist kalt.',
          'Die Sonne es femenina: die Sonne scheint.',
        ],
        exercises: [
          ex.translationChoice(
            'das Wetter',
            'el tiempo',
            ['el sol', 'la semana', 'la hora'],
            ['de-wetter'],
            {
              id: 'de.ex.2n6jczm4xgu80x',
              explanation: 'Das Wetter es el tiempo atmosférico, el clima del día.',
            },
          ),
          ex.translationChoice('kalt', 'frío', ['cálido', 'sano', 'largo'], ['de-kalt'], {
            id: 'de.ex.jqtgdp0z0kmcjh',
          }),
          ex.matchPairs(
            [
              ['warm', 'cálido'],
              ['kalt', 'frío'],
              ['die Sonne', 'el sol'],
              ['das Wetter', 'el tiempo'],
            ],
            ['de-warm', 'de-kalt', 'de-sonne', 'de-wetter'],
            { id: 'de.ex.tomojg7vlqrbvs' },
          ),
          ex.listenChoice(
            'Wie ist das Wetter? — Es ist kalt.',
            [
              'Wie ist das Wetter? — Es ist warm.',
              'Wie ist das Wasser? — Es ist kalt.',
              'Das Wetter ist heute kalt.',
            ],
            ['de-wie-ist-das-wetter', 'de-kalt'],
            { id: 'de.ex.166t7bnx6e69eu' },
          ),
          ex.fillBlank(
            'Heute ___ es warm.',
            'Hoy hace calor.',
            'ist',
            ['hat', 'sind', 'bin'],
            ['de-warm'],
            {
              id: 'de.ex.iz0y80hswnh3kq',
              explanation:
                'Para el clima se usa sein: es ist warm. Con heute al principio, el verbo va segundo: heute ist es warm.',
            },
          ),
          ex.fillBlank(
            '___ Sonne scheint.',
            'Hay sol.',
            'Die',
            ['Der', 'Das', 'Ein'],
            ['de-sonne'],
            {
              id: 'de.ex.h2aoon1og3fpxl',
              explanation:
                'Sonne es femenina en alemán: die Sonne. En español, el sol es masculino.',
            },
          ),
          ex.orderWords('Heute ist das Wetter schön.', 'Hoy hace buen tiempo.', ['de-wetter'], {
            id: 'de.ex.c4f1i3myb5mu3w',
          }),
          ex.listenChoice(
            'Die Sonne scheint und es ist warm.',
            [
              'Die Sonne scheint und es ist kalt.',
              'Die Sonne scheint nicht und es ist kalt.',
              'Es ist warm, aber die Sonne scheint nicht.',
            ],
            ['de-sonne', 'de-warm'],
            { id: 'de.ex.l7btqv51kzvslb' },
          ),
          ex.translateWrite(
            '¿Qué tiempo hace? — Hace frío.',
            'Wie ist das Wetter? — Es ist kalt.',
            ['de-wie-ist-das-wetter', 'de-kalt'],
            { id: 'de.ex.47knqlo2c4pjdt', acceptedAnswers: ['Wie ist das Wetter? Es ist kalt.'] },
          ),
          ex.shortAnswer(
            'Wie ist das Wetter heute?',
            '¿Qué tiempo hace hoy? (Responde que hace calor y hay sol.)',
            'Es ist warm und die Sonne scheint.',
            [
              'Heute ist es warm und die Sonne scheint.',
              'Es ist warm, die Sonne scheint.',
              'Es ist warm, und die Sonne scheint.',
            ],
            ['de-warm', 'de-sonne'],
            { id: 'de.ex.du0igr1gi7lghg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Es regnet, es schneit',
        objective: 'Decir que llueve o nieva.',
        intro: {
          explanation:
            'Llover y nevar van siempre con es: es regnet (llueve), es schneit (nieva). En español no hay sujeto; en alemán el es es obligatorio. Si la frase empieza con heute, es va detrás del verbo: heute regnet es. El sustantivo es der Regen (la lluvia) y der Schnee (la nieve). Ei suena «ai»: schneit se dice «shnait».',
          examples: [
            { target: 'Heute regnet es.', base: 'Hoy llueve.' },
            { target: 'Im Januar schneit es oft.', base: 'En enero nieva a menudo.' },
          ],
        },
        takeaways: [
          'Dices llueve y nieva con es regnet y es schneit; el es no se omite.',
          'Der Regen es la lluvia y der Schnee, la nieve.',
        ],
        exercises: [
          ex.translationChoice(
            'es regnet',
            'llueve',
            ['nieva', 'hace frío', 'hay sol'],
            ['de-es-regnet'],
            { id: 'de.ex.p8p5o5ikf911rz' },
          ),
          ex.translationChoice(
            'der Schnee',
            'la nieve',
            ['la lluvia', 'el viento', 'el sol'],
            ['de-schnee'],
            { id: 'de.ex.qrx3wqukj0pg8j' },
          ),
          ex.matchPairs(
            [
              ['es regnet', 'llueve'],
              ['es schneit', 'nieva'],
              ['der Regen', 'la lluvia'],
              ['der Schnee', 'la nieve'],
            ],
            ['de-es-regnet', 'de-es-schneit', 'de-regen', 'de-schnee'],
            { id: 'de.ex.1b9c9jyb3oisi6' },
          ),
          ex.listenChoice(
            'Heute schneit es.',
            ['Heute regnet es.', 'Heute schneit es nicht.', 'Morgen schneit es.'],
            ['de-es-schneit'],
            { id: 'de.ex.x0ih4qpcw0570y' },
          ),
          ex.fillBlank(
            'Heute regnet ___.',
            'Hoy llueve.',
            'es',
            ['er', 'ist', 'sie'],
            ['de-es-regnet'],
            {
              id: 'de.ex.l9bqc23q5bmr2h',
              explanation:
                'Es es obligatorio. Con heute al principio va después del verbo: heute regnet es.',
            },
          ),
          ex.fillBlank(
            'Im Januar ___ es oft.',
            'En enero nieva a menudo.',
            'schneit',
            ['Schnee', 'regnet', 'kalt'],
            ['de-es-schneit'],
            {
              id: 'de.ex.ghl58cj5ev1cq9',
              skill: 'vocabulary',
              explanation: 'Nieva es es schneit. Der Schnee es el sustantivo, la nieve.',
            },
          ),
          question(
            'de.ex.qqjaugag4189lw',
            ANRUF,
            '¿Qué tiempo hace en Berlín?',
            'Hace frío y llueve.',
            ['Hace calor y hay sol.', 'Nieva y hay viento.', 'Está nublado, pero no llueve.'],
            ['de-kalt', 'de-es-regnet'],
            'Sophie dice «Es ist kalt und es regnet».',
          ),
          question(
            'de.ex.zd034no2zkx6bt',
            ANRUF,
            '¿Qué tiempo va a hacer mañana en Berlín?',
            'Va a nevar.',
            ['Va a llover.', 'Va a hacer calor.', 'Va a haber sol.'],
            ['de-es-schneit'],
            'Sophie dice «Und morgen schneit es hier!»: mañana nieva.',
          ),
          ex.translateWrite(
            'Hoy llueve y hace frío.',
            'Heute regnet es und es ist kalt.',
            ['de-es-regnet', 'de-kalt'],
            {
              id: 'de.ex.541obvp0jio3o0',
              acceptedAnswers: [
                'Heute regnet es, und es ist kalt.',
                'Es regnet heute und es ist kalt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Schneit es heute?',
            '¿Nieva hoy? (Responde que no, que llueve.)',
            'Nein, es regnet.',
            ['Nein, heute regnet es.', 'Nein, es schneit nicht. Es regnet.', 'Nein. Es regnet.'],
            ['de-es-regnet', 'de-es-schneit'],
            { id: 'de.ex.ixkefs5g1pcgty' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Heiß, bewölkt, zwanzig Grad',
        objective: 'Decir si hace mucho calor, si está nublado o hay viento, y la temperatura.',
        intro: {
          explanation:
            'Heiß es mucho calor, más que warm: im August ist es heiß. Cuidado con la pronunciación: heiß (caluroso) se dice «jais» y ich heiße (me llamo), «jaise». Bewölkt es nublado y para el viento se dice es gibt Wind (hay viento). La temperatura se da en grados Celsius y Grad no cambia en plural: es sind zwanzig Grad.',
          examples: [
            { target: 'Heute ist es heiß.', base: 'Hoy hace mucho calor.' },
            {
              target: 'Es ist bewölkt und es gibt viel Wind.',
              base: 'Está nublado y hay mucho viento.',
            },
          ],
        },
        takeaways: [
          'Dices heiß (mucho calor), bewölkt (nublado) y es gibt Wind (hay viento).',
          'Dices la temperatura con es sind … Grad.',
        ],
        exercises: [
          ex.translationChoice(
            'heiß',
            'muy caluroso',
            ['frío', 'nublado', 'cálido'],
            ['de-heiss'],
            {
              id: 'de.ex.je496vqcsseko6',
              explanation: 'Heiß es mucho calor; warm, un calor agradable.',
            },
          ),
          ex.translationChoice(
            'bewölkt',
            'nublado',
            ['soleado', 'lluvioso', 'frío'],
            ['de-bewolkt'],
            {
              id: 'de.ex.m33wrokgiq0kuv',
            },
          ),
          ex.matchPairs(
            [
              ['heiß', 'muy caluroso'],
              ['bewölkt', 'nublado'],
              ['der Wind', 'el viento'],
              ['kalt', 'frío'],
            ],
            ['de-heiss', 'de-bewolkt', 'de-wind', 'de-kalt'],
            { id: 'de.ex.w0i1n4i5ni3tu6' },
          ),
          ex.listenChoice(
            'Heute ist es heiß.',
            ['Ich heiße Max.', 'Heute ist es warm.', 'Heute ist es kalt.'],
            ['de-heiss'],
            {
              id: 'de.ex.f1s0l68f7j8fmt',
              explanation: 'Heiß termina en s; heiße, en «se».',
            },
          ),
          ex.fillBlank(
            'Es ist warm. Es sind zwanzig ___.',
            'Hace calor. Hay veinte grados.',
            'Grad',
            ['Uhr', 'Jahre', 'Tage'],
            ['de-warm'],
            {
              id: 'de.ex.yvyhbslo2blxl4',
              skill: 'vocabulary',
              explanation:
                'La temperatura se dice con Grad, que no cambia en plural: zwanzig Grad.',
            },
          ),
          ex.fillBlank(
            'Es gibt viel ___.',
            'Hay mucho viento.',
            'Wind',
            ['Wetter', 'Regen', 'Schnee'],
            ['de-wind'],
            { id: 'de.ex.94gr9jx83v2u0l', skill: 'vocabulary' },
          ),
          question(
            'de.ex.726rw98020no4s',
            WETTERBERICHT,
            '¿Dónde hace más calor hoy?',
            'En Múnich.',
            ['En Berlín.', 'En Hamburgo.', 'En las tres ciudades igual.'],
            ['de-warm', 'de-sonne'],
            'En München hay «Sonne, zwanzig Grad. Es ist warm!».',
          ),
          question(
            'de.ex.17dcq3p82t8x0y',
            WETTERBERICHT,
            '¿Qué tiempo hace en Hamburgo?',
            'Llueve y hay mucho viento.',
            ['Está nublado y hace calor.', 'Hay sol y poco viento.', 'Nieva.'],
            ['de-regen', 'de-wind', 'de-bewolkt'],
            'Para Hamburg el pronóstico dice «Regen und viel Wind».',
          ),
          ex.translateWrite(
            'Hoy está nublado, pero no hace frío.',
            'Heute ist es bewölkt, aber es ist nicht kalt.',
            ['de-bewolkt', 'de-kalt'],
            {
              id: 'de.ex.35ts32tg7qcxb8',
              acceptedAnswers: [
                'Heute ist es bewölkt, aber nicht kalt.',
                'Es ist heute bewölkt, aber es ist nicht kalt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wie ist das Wetter in Madrid?',
            '¿Qué tiempo hace en Madrid? (Responde que hace mucho calor y hay sol.)',
            'Es ist heiß und die Sonne scheint.',
            [
              'In Madrid ist es heiß und die Sonne scheint.',
              'Es ist heiß, die Sonne scheint.',
              'Es ist heiss und die Sonne scheint.',
            ],
            ['de-heiss', 'de-sonne'],
            { id: 'de.ex.fh359duzetmhlm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Frühling, Sommer, Herbst, Winter',
        objective: 'Nombrar las estaciones y decir qué tiempo hace en cada una.',
        intro: {
          explanation:
            'Las estaciones son todas masculinas: der Frühling, der Sommer, der Herbst, der Winter. Ojo: la primavera es femenina en español, pero der Frühling es masculino. «En verano» se dice im Sommer, igual que im Juli. Frühling lleva ü: labios redondos y di i.',
          examples: [
            { target: 'Im Sommer ist es warm.', base: 'En verano hace calor.' },
            { target: 'Im Winter schneit es.', base: 'En invierno nieva.' },
          ],
        },
        takeaways: [
          'Dices las estaciones: der Frühling, der Sommer, der Herbst, der Winter.',
          '«En verano» es im Sommer, con im como los meses.',
        ],
        exercises: [
          ex.translationChoice(
            'der Herbst',
            'el otoño',
            ['el invierno', 'la primavera', 'el verano'],
            ['de-herbst'],
            { id: 'de.ex.1fr6vw80qud250' },
          ),
          ex.translationChoice(
            'der Frühling',
            'la primavera',
            ['el otoño', 'el verano', 'el invierno'],
            ['de-fruhling'],
            {
              id: 'de.ex.8c45irwtgjq9x5',
              explanation: 'Der Frühling es masculino; la primavera, femenina.',
            },
          ),
          ex.matchPairs(
            [
              ['der Frühling', 'la primavera'],
              ['der Sommer', 'el verano'],
              ['der Herbst', 'el otoño'],
              ['der Winter', 'el invierno'],
            ],
            ['de-fruhling', 'de-sommer', 'de-herbst', 'de-winter'],
            { id: 'de.ex.2ratnh5f70y8ix' },
          ),
          ex.listenChoice(
            'Im Herbst regnet es oft.',
            ['Im Winter regnet es oft.', 'Im Herbst schneit es oft.', 'Im Herbst regnet es nie.'],
            ['de-herbst', 'de-es-regnet'],
            { id: 'de.ex.zolkklwqur3zul' },
          ),
          ex.fillBlank(
            '___ Sommer schwimme ich oft.',
            'En verano nado a menudo.',
            'Im',
            ['Am', 'Um', 'Ein'],
            ['de-sommer'],
            {
              id: 'de.ex.k6odhlmwmwtm2s',
              explanation: 'Con las estaciones, como con los meses: im Sommer.',
            },
          ),
          ex.fillBlank(
            'Im Winter ___ es.',
            'En invierno nieva.',
            'schneit',
            ['regnet', 'ist', 'gibt'],
            ['de-winter', 'de-es-schneit'],
            { id: 'de.ex.5gtyt1rcs97dpz', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Im Frühling spiele ich Fußball.',
            'En primavera juego al fútbol.',
            ['de-fruhling'],
            { id: 'de.ex.9ndrgj7n9t8gec' },
          ),
          ex.translationChoice(
            'der Sommer',
            'el verano',
            ['el invierno', 'el sol', 'la semana'],
            ['de-sommer'],
            { id: 'de.ex.1fzhz4q8jh1fb4' },
          ),
          ex.translateWrite(
            'En invierno hace frío y nieva.',
            'Im Winter ist es kalt und es schneit.',
            ['de-winter', 'de-kalt', 'de-es-schneit'],
            {
              id: 'de.ex.0d0zruj0ctw22h',
              acceptedAnswers: ['Im Winter ist es kalt, und es schneit.'],
            },
          ),
          ex.shortAnswer(
            'Wie ist das Wetter im Sommer?',
            '¿Qué tiempo hace en verano? (Responde que hace calor y hay sol.)',
            'Im Sommer ist es warm und die Sonne scheint.',
            [
              'Es ist warm und die Sonne scheint.',
              'Im Sommer ist es heiß und die Sonne scheint.',
              'Es ist heiß und die Sonne scheint.',
            ],
            ['de-sommer', 'de-warm'],
            { id: 'de.ex.6l4a0xx1vy2r3n' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Julio: ¿verano o invierno?',
        objective: 'Comparar el clima del hemisferio norte y el del sur.',
        intro: {
          explanation:
            'Alemania está en el hemisferio norte: im Dezember ist Winter, im Juli ist Sommer. En Argentina, Chile o Uruguay es al revés: im Juli ist dort Winter. Por eso en Alemania la Navidad es con frío y a veces con nieve. Cuando la frase empieza con otra palabra, el es de «es ist Winter» puede desaparecer: in Deutschland ist im Dezember Winter.',
          examples: [
            {
              target: 'In Deutschland ist im Dezember Winter.',
              base: 'En Alemania, en diciembre es invierno.',
            },
            {
              target: 'In Argentinien ist im Juli Winter.',
              base: 'En Argentina, en julio es invierno.',
            },
          ],
        },
        takeaways: [
          'Explicas que en el hemisferio norte las estaciones van al revés: im Juli ist Sommer.',
          'Describes el clima de cada estación con es ist, es regnet y es schneit.',
        ],
        exercises: [
          question(
            'de.ex.xwch3v22326ziv',
            POSTKARTE,
            '¿Qué estación es en julio en Argentina?',
            'Invierno.',
            ['Verano.', 'Primavera.', 'Otoño.'],
            ['de-winter'],
            'Lukas escribe «Hier ist im Juli Winter!».',
          ),
          question(
            'de.ex.h34nurq9dkbuj5',
            POSTKARTE,
            '¿Cómo es diciembre en Argentina, según Lukas?',
            'Hace mucho calor.',
            ['Hace frío y nieva.', 'Llueve mucho.', 'Hace diez grados.'],
            ['de-heiss'],
            'La postal dice «Im Dezember ist es hier heiß».',
          ),
          ex.listenChoice(
            'In Argentinien ist im Juli Winter.',
            [
              'In Argentinien ist im Juli Sommer.',
              'In Deutschland ist im Juli Winter.',
              'In Argentinien ist im Juni Winter.',
            ],
            ['de-winter'],
            { id: 'de.ex.eacyspzq9fwbln' },
          ),
          ex.fillBlank(
            'In Deutschland ist im Dezember ___.',
            'En Alemania, en diciembre es invierno.',
            'Winter',
            ['Sommer', 'Frühling', 'Herbst'],
            ['de-winter'],
            { id: 'de.ex.h0l0spsed1x846', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Im Sommer ist es in Spanien sehr ___.',
            'En verano en España hace mucho calor.',
            'heiß',
            ['kalt', 'bewölkt', 'Wetter'],
            ['de-heiss'],
            { id: 'de.ex.apvhm1iu6fgi0c', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['die Sonne', 'el sol'],
              ['der Regen', 'la lluvia'],
              ['der Wind', 'el viento'],
              ['der Schnee', 'la nieve'],
            ],
            ['de-sonne', 'de-regen', 'de-wind', 'de-schnee'],
            { id: 'de.ex.7py6cc3jh3h41d' },
          ),
          ex.orderWords(
            'Im Herbst ist es oft bewölkt.',
            'En otoño suele estar nublado.',
            ['de-herbst', 'de-bewolkt'],
            { id: 'de.ex.prblw529035z2s' },
          ),
          ex.listenChoice(
            'Heute ist es kalt und es gibt viel Wind.',
            [
              'Heute ist es warm und es gibt viel Wind.',
              'Heute ist es kalt und es regnet.',
              'Heute ist es kalt und bewölkt.',
            ],
            ['de-kalt', 'de-wind'],
            { id: 'de.ex.vznmf45hlkhzt5' },
          ),
          ex.translateWrite(
            'En Alemania, en agosto hace calor.',
            'In Deutschland ist es im August warm.',
            ['de-warm'],
            {
              id: 'de.ex.1abachce9920x0',
              acceptedAnswers: ['Im August ist es in Deutschland warm.'],
            },
          ),
          ex.shortAnswer(
            'Wie ist das Wetter im Winter in Deutschland?',
            '¿Qué tiempo hace en invierno en Alemania? (Responde que hace frío y nieva.)',
            'Es ist kalt und es schneit.',
            [
              'Im Winter ist es kalt und es schneit.',
              'Es ist kalt, und es schneit.',
              'In Deutschland ist es kalt und es schneit.',
            ],
            ['de-kalt', 'de-es-schneit'],
            { id: 'de.ex.ekwuar0qftfihq' },
          ),
        ],
      },
    ],
  },
};
