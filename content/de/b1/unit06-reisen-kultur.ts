import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U6 «Viajes y cultura» (docs/DE_B1.md §3): lugares de interés (casco antiguo, palacios,
 * castillos, monumentos), alojamiento (albergue juvenil), visitas guiadas y guías de viaje, el tren
 * (retrasos, transbordos), paisajes y regiones, la frontera y el documento de identidad.
 * Gramática: el genitivo (des Regens, der Stadt: masculino y neutro des + -s / -es; femenino y plural
 * der) y las preposiciones con genitivo wegen («a causa de»), trotz («a pesar de») y während
 * («durante»); preguntas indirectas corteses (Können Sie mir sagen, wo…? Wissen Sie, ob…?).
 * Diferencia con el español: el genitivo va detrás y sin «de» (die Altstadt der Stadt = «el casco
 * antiguo de la ciudad»); en el habla, muchos dicen wegen dem Regen (dativo), pero lo escrito y lo
 * estándar es el genitivo.
 * Cultura: Bamberg y su ayuntamiento en el río, Salzburgo y Mozart, el tren alemán y sus retrasos,
 * el lago de Constanza entre tres países, Basilea en la frontera, el Rin con sus castillos, la Selva
 * Negra.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const BAMBERG = reading(
  'de.stim.b1-u6-bamberg',
  'description',
  'En una guía de viaje, una página sobre Bamberg.',
  [
    'Bamberg liegt in Bayern, nicht weit von Nürnberg.',
    'Die Altstadt von Bamberg ist sehr alt und sehr schön.',
    'Eine berühmte Sehenswürdigkeit der Stadt ist das alte Rathaus: Es steht mitten im Fluss!',
    'Auf einem Berg über der Altstadt steht der Dom.',
    'Nicht weit von Bamberg gibt es auch ein Schloss und viele kleine Burgen.',
    'Bamberg ist klein: Die Sehenswürdigkeiten der Altstadt kann man an einem Tag zu Fuß besichtigen.',
  ],
  { title: 'Bamberg an einem Tag' },
);

const INFO = dialogue(
  'de.stim.b1-u6-info',
  'En la oficina de turismo de Salzburgo, Pablo pregunta por alojamiento y visitas.',
  [
    ['Pablo', 'Guten Tag! Können Sie mir sagen, wo ich eine billige Unterkunft finde?'],
    [
      'Frau Gruber',
      'Gern. Die Jugendherberge ist nicht weit vom Bahnhof. Eine Nacht kostet 35 Euro.',
    ],
    ['Pablo', 'Super. Und wissen Sie, ob es heute eine Führung durch die Altstadt gibt?'],
    ['Frau Gruber', 'Ja, um zwei Uhr. Die Führung dauert zwei Stunden.'],
    ['Pablo', 'Können Sie mir auch sagen, wo das Mozart-Haus ist?'],
    ['Frau Gruber', 'In der Altstadt. Hier ist ein Reiseführer mit vielen Sehenswürdigkeiten.'],
    ['Pablo', 'Vielen Dank!'],
  ],
  DE_B1_RATE,
);

const BAHNHOF = dialogue(
  'de.stim.b1-u6-bahnhof',
  'En la estación de Fráncfort, Lena y Marco esperan el tren a Friburgo.',
  [
    ['Marco', 'Lena, unser Zug hat dreißig Minuten Verspätung.'],
    ['Lena', 'Oh nein! Warum?'],
    ['Marco', 'Wegen des Wetters. Es gibt sehr viel Schnee.'],
    ['Lena', 'Dann erreichen wir den Zug in Karlsruhe nicht. Dort müssen wir doch umsteigen!'],
    [
      'Marco',
      'Kein Problem. Wir können auch in Mannheim umsteigen. Das habe ich in der App gesehen.',
    ],
    ['Lena', 'Gut. Und wann sind wir dann in Freiburg?'],
    ['Marco', 'Um acht, nicht um sieben.'],
    ['Lena', 'Das ist trotzdem besser als nichts!'],
  ],
  DE_B1_RATE,
);

const BODENSEE = reading(
  'de.stim.b1-u6-bodensee',
  'post',
  'Tobias cuenta en una red social sus vacaciones en el lago de Constanza.',
  [
    'Während des Urlaubs waren wir eine Woche am Bodensee.',
    'Die Gegend ist wunderbar: Von hier sieht man drei Länder, Deutschland, Österreich und die Schweiz.',
    'Die Landschaft mit den Bergen und dem See ist sehr schön.',
    'Trotz des Regens sind wir jeden Tag gewandert.',
    'Am Mittwoch sind wir mit dem Schiff nach Bregenz in Österreich gefahren.',
    'Das war ein unvergesslicher Urlaub!',
  ],
  { title: 'Eine Woche am Bodensee', from: 'Tobias' },
);

const GRENZE = dialogue(
  'de.stim.b1-u6-grenze',
  'En el tren de Múnich a Salzburgo, un policía habla con Carmen en la frontera.',
  [
    ['Polizist', 'Guten Tag, Kontrolle an der Grenze. Ihren Ausweis, bitte.'],
    ['Carmen', 'Einen Moment, bitte … Hier ist er.'],
    ['Polizist', 'Danke. Woher kommen Sie?'],
    ['Carmen', 'Aus Spanien. Ich mache eine Reise durch Deutschland und Österreich.'],
    ['Polizist', 'Und was machen Sie in Salzburg?'],
    [
      'Carmen',
      'Ich besichtige die Altstadt und die Burg. Können Sie mir sagen, wie lange der Zug noch braucht?',
    ],
    [
      'Polizist',
      'Noch zwanzig Minuten. Wegen der Kontrolle haben wir ein bisschen Verspätung. Gute Reise!',
    ],
  ],
  DE_B1_RATE,
);

export const DE_B1_U06: DeUnitDef = {
  names: [
    'Bamberg',
    'Nürnberg',
    'Bayern',
    'Salzburg',
    'Pablo',
    'Gruber',
    'Mozart',
    'Lena',
    'Marco',
    'Frankfurt',
    'Karlsruhe',
    'Mannheim',
    'Freiburg',
    'Tobias',
    'Bodensee',
    'Bregenz',
    'Carmen',
    'Schwarzwald',
    'Rhein',
    'Basel',
    'Frankreich',
    'Österreich',
    'Schweiz',
    'Wien',
    'Köln',
    'Dresden',
    'Heidelberg',
  ],
  support: [
    'rathaus',
    'mitten',
    'fluss',
    'dom',
    'durch',
    'dauern',
    'wunderbar',
    'land',
    'gewandert',
    'schiff',
    'kontrolle',
    'moment',
    'könig',
    'beginnen',
    'des',
    'wissen',
  ],
  unit: {
    position: 6,
    title: 'Viajes y cultura',
    titleEn: 'Reisen und Kultur',
    description:
      'Viaja por Alemania, Austria y Suiza: lugares de interés, alojamiento, visitas guiadas, trenes con retraso y transbordo, paisajes y fronteras. Usa el genitivo (des Regens, der Stadt), wegen, trotz y während, y pregunta con cortesía (Können Sie mir sagen, wo…?).',
    emoji: '🏰',
    objective:
      'Puedes planear un viaje, preguntar con cortesía por alojamiento y visitas, explicar por qué cambia un plan (wegen, trotz) y contar un viaje por una región.',
    grammar: {
      title: 'Genitivo (des, der) · wegen, trotz, während · Können Sie mir sagen, wo…?',
      explanation:
        'El genitivo dice «de quién o de qué» y va detrás: die Altstadt der Stadt («el casco antiguo de la ciudad»), das Schloss des Königs («el palacio del rey»). Masculino y neutro: des + -s o -es en el sustantivo (des Regens, des Dorfes); femenino y plural: der, sin cambio (der Stadt, der Burgen). Con nombres de lugar se suele decir von: die Altstadt von Bamberg. Wegen («a causa de»), trotz («a pesar de») y während («durante») van con genitivo: wegen des Regens, trotz der Verspätung, während des Urlaubs. En el habla se oye wegen dem Regen (dativo), pero lo estándar es el genitivo. Para preguntar con cortesía: Können Sie mir sagen, wo…? / Wissen Sie, ob…?, con el verbo al final.',
      examples: [
        {
          target: 'Wegen des Regens bleiben wir zu Hause.',
          base: 'A causa de la lluvia, nos quedamos en casa.',
        },
        {
          target: 'Trotz der Verspätung sind wir um acht angekommen.',
          base: 'A pesar del retraso, llegamos a las ocho.',
        },
        {
          target: 'Können Sie mir sagen, wo die Jugendherberge ist?',
          base: '¿Puede decirme dónde está el albergue juvenil?',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U6). Sin revisión nativa: «das Schloss» traducido como «el palacio» y «die Burg» como «el castillo» (en español a Neuschwanstein se le dice «castillo»; se separan para que el repaso no las confunda); «die Sehenswürdigkeit» como «el lugar de interés»; «der Reiseführer» como «la guía de viaje» (también es la persona, el guía: se acepta «el guía turístico»); «der Ausweis» como «el documento de identidad»; «in einer Jugendherberge schlafen» (¿mejor «übernachten», que no está enseñado?); «Dort müssen wir doch umsteigen!» (doch de reproche suave); «Kontrolle an der Grenze» como fórmula de un policía (en el espacio Schengen los controles son ocasionales); el genitivo «trotz des Regens» frente al coloquial «trotz dem Regen». Bamberg: el ayuntamiento antiguo (Altes Rathaus) está sobre el río Regnitz: «mitten im Fluss» es una simplificación.',
    },
    words: [
      w(
        'de-wegen',
        'wegen',
        'a causa de',
        'Wegen des Regens bleiben wir zu Hause.',
        'A causa de la lluvia, nos quedamos en casa.',
        ['travel'],
        { acceptedTranslations: ['por', 'debido a'] },
      ),
      w(
        'de-trotz',
        'trotz',
        'a pesar de',
        'Trotz des Regens wandern wir im Schwarzwald.',
        'A pesar de la lluvia, caminamos por la Selva Negra.',
        ['travel'],
      ),
      w(
        'de-sehenswurdigkeit',
        'die Sehenswürdigkeit',
        'el lugar de interés',
        'Der Dom in Köln ist eine berühmte Sehenswürdigkeit.',
        'La catedral de Colonia es un lugar de interés famoso.',
        ['travel'],
        {
          emoji: '📸',
          acceptedTranslations: ['la atracción turística', 'el atractivo turístico'],
          acceptedTexts: ['die Sehenswuerdigkeit'],
        },
      ),
      w(
        'de-unterkunft',
        'die Unterkunft',
        'el alojamiento',
        'Wir suchen eine billige Unterkunft in Dresden.',
        'Buscamos un alojamiento barato en Dresde.',
        ['travel'],
        { emoji: '🛏️' },
      ),
      w(
        'de-jugendherberge',
        'die Jugendherberge',
        'el albergue juvenil',
        'Die Jugendherberge ist billig und gemütlich.',
        'El albergue juvenil es barato y acogedor.',
        ['travel'],
        { acceptedTranslations: ['el albergue', 'el hostal'] },
      ),
      w(
        'de-fuhrung',
        'die Führung',
        'la visita guiada',
        'Um zehn Uhr gibt es eine Führung durch das Schloss.',
        'A las diez hay una visita guiada por el palacio.',
        ['travel'],
        { acceptedTexts: ['die Fuehrung'] },
      ),
      w(
        'de-denkmal',
        'das Denkmal',
        'el monumento',
        'Das Denkmal ist sehr alt.',
        'El monumento es muy antiguo.',
        ['travel'],
        { emoji: '🗽' },
      ),
      w(
        'de-altstadt',
        'die Altstadt',
        'el casco antiguo',
        'Die Altstadt von Bamberg ist sehr schön.',
        'El casco antiguo de Bamberg es muy lindo.',
        ['travel'],
        { acceptedTranslations: ['el centro histórico'] },
      ),
      w(
        'de-schloss',
        'das Schloss',
        'el palacio',
        'Das Schloss in Heidelberg ist sehr berühmt.',
        'El palacio de Heidelberg es muy famoso.',
        ['travel'],
        { acceptedTexts: ['das Schloß'] },
      ),
      w(
        'de-burg',
        'die Burg',
        'el castillo',
        'Über dem Rhein steht eine alte Burg.',
        'Sobre el Rin hay un castillo antiguo.',
        ['travel'],
        { emoji: '🏰', acceptedTranslations: ['la fortaleza'] },
      ),
      w(
        'de-gegend',
        'die Gegend',
        'la zona',
        'Die Gegend um den Bodensee ist sehr schön.',
        'La zona alrededor del lago de Constanza es muy linda.',
        ['travel'],
        { acceptedTranslations: ['la región', 'los alrededores'] },
      ),
      w(
        'de-landschaft',
        'die Landschaft',
        'el paisaje',
        'Die Landschaft im Schwarzwald ist sehr schön.',
        'El paisaje de la Selva Negra es muy lindo.',
        ['travel'],
        { emoji: '🏞️' },
      ),
      w(
        'de-grenze',
        'die Grenze',
        'la frontera',
        'Basel liegt an der Grenze zu Frankreich.',
        'Basilea está en la frontera con Francia.',
        ['travel'],
      ),
      w(
        'de-ausweis',
        'der Ausweis',
        'el documento de identidad',
        'An der Grenze brauchst du deinen Ausweis.',
        'En la frontera necesitas tu documento de identidad.',
        ['travel'],
        { emoji: '🪪', acceptedTranslations: ['la identificación', 'el carnet de identidad'] },
      ),
      w(
        'de-umsteigen',
        'umsteigen',
        'hacer transbordo',
        'In Mannheim müssen wir umsteigen.',
        'En Mannheim tenemos que hacer transbordo.',
        ['travel'],
        { acceptedTranslations: ['cambiar de tren', 'transbordar'] },
      ),
      w(
        'de-verspatung',
        'die Verspätung',
        'el retraso',
        'Der Zug hat zwanzig Minuten Verspätung.',
        'El tren tiene veinte minutos de retraso.',
        ['travel'],
        { emoji: '⏰', acceptedTranslations: ['la demora'], acceptedTexts: ['die Verspaetung'] },
      ),
      w(
        'de-reisefuhrer',
        'der Reiseführer',
        'la guía de viaje',
        'Ich habe einen Reiseführer über Wien gekauft.',
        'Me compré una guía de viaje sobre Viena.',
        ['travel'],
        {
          emoji: '📖',
          acceptedTranslations: ['el guía turístico'],
          acceptedTexts: ['der Reisefuehrer'],
        },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Die Altstadt der Stadt',
        objective: 'Hablar de lugares de interés y decir «de quién o de qué» con el genitivo.',
        intro: {
          explanation:
            'El genitivo va detrás de la palabra y dice «de quién o de qué»: die Sehenswürdigkeiten der Stadt («los lugares de interés de la ciudad»). Masculino y neutro llevan des y el sustantivo suma -s o -es: das Schloss des Königs, das Zentrum des Dorfes. Femenino y plural llevan der, sin cambio: die Altstadt der Stadt. Con nombres de ciudad es más común von: die Altstadt von Bamberg.',
          examples: [
            {
              target: 'Wir besichtigen die Sehenswürdigkeiten der Stadt.',
              base: 'Visitamos los lugares de interés de la ciudad.',
            },
            {
              target: 'Das ist das Schloss des Königs.',
              base: 'Ese es el palacio del rey.',
            },
          ],
        },
        takeaways: [
          'Dices «de quién o de qué» con des + -s (masculino y neutro) o der (femenino y plural).',
          'Hablas de lugares de interés: Altstadt, Schloss, Burg, Denkmal.',
        ],
        exercises: [
          ex.translationChoice(
            'die Sehenswürdigkeit',
            'el lugar de interés',
            ['el viaje', 'el museo', 'la ciudad'],
            ['de-sehenswurdigkeit'],
            { id: 'de.ex.e8ahmfm1xlnn6h' },
          ),
          ex.matchPairs(
            [
              ['die Altstadt', 'el casco antiguo'],
              ['das Schloss', 'el palacio'],
              ['die Burg', 'el castillo'],
              ['das Denkmal', 'el monumento'],
            ],
            ['de-altstadt', 'de-schloss', 'de-burg', 'de-denkmal'],
            { id: 'de.ex.d76y36usc88ujz' },
          ),
          ex.listenChoice(
            'Wir besichtigen die Sehenswürdigkeiten der Stadt.',
            [
              'Wir besichtigen die Altstadt der Stadt.',
              'Wir besichtigen die Sehenswürdigkeiten des Dorfes.',
              'Wir besuchen die Sehenswürdigkeiten der Stadt.',
            ],
            ['de-sehenswurdigkeit'],
            { id: 'de.ex.wyzsh6e2ytww76' },
          ),
          ex.fillBlank(
            'Das ist das Schloss ___ Königs.',
            'Ese es el palacio del rey.',
            'des',
            ['der', 'dem', 'den'],
            ['de-schloss'],
            {
              id: 'de.ex.qec88bnyluexi6',
              explanation: 'Der König es masculino: en genitivo, des Königs (con -s).',
            },
          ),
          ex.fillBlank(
            'Die Altstadt ___ Stadt ist sehr schön.',
            'El casco antiguo de la ciudad es muy lindo.',
            'der',
            ['des', 'die', 'dem'],
            ['de-altstadt'],
            {
              id: 'de.ex.1bbn8d6zp1t8fh',
              explanation: 'Die Stadt es femenino: en genitivo, der Stadt.',
            },
          ),
          ex.orderWords(
            'Über dem Rhein steht eine alte Burg.',
            'Sobre el Rin hay un castillo antiguo.',
            ['de-burg'],
            { id: 'de.ex.elx8bytqtlkdru' },
          ),
          question(
            'de.ex.0u913bqe3t5gbd',
            BAMBERG,
            '¿Qué tiene de especial el ayuntamiento antiguo de Bamberg?',
            'Está en medio del río.',
            ['Está sobre una montaña.', 'Es el edificio más alto de la ciudad.', 'Es un castillo.'],
            ['de-sehenswurdigkeit'],
            'La guía dice «das alte Rathaus: Es steht mitten im Fluss!».',
          ),
          question(
            'de.ex.lyu292b8k6qdcs',
            BAMBERG,
            '¿Cuánto tiempo hace falta para ver los lugares de interés del casco antiguo?',
            'Un día, a pie.',
            ['Una semana.', 'Dos días en bicicleta.', 'Una hora en autobús.'],
            ['de-altstadt'],
            'La guía dice que se pueden visitar «an einem Tag zu Fuß».',
          ),
          ex.translateWrite(
            'El casco antiguo de Bamberg es muy lindo.',
            'Die Altstadt von Bamberg ist sehr schön.',
            ['de-altstadt'],
            { id: 'de.ex.3uie7zbygtlym8', acceptedAnswers: ['Bambergs Altstadt ist sehr schön.'] },
          ),
          ex.shortAnswer(
            'Was möchtest du in Wien besichtigen?',
            '¿Qué quieres visitar en Viena? (Responde que quieres visitar el palacio y el casco antiguo.)',
            'Ich möchte das Schloss und die Altstadt besichtigen.',
            [
              'Das Schloss und die Altstadt.',
              'Ich möchte die Altstadt und das Schloss besichtigen.',
              'Die Altstadt und das Schloss.',
            ],
            ['de-schloss', 'de-altstadt'],
            { id: 'de.ex.gr0lzgwd7s3gud' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Können Sie mir sagen, wo…?',
        objective: 'Preguntar con cortesía por alojamiento, visitas guiadas y lugares.',
        intro: {
          explanation:
            'En una oficina de turismo o en un hotel se pregunta de forma indirecta, que es más cortés: Können Sie mir sagen, wo…? («¿puede decirme dónde…?»), Wissen Sie, wann…? («¿sabe cuándo…?»), Wissen Sie, ob…? («¿sabe si…?»). El verbo va al final: wo die Jugendherberge ist. Die Unterkunft es el alojamiento; die Führung, la visita guiada; der Reiseführer, la guía de viaje (el libro).',
          examples: [
            {
              target: 'Können Sie mir sagen, wo die Jugendherberge ist?',
              base: '¿Puede decirme dónde está el albergue juvenil?',
            },
            {
              target: 'Wissen Sie, wann die Führung beginnt?',
              base: '¿Sabe cuándo empieza la visita guiada?',
            },
          ],
        },
        takeaways: [
          'Preguntas con cortesía con Können Sie mir sagen…? o Wissen Sie…? + verbo al final.',
          'Hablas de alojamiento, visitas guiadas y guías de viaje.',
        ],
        exercises: [
          ex.translationChoice(
            'die Unterkunft',
            'el alojamiento',
            ['la estación', 'la reserva', 'el viaje'],
            ['de-unterkunft'],
            { id: 'de.ex.wbm6ouwkspelm3' },
          ),
          ex.translationChoice(
            'die Führung',
            'la visita guiada',
            ['la entrada', 'el horario', 'la oficina de turismo'],
            ['de-fuhrung'],
            { id: 'de.ex.c51loykz7lypys' },
          ),
          ex.listenChoice(
            'Können Sie mir sagen, wo die Jugendherberge ist?',
            [
              'Können Sie mir sagen, wo der Bahnhof ist?',
              'Wissen Sie, wo die Jugendherberge ist?',
              'Wo ist die Jugendherberge?',
            ],
            ['de-jugendherberge'],
            { id: 'de.ex.r08npratq04xi5' },
          ),
          ex.fillBlank(
            'Wissen Sie, wann die Führung ___?',
            '¿Sabe cuándo empieza la visita guiada?',
            'beginnt',
            ['beginnen', 'beginne', 'beginnst'],
            ['de-fuhrung'],
            {
              id: 'de.ex.0awdlh9xtpq5nv',
              explanation:
                'En la pregunta indirecta, el verbo va al final y concuerda con die Führung: beginnt.',
            },
          ),
          ex.fillBlank(
            'Im ___ steht, dass die Burg sehr alt ist.',
            'En la guía de viaje dice que el castillo es muy antiguo.',
            'Reiseführer',
            ['Führung', 'Unterkunft', 'Jugendherberge'],
            ['de-reisefuhrer'],
            { id: 'de.ex.dhnc22lbp0nwkn', skill: 'vocabulary' },
          ),
          question(
            'de.ex.faitcw0xywgz7e',
            INFO,
            '¿Dónde puede dormir Pablo sin gastar mucho?',
            'En el albergue juvenil, cerca de la estación.',
            [
              'En un hotel del casco antiguo.',
              'En la casa de Mozart.',
              'En la oficina de turismo.',
            ],
            ['de-jugendherberge', 'de-unterkunft'],
            'La mujer dice «Die Jugendherberge ist nicht weit vom Bahnhof. Eine Nacht kostet 35 Euro».',
          ),
          question(
            'de.ex.bac74hrxfsb0fb',
            INFO,
            '¿Cuándo es la visita guiada por el casco antiguo?',
            'Hoy a las dos; dura dos horas.',
            ['Mañana a las dos.', 'Hoy a las diez; dura una hora.', 'Hoy no hay visita.'],
            ['de-fuhrung'],
            'La mujer responde «Ja, um zwei Uhr. Die Führung dauert zwei Stunden».',
          ),
          question(
            'de.ex.ee4dd40boz7o4a',
            INFO,
            '¿Qué le da la mujer a Pablo?',
            'Una guía de viaje con muchos lugares de interés.',
            ['Un boleto de tren.', 'Un mapa del albergue.', 'Una entrada para la casa de Mozart.'],
            ['de-reisefuhrer'],
            'La mujer dice «Hier ist ein Reiseführer mit vielen Sehenswürdigkeiten».',
          ),
          ex.translateWrite(
            '¿Puede decirme dónde está el albergue juvenil?',
            'Können Sie mir sagen, wo die Jugendherberge ist?',
            ['de-jugendherberge'],
            {
              id: 'de.ex.04a8zqyygtqsek',
              acceptedAnswers: [
                'Könnten Sie mir sagen, wo die Jugendherberge ist?',
                'Wissen Sie, wo die Jugendherberge ist?',
              ],
            },
          ),
          ex.shortAnswer(
            'Wo schläfst du in Salzburg?',
            '¿Dónde duermes en Salzburgo? (Responde que duermes en un albergue juvenil.)',
            'Ich schlafe in einer Jugendherberge.',
            [
              'In einer Jugendherberge.',
              'In der Jugendherberge.',
              'Ich schlafe in der Jugendherberge.',
            ],
            ['de-jugendherberge'],
            { id: 'de.ex.8lkmkhtsag2klp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Wegen der Verspätung',
        objective: 'Explicar por qué cambia un plan con wegen + genitivo y viajar en tren.',
        intro: {
          explanation:
            'Wegen («a causa de, por») va con genitivo: wegen des Regens (der Regen), wegen der Verspätung (die Verspätung). En el habla se oye wegen dem Regen, pero escribe el genitivo. Die Verspätung es el retraso: der Zug hat zwanzig Minuten Verspätung. Umsteigen («hacer transbordo») es separable: wir steigen in Mannheim um; con un modal, en infinitivo al final: wir müssen umsteigen.',
          examples: [
            {
              target: 'Der Zug hat zwanzig Minuten Verspätung.',
              base: 'El tren tiene veinte minutos de retraso.',
            },
            {
              target: 'Wegen der Verspätung müssen wir in Mannheim umsteigen.',
              base: 'A causa del retraso, tenemos que hacer transbordo en Mannheim.',
            },
          ],
        },
        takeaways: [
          'Explicas la causa con wegen + genitivo (des Regens, der Verspätung).',
          'Hablas de retrasos y transbordos con Verspätung y umsteigen.',
        ],
        exercises: [
          ex.translationChoice(
            'umsteigen',
            'hacer transbordo',
            ['bajarse del tren', 'perder el tren', 'esperar'],
            ['de-umsteigen'],
            { id: 'de.ex.g99ab5zm6o44o2' },
          ),
          ex.translationChoice(
            'die Verspätung',
            'el retraso',
            ['la salida', 'la llegada', 'el andén'],
            ['de-verspatung'],
            { id: 'de.ex.zqk81n3ltcxo9o' },
          ),
          ex.listenChoice(
            'Der Zug hat zwanzig Minuten Verspätung.',
            [
              'Der Zug hat zehn Minuten Verspätung.',
              'Der Bus hat zwanzig Minuten Verspätung.',
              'Der Zug kommt in zwanzig Minuten.',
            ],
            ['de-verspatung'],
            { id: 'de.ex.q37w6lsup9fmge' },
          ),
          ex.fillBlank(
            'Wegen ___ Regens bleiben wir im Hotel.',
            'A causa de la lluvia, nos quedamos en el hotel.',
            'des',
            ['der', 'dem', 'den'],
            ['de-wegen'],
            {
              id: 'de.ex.qm54bug5vk2b1x',
              explanation: 'Wegen va con genitivo; der Regen es masculino: wegen des Regens.',
            },
          ),
          ex.fillBlank(
            'Wegen ___ Verspätung müssen wir in Mannheim umsteigen.',
            'A causa del retraso, tenemos que hacer transbordo en Mannheim.',
            'der',
            ['des', 'die', 'den'],
            ['de-wegen', 'de-umsteigen'],
            {
              id: 'de.ex.63mbemewfxhzre',
              explanation: 'Die Verspätung es femenino: en genitivo, der Verspätung.',
            },
          ),
          question(
            'de.ex.fxj2jddgczs2el',
            BAHNHOF,
            '¿Por qué tiene retraso el tren?',
            'Por el tiempo: hay mucha nieve.',
            ['Por un accidente.', 'Porque el tren está roto.', 'No lo dicen.'],
            ['de-wegen', 'de-verspatung'],
            'Marco dice «Wegen des Wetters. Es gibt sehr viel Schnee».',
          ),
          question(
            'de.ex.bbrh3hufpu9re3',
            BAHNHOF,
            '¿Dónde van a hacer transbordo ahora?',
            'En Mannheim.',
            ['En Karlsruhe.', 'En Fráncfort.', 'En Friburgo.'],
            ['de-umsteigen'],
            'No llegan al tren de Karlsruhe; Marco dice «Wir können auch in Mannheim umsteigen».',
          ),
          question(
            'de.ex.nknb2d4l2u54kt',
            BAHNHOF,
            '¿A qué hora llegan a Friburgo?',
            'A las ocho, no a las siete.',
            ['A las siete.', 'A las ocho y media.', 'Al día siguiente.'],
            ['de-verspatung'],
            'Lena pregunta cuándo llegan y Marco responde «Um acht, nicht um sieben».',
          ),
          ex.translateWrite(
            'A causa del retraso, tenemos que hacer transbordo en Mannheim.',
            'Wegen der Verspätung müssen wir in Mannheim umsteigen.',
            ['de-wegen', 'de-umsteigen', 'de-verspatung'],
            {
              id: 'de.ex.ugo0ugypuxzdd4',
              acceptedAnswers: ['Wir müssen wegen der Verspätung in Mannheim umsteigen.'],
            },
          ),
          ex.shortAnswer(
            'Wo müssen wir umsteigen?',
            '¿Dónde tenemos que hacer transbordo? (Responde que tienen que hacer transbordo en Fráncfort.)',
            'Wir müssen in Frankfurt umsteigen.',
            ['In Frankfurt.', 'In Frankfurt müssen wir umsteigen.', 'Wir steigen in Frankfurt um.'],
            ['de-umsteigen'],
            { id: 'de.ex.9c0no7l0s9kcve' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Trotz des Regens',
        objective: 'Describir paisajes y regiones y usar trotz y während con genitivo.',
        intro: {
          explanation:
            'Trotz («a pesar de») y während («durante») también van con genitivo: trotz des Regens, während des Urlaubs. Ojo: trotzdem («aun así») es otra palabra y va sola, sin sustantivo. Die Landschaft es el paisaje (montañas, lagos, bosques); die Gegend, la zona o región: in dieser Gegend («en esta zona»).',
          examples: [
            {
              target: 'Trotz des Regens wandern wir im Schwarzwald.',
              base: 'A pesar de la lluvia, caminamos por la Selva Negra.',
            },
            {
              target: 'Während des Urlaubs habe ich viel gelesen.',
              base: 'Durante las vacaciones leí mucho.',
            },
          ],
        },
        takeaways: [
          'Dices «a pesar de» y «durante» con trotz y während + genitivo.',
          'Describes una región con Landschaft y Gegend.',
        ],
        exercises: [
          ex.translationChoice(
            'die Landschaft',
            'el paisaje',
            ['el país', 'el mapa', 'la ciudad'],
            ['de-landschaft'],
            { id: 'de.ex.wz7auozjk2nibc' },
          ),
          ex.translationChoice(
            'trotz',
            'a pesar de',
            ['a causa de', 'además', 'aun así'],
            ['de-trotz'],
            {
              id: 'de.ex.6cuilg6m5afe5n',
              explanation: 'Trotz + genitivo = a pesar de; trotzdem, sola, = aun así.',
            },
          ),
          ex.matchPairs(
            [
              ['die Landschaft', 'el paisaje'],
              ['die Gegend', 'la zona'],
              ['trotz', 'a pesar de'],
              ['wegen', 'a causa de'],
            ],
            ['de-landschaft', 'de-gegend', 'de-trotz', 'de-wegen'],
            { id: 'de.ex.2dpruqznq3cl7s' },
          ),
          ex.listenChoice(
            'Trotz des Regens wandern wir im Schwarzwald.',
            [
              'Wegen des Regens wandern wir nicht.',
              'Trotz des Regens wandern wir am Bodensee.',
              'Trotz des Wetters wandern wir im Schwarzwald.',
            ],
            ['de-trotz'],
            { id: 'de.ex.yyq8i1bbgb3li4' },
          ),
          ex.fillBlank(
            'Trotz ___ Wetters fahren wir mit dem Fahrrad.',
            'A pesar del tiempo, vamos en bicicleta.',
            'des',
            ['der', 'dem', 'die'],
            ['de-trotz'],
            {
              id: 'de.ex.6t14u2brr7f7ga',
              explanation: 'Trotz va con genitivo; das Wetter es neutro: trotz des Wetters.',
            },
          ),
          ex.fillBlank(
            '___ des Urlaubs habe ich viel gelesen.',
            'Durante las vacaciones leí mucho.',
            'Während',
            ['Wegen', 'Trotz', 'Wenn'],
            ['de-gegend'],
            { id: 'de.ex.cq5dby4twrd0mv', skill: 'vocabulary' },
          ),
          question(
            'de.ex.vd420fbu2mlhi2',
            BODENSEE,
            '¿Qué se ve desde la zona del lago?',
            'Tres países: Alemania, Austria y Suiza.',
            ['Sólo montañas.', 'El mar.', 'Dos ciudades grandes.'],
            ['de-gegend'],
            'Tobias escribe «Von hier sieht man drei Länder, Deutschland, Österreich und die Schweiz».',
          ),
          question(
            'de.ex.gn5ybpquz1zved',
            BODENSEE,
            '¿Qué hicieron a pesar de la lluvia?',
            'Caminaron todos los días.',
            [
              'Se quedaron en el hotel.',
              'Fueron en barco a Bregenz todos los días.',
              'Volvieron a casa antes.',
            ],
            ['de-trotz'],
            'Tobias escribe «Trotz des Regens sind wir jeden Tag gewandert».',
          ),
          ex.translateWrite(
            'A pesar de la lluvia, caminamos por la Selva Negra.',
            'Trotz des Regens wandern wir im Schwarzwald.',
            ['de-trotz'],
            {
              id: 'de.ex.g2wfq9jq35cu4n',
              acceptedAnswers: [
                'Trotz des Regens sind wir im Schwarzwald gewandert.',
                'Wir wandern trotz des Regens im Schwarzwald.',
                'Wir sind trotz des Regens im Schwarzwald gewandert.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wie ist die Landschaft in deiner Gegend?',
            '¿Cómo es el paisaje en tu zona? (Responde que el paisaje es muy lindo y que hay muchas montañas.)',
            'Die Landschaft ist sehr schön. Es gibt viele Berge.',
            [
              'Die Landschaft ist sehr schön, es gibt viele Berge.',
              'Sehr schön, es gibt viele Berge.',
              'Sie ist sehr schön. Es gibt viele Berge.',
            ],
            ['de-landschaft', 'de-gegend'],
            { id: 'de.ex.osuf3g3coonboz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'An der Grenze',
        objective: 'Cruzar una frontera con tu documento y repasar la unidad.',
        intro: {
          explanation:
            'Die Grenze es la frontera: an der Grenze («en la frontera»), die Grenze zu Frankreich («la frontera con Francia»). Der Ausweis es el documento de identidad; en un control te dicen Ihren Ausweis, bitte. Para responder sin repetir la palabra: hier ist er (der Ausweis es masculino: er). Entre Alemania, Austria y Suiza casi nunca hay control, pero siempre hay que llevar el documento.',
          examples: [
            {
              target: 'An der Grenze brauchst du deinen Ausweis.',
              base: 'En la frontera necesitas tu documento de identidad.',
            },
            {
              target: 'Basel liegt an der Grenze zu Frankreich.',
              base: 'Basilea está en la frontera con Francia.',
            },
          ],
        },
        takeaways: [
          'Hablas de fronteras y documentos: an der Grenze, Ihren Ausweis, bitte.',
          'Usas el genitivo y preguntas con cortesía en un viaje.',
        ],
        exercises: [
          ex.translationChoice(
            'die Grenze',
            'la frontera',
            ['la estación', 'el pueblo', 'la calle'],
            ['de-grenze'],
            { id: 'de.ex.3k459axqhtgn22' },
          ),
          ex.translationChoice(
            'der Ausweis',
            'el documento de identidad',
            ['el boleto', 'la reserva', 'la llave'],
            ['de-ausweis'],
            { id: 'de.ex.au4k2san8seckg' },
          ),
          ex.listenChoice(
            'An der Grenze brauchst du deinen Ausweis.',
            [
              'An der Grenze brauchst du keinen Ausweis.',
              'Am Bahnhof brauchst du deinen Ausweis.',
              'An der Grenze brauche ich meinen Ausweis.',
            ],
            ['de-grenze', 'de-ausweis'],
            { id: 'de.ex.5r9xt24al8pkrk' },
          ),
          ex.fillBlank(
            'Basel liegt an der ___ zu Frankreich und Deutschland.',
            'Basilea está en la frontera con Francia y Alemania.',
            'Grenze',
            ['Gegend', 'Landschaft', 'Altstadt'],
            ['de-grenze'],
            { id: 'de.ex.hycpv5f1zrwqfz', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Der Ausweis ___ Kindes ist im Koffer.',
            'El documento del niño está en la maleta.',
            'des',
            ['der', 'dem', 'das'],
            ['de-ausweis'],
            {
              id: 'de.ex.kz15rsdojkyd5p',
              explanation: 'Das Kind es neutro: en genitivo, des Kindes (con -es).',
            },
          ),
          question(
            'de.ex.78lp03u9mcvg13',
            GRENZE,
            '¿Qué le pide el policía a Carmen?',
            'Su documento de identidad.',
            ['Su boleto de tren.', 'La dirección de su hotel.', 'Su guía de viaje.'],
            ['de-ausweis', 'de-grenze'],
            'El policía dice «Kontrolle an der Grenze. Ihren Ausweis, bitte».',
          ),
          question(
            'de.ex.b3m370q0yehlb7',
            GRENZE,
            '¿Qué quiere visitar Carmen en Salzburgo?',
            'El casco antiguo y el castillo.',
            ['El palacio y el lago.', 'Un museo y un monumento.', 'Sólo el casco antiguo.'],
            ['de-altstadt', 'de-burg'],
            'Carmen dice «Ich besichtige die Altstadt und die Burg».',
          ),
          question(
            'de.ex.zwlaa3izzi5rie',
            GRENZE,
            '¿Por qué el tren tiene un poco de retraso?',
            'Por el control en la frontera.',
            ['Por la nieve.', 'Porque hay que hacer transbordo.', 'No lo dicen.'],
            ['de-wegen', 'de-verspatung'],
            'El policía dice «Wegen der Kontrolle haben wir ein bisschen Verspätung».',
          ),
          ex.translateWrite(
            'En la frontera necesitas tu documento de identidad.',
            'An der Grenze brauchst du deinen Ausweis.',
            ['de-grenze', 'de-ausweis'],
            {
              id: 'de.ex.jsj0nwjudd4sp9',
              acceptedAnswers: ['Du brauchst an der Grenze deinen Ausweis.'],
            },
          ),
          ex.shortAnswer(
            'Haben Sie Ihren Ausweis?',
            '¿Tiene su documento de identidad? (Responde que sí, que aquí está.)',
            'Ja, hier ist er.',
            ['Ja, hier ist mein Ausweis.', 'Ja, hier ist er!', 'Ja, hier.'],
            ['de-ausweis'],
            { id: 'de.ex.mmxmaeamy6lwcx' },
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

/** Tareas de escritura de la unidad (docs/DE_B1.md). */
export const DE_B1_U06_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.reise',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u06-l05',
    title: 'Un mensaje desde un viaje',
    instructions:
      'Escríbele a un amigo un mensaje desde un viaje (real o inventado) por Alemania, Austria o Suiza: dónde estás, dónde duermes, qué lugares de interés visitaste y qué pasó. Usa wegen, trotz o während con genitivo (wegen des Regens, trotz der Verspätung…) y el vocabulario de viajes de la unidad.',
    prompts: [
      'Wo bist du jetzt?',
      'Welche Sehenswürdigkeiten hast du besichtigt?',
      'Wie ist die Landschaft?',
    ],
    requirements: [
      {
        id: 'genitive',
        label: 'Usas wegen, trotz o während con genitivo (wegen des Regens, trotz der Verspätung…)',
        kind: 'pattern',
        patterns: [['wegen|trotz|während', 'des|der|meines|meiner|unseres|unserer|eines|einer']],
      },
      {
        id: 'places',
        label: 'Hablas de lugares de interés o del paisaje (Altstadt, Schloss, Burg, Landschaft…)',
        kind: 'pattern',
        patterns: [
          [
            'sehenswürdigkeit|sehenswürdigkeiten|altstadt|schloss|burg|denkmal|landschaft|gegend|führung',
          ],
        ],
      },
      {
        id: 'stay',
        label: 'Dices dónde duermes o cómo viajas (Unterkunft, Jugendherberge, Zug, umsteigen…)',
        kind: 'pattern',
        patterns: [
          ['unterkunft|jugendherberge|hotel|zug|umsteigen|verspätung|reiseführer|bus|auto'],
        ],
      },
      ...common(5),
    ],
    model:
      'Hallo Ana! Ich bin seit drei Tagen in Salzburg. Ich schlafe in einer Jugendherberge, die nicht weit von der Altstadt ist. Gestern habe ich eine Führung durch die Altstadt gemacht, und dann bin ich zur Burg gegangen. Trotz des Regens war die Landschaft sehr schön. Morgen fahre ich mit dem Zug nach Wien, aber wegen der Verspätung muss ich in Linz umsteigen. Bis bald!',
    glossary: [{ term: 'Linz', meaning: 'Linz, ciudad de Austria' }],
    checklist: [
      'Después de wegen, trotz y während uso el genitivo: des + -s (masculino y neutro) o der (femenino).',
      'Cuento qué visité y cómo es el paisaje con el vocabulario de la unidad.',
      'Uso el Perfekt para lo que ya hice (ich habe … gemacht, ich bin … gegangen).',
    ],
  },
];
