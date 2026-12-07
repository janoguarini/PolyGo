import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U2 «Viajes» (docs/DE_A1_A2.md): contar un viaje o unas vacaciones con el Perfekt con
 * sein (verbos de movimiento y bleiben: ich bin gefahren, wir sind geflogen, er ist geblieben), el
 * participio de los separables (ankommen → angekommen) y vor + tiempo (vor zwei Jahren = hace dos
 * años). Contraste: en español siempre se usa «haber»; en alemán, con movimiento, sein. fahren es ir
 * en un vehículo y gehen, ir (a pie o a un lugar cercano). besuchen (personas) frente a besichtigen
 * (lugares). Cultura: ans Meer / in die Berge, ins Ausland.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SOMMER = dialogue(
  'de.stim.a2-u2-sommer',
  'Lena y Paul se cuentan sus vacaciones de verano.',
  [
    ['Lena', 'Hallo, Paul! Wo hast du Urlaub gemacht?'],
    [
      'Paul',
      'Ich bin mit meinen Eltern nach Spanien geflogen. Wir sind zwei Wochen am Meer geblieben.',
    ],
    ['Lena', 'Schön! Seid ihr oft zum Strand gegangen?'],
    ['Paul', 'Ja, immer! Und du?'],
    [
      'Lena',
      'Ich bin mit meiner Schwester in die Berge gefahren, nach Österreich. Wir sind viel zu Fuß gegangen.',
    ],
  ],
);

const KOFFER = reading(
  'de.stim.a2-u2-koffer',
  'message',
  'Anna le escribe a Lukas desde Roma.',
  [
    'Hallo, Lukas!',
    'Gestern bin ich in Rom angekommen. Es ist meine erste Reise ins Ausland!',
    'Aber mein Koffer ist nicht angekommen.',
    'Heute habe ich eine Hose und ein Hemd gekauft.',
    'Bis bald, Anna',
  ],
  { from: 'Anna', to: 'Lukas' },
);

const WIEN = dialogue(
  'de.stim.a2-u2-wien',
  'Jonas se encuentra con Sophie después de sus vacaciones.',
  [
    ['Jonas', 'Hallo, Sophie! Wann bist du angekommen?'],
    ['Sophie', 'Gestern Abend. Wir sind vor einer Woche nach Wien geflogen.'],
    ['Jonas', 'Und was habt ihr gemacht?'],
    [
      'Sophie',
      'Wir haben ein Museum besichtigt und viel Kaffee getrunken. Ich habe auch Schuhe gekauft.',
    ],
    ['Jonas', 'Und dein Bruder?'],
    ['Sophie', 'Er ist in Wien geblieben. Er arbeitet jetzt dort!'],
  ],
);

export const DE_A2_U02: DeUnitDef = {
  names: [
    'Lena',
    'Paul',
    'Anna',
    'Lukas',
    'Jonas',
    'Sophie',
    'Max',
    'Berlin',
    'Hamburg',
    'Köln',
    'Wien',
    'Rom',
    'Österreich',
  ],
  support: ['ans'],
  unit: {
    position: 2,
    title: 'Viajes',
    titleEn: 'Reisen',
    description:
      'El Perfekt con sein: ich bin gefahren, wir sind geflogen, er ist geblieben. angekommen, vor zwei Jahren, Urlaub, Meer, Strand, Berg y Koffer.',
    emoji: '🧳',
    objective:
      'Puedes contar un viaje: adónde fuiste, cómo, cuándo llegaste, cuánto tiempo te quedaste y qué visitaste.',
    grammar: {
      title: 'El Perfekt con sein · vor + tiempo',
      explanation:
        'Los verbos de movimiento de un lugar a otro (fahren, gehen, fliegen, kommen, ankommen) y bleiben forman el Perfekt con sein, no con haben: ich bin gefahren, du bist gegangen, er ist geflogen, wir sind gekommen. En español siempre decimos «haber»; en alemán hay que elegir. En los verbos separables, ge- va en el medio: ankommen → angekommen. Para decir «hace» + tiempo se usa vor: vor zwei Jahren (hace dos años), vor einer Woche (hace una semana).',
      examples: [
        { target: 'Ich bin nach Berlin gefahren.', base: 'Fui a Berlín.' },
        {
          target: 'Vor zwei Jahren sind wir nach Spanien geflogen.',
          base: 'Hace dos años volamos a España.',
        },
        { target: 'Wann bist du angekommen?', base: '¿Cuándo llegaste?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U2). Sin revisión nativa: revisar «in den Urlaub fahren», «ans Meer fahren» y la traducción de gefahren como «ido en vehículo» frente a gegangen «ido». Apoyo: ans (nach, den, ins y am ya vienen de A1).',
    },
    words: [
      w(
        'de-gefahren',
        'gefahren',
        'ido en vehículo',
        'Wir sind nach Spanien gefahren.',
        'Fuimos a España (en coche, en tren…).',
        ['travel', 'past'],
        { acceptedTranslations: ['viajado', 'manejado'], emoji: '🚗' },
      ),
      w(
        'de-gegangen',
        'gegangen',
        'ido',
        'Gestern bin ich zu Fuß gegangen.',
        'Ayer fui a pie.',
        ['travel', 'past'],
        { acceptedTranslations: ['ido a pie'] },
      ),
      w(
        'de-geflogen',
        'geflogen',
        'volado',
        'Ich bin nach Argentinien geflogen.',
        'Volé a Argentina.',
        ['travel', 'past'],
        { acceptedTranslations: ['ido en avión'], emoji: '✈️' },
      ),
      w(
        'de-gekommen',
        'gekommen',
        'venido',
        'Paul ist vor einer Woche gekommen.',
        'Paul vino hace una semana.',
        ['travel', 'past'],
      ),
      w(
        'de-geblieben',
        'geblieben',
        'quedado',
        'Ich bin zu Hause geblieben.',
        'Me quedé en casa.',
        ['travel', 'past'],
      ),
      w(
        'de-angekommen',
        'angekommen',
        'llegado',
        'Wir sind um zehn Uhr angekommen.',
        'Llegamos a las diez.',
        ['travel', 'past'],
      ),
      w('de-reise', 'die Reise', 'el viaje', 'Die Reise ist lang.', 'El viaje es largo.', [
        'travel',
      ]),
      w(
        'de-urlaub',
        'der Urlaub',
        'las vacaciones',
        'Wir haben Urlaub am Meer gemacht.',
        'Tuvimos vacaciones en el mar.',
        ['travel'],
        { emoji: '🏖️' },
      ),
      w(
        'de-meer',
        'das Meer',
        'el mar',
        'Wir sind ans Meer gefahren.',
        'Fuimos al mar.',
        ['travel', 'nature'],
        { emoji: '🌊' },
      ),
      w(
        'de-berg',
        'der Berg',
        'la montaña',
        'Wir sind in die Berge gefahren.',
        'Fuimos a la montaña.',
        ['travel', 'nature'],
        { emoji: '⛰️' },
      ),
      w(
        'de-strand',
        'der Strand',
        'la playa',
        'Wir sind zum Strand gegangen.',
        'Fuimos a la playa.',
        ['travel', 'nature'],
      ),
      w(
        'de-koffer',
        'der Koffer',
        'la maleta',
        'Mein Koffer ist sehr groß.',
        'Mi maleta es muy grande.',
        ['travel'],
        { emoji: '🧳', acceptedTranslations: ['la valija'] },
      ),
      w(
        'de-ausland',
        'das Ausland',
        'el extranjero',
        'Ich bin ins Ausland gefahren.',
        'Viajé al extranjero.',
        ['travel'],
      ),
      w(
        'de-besichtigen',
        'besichtigen',
        'visitar (un lugar)',
        'Wir haben ein Museum besichtigt.',
        'Visitamos un museo.',
        ['travel'],
        { acceptedTranslations: ['recorrer'] },
      ),
      w(
        'de-vor',
        'vor',
        'hace (vor zwei Jahren)',
        'Vor zwei Jahren bin ich nach Berlin gefahren.',
        'Hace dos años fui a Berlín.',
        ['time'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich bin gefahren',
        objective: 'Contar adónde fuiste con el Perfekt con sein.',
        intro: {
          explanation:
            'Con los verbos de movimiento, el Perfekt se arma con sein, no con haben: ich bin gefahren, wir sind gegangen. En español siempre usamos «haber»; en alemán, si alguien va de un lugar a otro, va sein. Fahren es ir en un vehículo (coche, tren, autobús) y gehen, ir a pie o a un lugar. Para ir a una ciudad o un país se usa nach: nach Berlin, nach Spanien.',
          examples: [
            { target: 'Ich bin nach Berlin gefahren.', base: 'Fui a Berlín.' },
            { target: 'Gestern bin ich zu Fuß gegangen.', base: 'Ayer fui a pie.' },
          ],
        },
        takeaways: [
          'Usas sein con los verbos de movimiento: ich bin gefahren, wir sind gegangen.',
          'Dices adónde fuiste con nach + ciudad o país.',
        ],
        exercises: [
          ex.translationChoice('gegangen', 'ido', ['venido', 'comido', 'visto'], ['de-gegangen'], {
            id: 'de.ex.tubx82th6zaj3j',
          }),
          ex.translationChoice(
            'der Urlaub',
            'las vacaciones',
            ['el viaje', 'la semana', 'el trabajo'],
            ['de-urlaub'],
            { id: 'de.ex.19yxchptvdoa75' },
          ),
          ex.matchPairs(
            [
              ['gefahren', 'ido en vehículo'],
              ['gegangen', 'ido'],
              ['der Urlaub', 'las vacaciones'],
              ['gestern', 'ayer'],
            ],
            ['de-gefahren', 'de-gegangen', 'de-urlaub'],
            { id: 'de.ex.kunk2styypxx4u' },
          ),
          ex.listenChoice(
            'Wir sind nach Spanien gefahren.',
            [
              'Wir sind nach Deutschland gefahren.',
              'Ihr seid nach Spanien gefahren.',
              'Wir sind nach Spanien gegangen.',
            ],
            ['de-gefahren'],
            { id: 'de.ex.tm2v3jkr4i16mq' },
          ),
          ex.fillBlank(
            'Ich ___ zu Fuß gegangen.',
            'Fui a pie.',
            'bin',
            ['habe', 'hast', 'ist'],
            ['de-gegangen'],
            {
              id: 'de.ex.scrjxjsmh8sr3x',
              explanation: 'gehen es un verbo de movimiento: Perfekt con sein → ich bin gegangen.',
            },
          ),
          ex.fillBlank(
            'Letzten Sommer sind wir in den Urlaub ___.',
            'El verano pasado nos fuimos de vacaciones.',
            'gefahren',
            ['gegessen', 'gespielt', 'gekauft'],
            ['de-gefahren', 'de-urlaub'],
            {
              id: 'de.ex.1pa08awn3rsxl6',
              skill: 'vocabulary',
              explanation: 'Irse de vacaciones: in den Urlaub fahren → wir sind gefahren.',
            },
          ),
          ex.orderWords(
            'Am Samstag bin ich nach Berlin gefahren.',
            'El sábado fui a Berlín (en tren o en coche).',
            ['de-gefahren'],
            { id: 'de.ex.k8sij5dojvui2v' },
          ),
          ex.listenChoice(
            'Bist du gestern zu Fuß gegangen?',
            [
              'Bist du heute zu Fuß gegangen?',
              'Ist er gestern zu Fuß gegangen?',
              'Hast du gestern Fußball gespielt?',
            ],
            ['de-gegangen'],
            { id: 'de.ex.t3b087tnngdzx6' },
          ),
          ex.translateWrite(
            'Ayer fuimos a Hamburgo (en coche).',
            'Gestern sind wir nach Hamburg gefahren.',
            ['de-gefahren'],
            {
              id: 'de.ex.bzwapvzfel1uid',
              acceptedAnswers: ['Wir sind gestern nach Hamburg gefahren.'],
            },
          ),
          ex.shortAnswer(
            'Bist du gestern Auto gefahren?',
            '¿Ayer manejaste? (Responde que no, que fuiste a pie.)',
            'Nein, ich bin zu Fuß gegangen.',
            [
              'Nein, ich bin gestern zu Fuß gegangen.',
              'Nein, ich bin zu Fuss gegangen.',
              'Nein. Ich bin zu Fuß gegangen.',
            ],
            ['de-gegangen'],
            { id: 'de.ex.4df379grqm2wjt' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Vor zwei Jahren',
        objective: 'Decir cuándo viajaste con vor y cuándo llegaste.',
        intro: {
          explanation:
            'Vor + tiempo es nuestro «hace»: vor zwei Jahren (hace dos años), vor einer Woche (hace una semana). Fliegen y kommen también van con sein: ich bin geflogen, er ist gekommen. Ankommen (llegar) es separable: en el participio, ge- va en el medio: angekommen. La pregunta típica: Wann bist du angekommen?',
          examples: [
            {
              target: 'Vor zwei Jahren bin ich nach Spanien geflogen.',
              base: 'Hace dos años volé a España.',
            },
            { target: 'Wann bist du angekommen?', base: '¿Cuándo llegaste?' },
          ],
        },
        takeaways: [
          'Dices hace cuánto con vor: vor zwei Jahren, vor einer Woche.',
          'Usas geflogen, gekommen y angekommen con sein.',
        ],
        exercises: [
          ex.translationChoice(
            'geflogen',
            'volado',
            ['ido', 'venido', 'llegado'],
            ['de-geflogen'],
            { id: 'de.ex.ktsh75trxhag2w' },
          ),
          ex.translationChoice(
            'vor zwei Jahren',
            'hace dos años',
            ['dentro de dos años', 'tiene dos años', 'cada dos años'],
            ['de-vor'],
            {
              id: 'de.ex.7q0sss2lyocy7h',
              explanation: 'Vor + tiempo es «hace»: vor zwei Jahren = hace dos años.',
            },
          ),
          ex.matchPairs(
            [
              ['geflogen', 'volado'],
              ['gekommen', 'venido'],
              ['angekommen', 'llegado'],
              ['vor einer Woche', 'hace una semana'],
            ],
            ['de-geflogen', 'de-gekommen', 'de-angekommen', 'de-vor'],
            { id: 'de.ex.rxzyabehlw0bl5' },
          ),
          ex.listenChoice(
            'Wir sind um zehn Uhr angekommen.',
            [
              'Wir sind um zwölf Uhr angekommen.',
              'Wir sind um zehn Uhr gekommen.',
              'Sie sind um zehn Uhr angekommen.',
            ],
            ['de-angekommen'],
            { id: 'de.ex.s9itjbs291hhxf' },
          ),
          ex.fillBlank(
            'Der Zug ist um acht Uhr ___.',
            'El tren llegó a las ocho.',
            'angekommen',
            ['geflogen', 'gegangen', 'gespielt'],
            ['de-angekommen'],
            {
              id: 'de.ex.wd78yw694nqdv0',
              skill: 'vocabulary',
              explanation: 'Llegar es ankommen; el participio lleva ge- en el medio: angekommen.',
            },
          ),
          ex.fillBlank(
            'Ich bin vor drei Jahren nach Argentinien ___.',
            'Hace tres años volé a Argentina.',
            'geflogen',
            ['gefahren', 'gegessen', 'gekauft'],
            ['de-geflogen', 'de-vor'],
            { id: 'de.ex.1q9s8rkug0sfrd', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Paul ist ___ einer Woche gekommen.',
            'Paul vino hace una semana.',
            'vor',
            ['um', 'mit', 'in'],
            ['de-vor', 'de-gekommen'],
            { id: 'de.ex.ao8eksm70mtq0m', explanation: '«Hace» + tiempo: vor einer Woche.' },
          ),
          ex.orderWords(
            'Wann bist du nach Hause gekommen?',
            '¿Cuándo llegaste a casa?',
            ['de-gekommen'],
            { id: 'de.ex.4rx8v8lqm9id3s' },
          ),
          ex.translateWrite(
            'Hace dos años volé a Alemania.',
            'Vor zwei Jahren bin ich nach Deutschland geflogen.',
            ['de-vor', 'de-geflogen'],
            {
              id: 'de.ex.3s0l2nelv43imh',
              acceptedAnswers: ['Ich bin vor zwei Jahren nach Deutschland geflogen.'],
            },
          ),
          ex.shortAnswer(
            'Wann bist du angekommen?',
            '¿Cuándo llegaste? (Responde que llegaste hace una hora.)',
            'Ich bin vor einer Stunde angekommen.',
            ['Vor einer Stunde.', 'Vor einer Stunde bin ich angekommen.'],
            ['de-angekommen', 'de-vor'],
            { id: 'de.ex.7b1et9c06adte0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Am Meer, in den Bergen',
        objective: 'Contar dónde estuviste de vacaciones y cuánto te quedaste.',
        intro: {
          explanation:
            'Das Meer es el mar; der Strand, la playa, y der Berg, la montaña (en plural, die Berge). Para decir adónde: ans Meer, zum Strand, in die Berge. Bleiben (quedarse) también va con sein, aunque no haya movimiento: ich bin geblieben. En español «me quedé»; en alemán, ich bin geblieben.',
          examples: [
            {
              target: 'Wir sind zwei Wochen am Meer geblieben.',
              base: 'Nos quedamos dos semanas en el mar.',
            },
            { target: 'Wir sind zum Strand gegangen.', base: 'Fuimos a la playa.' },
          ],
        },
        takeaways: [
          'Nombras lugares de vacaciones: das Meer, der Strand, der Berg.',
          'Dices que te quedaste con ich bin geblieben.',
        ],
        exercises: [
          ex.translationChoice(
            'das Meer',
            'el mar',
            ['la montaña', 'la playa', 'el viaje'],
            ['de-meer'],
            { id: 'de.ex.82xvf2dwndyzbj' },
          ),
          ex.translationChoice(
            'geblieben',
            'quedado',
            ['ido', 'venido', 'dormido'],
            ['de-geblieben'],
            { id: 'de.ex.yssrdb7tpiwjgm' },
          ),
          ex.matchPairs(
            [
              ['das Meer', 'el mar'],
              ['der Strand', 'la playa'],
              ['der Berg', 'la montaña'],
              ['geblieben', 'quedado'],
            ],
            ['de-meer', 'de-strand', 'de-berg', 'de-geblieben'],
            { id: 'de.ex.7zm9cm77mhm7i6' },
          ),
          ex.listenChoice(
            'Wir sind zum Strand gegangen.',
            [
              'Wir sind zum Bahnhof gegangen.',
              'Wir sind am Strand geblieben.',
              'Ihr seid zum Strand gegangen.',
            ],
            ['de-strand', 'de-gegangen'],
            { id: 'de.ex.dmvo7b8vlonx9g' },
          ),
          ex.fillBlank(
            'Am Sonntag ___ ich zu Hause geblieben.',
            'El domingo me quedé en casa.',
            'bin',
            ['habe', 'hat', 'sind'],
            ['de-geblieben'],
            {
              id: 'de.ex.jfngh435xo3v6m',
              explanation: 'bleiben va con sein aunque no haya movimiento: ich bin geblieben.',
            },
          ),
          ex.orderWords(
            'Wir sind zwei Wochen am Meer geblieben.',
            'Nos quedamos dos semanas en el mar.',
            ['de-meer', 'de-geblieben'],
            { id: 'de.ex.m6lddfholhkwij' },
          ),
          question(
            'de.ex.nmqsbziwmrnpy4',
            SOMMER,
            '¿Cuánto tiempo se quedó Paul en el mar?',
            'Dos semanas.',
            ['Una semana.', 'Dos días.', 'Un mes.'],
            ['de-meer', 'de-geblieben'],
            'Paul dice «Wir sind zwei Wochen am Meer geblieben».',
          ),
          question(
            'de.ex.62gjo2oq3rlyls',
            SOMMER,
            '¿Adónde fue Lena?',
            'A la montaña, en Austria, con su hermana.',
            ['Al mar, en España.', 'A la playa con Paul.', 'A Berlín con sus padres.'],
            ['de-berg', 'de-gefahren'],
            'Lena cuenta «Ich bin mit meiner Schwester in die Berge gefahren, nach Österreich».',
          ),
          ex.translateWrite(
            'El fin de semana pasado fuimos a la montaña.',
            'Letztes Wochenende sind wir in die Berge gefahren.',
            ['de-berg', 'de-gefahren'],
            {
              id: 'de.ex.gl36gxhw2713fu',
              acceptedAnswers: [
                'Wir sind letztes Wochenende in die Berge gefahren.',
                'Letztes Wochenende sind wir in die Berge gegangen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Bist du zu Hause geblieben?',
            '¿Te quedaste en casa? (Responde que no, que fuiste a la playa.)',
            'Nein, ich bin zum Strand gegangen.',
            [
              'Nein, ich bin an den Strand gegangen.',
              'Nein, ich bin zum Strand gefahren.',
              'Nein, ich bin an den Strand gefahren.',
            ],
            ['de-strand', 'de-geblieben'],
            { id: 'de.ex.ooyv53dzkizuxv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Die Reise ins Ausland',
        objective: 'Hablar del viaje, la maleta y el extranjero.',
        intro: {
          explanation:
            'Die Reise es el viaje; der Koffer, la maleta. Das Ausland es «el extranjero»: ins Ausland (al extranjero, con movimiento) e im Ausland (en el extranjero). Ojo con el género: der Koffer es masculino, aunque «maleta» sea femenino. Para desear buen viaje se dice gute Reise!',
          examples: [
            { target: 'Mein Koffer ist nicht angekommen.', base: 'Mi maleta no llegó.' },
            { target: 'Ich bin ins Ausland gefahren.', base: 'Viajé al extranjero.' },
          ],
        },
        takeaways: [
          'Hablas del viaje con die Reise, der Koffer y das Ausland.',
          'Distingues ins Ausland (adónde) e im Ausland (dónde).',
        ],
        exercises: [
          ex.translationChoice(
            'die Reise',
            'el viaje',
            ['las vacaciones', 'la maleta', 'la playa'],
            ['de-reise'],
            { id: 'de.ex.5ua6ra7c0ohhpb' },
          ),
          ex.translationChoice(
            'der Koffer',
            'la maleta',
            ['la llave', 'el viaje', 'el tren'],
            ['de-koffer'],
            { id: 'de.ex.i2f2tf426g496r' },
          ),
          ex.matchPairs(
            [
              ['die Reise', 'el viaje'],
              ['der Koffer', 'la maleta'],
              ['das Ausland', 'el extranjero'],
              ['der Urlaub', 'las vacaciones'],
            ],
            ['de-reise', 'de-koffer', 'de-ausland', 'de-urlaub'],
            { id: 'de.ex.j3yxdr30n4jfl6' },
          ),
          ex.listenChoice(
            'Mein Koffer ist nicht angekommen.',
            [
              'Mein Koffer ist sehr groß.',
              'Dein Koffer ist nicht angekommen.',
              'Mein Zug ist nicht angekommen.',
            ],
            ['de-koffer', 'de-angekommen'],
            { id: 'de.ex.i5rhxk16m4dppu' },
          ),
          ex.fillBlank(
            'Letztes Jahr bin ich ins ___ gefahren.',
            'El año pasado viajé al extranjero.',
            'Ausland',
            ['Reise', 'Koffer', 'Urlaub'],
            ['de-ausland'],
            { id: 'de.ex.d732c9ithquaj5', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Wir haben eine Reise ins Ausland gemacht.',
            'Hicimos un viaje al extranjero.',
            ['de-reise', 'de-ausland'],
            { id: 'de.ex.u9kpggmpb87y4n' },
          ),
          question(
            'de.ex.b2n2wzgx8vpff7',
            KOFFER,
            '¿Qué problema tuvo Anna?',
            'Su maleta no llegó.',
            ['Perdió el tren.', 'No tiene hotel.', 'Llegó tarde a Roma.'],
            ['de-koffer', 'de-angekommen'],
            'Anna escribe «Aber mein Koffer ist nicht angekommen».',
          ),
          question(
            'de.ex.l9qda29qjzjz1s',
            KOFFER,
            '¿Qué hizo Anna hoy?',
            'Compró un pantalón y una camisa.',
            ['Visitó un museo.', 'Volvió a casa.', 'Compró una maleta nueva.'],
            ['de-reise'],
            'Escribe «Heute habe ich eine Hose und ein Hemd gekauft»: no tiene su ropa.',
          ),
          ex.translateWrite(
            'Mi maleta es muy grande.',
            'Mein Koffer ist sehr groß.',
            ['de-koffer'],
            { id: 'de.ex.uvcug385hezgls', acceptedAnswers: ['Mein Koffer ist sehr gross.'] },
          ),
          ex.shortAnswer(
            'Wann bist du ins Ausland gefahren?',
            '¿Cuándo viajaste al extranjero? (Responde: hace un año.)',
            'Vor einem Jahr.',
            [
              'Ich bin vor einem Jahr ins Ausland gefahren.',
              'Vor einem Jahr bin ich ins Ausland gefahren.',
              'Ich bin vor einem Jahr ins Ausland geflogen.',
            ],
            ['de-ausland', 'de-vor'],
            { id: 'de.ex.6qjm46r647ywgo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Was hast du besichtigt?',
        objective: 'Contar qué visitaste y armar el relato completo de un viaje.',
        intro: {
          explanation:
            'Besichtigen es visitar un lugar (un museo, una ciudad); besuchen, visitar a una persona. Como no es movimiento, va con haben y su participio no lleva ge-: wir haben das Museum besichtigt. En un mismo relato se mezclan los dos auxiliares: Wir sind nach Köln gefahren und haben das Museum besichtigt.',
          examples: [
            { target: 'Wir haben ein Museum besichtigt.', base: 'Visitamos un museo.' },
            {
              target: 'Ich bin nach Köln gefahren und habe meine Oma besucht.',
              base: 'Fui a Colonia y visité a mi abuela.',
            },
          ],
        },
        takeaways: [
          'Usas besichtigen para lugares y besuchen para personas.',
          'Eliges haben o sein según el verbo en un mismo relato.',
        ],
        exercises: [
          question(
            'de.ex.bsyde6l6ukiajo',
            WIEN,
            '¿Cuándo volvió Sophie?',
            'Ayer por la noche.',
            ['Hace una semana.', 'Hoy a la mañana.', 'Todavía no volvió.'],
            ['de-angekommen'],
            'Jonas pregunta «Wann bist du angekommen?» y ella responde «Gestern Abend».',
          ),
          question(
            'de.ex.y7icuw9z4lrk02',
            WIEN,
            '¿Qué hizo el hermano de Sophie?',
            'Se quedó en Viena: ahora trabaja allí.',
            ['Volvió con Sophie.', 'Visitó un museo.', 'Voló a Viena ayer.'],
            ['de-geblieben'],
            'Sophie dice «Er ist in Wien geblieben. Er arbeitet jetzt dort!».',
          ),
          ex.translationChoice(
            'besichtigen',
            'visitar (un lugar)',
            ['comprar', 'viajar', 'quedarse'],
            ['de-besichtigen'],
            { id: 'de.ex.eoi169ev4f28h1' },
          ),
          ex.fillBlank(
            'Wir haben das Museum ___.',
            'Visitamos el museo.',
            'besichtigt',
            ['besichtigen', 'gegangen', 'gefahren'],
            ['de-besichtigen'],
            {
              id: 'de.ex.nw2gtv5pf99elt',
              explanation: 'besichtigen → besichtigt, sin ge- (como besuchen → besucht).',
            },
          ),
          ex.listenChoice(
            'Wir sind nach Köln gefahren und haben das Museum besichtigt.',
            [
              'Wir sind nach Köln gefahren und haben das Museum besucht.',
              'Wir sind nach Köln geflogen und haben das Museum besichtigt.',
              'Ihr seid nach Köln gefahren und habt das Museum besichtigt.',
            ],
            ['de-gefahren', 'de-besichtigen'],
            { id: 'de.ex.dumqu054hmewk0' },
          ),
          ex.fillBlank(
            'Gestern ___ wir das Museum besichtigt.',
            'Ayer visitamos el museo.',
            'haben',
            ['sind', 'seid', 'ist'],
            ['de-besichtigen'],
            {
              id: 'de.ex.q45wpnp8athptr',
              explanation: 'besichtigen no es un verbo de movimiento: va con haben.',
            },
          ),
          ex.orderWords(
            'Vor einem Jahr sind wir nach Spanien geflogen.',
            'Hace un año volamos a España.',
            ['de-vor', 'de-geflogen'],
            { id: 'de.ex.tbgdiddaps6nuj' },
          ),
          ex.matchPairs(
            [
              ['besichtigen', 'visitar (un lugar)'],
              ['geflogen', 'volado'],
              ['angekommen', 'llegado'],
              ['das Ausland', 'el extranjero'],
            ],
            ['de-besichtigen', 'de-geflogen', 'de-angekommen', 'de-ausland'],
            { id: 'de.ex.tidaqvwokooeks' },
          ),
          ex.translateWrite(
            'El verano pasado fuimos a Alemania y visitamos Berlín.',
            'Letzten Sommer sind wir nach Deutschland gefahren und haben Berlin besichtigt.',
            ['de-gefahren', 'de-besichtigen'],
            {
              id: 'de.ex.yau4m5nqam87y5',
              acceptedAnswers: [
                'Letzten Sommer sind wir nach Deutschland geflogen und haben Berlin besichtigt.',
                'Wir sind letzten Sommer nach Deutschland gefahren und haben Berlin besichtigt.',
                'Wir sind letzten Sommer nach Deutschland geflogen und haben Berlin besichtigt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was hast du im Urlaub gemacht?',
            '¿Qué hiciste en las vacaciones? (Responde que fuiste al mar.)',
            'Ich bin ans Meer gefahren.',
            [
              'Ich bin ans Meer geflogen.',
              'Ich bin an das Meer gefahren.',
              'Ich bin zum Meer gefahren.',
            ],
            ['de-meer', 'de-urlaub'],
            { id: 'de.ex.zbwznxyi5ec79c' },
          ),
        ],
      },
    ],
  },
};
