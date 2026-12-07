import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U4 «Sueños y planes» (docs/DE_B1.md §3): deseos, metas y planes con el Konjunktiv II
 * (ich wäre, du wärst, ich hätte, ich könnte, würde + infinitivo) para condiciones irreales
 * (Wenn ich Zeit hätte, würde ich mehr reisen = «si tuviera tiempo, viajaría más»), sich wünschen
 * con dativo (ich wünsche mir…), vorhaben (Was hast du vor? Ich habe vor, … zu …) y el futuro sin
 * fecha (irgendwann, eines Tages).
 * Diferencia con el español: el alemán usa el Konjunktiv II en las dos partes de la condición
 * (wenn ich Zeit hätte, würde ich…), donde el español usa subjuntivo + condicional («si tuviera…,
 * viajaría»); con sein y haben se prefiere wäre / hätte a «würde sein / würde haben».
 * Cultura: ahorrar para la vuelta al mundo, emigrar a Suiza o a Austria, trabajar por cuenta propia.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GELD = dialogue(
  'de.stim.b1-u4-geld',
  'En un café de Hamburgo, Lukas y Mia imaginan qué harían con mucho dinero.',
  [
    ['Mia', 'Lukas, was würdest du machen, wenn du sehr viel Geld hättest?'],
    ['Lukas', 'Ich würde nicht mehr arbeiten! Ich wäre jeden Tag am Strand.'],
    ['Mia', 'Wirklich? Ich glaube, das wäre langweilig.'],
    ['Lukas', 'Vielleicht. Und du? Was würdest du machen?'],
    ['Mia', 'Ich würde meinen Eltern ein Haus kaufen. Und ich hätte endlich Zeit für meine Musik.'],
    ['Lukas', 'Das ist schön. Dann würdest du jeden Abend singen!'],
    ['Mia', 'Genau! Aber zuerst brauche ich das Geld …'],
  ],
  DE_B1_RATE,
);

const WELTREISE = reading(
  'de.stim.b1-u4-weltreise',
  'post',
  'Jana, de Leipzig, cuenta en una red social para qué está ahorrando.',
  [
    'Seit zwei Jahren spare ich für eine Weltreise.',
    'Ich arbeite in einem Supermarkt in Leipzig, und jeden Monat spare ich 200 Euro.',
    'Ich möchte unbedingt nach Japan und nach Argentinien reisen.',
    'Wenn ich mehr Geld hätte, könnte ich schon im Mai fliegen.',
    'Aber ich habe noch nicht genug Geld.',
    'Vielleicht könnte ich auch im Ausland arbeiten. Was meint ihr?',
  ],
  { title: 'Mein Traum: eine Weltreise', from: 'Jana' },
);

const GEBURTSTAG = dialogue(
  'de.stim.b1-u4-geburtstag',
  'En el cumpleaños de Paul, en Colonia, su hermana Emma le pregunta qué desea.',
  [
    ['Emma', 'Alles Gute zum Geburtstag, Paul! Was wünschst du dir?'],
    ['Paul', 'Ich wünsche mir nichts. Ich habe schon alles.'],
    ['Emma', 'Das glaube ich nicht. Hast du keinen Wunsch?'],
    ['Paul', 'Hm … Eines Tages möchte ich in Kanada wohnen. Das ist mein größter Wunsch.'],
    ['Emma', 'Kanada? Das ist sehr weit!'],
    ['Paul', 'Ja, aber irgendwann mache ich das. Und du kannst mich dort besuchen.'],
    ['Emma', 'Gut, dann komme ich irgendwann im Sommer!'],
  ],
  DE_B1_RATE,
);

const ZIELE = dialogue(
  'de.stim.b1-u4-ziele',
  'A principios de enero, en Stuttgart, Tim y Klara hablan de sus metas para el año.',
  [
    ['Tim', 'Klara, hast du Ziele für das neue Jahr?'],
    ['Klara', 'Ja! Ich habe vor, Spanisch zu lernen. Im Sommer fahre ich nach Madrid.'],
    ['Tim', 'Super! Und wie willst du das Ziel erreichen?'],
    ['Klara', 'Ich lerne jeden Abend eine Stunde, und am Samstag lerne ich mit einer Lehrerin.'],
    ['Tim', 'Ich habe keine Ziele. Ich finde, die Zukunft ist nicht so wichtig.'],
    ['Klara', 'Wirklich? Ich glaube, ohne Ziele ist das Leben langweilig.'],
    ['Tim', 'Vielleicht stimmt das. Dann habe ich jetzt ein Ziel: weniger Kaffee!'],
  ],
  DE_B1_RATE,
);

const ZUERICH = reading(
  'de.stim.b1-u4-zuerich',
  'email',
  'Laura le escribe a su amiga Hanna desde Friburgo para contarle un gran plan.',
  [
    'Liebe Hanna,',
    'ich habe vor, im Herbst nach Zürich auszuwandern!',
    'Dort möchte ich selbstständig als Köchin arbeiten.',
    'In der Schweiz verdient man mehr, aber das Leben ist auch teurer.',
    'Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen.',
    'Seit einem Jahr spare ich jeden Monat.',
    'Wenn du Lust hast, besuchst du mich im Winter, ja? Bis bald!',
  ],
  { from: 'Laura', to: 'Hanna' },
);

export const DE_B1_U04: DeUnitDef = {
  names: [
    'Lukas',
    'Mia',
    'Jana',
    'Paul',
    'Emma',
    'Tim',
    'Klara',
    'Laura',
    'Hanna',
    'Hamburg',
    'Leipzig',
    'Japan',
    'Kanada',
    'Stuttgart',
    'Madrid',
    'Zürich',
    'Schweiz',
    'Salzburg',
    'Wien',
    'Österreich',
  ],
  support: [
    'geld',
    'wirklich',
    'langweilig',
    'genau',
    'genug',
    'meint',
    'leben',
    'auszuwandern',
    'ausgewandert',
    'reich',
    'besuchen',
    'liebe',
  ],
  unit: {
    position: 4,
    title: 'Sueños y planes',
    titleEn: 'Träume und Pläne',
    description:
      'Habla de tus deseos, tus metas y tus planes: qué harías si tuvieras tiempo o dinero (Konjunktiv II: wäre, hätte, könnte, würde), qué deseas (ich wünsche mir…), qué tienes pensado hacer (vorhaben) y qué harás algún día.',
    emoji: '🌠',
    objective:
      'Puedes decir qué harías en una situación imaginaria, contar tus deseos y tus metas y explicar qué tienes pensado hacer en el futuro.',
    grammar: {
      title: 'Konjunktiv II: wäre, hätte, könnte, würde + infinitivo',
      explanation:
        'Para deseos y condiciones irreales, el alemán usa el Konjunktiv II en las dos partes: Wenn ich Zeit hätte, würde ich mehr reisen («si tuviera tiempo, viajaría más»). Con sein y haben se usan wäre y hätte (ich wäre, du wärst; ich hätte, du hättest); con los modales, könnte («podría»); con casi todos los demás verbos, würde + infinitivo al final. Wenn manda el verbo al final de su parte (wenn ich reich wäre) y, si la oración empieza con wenn, la otra parte empieza con el verbo (…, würde ich…). Wäre y hätte llevan diéresis: sin ella son pasado (war, hatte).',
      examples: [
        {
          target: 'Wenn ich Zeit hätte, würde ich mehr reisen.',
          base: 'Si tuviera tiempo, viajaría más.',
        },
        {
          target: 'Wenn ich reich wäre, würde ich nicht mehr arbeiten.',
          base: 'Si fuera rico, ya no trabajaría.',
        },
        {
          target: 'Ich könnte im Sommer nach Zürich fahren.',
          base: 'Podría ir a Zúrich en verano.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U4). Sin revisión nativa: revisar «ich wünsche mir nichts» y «Was wünschst du dir zum Geburtstag?» como fórmulas naturales; «eines Tages» frente a «irgendwann» (traducidos como «algún día» y «en algún momento»: ¿se distinguen así?); «unbedingt» traducido como «sí o sí» (coloquial latinoamericano; alternativa «sin falta»); «Mein Ziel ist, Deutsch zu lernen» frente a «Mein Ziel ist es, …» (se aceptan las dos); «selbstständig als Köchin arbeiten»; «Ich habe vor, nach Zürich auszuwandern» (registro). La traducción de «ich wäre» como «yo sería / yo estaría» y de «du wärst» tras wenn («si fueras / estuvieras»). Se acepta «selbständig» (grafía antigua, todavía admitida).',
    },
    words: [
      w(
        'de-ich-ware',
        'ich wäre',
        'yo sería',
        'Ich wäre jetzt gern in Wien.',
        'Ahora me gustaría estar en Viena.',
        ['dreams'],
        { acceptedTranslations: ['yo estaría', 'sería', 'estaría'], acceptedTexts: ['ich waere'] },
      ),
      w(
        'de-du-waerst',
        'du wärst',
        'tú serías',
        'Du wärst eine gute Lehrerin.',
        'Serías una buena profesora.',
        ['dreams'],
        {
          acceptedTranslations: ['tú estarías', 'serías', 'estarías'],
          acceptedTexts: ['du waerst'],
        },
      ),
      w(
        'de-ich-haette',
        'ich hätte',
        'yo tendría',
        'Wenn ich mehr Zeit hätte, würde ich mehr lesen.',
        'Si tuviera más tiempo, leería más.',
        ['dreams'],
        { acceptedTranslations: ['tendría', 'yo tuviera'], acceptedTexts: ['ich haette'] },
      ),
      w(
        'de-ich-koennte',
        'ich könnte',
        'yo podría',
        'Ich könnte im Sommer nach Zürich fahren.',
        'Podría ir a Zúrich en verano.',
        ['dreams'],
        { acceptedTranslations: ['podría'], acceptedTexts: ['ich koennte'] },
      ),
      w(
        'de-wunsch',
        'der Wunsch',
        'el deseo',
        'Mein größter Wunsch ist eine Weltreise.',
        'Mi mayor deseo es dar la vuelta al mundo.',
        ['dreams'],
        { emoji: '🌠' },
      ),
      w(
        'de-sich-wunschen',
        'sich wünschen',
        'desear',
        'Ich wünsche mir ein Haus mit Garten.',
        'Deseo una casa con jardín.',
        ['dreams'],
        { acceptedTexts: ['sich wuenschen'] },
      ),
      w(
        'de-zukunft',
        'die Zukunft',
        'el futuro',
        'In der Zukunft möchte ich in Salzburg wohnen.',
        'En el futuro quiero vivir en Salzburgo.',
        ['plans'],
        { emoji: '🔮' },
      ),
      w(
        'de-ziel',
        'das Ziel',
        'la meta',
        'Mein Ziel ist, gut Deutsch zu sprechen.',
        'Mi meta es hablar bien alemán.',
        ['plans'],
        { emoji: '🎯', acceptedTranslations: ['el objetivo'] },
      ),
      w(
        'de-erreichen',
        'erreichen',
        'lograr',
        'Ich möchte mein Ziel erreichen.',
        'Quiero lograr mi meta.',
        ['plans'],
        { acceptedTranslations: ['alcanzar', 'conseguir'] },
      ),
      w(
        'de-vorhaben',
        'vorhaben',
        'tener pensado',
        'Was hast du am Wochenende vor?',
        '¿Qué tienes pensado hacer el fin de semana?',
        ['plans'],
        { acceptedTranslations: ['planear', 'tener previsto'] },
      ),
      w(
        'de-irgendwann',
        'irgendwann',
        'en algún momento',
        'Irgendwann fahre ich nach Japan.',
        'En algún momento voy a ir a Japón.',
        ['plans'],
        { acceptedTranslations: ['alguna vez', 'tarde o temprano'] },
      ),
      w(
        'de-eines-tages',
        'eines Tages',
        'algún día',
        'Eines Tages möchte ich in der Schweiz wohnen.',
        'Algún día quiero vivir en Suiza.',
        ['plans'],
        { acceptedTranslations: ['un día'] },
      ),
      w(
        'de-unbedingt',
        'unbedingt',
        'sí o sí',
        'Ich möchte unbedingt nach Wien fahren.',
        'Quiero ir a Viena sí o sí.',
        ['dreams'],
        { acceptedTranslations: ['sin falta', 'a toda costa', 'absolutamente'] },
      ),
      w(
        'de-sparen',
        'sparen',
        'ahorrar',
        'Ich spare für eine Weltreise.',
        'Ahorro para dar la vuelta al mundo.',
        ['plans'],
        { emoji: '🐷' },
      ),
      w(
        'de-auswandern',
        'auswandern',
        'emigrar',
        'Mein Bruder möchte nach Kanada auswandern.',
        'Mi hermano quiere emigrar a Canadá.',
        ['plans'],
        { emoji: '🧳' },
      ),
      w(
        'de-selbststandig',
        'selbstständig',
        'independiente',
        'Ich möchte selbstständig arbeiten.',
        'Quiero trabajar por cuenta propia.',
        ['work'],
        {
          acceptedTranslations: ['autónomo', 'por cuenta propia'],
          acceptedTexts: ['selbständig', 'selbststaendig'],
        },
      ),
      w(
        'de-weltreise',
        'die Weltreise',
        'la vuelta al mundo',
        'Wir sparen für eine Weltreise.',
        'Ahorramos para dar la vuelta al mundo.',
        ['plans'],
        { emoji: '🌍', acceptedTranslations: ['el viaje alrededor del mundo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Wenn ich Zeit hätte…',
        objective: 'Decir qué harías en una situación imaginaria con wäre, hätte y würde.',
        intro: {
          explanation:
            'Para algo que no es real (o que imaginas), el alemán usa el Konjunktiv II: ich hätte («yo tendría / si yo tuviera»), ich wäre («yo sería / estaría»), du wärst; y para los demás verbos, würde + infinitivo al final: ich würde reisen («viajaría»). En la condición con wenn, el verbo va al final: wenn ich Zeit hätte. Si la oración empieza con wenn, la segunda parte empieza con el verbo: …, würde ich mehr lesen. Ojo: hätte y wäre con diéresis; sin ella (hatte, war) son pasado.',
          examples: [
            {
              target: 'Wenn ich Zeit hätte, würde ich mehr lesen.',
              base: 'Si tuviera tiempo, leería más.',
            },
            {
              target: 'Wenn ich in Wien wäre, würde ich ins Museum gehen.',
              base: 'Si estuviera en Viena, iría al museo.',
            },
          ],
        },
        takeaways: [
          'Dices qué harías con würde + infinitivo, y con wäre y hätte para sein y haben.',
          'Imaginas una condición con wenn + verbo al final: wenn ich Zeit hätte…',
        ],
        exercises: [
          ex.translationChoice(
            'ich hätte',
            'yo tendría',
            ['yo tenía', 'yo tengo', 'yo tuve'],
            ['de-ich-haette'],
            {
              id: 'de.ex.hddum4xy92608e',
              explanation:
                'Hätte (con diéresis) es el Konjunktiv II de haben; hatte, sin diéresis, es el pasado.',
            },
          ),
          ex.translationChoice(
            'ich wäre',
            'yo sería',
            ['yo era', 'yo soy', 'yo fui'],
            ['de-ich-ware'],
            {
              id: 'de.ex.u878wke10ubt6a',
              explanation: 'Wäre (con diéresis) es el Konjunktiv II de sein; war es el pasado.',
            },
          ),
          question(
            'de.ex.m6zpfssj07p4f5',
            GELD,
            '¿Qué haría Lukas con mucho dinero?',
            'Dejaría de trabajar y estaría todos los días en la playa.',
            [
              'Les compraría una casa a sus padres.',
              'Daría la vuelta al mundo.',
              'Ahorraría todo el dinero.',
            ],
            ['de-ich-ware'],
            'Lukas dice «Ich würde nicht mehr arbeiten! Ich wäre jeden Tag am Strand».',
          ),
          question(
            'de.ex.hhtzqu0eqfk0zb',
            GELD,
            '¿Qué haría Mia con mucho dinero?',
            'Les compraría una casa a sus padres y tendría tiempo para su música.',
            [
              'Estaría todos los días en la playa.',
              'Dejaría de trabajar.',
              'Se compraría un auto.',
            ],
            ['de-ich-haette'],
            'Mia dice «Ich würde meinen Eltern ein Haus kaufen. Und ich hätte endlich Zeit für meine Musik».',
          ),
          ex.listenChoice(
            'Wenn ich Zeit hätte, würde ich mehr lesen.',
            [
              'Wenn ich Zeit habe, lese ich mehr.',
              'Wenn ich Geld hätte, würde ich mehr reisen.',
              'Wenn ich Zeit hätte, würde ich mehr schlafen.',
            ],
            ['de-ich-haette'],
            { id: 'de.ex.8or6ogaw5hn6gn' },
          ),
          ex.fillBlank(
            'Wenn ich mehr Geld ___, würde ich ein Auto kaufen.',
            'Si tuviera más dinero, me compraría un auto.',
            'hätte',
            ['habe', 'hat', 'wäre'],
            ['de-ich-haette'],
            {
              id: 'de.ex.65y7q5cuewyuq9',
              explanation:
                'Es una condición imaginaria: Konjunktiv II de haben (hätte), al final de la parte con wenn.',
            },
          ),
          ex.fillBlank(
            'Wenn du hier ___, wäre alles besser.',
            'Si estuvieras aquí, todo sería mejor.',
            'wärst',
            ['bist', 'seid', 'wäre'],
            ['de-du-waerst'],
            {
              id: 'de.ex.784mwsy6bwflz3',
              explanation: 'Con du, el Konjunktiv II de sein es wärst (si estuvieras).',
            },
          ),
          ex.fillBlank(
            'Wenn ich reich wäre, ___ ich nicht mehr arbeiten.',
            'Si fuera rico, ya no trabajaría.',
            'würde',
            ['werde', 'wäre', 'hätte'],
            ['de-ich-ware'],
            {
              id: 'de.ex.2kpl1ihiwja1w9',
              explanation:
                '«Trabajaría» = würde + arbeiten. La segunda parte empieza con el verbo porque la oración empieza con wenn.',
            },
          ),
          ex.translateWrite(
            'Si tuviera tiempo, leería más.',
            'Wenn ich Zeit hätte, würde ich mehr lesen.',
            ['de-ich-haette'],
            {
              id: 'de.ex.dk9uv7z9gcjr9l',
              acceptedAnswers: [
                'Ich würde mehr lesen, wenn ich Zeit hätte.',
                'Hätte ich Zeit, würde ich mehr lesen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was würdest du machen, wenn du reich wärst?',
            '¿Qué harías si fueras rico? (Responde que viajarías mucho.)',
            'Ich würde viel reisen.',
            [
              'Ich würde viel reisen!',
              'Wenn ich reich wäre, würde ich viel reisen.',
              'Ich würde sehr viel reisen.',
            ],
            ['de-du-waerst', 'de-ich-ware'],
            { id: 'de.ex.wcnvg97kq6kgsj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ich könnte…',
        objective: 'Decir qué podrías hacer, qué quieres sí o sí y para qué ahorras.',
        intro: {
          explanation:
            'Ich könnte es «yo podría»: una posibilidad (ich könnte im Sommer fahren) o una propuesta amable (wir könnten ins Kino gehen). Viene de konnte, con diéresis. Unbedingt refuerza un deseo: ich möchte unbedingt… («quiero… sí o sí», «sin falta»). Sparen es ahorrar; para qué, con für: ich spare für eine Weltreise («para dar la vuelta al mundo»).',
          examples: [
            {
              target: 'Ich könnte im Sommer nach Zürich fahren.',
              base: 'Podría ir a Zúrich en verano.',
            },
            {
              target: 'Ich möchte unbedingt eine Weltreise machen.',
              base: 'Quiero dar la vuelta al mundo sí o sí.',
            },
          ],
        },
        takeaways: [
          'Propones o imaginas posibilidades con ich könnte / wir könnten.',
          'Dices para qué ahorras con sparen für y refuerzas un deseo con unbedingt.',
        ],
        exercises: [
          ex.translationChoice(
            'ich könnte',
            'yo podría',
            ['yo pude', 'yo puedo', 'yo quiero'],
            ['de-ich-koennte'],
            {
              id: 'de.ex.zxwi08lfdsnnj7',
              explanation: 'Könnte (con diéresis) = podría; konnte (sin diéresis) = pude / podía.',
            },
          ),
          ex.translationChoice('sparen', 'ahorrar', ['gastar', 'ganar', 'pagar'], ['de-sparen'], {
            id: 'de.ex.nem37g9ha3ayfu',
          }),
          ex.matchPairs(
            [
              ['ich könnte', 'yo podría'],
              ['sparen', 'ahorrar'],
              ['unbedingt', 'sí o sí'],
              ['die Weltreise', 'la vuelta al mundo'],
            ],
            ['de-ich-koennte', 'de-sparen', 'de-unbedingt', 'de-weltreise'],
            { id: 'de.ex.i9fzrmy3vt1eak' },
          ),
          ex.listenChoice(
            'Ich möchte unbedingt eine Weltreise machen.',
            [
              'Ich möchte unbedingt eine Reise machen.',
              'Ich möchte nicht unbedingt eine Weltreise machen.',
              'Ich möchte unbedingt nach Wien fahren.',
            ],
            ['de-unbedingt', 'de-weltreise'],
            { id: 'de.ex.qyz3pgcpuhcdis' },
          ),
          ex.fillBlank(
            'Wir ___ am Samstag ins Kino gehen.',
            'Podríamos ir al cine el sábado.',
            'könnten',
            ['kann', 'könnte', 'müssen'],
            ['de-ich-koennte'],
            {
              id: 'de.ex.4jirsyh6hks8s2',
              explanation: 'Una propuesta amable: wir könnten (podríamos), con diéresis.',
            },
          ),
          ex.fillBlank(
            'Ich ___ jeden Monat 100 Euro für den Urlaub.',
            'Ahorro 100 euros al mes para las vacaciones.',
            'spare',
            ['spart', 'sparen', 'sparst'],
            ['de-sparen'],
            {
              id: 'de.ex.2zdhv77jn3i0pq',
              explanation: 'Con ich, el verbo termina en -e: ich spare.',
            },
          ),
          question(
            'de.ex.jw7p4aodheqoko',
            WELTREISE,
            '¿Para qué ahorra Jana?',
            'Para dar la vuelta al mundo.',
            [
              'Para comprar un supermercado.',
              'Para estudiar en Japón.',
              'Para comprar un apartamento en Leipzig.',
            ],
            ['de-sparen', 'de-weltreise'],
            'Jana escribe «Seit zwei Jahren spare ich für eine Weltreise».',
          ),
          question(
            'de.ex.8yuzhul9o5cu2m',
            WELTREISE,
            '¿Por qué Jana no puede viajar todavía?',
            'Porque todavía no tiene suficiente dinero.',
            [
              'Porque no tiene vacaciones hasta mayo.',
              'Porque no quiere viajar sola.',
              'Porque tiene que trabajar en el extranjero.',
            ],
            ['de-ich-koennte'],
            'Jana escribe «Wenn ich mehr Geld hätte, könnte ich schon im Mai fliegen. Aber ich habe noch nicht genug Geld».',
          ),
          ex.translateWrite(
            'Podría ir a Zúrich en verano.',
            'Ich könnte im Sommer nach Zürich fahren.',
            ['de-ich-koennte'],
            {
              id: 'de.ex.uyii0typotc1s7',
              acceptedAnswers: [
                'Im Sommer könnte ich nach Zürich fahren.',
                'Ich könnte im Sommer nach Zürich reisen.',
                'Im Sommer könnte ich nach Zürich reisen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was möchtest du unbedingt einmal machen?',
            '¿Qué quieres hacer sí o sí alguna vez? (Responde que quieres dar la vuelta al mundo sí o sí.)',
            'Ich möchte unbedingt eine Weltreise machen.',
            [
              'Ich will unbedingt eine Weltreise machen.',
              'Ich möchte unbedingt einmal eine Weltreise machen.',
              'Eine Weltreise!',
              'Unbedingt eine Weltreise.',
            ],
            ['de-unbedingt', 'de-weltreise'],
            { id: 'de.ex.1qimoburl0tzbm' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Mein größter Wunsch',
        objective: 'Contar tus deseos y lo que harás algún día.',
        intro: {
          explanation:
            'Der Wunsch es el deseo; sich wünschen, desear, y se usa con dativo: ich wünsche mir…, du wünschst dir… («deseo…», también «quiero que me regalen…»). Para el futuro sin fecha: irgendwann («en algún momento, tarde o temprano») y eines Tages («algún día», un poco más literario). Los dos ocupan un lugar en la oración: si van primero, el verbo va justo después (eines Tages möchte ich…).',
          examples: [
            {
              target: 'Ich wünsche mir ein Fahrrad zum Geburtstag.',
              base: 'Para mi cumpleaños deseo una bicicleta.',
            },
            {
              target: 'Eines Tages möchte ich in Wien wohnen.',
              base: 'Algún día quiero vivir en Viena.',
            },
          ],
        },
        takeaways: [
          'Cuentas un deseo con ich wünsche mir… o mein größter Wunsch ist…',
          'Hablas del futuro sin fecha con irgendwann y eines Tages + verbo.',
        ],
        exercises: [
          ex.translationChoice(
            'der Wunsch',
            'el deseo',
            ['el sueño', 'el regalo', 'el cumpleaños'],
            ['de-wunsch'],
            {
              id: 'de.ex.g1a1r0dlqlxaau',
              explanation: 'Der Wunsch = el deseo; der Traum = el sueño.',
            },
          ),
          ex.translationChoice(
            'irgendwann',
            'en algún momento',
            ['nunca', 'ahora mismo', 'todos los días'],
            ['de-irgendwann'],
            { id: 'de.ex.wjbel0cwubacs4' },
          ),
          ex.listenChoice(
            'Ich wünsche mir ein neues Fahrrad.',
            [
              'Ich wünsche dir ein neues Fahrrad.',
              'Ich wünsche mir ein neues Handy.',
              'Ich kaufe mir ein neues Fahrrad.',
            ],
            ['de-sich-wunschen'],
            { id: 'de.ex.yaie3n83lj8dzo' },
          ),
          ex.fillBlank(
            'Ich wünsche ___ eine Katze.',
            'Deseo un gato.',
            'mir',
            ['mich', 'ich', 'dich'],
            ['de-sich-wunschen'],
            {
              id: 'de.ex.v6n5kil4jbgqps',
              explanation: 'Sich wünschen va con dativo: ich wünsche mir, du wünschst dir.',
            },
          ),
          ex.fillBlank(
            'Was wünschst du ___ zum Geburtstag?',
            '¿Qué deseas para tu cumpleaños?',
            'dir',
            ['dich', 'du', 'mir'],
            ['de-sich-wunschen'],
            {
              id: 'de.ex.wpt15eev20e00k',
              explanation: 'Con du, el dativo es dir: du wünschst dir.',
            },
          ),
          ex.orderWords(
            'Eines Tages möchte ich in Wien wohnen.',
            'Algún día quiero vivir en Viena.',
            ['de-eines-tages'],
            { id: 'de.ex.04hs1qt7op0iti' },
          ),
          question(
            'de.ex.qs9pp3t91dkj1w',
            GEBURTSTAG,
            '¿Cuál es el mayor deseo de Paul?',
            'Vivir algún día en Canadá.',
            ['Recibir muchos regalos.', 'Visitar a su hermana.', 'Tener un perro.'],
            ['de-wunsch', 'de-eines-tages'],
            'Paul dice «Eines Tages möchte ich in Kanada wohnen. Das ist mein größter Wunsch».',
          ),
          question(
            'de.ex.d6q54natwzccgw',
            GEBURTSTAG,
            '¿Qué responde Paul la primera vez que Emma le pregunta qué desea?',
            'Que no desea nada porque ya tiene todo.',
            ['Que desea un viaje a Canadá.', 'Que desea una fiesta.', 'Que todavía no lo sabe.'],
            ['de-sich-wunschen'],
            'Paul dice «Ich wünsche mir nichts. Ich habe schon alles».',
          ),
          ex.translateWrite(
            'Algún día quiero vivir en Suiza.',
            'Eines Tages möchte ich in der Schweiz wohnen.',
            ['de-eines-tages'],
            {
              id: 'de.ex.7hzdkqrbebgj9z',
              acceptedAnswers: [
                'Eines Tages will ich in der Schweiz wohnen.',
                'Ich möchte eines Tages in der Schweiz wohnen.',
                'Ich will eines Tages in der Schweiz wohnen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was wünschst du dir zum Geburtstag?',
            '¿Qué deseas para tu cumpleaños? (Responde que deseas una bicicleta nueva.)',
            'Ich wünsche mir ein neues Fahrrad.',
            ['Ich wünsche mir ein neues Fahrrad!', 'Ein neues Fahrrad.', 'Ein neues Fahrrad!'],
            ['de-sich-wunschen'],
            { id: 'de.ex.nl50ltk2ce0r73' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ziele und Pläne',
        objective: 'Hablar de tus metas y de lo que tienes pensado hacer.',
        intro: {
          explanation:
            'Das Ziel es la meta y erreichen, lograrla: ein Ziel erreichen. Vorhaben («tener pensado») es separable: Was hast du vor? («¿qué tienes pensado?»), ich habe am Samstag etwas vor. Con otro verbo, va con zu + infinitivo al final: ich habe vor, Spanisch zu lernen. Lo mismo con mein Ziel ist, …: mein Ziel ist, gut Deutsch zu sprechen. Die Zukunft es el futuro: in der Zukunft.',
          examples: [
            {
              target: 'Was hast du am Wochenende vor?',
              base: '¿Qué tienes pensado hacer el fin de semana?',
            },
            {
              target: 'Ich habe vor, Spanisch zu lernen.',
              base: 'Tengo pensado aprender español.',
            },
          ],
        },
        takeaways: [
          'Cuentas tus planes con vorhaben: ich habe vor, … zu + infinitivo.',
          'Hablas de tus metas con das Ziel, erreichen y die Zukunft.',
        ],
        exercises: [
          ex.translationChoice(
            'die Zukunft',
            'el futuro',
            ['el pasado', 'el presente', 'el deseo'],
            ['de-zukunft'],
            { id: 'de.ex.6cnwtrbg5r4xhe' },
          ),
          ex.matchPairs(
            [
              ['das Ziel', 'la meta'],
              ['die Zukunft', 'el futuro'],
              ['erreichen', 'lograr'],
              ['vorhaben', 'tener pensado'],
            ],
            ['de-ziel', 'de-zukunft', 'de-erreichen', 'de-vorhaben'],
            { id: 'de.ex.n7kpehp9pjdnpx' },
          ),
          ex.listenChoice(
            'Was hast du am Wochenende vor?',
            [
              'Was machst du am Wochenende?',
              'Was hast du am Montag vor?',
              'Was hast du heute Abend vor?',
            ],
            ['de-vorhaben'],
            { id: 'de.ex.agmmme0x9f0zb0' },
          ),
          ex.fillBlank(
            'Ich habe vor, im Sommer nach Berlin ___ fahren.',
            'Tengo pensado ir a Berlín en verano.',
            'zu',
            ['um', 'für', 'mit'],
            ['de-vorhaben'],
            {
              id: 'de.ex.bss403o260cj2r',
              explanation: 'Ich habe vor, … zu + infinitivo al final: zu fahren.',
            },
          ),
          ex.fillBlank(
            'Ich möchte mein Ziel ___.',
            'Quiero lograr mi meta.',
            'erreichen',
            ['erreicht', 'erreiche', 'erreichst'],
            ['de-erreichen', 'de-ziel'],
            {
              id: 'de.ex.9snsl14ypfwbqq',
              explanation: 'Después de möchte, el verbo va en infinitivo y al final.',
            },
          ),
          question(
            'de.ex.9q6un0tmrthaxk',
            ZIELE,
            '¿Qué tiene pensado hacer Klara este año?',
            'Aprender español.',
            ['Tomar menos café.', 'Vivir en Madrid.', 'Trabajar con una profesora.'],
            ['de-vorhaben'],
            'Klara dice «Ich habe vor, Spanisch zu lernen».',
          ),
          question(
            'de.ex.c9rf7twhs0ssv7',
            ZIELE,
            '¿Cómo quiere Klara lograr su meta?',
            'Estudia una hora todas las noches y los sábados con una profesora.',
            [
              'Viaja a Madrid todos los meses.',
              'Habla con Tim todos los días.',
              'Estudia todo el sábado sola.',
            ],
            ['de-erreichen', 'de-ziel'],
            'Klara dice «Ich lerne jeden Abend eine Stunde, und am Samstag lerne ich mit einer Lehrerin».',
          ),
          question(
            'de.ex.qki9kchdzc6azq',
            ZIELE,
            '¿Qué meta tiene Tim al final?',
            'Tomar menos café.',
            ['Aprender español.', 'No tener ninguna meta.', 'Pensar más en el futuro.'],
            ['de-ziel', 'de-zukunft'],
            'Al principio dice que no tiene metas, pero al final: «Dann habe ich jetzt ein Ziel: weniger Kaffee!».',
          ),
          ex.translateWrite(
            'Mi meta es aprender alemán.',
            'Mein Ziel ist, Deutsch zu lernen.',
            ['de-ziel'],
            {
              id: 'de.ex.jy2em0l20nrrcc',
              acceptedAnswers: ['Mein Ziel ist es, Deutsch zu lernen.', 'Mein Ziel ist Deutsch.'],
            },
          ),
          ex.shortAnswer(
            'Was hast du am Wochenende vor?',
            '¿Qué tienes pensado hacer el fin de semana? (Responde que tienes pensado visitar a tus padres.)',
            'Ich habe vor, meine Eltern zu besuchen.',
            [
              'Ich will meine Eltern besuchen.',
              'Ich möchte meine Eltern besuchen.',
              'Ich besuche meine Eltern.',
            ],
            ['de-vorhaben'],
            { id: 'de.ex.29mo64m1no1w8j' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ein neues Leben',
        objective: 'Hablar de emigrar y de trabajar por tu cuenta, y repasar la unidad.',
        intro: {
          explanation:
            'Auswandern es emigrar (irse a vivir a otro país). Es separable: ich wandere nach Kanada aus; en Perfekt va con sein: er ist ausgewandert; con zu: ich habe vor, auszuwandern. Selbstständig es independiente; selbstständig arbeiten es trabajar por cuenta propia (sin jefe). Con el Konjunktiv II puedes imaginar esa vida: wenn ich selbstständig wäre, könnte ich zu Hause arbeiten.',
          examples: [
            {
              target: 'Mein Bruder ist nach Kanada ausgewandert.',
              base: 'Mi hermano emigró a Canadá.',
            },
            {
              target: 'Wenn ich selbstständig wäre, könnte ich zu Hause arbeiten.',
              base: 'Si trabajara por mi cuenta, podría trabajar en casa.',
            },
          ],
        },
        takeaways: [
          'Hablas de emigrar con auswandern (ich wandere aus, ich bin ausgewandert).',
          'Imaginas otra vida con wenn + wäre / hätte y würde o könnte.',
        ],
        exercises: [
          ex.translationChoice(
            'auswandern',
            'emigrar',
            ['viajar', 'volver', 'mudarse de apartamento'],
            ['de-auswandern'],
            { id: 'de.ex.91tvs987p7m32t' },
          ),
          ex.translationChoice(
            'selbstständig',
            'independiente',
            ['empleado', 'famoso', 'cansado'],
            ['de-selbststandig'],
            { id: 'de.ex.ig8qjwriuiirhx' },
          ),
          ex.listenChoice(
            'Mein Bruder ist nach Kanada ausgewandert.',
            [
              'Mein Bruder ist nach Kanada gefahren.',
              'Mein Bruder ist nach Kanada geflogen.',
              'Meine Schwester ist nach Kanada ausgewandert.',
            ],
            ['de-auswandern'],
            { id: 'de.ex.uvufnz49mtutke' },
          ),
          ex.fillBlank(
            'Im Herbst wandere ich nach Wien ___.',
            'En otoño emigro a Viena.',
            'aus',
            ['an', 'auf', 'vor'],
            ['de-auswandern'],
            {
              id: 'de.ex.0u4xv3jrir8t6q',
              explanation:
                'Auswandern es separable: la partícula aus va al final (ich wandere … aus).',
            },
          ),
          ex.fillBlank(
            'Wenn ich selbstständig ___, könnte ich zu Hause arbeiten.',
            'Si trabajara por mi cuenta, podría trabajar en casa.',
            'wäre',
            ['bin', 'war', 'hätte'],
            ['de-selbststandig', 'de-ich-ware'],
            {
              id: 'de.ex.ep17dlom148bhd',
              explanation: 'Condición imaginaria: wenn ich … wäre (Konjunktiv II de sein).',
            },
          ),
          question(
            'de.ex.wq2jjfl57j7nq7',
            ZUERICH,
            '¿Qué tiene pensado hacer Laura en otoño?',
            'Emigrar a Zúrich.',
            ['Visitar a Hanna.', 'Abrir un restaurante en Friburgo.', 'Dar la vuelta al mundo.'],
            ['de-auswandern', 'de-vorhaben'],
            'Laura escribe «ich habe vor, im Herbst nach Zürich auszuwandern!».',
          ),
          question(
            'de.ex.za5n3pxahehiv6',
            ZUERICH,
            '¿Cómo quiere trabajar Laura en Suiza?',
            'Por cuenta propia, como cocinera.',
            ['En un hotel, como mesera.', 'En una oficina.', 'No quiere trabajar.'],
            ['de-selbststandig'],
            'Laura escribe «Dort möchte ich selbstständig als Köchin arbeiten».',
          ),
          question(
            'de.ex.6cu4fpthy1ia7h',
            ZUERICH,
            '¿Qué haría Laura si tuviera más dinero?',
            'Compraría un restaurante pequeño.',
            ['Daría la vuelta al mundo.', 'Volvería a Friburgo.', 'Dejaría de trabajar.'],
            ['de-ich-haette'],
            'Laura escribe «Wenn ich mehr Geld hätte, würde ich ein kleines Restaurant kaufen».',
          ),
          ex.translateWrite(
            'Si trabajara por mi cuenta, podría trabajar en casa.',
            'Wenn ich selbstständig wäre, könnte ich zu Hause arbeiten.',
            ['de-selbststandig', 'de-ich-koennte'],
            {
              id: 'de.ex.2xcpf7id0mslml',
              acceptedAnswers: [
                'Wenn ich selbständig wäre, könnte ich zu Hause arbeiten.',
                'Ich könnte zu Hause arbeiten, wenn ich selbstständig wäre.',
              ],
            },
          ),
          ex.shortAnswer(
            'Würdest du gern auswandern? Wohin?',
            '¿Te gustaría emigrar? ¿Adónde? (Responde que te gustaría emigrar a Austria.)',
            'Ich würde gern nach Österreich auswandern.',
            [
              'Ja, ich würde gern nach Österreich auswandern.',
              'Ja, nach Österreich.',
              'Nach Österreich.',
            ],
            ['de-auswandern'],
            { id: 'de.ex.x55nxbaeudrx7x' },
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

/** Formas del Konjunktiv II que la unidad enseña (con y sin diéresis, como acepta el corrector). */
const KONJUNKTIV = [
  'wäre|wärst|wären|wärt|waere|waerst|waeren',
  'hätte|hättest|hätten|hättet|haette|haettest|haetten',
  'könnte|könntest|könnten|koennte|koenntest|koennten',
  'würde|würdest|würden|würdet|wuerde|wuerdest|wuerden',
].join('|');

/** Tareas de escritura de la unidad (docs/DE_B1.md). */
export const DE_B1_U04_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.traeume',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u04-l05',
    title: 'Tus sueños y tus planes',
    instructions:
      'Cuenta tus sueños y tus planes (reales o inventados): qué harías si tuvieras más tiempo o más dinero, cuál es tu mayor deseo y qué tienes pensado hacer. Usa el Konjunktiv II (wäre, hätte, könnte, würde + infinitivo), una condición con wenn y una palabra de deseo o de meta (der Wunsch, das Ziel, ich wünsche mir…).',
    prompts: [
      'Was würdest du machen, wenn du mehr Zeit hättest?',
      'Was ist dein größter Wunsch?',
      'Was hast du vor?',
    ],
    requirements: [
      {
        id: 'konjunktiv',
        label: 'Usas el Konjunktiv II (ich wäre, ich hätte, ich könnte, ich würde…)',
        kind: 'pattern',
        patterns: [[KONJUNKTIV]],
      },
      {
        id: 'wenn',
        label: 'Imaginas una condición con wenn (Wenn ich Zeit hätte, …)',
        kind: 'pattern',
        patterns: [['wenn', 'ich|du|er|sie|wir|man|mein|meine']],
      },
      {
        id: 'wish',
        label: 'Hablas de un deseo o una meta (Wunsch, Ziel, ich wünsche mir, eines Tages…)',
        kind: 'pattern',
        patterns: [
          ['wunsch|wünsche|ziel|ziele|traum'],
          ['wünsche', 'mir'],
          ['eines', 'tages'],
          ['irgendwann'],
          ['habe|hast|hat|haben', 'vor'],
        ],
      },
      ...common(5),
    ],
    model:
      'Mein größter Wunsch ist eine Weltreise. Wenn ich mehr Geld hätte, würde ich zuerst nach Japan fliegen. Deshalb spare ich jeden Monat 100 Euro. Wenn ich mehr Zeit hätte, könnte ich auch Japanisch lernen. Mein Ziel ist, im Sommer nach Wien zu fahren. Und eines Tages wäre ich gern selbstständig!',
    glossary: [{ term: 'Japanisch', meaning: 'japonés (el idioma)' }],
    checklist: [
      'Uso wäre y hätte para sein y haben, y würde + infinitivo para los demás verbos.',
      'En la parte con wenn, el verbo va al final; la otra parte empieza con el verbo (…, würde ich…).',
      'Cuento un deseo o una meta con der Wunsch, das Ziel o ich wünsche mir.',
    ],
  },
  {
    ...base,
    id: 'de.b1.wt.libre-zehn-jahre',
    kind: 'free',
    codes: [],
    lesson: 'de-b1-u04-final',
    block: 1,
    title: 'Escritura libre: tu vida dentro de diez años',
    instructions:
      'Imagina tu vida dentro de diez años: dónde vivirás, en qué trabajarás, con quién estarás y qué metas habrás logrado. Puedes decir también qué harías si pudieras elegir. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista de control.',
    prompts: [
      'Wo wohnst du in zehn Jahren?',
      'Was ist dein Ziel für die Zukunft?',
      'Was würdest du machen, wenn du reich wärst?',
    ],
    requirements: [
      {
        id: 'time',
        label: 'Pista: di cuándo (in zehn Jahren, eines Tages, irgendwann…)',
        kind: 'pattern',
        patterns: [['in', '<NUMBER>|zehn|zwanzig', 'jahren'], ['eines', 'tages'], ['irgendwann']],
        optional: true,
      },
      {
        id: 'future',
        label: 'Pista: habla del futuro con werden (ich werde … wohnen) o con el presente',
        kind: 'pattern',
        patterns: [['werde|wirst|wird|werden']],
        optional: true,
      },
      {
        id: 'konjunktiv',
        label: 'Pista: imagina con el Konjunktiv II (wenn ich … hätte, würde ich…)',
        kind: 'pattern',
        patterns: [[KONJUNKTIV]],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 80 palabras', kind: 'min_words', min: 80, optional: true },
    ],
    model:
      'In zehn Jahren bin ich 35 Jahre alt. Ich glaube, ich werde in Salzburg wohnen, in einer kleinen Wohnung mit Garten, weil die Stadt sehr schön ist. Ich werde selbstständig arbeiten, vielleicht als Lehrerin für Spanisch. Mein Ziel ist, gut Deutsch zu sprechen, und ich glaube, ich werde es erreichen. Ich habe vor, jedes Jahr meine Familie in Argentinien zu besuchen. Wenn ich mehr Geld hätte, würde ich auch eine Weltreise machen. Das ist mein größter Wunsch, und irgendwann mache ich das bestimmt!',
    glossary: [{ term: 'bestimmt', meaning: 'seguro, sin duda' }],
    checklist: [
      'Digo cuándo: in zehn Jahren, eines Tages, irgendwann.',
      'Hablo del futuro con ich werde + infinitivo (o con el presente y una marca de tiempo).',
      'Imagino con wenn + hätte / wäre y würde + infinitivo, con el verbo al final después de wenn.',
    ],
  },
];
