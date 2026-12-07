import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U7 «Salud y bienestar» (docs/DE_B1.md §3): hablar de alimentación, ejercicio, sueño y
 * hábitos; manejarse en el consultorio (Termin, Rezept, Krankenkasse). Gramática: la voz pasiva en
 * presente (werden + participio al final: das Bein wird untersucht, die Tabletten werden bezahlt;
 * quien lo hace, con von + dativo), man sollte + infinitivo para consejos generales y je … desto
 * (je + verbo al final, desto + comparativo + verbo).
 * Diferencia con el español: la pasiva con werden es mucho más frecuente que «es examinado»; el
 * español prefiere «se examina» o «lo examinan». Los verbos reflexivos (sich ernähren, sich bewegen,
 * sich entspannen) no siempre lo son en español («hacer ejercicio»). Abnehmen / zunehmen son
 * separables (ich nehme ab).
 * Cultura: el sistema de Krankenkasse (seguro médico obligatorio), la Praxis del médico de cabecera,
 * el Rezept que se lleva a la Apotheke; Hamburgo, Zúrich, Viena, Stuttgart.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FORUM = reading(
  'de.stim.b1-u7-forum',
  'post',
  'Tobias escribe en un foro de salud de Stuttgart.',
  [
    'Vor einem Jahr hatte ich zehn Kilo zu viel.',
    'Ich habe jeden Abend Pizza und Schokolade gegessen.',
    'Meine Ärztin hat gesagt, ich sollte mich gesünder ernähren.',
    'Jetzt esse ich mehr Obst und Gemüse und weniger Fleisch.',
    'Ich habe schon sechs Kilo abgenommen!',
    'Aber am Wochenende esse ich trotzdem manchmal Pizza.',
  ],
  { title: 'Sechs Kilo weniger', from: 'Tobias' },
);

const SCHLAF = dialogue(
  'de.stim.b1-u7-schlaf',
  'En una oficina de Zúrich, Ben habla con su colega Nina, que duerme mal.',
  [
    ['Ben', 'Nina, bist du müde? Du trinkst schon den dritten Kaffee.'],
    ['Nina', 'Ja, ich schlafe seit Wochen schlecht. Nur vier oder fünf Stunden pro Nacht.'],
    ['Ben', 'Das ist nicht ausreichend! Was machst du abends?'],
    [
      'Nina',
      'Ich arbeite oft bis zehn am Computer, und dann sehe ich im Bett noch Filme auf dem Handy.',
    ],
    ['Ben', 'Du solltest dich abends entspannen, ohne Handy. Und du solltest dich mehr bewegen.'],
    ['Nina', 'Bewegung? Ich habe keine Zeit für Sport.'],
    ['Ben', 'Ich fahre jeden Tag mit dem Fahrrad zur Arbeit. Das ist gut für den Schlaf!'],
    ['Nina', 'Gut, ich versuche es. Morgen fahre ich auch mit dem Fahrrad.'],
  ],
  DE_B1_RATE,
);

const PRAXIS = dialogue(
  'de.stim.b1-u7-praxis',
  'Laura llega a un consultorio de Hamburgo: primero habla con la recepcionista y después con la médica.',
  [
    ['Frau Keller', 'Guten Morgen! Haben Sie einen Termin?'],
    ['Laura', 'Ja, um halb zehn. Ich heiße Laura Vogt. Mein Rücken tut seit Tagen weh.'],
    ['Frau Keller', 'Ihre Karte von der Krankenkasse, bitte.'],
    ['Laura', 'Hier, bitte.'],
    ['Dr. Brandt', 'Frau Vogt? Kommen Sie bitte. Zuerst wird Ihr Rücken untersucht.'],
    ['Dr. Brandt', 'Das ist kein großes Problem. Ich schreibe Ihnen ein Rezept für Tabletten.'],
    ['Laura', 'Muss ich die Tabletten bezahlen?'],
    ['Dr. Brandt', 'Nein, die Tabletten werden von der Krankenkasse bezahlt. Gute Besserung!'],
  ],
  DE_B1_RATE,
);

const RATGEBER = reading(
  'de.stim.b1-u7-ratgeber',
  'description',
  'Una revista de salud de Viena da consejos para dormir mejor.',
  [
    'Viele Leute schlafen schlecht.',
    'Man sollte jeden Tag zur gleichen Zeit ins Bett gehen.',
    'Je später man Kaffee trinkt, desto schlechter schläft man.',
    'Das Handy sollte nicht im Schlafzimmer liegen.',
    'Auch Bewegung hilft: Ein Spaziergang am Abend entspannt.',
    'Und eine gute Gewohnheit: Lesen Sie vor dem Schlaf ein Buch!',
  ],
  { title: 'Besser schlafen: fünf Tipps' },
);

export const DE_B1_U07: DeUnitDef = {
  names: [
    'Tobias',
    'Nina',
    'Ben',
    'Laura',
    'Vogt',
    'Keller',
    'Dr.',
    'Brandt',
    'Stuttgart',
    'Zürich',
  ],
  support: [
    'obst',
    'gemüse',
    'fleisch',
    'kilo',
    'gesagt',
    'abgenommen',
    'manchmal',
    'schlecht',
    'pro',
    'sollte',
    'bezahlen',
    'karte',
    'patient',
    'spaziergang',
    'gleich',
    'tipps',
    'hoch',
    'gestresst',
    'geschrieben',
    'verschrieben',
  ],
  unit: {
    position: 7,
    title: 'Salud y bienestar',
    titleEn: 'Gesund leben',
    description:
      'Alimentación, ejercicio, sueño y hábitos; el consultorio y la Krankenkasse. La voz pasiva en presente (wird untersucht), man sollte y je … desto.',
    emoji: '🩺',
    objective:
      'Puedes hablar de tu alimentación, tu sueño y tus hábitos, entender lo que pasa en el consultorio y dar consejos de salud.',
    grammar: {
      title: 'Passiv (wird untersucht) · man sollte · je … desto',
      explanation:
        'La voz pasiva cuenta lo que se hace sin decir quién lo hace: werden conjugado + participio al final (das Bein wird untersucht, die Tabletten werden bezahlt). Si quieres decir quién, usas von + dativo: von der Ärztin. En español solemos decir «se examina» o «lo examinan»; en alemán la pasiva es mucho más frecuente. Para consejos generales: man sollte + infinitivo al final (habría que, uno debería). Je … desto es «cuanto más…, más…»: después de je el verbo va al final; después de desto + comparativo, el verbo va justo después.',
      examples: [
        {
          target: 'In der Praxis wird das Bein untersucht.',
          base: 'En el consultorio examinan la pierna.',
        },
        {
          target: 'Man sollte jeden Tag ausreichend Wasser trinken.',
          base: 'Habría que tomar suficiente agua todos los días.',
        },
        {
          target: 'Je mehr ich mich bewege, desto besser schlafe ich.',
          base: 'Cuanto más me muevo, mejor duermo.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U7). Sin revisión nativa. Dudas concretas: «der Schlaf» traducido «el sueño» (choca con der Traum de U1 en español; se aceptan «el descanso» y «el dormir»); «die Bewegung» como «el ejercicio físico» (literalmente «el movimiento»); «die Krankenkasse» como «el seguro médico» (en América Latina varía: obra social, EPS, ISAPRE); «je» y «desto» como palabras sueltas (cuanto / tanto) cuando sólo funcionan juntas; «Man sollte» traducido «habría que» o «uno debería»; si «Zuerst wird Ihr Rücken untersucht» suena natural en boca de la médica (quizá «Ich untersuche zuerst Ihren Rücken»); «Ich bin gestresst» frente a «Ich habe Stress».',
    },
    words: [
      w(
        'de-ernahrung',
        'die Ernährung',
        'la alimentación',
        'Eine gesunde Ernährung ist sehr wichtig.',
        'Una alimentación sana es muy importante.',
        ['health'],
        { emoji: '🥗', acceptedTexts: ['die Ernaehrung'] },
      ),
      w(
        'de-sich-ernahren',
        'sich ernähren',
        'alimentarse',
        'Ich ernähre mich gesund: viel Obst und Gemüse.',
        'Me alimento de forma sana: mucha fruta y verdura.',
        ['health'],
        { acceptedTexts: ['sich ernaehren'], acceptedTranslations: ['comer', 'nutrirse'] },
      ),
      w(
        'de-sich-bewegen',
        'sich bewegen',
        'moverse',
        'Du solltest dich mehr bewegen.',
        'Deberías moverte más.',
        ['health'],
        { acceptedTranslations: ['hacer ejercicio'] },
      ),
      w(
        'de-bewegung',
        'die Bewegung',
        'el ejercicio físico',
        'Eine Stunde Bewegung am Tag ist gesund.',
        'Una hora de ejercicio físico al día es sano.',
        ['health'],
        { emoji: '🚴', acceptedTranslations: ['el movimiento', 'la actividad física'] },
      ),
      w(
        'de-sich-entspannen',
        'sich entspannen',
        'relajarse',
        'Am Wochenende entspanne ich mich im Park.',
        'El fin de semana me relajo en el parque.',
        ['health'],
        { emoji: '🧘', acceptedTranslations: ['descansar'] },
      ),
      w(
        'de-schlaf',
        'der Schlaf',
        'el sueño',
        'Ich brauche acht Stunden Schlaf.',
        'Necesito ocho horas de sueño.',
        ['health'],
        { emoji: '😴', acceptedTranslations: ['el descanso', 'el dormir'] },
      ),
      w(
        'de-ausreichend',
        'ausreichend',
        'suficiente',
        'Trinkst du ausreichend Wasser?',
        '¿Tomas suficiente agua?',
        ['health'],
        { acceptedTranslations: ['bastante', 'lo suficiente'] },
      ),
      w(
        'de-abnehmen',
        'abnehmen',
        'bajar de peso',
        'Ich möchte fünf Kilo abnehmen.',
        'Quiero bajar cinco kilos.',
        ['health'],
        { acceptedTranslations: ['adelgazar', 'bajar'] },
      ),
      w(
        'de-zunehmen',
        'zunehmen',
        'subir de peso',
        'Im Winter nehme ich immer ein bisschen zu.',
        'En invierno siempre subo un poco de peso.',
        ['health'],
        { acceptedTranslations: ['engordar', 'aumentar de peso'] },
      ),
      w(
        'de-gewicht',
        'das Gewicht',
        'el peso',
        'Mein Gewicht ist ein bisschen zu hoch.',
        'Mi peso es un poco alto.',
        ['health'],
        { emoji: '⚖️' },
      ),
      w(
        'de-praxis',
        'die Praxis',
        'el consultorio',
        'Die Praxis von Dr. Brandt ist neben der Apotheke.',
        'El consultorio del Dr. Brandt está al lado de la farmacia.',
        ['health'],
        { acceptedTranslations: ['la consulta', 'el consultorio médico'] },
      ),
      w(
        'de-krankenkasse',
        'die Krankenkasse',
        'el seguro médico',
        'Die Krankenkasse zahlt die Medikamente.',
        'El seguro médico paga los medicamentos.',
        ['health'],
        { acceptedTranslations: ['el seguro de salud', 'la obra social'] },
      ),
      w(
        'de-rezept',
        'das Rezept',
        'la receta',
        'Mit dem Rezept gehe ich in die Apotheke.',
        'Con la receta voy a la farmacia.',
        ['health'],
        { emoji: '📝', acceptedTranslations: ['la receta médica'] },
      ),
      w(
        'de-untersuchen',
        'untersuchen',
        'examinar',
        'Die Ärztin untersucht mein Bein.',
        'La médica me examina la pierna.',
        ['health'],
        { acceptedTranslations: ['revisar', 'hacer un chequeo'] },
      ),
      w(
        'de-je',
        'je',
        'cuanto',
        'Je mehr ich schlafe, desto besser geht es mir.',
        'Cuanto más duermo, mejor me siento.',
        ['connectors'],
        { acceptedTranslations: ['cuanto más'] },
      ),
      w(
        'de-desto',
        'desto',
        'tanto',
        'Je früher ich ins Bett gehe, desto besser schlafe ich.',
        'Cuanto más temprano me acuesto, mejor duermo.',
        ['connectors'],
        { acceptedTranslations: ['tanto más'] },
      ),
      w(
        'de-gewohnheit',
        'die Gewohnheit',
        'el hábito',
        'Kaffee am Morgen ist eine alte Gewohnheit von mir.',
        'El café a la mañana es un viejo hábito mío.',
        ['health'],
        { acceptedTranslations: ['la costumbre'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Gesund essen',
        objective: 'Hablar de tu alimentación y de tu peso.',
        intro: {
          explanation:
            'Die Ernährung es la alimentación; sich ernähren (alimentarse) es reflexivo: ich ernähre mich, du ernährst dich, er ernährt sich. Abnehmen (bajar de peso) y zunehmen (subir de peso) son separables: ich nehme ab, er nimmt zu; en Perfekt, ich habe abgenommen. Das Gewicht es el peso, y se mide en Kilo (fünf Kilo, sin plural).',
          examples: [
            { target: 'Ich ernähre mich gesund.', base: 'Me alimento de forma sana.' },
            {
              target: 'Im Winter nehme ich ein bisschen zu.',
              base: 'En invierno subo un poco de peso.',
            },
          ],
        },
        takeaways: [
          'Hablas de tu alimentación con die Ernährung y sich ernähren.',
          'Dices que bajas o subes de peso con abnehmen y zunehmen (ich nehme ab).',
        ],
        exercises: [
          ex.translationChoice(
            'die Ernährung',
            'la alimentación',
            ['el peso', 'el hábito', 'la receta'],
            ['de-ernahrung'],
            { id: 'de.ex.kyyowmm4fmdspa' },
          ),
          ex.translationChoice(
            'abnehmen',
            'bajar de peso',
            ['subir de peso', 'relajarse', 'moverse'],
            ['de-abnehmen'],
            { id: 'de.ex.yh6a3yekmxv9gf' },
          ),
          ex.matchPairs(
            [
              ['die Ernährung', 'la alimentación'],
              ['das Gewicht', 'el peso'],
              ['abnehmen', 'bajar de peso'],
              ['zunehmen', 'subir de peso'],
            ],
            ['de-ernahrung', 'de-gewicht', 'de-abnehmen', 'de-zunehmen'],
            { id: 'de.ex.hcrdsjl0c2gk5p' },
          ),
          ex.listenChoice(
            'Ich ernähre mich sehr gesund.',
            [
              'Ich ernähre mich nicht gesund.',
              'Du ernährst dich sehr gesund.',
              'Wir ernähren uns sehr gesund.',
            ],
            ['de-sich-ernahren'],
            { id: 'de.ex.4u7985znqdc3qj' },
          ),
          ex.fillBlank(
            'Ich ernähre ___ gesund: viel Obst und Gemüse.',
            'Me alimento de forma sana: mucha fruta y verdura.',
            'mich',
            ['mir', 'dich', 'sich'],
            ['de-sich-ernahren'],
            {
              id: 'de.ex.b4fu4a2kj1x60j',
              explanation: 'Con ich, el pronombre reflexivo es mich: ich ernähre mich.',
            },
          ),
          ex.fillBlank(
            'Im Winter nehme ich immer ein bisschen ___.',
            'En invierno siempre subo un poco de peso.',
            'zu',
            ['ab', 'an', 'auf'],
            ['de-zunehmen'],
            {
              id: 'de.ex.5qdclo0bih201g',
              explanation:
                'Zunehmen (subir de peso) es separable: el zu va al final (ich nehme … zu). Con ab sería bajar de peso.',
            },
          ),
          question(
            'de.ex.yfzh89ortlub6j',
            FORUM,
            '¿Por qué Tobias cambió su alimentación?',
            'Porque su médica le dijo que comiera más sano.',
            ['Porque quería correr una maratón.', 'Porque su novia no come carne.', 'No lo dice.'],
            ['de-ernahrung', 'de-sich-ernahren'],
            'Escribe «Meine Ärztin hat gesagt, ich sollte mich gesünder ernähren».',
          ),
          question(
            'de.ex.ynbdevf8n3y5ls',
            FORUM,
            '¿Cuánto peso bajó Tobias hasta ahora?',
            'Seis kilos.',
            ['Diez kilos.', 'Cinco kilos.', 'Nada: el fin de semana come pizza.'],
            ['de-abnehmen', 'de-gewicht'],
            'Tenía diez kilos de más y escribe «Ich habe schon sechs Kilo abgenommen!».',
          ),
          ex.translateWrite(
            'Quiero bajar cinco kilos.',
            'Ich möchte fünf Kilo abnehmen.',
            ['de-abnehmen'],
            {
              id: 'de.ex.16epmem7qclvf8',
              acceptedAnswers: ['Ich will fünf Kilo abnehmen.'],
            },
          ),
          ex.shortAnswer(
            'Wie ernährst du dich?',
            '¿Cómo te alimentas? (Responde que te alimentas de forma muy sana.)',
            'Ich ernähre mich sehr gesund.',
            ['Ich ernähre mich sehr gesund!', 'Ich ernähre mich gesund.', 'Sehr gesund.'],
            ['de-sich-ernahren'],
            { id: 'de.ex.hl4p3bmy091o9p' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Bewegung und Schlaf',
        objective: 'Hablar de ejercicio, descanso y sueño.',
        intro: {
          explanation:
            'Sich bewegen (moverse, hacer actividad física) y sich entspannen (relajarse) son reflexivos, como sich ernähren: ich bewege mich, du entspannst dich. Die Bewegung es el ejercicio físico, y der Schlaf, el sueño como descanso (un sueño que tienes de noche es der Traum). Ausreichend significa suficiente: ausreichend Schlaf, ausreichend Wasser.',
          examples: [
            {
              target: 'Ich bewege mich jeden Tag eine Stunde.',
              base: 'Me muevo una hora todos los días.',
            },
            {
              target: 'Abends entspanne ich mich mit Musik.',
              base: 'A la noche me relajo con música.',
            },
          ],
        },
        takeaways: [
          'Hablas de ejercicio y descanso con sich bewegen, sich entspannen y die Bewegung.',
          'Dices si algo alcanza con ausreichend (ausreichend Schlaf).',
        ],
        exercises: [
          ex.translationChoice(
            'sich entspannen',
            'relajarse',
            ['moverse', 'alimentarse', 'dormir'],
            ['de-sich-entspannen'],
            { id: 'de.ex.ptgv2nwt9wqhj9' },
          ),
          ex.translationChoice(
            'ausreichend',
            'suficiente',
            ['regular', 'sano', 'cansado'],
            ['de-ausreichend'],
            { id: 'de.ex.ee11hzyj3g6068' },
          ),
          ex.matchPairs(
            [
              ['sich bewegen', 'moverse'],
              ['die Bewegung', 'el ejercicio físico'],
              ['der Schlaf', 'el sueño'],
              ['sich entspannen', 'relajarse'],
            ],
            ['de-sich-bewegen', 'de-bewegung', 'de-schlaf', 'de-sich-entspannen'],
            { id: 'de.ex.kzboz43tr5e9fl' },
          ),
          ex.listenChoice(
            'Du solltest dich mehr bewegen.',
            [
              'Du solltest dich mehr entspannen.',
              'Du solltest mehr schlafen.',
              'Ich sollte mich mehr bewegen.',
            ],
            ['de-sich-bewegen'],
            { id: 'de.ex.ph9o1w6bhjksyw' },
          ),
          ex.fillBlank(
            'Nach der Arbeit entspanne ich ___ im Park.',
            'Después del trabajo me relajo en el parque.',
            'mich',
            ['mir', 'sich', 'dich'],
            ['de-sich-entspannen'],
            {
              id: 'de.ex.byg6hbvcg26mzq',
              explanation: 'Sich entspannen es reflexivo: ich entspanne mich, du entspannst dich.',
            },
          ),
          ex.fillBlank(
            'Ich schlafe nur fünf Stunden. Das ist nicht ___.',
            'Duermo sólo cinco horas. No es suficiente.',
            'ausreichend',
            ['regelmäßig', 'gemeinsam', 'mutig'],
            ['de-ausreichend'],
            { id: 'de.ex.i96f020si5jw4z', skill: 'vocabulary' },
          ),
          question(
            'de.ex.lf5030s5ddap2m',
            SCHLAF,
            '¿Por qué Nina está tan cansada?',
            'Porque hace semanas que duerme sólo cuatro o cinco horas.',
            [
              'Porque trabaja de noche.',
              'Porque está enferma.',
              'Porque va al trabajo en bicicleta.',
            ],
            ['de-schlaf', 'de-ausreichend'],
            'Nina dice «Ich schlafe seit Wochen schlecht. Nur vier oder fünf Stunden pro Nacht», y Ben responde que no es suficiente.',
          ),
          question(
            'de.ex.av7m8pxybc64dg',
            SCHLAF,
            '¿Qué hace Ben para moverse más?',
            'Va al trabajo en bicicleta todos los días.',
            ['Juega al fútbol los sábados.', 'Nada en el lago.', 'Mira películas en el celular.'],
            ['de-sich-bewegen', 'de-bewegung'],
            'Ben cuenta «Ich fahre jeden Tag mit dem Fahrrad zur Arbeit. Das ist gut für den Schlaf!».',
          ),
          ex.translateWrite(
            'Necesito ocho horas de sueño.',
            'Ich brauche acht Stunden Schlaf.',
            ['de-schlaf'],
            { id: 'de.ex.4dnnyesa2z7i3n' },
          ),
          ex.shortAnswer(
            'Was machst du, wenn du gestresst bist?',
            '¿Qué haces cuando estás estresado? (Responde que te relajas con música.)',
            'Ich entspanne mich mit Musik.',
            [
              'Ich entspanne mich mit Musik!',
              'Dann entspanne ich mich mit Musik.',
              'Ich höre Musik und entspanne mich.',
            ],
            ['de-sich-entspannen'],
            { id: 'de.ex.p1l0egik370y1d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'In der Praxis',
        objective: 'Entender lo que pasa en el consultorio con la voz pasiva.',
        intro: {
          explanation:
            'La voz pasiva (das Passiv) cuenta lo que se hace sin decir quién lo hace: werden conjugado + participio al final. Das Bein wird untersucht (examinan la pierna); die Tabletten werden bezahlt (se pagan las pastillas). Para decir quién lo hace: von + dativo (von der Ärztin, von der Krankenkasse). Los verbos con prefijo inseparable no llevan ge- en el participio: untersucht, verschrieben.',
          examples: [
            {
              target: 'In der Praxis wird das Bein untersucht.',
              base: 'En el consultorio examinan la pierna.',
            },
            {
              target: 'Die Tabletten werden von der Krankenkasse bezahlt.',
              base: 'Las pastillas las paga el seguro médico.',
            },
          ],
        },
        takeaways: [
          'Usas la pasiva: werden + participio al final (wird untersucht, werden bezahlt).',
          'Te manejas en el consultorio: der Termin, das Rezept, die Krankenkasse.',
        ],
        exercises: [
          ex.translationChoice(
            'die Praxis',
            'el consultorio',
            ['la farmacia', 'el hospital', 'la receta'],
            ['de-praxis'],
            { id: 'de.ex.tv450amxy1ede3' },
          ),
          ex.matchPairs(
            [
              ['die Praxis', 'el consultorio'],
              ['die Krankenkasse', 'el seguro médico'],
              ['das Rezept', 'la receta'],
              ['untersuchen', 'examinar'],
            ],
            ['de-praxis', 'de-krankenkasse', 'de-rezept', 'de-untersuchen'],
            { id: 'de.ex.1if798xqery8oc' },
          ),
          ex.translationChoice(
            'Das Bein wird untersucht.',
            'Examinan la pierna.',
            ['Examino la pierna.', 'Examinaron la pierna.', 'Voy a examinar la pierna.'],
            ['de-untersuchen'],
            {
              id: 'de.ex.xm6q5e8w1fnhni',
              explanation:
                'Wird + participio (untersucht) es la pasiva en presente: alguien examina la pierna ahora.',
            },
          ),
          ex.listenChoice(
            'Das Rezept wird von der Ärztin geschrieben.',
            [
              'Die Ärztin schreibt das Rezept.',
              'Das Rezept wird in der Praxis geschrieben.',
              'Die Tabletten werden von der Ärztin verschrieben.',
            ],
            ['de-rezept'],
            { id: 'de.ex.lnw5r164c87v3l' },
          ),
          ex.fillBlank(
            'In der Praxis ___ das Bein untersucht.',
            'En el consultorio examinan la pierna.',
            'wird',
            ['werden', 'hat', 'werde'],
            ['de-untersuchen'],
            {
              id: 'de.ex.33x2aa6fu2zaug',
              explanation: 'El sujeto es singular (das Bein): wird + participio al final.',
            },
          ),
          ex.fillBlank(
            'Die Medikamente ___ von der Krankenkasse bezahlt.',
            'Los medicamentos los paga el seguro médico.',
            'werden',
            ['wird', 'haben', 'werde'],
            ['de-krankenkasse'],
            {
              id: 'de.ex.1l13l105a9e629',
              explanation: 'El sujeto es plural (die Medikamente): werden + participio al final.',
            },
          ),
          question(
            'de.ex.2x0mfj64p5redf',
            PRAXIS,
            '¿Por qué va Laura al consultorio?',
            'Porque hace días que le duele la espalda.',
            [
              'Porque tiene fiebre.',
              'Porque le duele la cabeza.',
              'Porque necesita pastillas para dormir.',
            ],
            ['de-praxis'],
            'Laura le dice a la recepcionista «Mein Rücken tut seit Tagen weh».',
          ),
          question(
            'de.ex.q1ksx5idqizzib',
            PRAXIS,
            '¿Quién paga las pastillas?',
            'El seguro médico.',
            ['Laura.', 'La médica.', 'La farmacia.'],
            ['de-krankenkasse', 'de-rezept'],
            'La médica responde «Nein, die Tabletten werden von der Krankenkasse bezahlt».',
          ),
          ex.translateWrite(
            'Los medicamentos los paga el seguro médico.',
            'Die Medikamente werden von der Krankenkasse bezahlt.',
            ['de-krankenkasse'],
            {
              id: 'de.ex.5xyeldmgwerhek',
              acceptedAnswers: [
                'Die Krankenkasse bezahlt die Medikamente.',
                'Die Krankenkasse zahlt die Medikamente.',
              ],
            },
          ),
          ex.shortAnswer(
            'Haben Sie einen Termin in der Praxis?',
            '¿Tiene turno en el consultorio? (Responde que sí, mañana a las diez.)',
            'Ja, morgen um zehn.',
            [
              'Ja, morgen um zehn Uhr.',
              'Ja, ich habe morgen um zehn einen Termin.',
              'Ja, ich habe morgen um zehn Uhr einen Termin.',
            ],
            ['de-praxis'],
            { id: 'de.ex.d6es7ntgrgjrdh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Je mehr, desto besser',
        objective: 'Hablar de hábitos y dar consejos con man sollte y je … desto.',
        intro: {
          explanation:
            'Je … desto equivale a «cuanto más…, más…». Después de je, el verbo va al final; después de desto + comparativo, el verbo va justo después: je mehr ich schlafe, desto besser geht es mir. Para dar consejos generales: man sollte + infinitivo al final (habría que, uno debería). Die Gewohnheit es el hábito: eine gute Gewohnheit, eine schlechte Gewohnheit.',
          examples: [
            {
              target: 'Je mehr ich mich bewege, desto besser schlafe ich.',
              base: 'Cuanto más me muevo, mejor duermo.',
            },
            {
              target: 'Man sollte jeden Tag Obst essen.',
              base: 'Habría que comer fruta todos los días.',
            },
          ],
        },
        takeaways: [
          'Unes dos cosas que crecen juntas con je …, desto …',
          'Das consejos generales con man sollte y hablas de tus hábitos (die Gewohnheit).',
        ],
        exercises: [
          ex.translationChoice(
            'die Gewohnheit',
            'el hábito',
            ['la alimentación', 'el peso', 'el sueño'],
            ['de-gewohnheit'],
            { id: 'de.ex.edcl8d0t3skkxa' },
          ),
          ex.translationChoice(
            'je mehr …, desto besser',
            'cuanto más…, mejor',
            ['más o menos', 'cada vez peor', 'lo antes posible'],
            ['de-je', 'de-desto'],
            { id: 'de.ex.v6wxlfcuv1tnau' },
          ),
          ex.listenChoice(
            'Je früher ich ins Bett gehe, desto besser schlafe ich.',
            [
              'Je später ich ins Bett gehe, desto schlechter schlafe ich.',
              'Je früher ich aufstehe, desto besser arbeite ich.',
              'Ich gehe früher ins Bett, deshalb schlafe ich besser.',
            ],
            ['de-je', 'de-desto'],
            { id: 'de.ex.3zszip6cgf4640' },
          ),
          ex.fillBlank(
            'Je mehr ich mich bewege, ___ besser schlafe ich.',
            'Cuanto más me muevo, mejor duermo.',
            'desto',
            ['je', 'dass', 'als'],
            ['de-desto'],
            { id: 'de.ex.q26c31mj7ftn5g', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Je mehr ich schlafe, desto besser ___ es mir.',
            'Cuanto más duermo, mejor me siento.',
            'geht',
            ['gehe', 'gehen', 'gehst'],
            ['de-je', 'de-desto'],
            {
              id: 'de.ex.pcwttgexetm76o',
              explanation: 'Después de desto + comparativo va el verbo: desto besser geht es mir.',
            },
          ),
          ex.fillBlank(
            'Man ___ jeden Tag Obst essen.',
            'Habría que comer fruta todos los días.',
            'sollte',
            ['solltest', 'sollten', 'sollst'],
            ['de-du-solltest', 'de-gewohnheit'],
            {
              id: 'de.ex.v5d6jjkvxnqumb',
              explanation:
                'Man va con el verbo en tercera persona del singular: man sollte, man isst.',
            },
          ),
          question(
            'de.ex.b0fnj2g2invkop',
            RATGEBER,
            'Según la revista, ¿qué pasa si tomas café tarde?',
            'Duermes peor.',
            ['Duermes mejor.', 'Te despiertas más temprano.', 'No pasa nada.'],
            ['de-je', 'de-desto'],
            '«Je später man Kaffee trinkt, desto schlechter schläft man»: cuanto más tarde, peor se duerme.',
          ),
          question(
            'de.ex.2bozpayszn3df2',
            RATGEBER,
            '¿Dónde no debería estar el celular?',
            'En el dormitorio.',
            ['En la cocina.', 'En el trabajo.', 'En la mesa del comedor.'],
            ['de-gewohnheit'],
            'La revista dice «Das Handy sollte nicht im Schlafzimmer liegen».',
          ),
          ex.translateWrite(
            'Cuanto más me muevo, mejor duermo.',
            'Je mehr ich mich bewege, desto besser schlafe ich.',
            ['de-je', 'de-desto', 'de-sich-bewegen'],
            {
              id: 'de.ex.0cs811xrko5qie',
              acceptedAnswers: ['Je mehr ich mich bewege, umso besser schlafe ich.'],
            },
          ),
          ex.shortAnswer(
            'Hast du eine schlechte Gewohnheit?',
            '¿Tienes un mal hábito? (Responde que sí: tomas demasiado café.)',
            'Ja, ich trinke zu viel Kaffee.',
            [
              'Ja, ich trinke zu viel Kaffee!',
              'Ja: Ich trinke zu viel Kaffee.',
              'Ich trinke zu viel Kaffee.',
            ],
            ['de-gewohnheit'],
            { id: 'de.ex.yunkfuhouhw854' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Gesunde Gewohnheiten',
        objective: 'Dar consejos de salud y repasar la unidad.',
        intro: {
          explanation:
            'En la consulta y en los consejos de salud se junta todo lo de la unidad: la pasiva (wird untersucht, werden bezahlt), man sollte para recomendaciones generales, du solltest para un amigo y je … desto para causas y efectos. Recuerda: con man, el verbo va en tercera persona (man sollte, man isst, man schläft).',
          examples: [
            {
              target: 'Mit Fieber sollte man zum Arzt gehen.',
              base: 'Con fiebre, habría que ir al médico.',
            },
            {
              target: 'Je mehr Obst man isst, desto gesünder ist man.',
              base: 'Cuanta más fruta comes, más sano estás.',
            },
          ],
        },
        takeaways: [
          'Das consejos de salud con man sollte, du solltest y je … desto.',
          'Entiendes lo que pasa en el consultorio con la pasiva (wird untersucht).',
        ],
        exercises: [
          question(
            'de.ex.6pr0hdhoaw6sk5',
            PRAXIS,
            '¿Qué pasa primero cuando Laura entra a ver a la médica?',
            'Le examinan la espalda.',
            ['Le dan una receta.', 'Le piden la tarjeta del seguro.', 'Le dan pastillas.'],
            ['de-untersuchen'],
            'La médica dice «Zuerst wird Ihr Rücken untersucht»; la receta viene después.',
          ),
          question(
            'de.ex.xrtockz48uckl4',
            RATGEBER,
            '¿Qué buen hábito recomienda la revista antes de dormir?',
            'Leer un libro.',
            ['Tomar un té.', 'Mirar una película.', 'Hacer deporte.'],
            ['de-gewohnheit', 'de-schlaf'],
            'El último consejo es «Lesen Sie vor dem Schlaf ein Buch!».',
          ),
          ex.matchPairs(
            [
              ['sich ernähren', 'alimentarse'],
              ['sich bewegen', 'moverse'],
              ['sich entspannen', 'relajarse'],
              ['die Gewohnheit', 'el hábito'],
            ],
            ['de-sich-ernahren', 'de-sich-bewegen', 'de-sich-entspannen', 'de-gewohnheit'],
            { id: 'de.ex.e5d37klwill1ki' },
          ),
          ex.listenChoice(
            'Man sollte jeden Tag ausreichend Wasser trinken.',
            [
              'Man sollte jeden Tag ein bisschen Wasser trinken.',
              'Du solltest jeden Tag ausreichend Wasser trinken.',
              'Man sollte jeden Abend ausreichend schlafen.',
            ],
            ['de-ausreichend'],
            { id: 'de.ex.qhmzzumd51gtq8' },
          ),
          ex.fillBlank(
            'Die Patientin ___ von der Ärztin untersucht.',
            'A la paciente la examina la médica.',
            'wird',
            ['werden', 'hat', 'werde'],
            ['de-untersuchen'],
            {
              id: 'de.ex.uvmk8mjspeqhe0',
              explanation:
                'Pasiva en presente con sujeto singular: wird + untersucht; quién lo hace, con von.',
            },
          ),
          ex.fillBlank(
            'Ich möchte nicht zunehmen. Deshalb esse ich ___ Schokolade.',
            'No quiero subir de peso. Por eso como menos chocolate.',
            'weniger',
            ['mehr', 'viel', 'gern'],
            ['de-zunehmen'],
            { id: 'de.ex.tx9alb0i25kgmg', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Die Ärztin schreibt mir ein Rezept.',
            'La médica me escribe una receta.',
            ['de-rezept'],
            { id: 'de.ex.mhmubxbjace214' },
          ),
          ex.orderWords(
            'Man sollte jeden Tag ausreichend Wasser trinken.',
            'Habría que tomar suficiente agua todos los días.',
            ['de-ausreichend', 'de-du-solltest'],
            { id: 'de.ex.bb6kjfa92c0u7j' },
          ),
          ex.translateWrite(
            'Habría que moverse todos los días.',
            'Man sollte sich jeden Tag bewegen.',
            ['de-sich-bewegen'],
            { id: 'de.ex.cwnfjo3ilod1c6', acceptedAnswers: ['Man sollte sich täglich bewegen.'] },
          ),
          ex.shortAnswer(
            'Was ist für dich eine gute Gewohnheit?',
            '¿Qué es para ti un buen hábito? (Responde que te mueves todos los días.)',
            'Ich bewege mich jeden Tag.',
            [
              'Ich bewege mich jeden Tag!',
              'Jeden Tag Bewegung.',
              'Man sollte sich jeden Tag bewegen.',
            ],
            ['de-gewohnheit', 'de-sich-bewegen'],
            { id: 'de.ex.g63mqi3vq2it58' },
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
export const DE_B1_U07_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.gesundheit',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u07-l05',
    title: 'Consejos para dormir mejor',
    instructions:
      'Una amiga te cuenta que duerme mal y está siempre cansada. Escríbele un mensaje con consejos: qué debería hacer (du solltest…, man sollte…), una relación con je … desto y un hábito tuyo que te hace bien (ich bewege mich…, ich entspanne mich…).',
    prompts: [
      'Was sollte man für einen guten Schlaf machen?',
      'Welche gesunde Gewohnheit hast du?',
    ],
    requirements: [
      {
        id: 'advice',
        label: 'Das un consejo con du solltest o man sollte',
        kind: 'pattern',
        patterns: [['solltest'], ['sollte'], ['solltet']],
      },
      {
        id: 'je-desto',
        label: 'Usas je … desto (je später…, desto schlechter…)',
        kind: 'pattern',
        patterns: [['desto', '<WORD>']],
      },
      {
        id: 'habit',
        label:
          'Hablas de un hábito (die Gewohnheit, ich bewege mich, ich entspanne mich, ich ernähre mich…)',
        kind: 'pattern',
        patterns: [
          ['gewohnheit|gewohnheiten'],
          ['bewege|entspanne|ernähre', 'ich|mich'],
          ['ich', 'bewege|entspanne|ernähre'],
        ],
      },
      ...common(5),
    ],
    model:
      'Hallo Nina, du schläfst schlecht? Ich habe drei Tipps für dich. Je später du Kaffee trinkst, desto schlechter schläfst du. Deshalb solltest du nach vier Uhr keinen Kaffee mehr trinken. Abends sollte das Handy nicht im Schlafzimmer liegen. Außerdem solltest du dich mehr bewegen: Ich fahre jeden Tag mit dem Fahrrad zur Arbeit, das ist eine gute Gewohnheit. Und am Wochenende entspanne ich mich im Park. Bis bald! Dein Ben.',
    checklist: [
      'Doy consejos con du solltest / man sollte + infinitivo al final.',
      'Uso je … desto con el verbo al final después de je y justo después de desto + comparativo.',
      'Cuento un hábito mío con un verbo reflexivo (ich bewege mich, ich entspanne mich).',
    ],
  },
];
