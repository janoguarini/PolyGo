import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U5 «El mundo del trabajo» (docs/DE_B1.md §3): la empresa, los departamentos y los
 * clientes, el horario (media jornada, jornada completa, horas extra), las tareas y las reuniones,
 * postularse (Lebenslauf, Vorstellungsgespräch, Vertrag) y renunciar. Gramática: oraciones de
 * relativo (der Kollege, der…; den…; dem…; mit der…), con el verbo al final y siempre entre comas,
 * y preguntas indirectas con W-Wort (Können Sie mir sagen, wann…?) y con ob (Ich weiß nicht, ob…).
 * Diferencia con el español: el relativo concuerda en género con la palabra a la que se refiere y
 * toma el caso de su propia oración (der Kunde, den ich anrufe = «el cliente al que llamo»); el
 * español usa «que» para casi todo. «Si» tiene dos traducciones: wenn (condición) y ob (pregunta
 * indirecta).
 * Cultura: Teilzeit y Überstunden en Alemania, el registro formal (Sie) en el trabajo y en una
 * entrevista; empresas en Stuttgart, Múnich, Viena y Basilea.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FIRMA = reading(
  'de.stim.b1-u5-firma',
  'description',
  'En la página web de una empresa de Stuttgart, la sección «Sobre nosotros».',
  [
    'Wir sind ein kleines Unternehmen in Stuttgart, das Fahrräder baut.',
    'Wir haben 40 Mitarbeiter, die in drei Abteilungen arbeiten.',
    'Unsere Kunden sind Menschen, die gern Fahrrad fahren.',
    'Viele Kunden kommen aus Deutschland, aus Österreich und aus der Schweiz.',
    'Jetzt suchen wir einen Mitarbeiter, der gut Englisch spricht.',
  ],
  { title: 'Über uns' },
);

const TEILZEIT = dialogue(
  'de.stim.b1-u5-teilzeit',
  'En una oficina de Múnich, Sara le cuenta a su colega Jonas que quiere trabajar menos.',
  [
    ['Sara', 'Jonas, du arbeitest in Teilzeit, oder?'],
    ['Jonas', 'Ja, seit einem Jahr. Ich arbeite nur morgens, von acht bis zwölf.'],
    ['Sara', 'Ich arbeite in Vollzeit und mache jede Woche Überstunden. Das ist zu viel!'],
    ['Jonas', 'Dann solltest du mit der Chefin sprechen. Sie ist sehr nett.'],
    ['Sara', 'Aber dann verdiene ich weniger Geld.'],
    [
      'Jonas',
      'Das stimmt. Aber du hast mehr Zeit für deine Kinder. Für mich ist das die Arbeitszeit, die ich immer wollte.',
    ],
  ],
  DE_B1_RATE,
);

const TEAM = reading(
  'de.stim.b1-u5-team',
  'email',
  'Claudia, la jefa de un departamento, le escribe un correo a su equipo.',
  [
    'Liebes Team,',
    'am Donnerstag um zehn Uhr haben wir eine Besprechung.',
    'Wir sprechen über den neuen Kunden aus Wien, der 500 Fahrräder bestellt hat.',
    'Anna ist für diesen Kunden zuständig.',
    'Max, kannst du bitte bis Mittwoch die Aufgaben erledigen, über die wir letzte Woche gesprochen haben?',
    'Die Kollegin aus der anderen Abteilung, mit der ich gestern gesprochen habe, kommt auch.',
    'Bis Donnerstag! Claudia',
  ],
  { from: 'Claudia', to: 'Team' },
);

const GESPRAECH = dialogue(
  'de.stim.b1-u5-gespraech',
  'En Viena, Elena, de España, tiene una entrevista de trabajo con el señor Huber.',
  [
    ['Herr Huber', 'Guten Tag, Frau Ruiz. Danke für Ihre Bewerbung und Ihren Lebenslauf.'],
    ['Elena', 'Guten Tag! Ich freue mich, dass ich hier bin.'],
    ['Herr Huber', 'Warum bewerben Sie sich bei uns?'],
    [
      'Elena',
      'Ich habe drei Jahre in einem Hotel in Madrid gearbeitet. Jetzt möchte ich in einem internationalen Unternehmen arbeiten.',
    ],
    ['Herr Huber', 'Sehr gut. Haben Sie noch Fragen?'],
    ['Elena', 'Ja. Können Sie mir sagen, wie lange der Vertrag ist?'],
    ['Herr Huber', 'Zuerst ein Jahr. Danach sehen wir weiter.'],
    ['Elena', 'Und wann könnte ich anfangen?'],
    ['Herr Huber', 'Am ersten März, wenn alles gut geht.'],
  ],
  DE_B1_RATE,
);

const KUENDIGEN = dialogue(
  'de.stim.b1-u5-kuendigen',
  'En Basilea, Felix le cuenta a su amiga Nina que piensa renunciar.',
  [
    ['Felix', 'Nina, ich weiß nicht, ob ich kündigen soll.'],
    ['Nina', 'Warum? Was ist passiert?'],
    [
      'Felix',
      'Mein Chef gibt mir immer Aufgaben, für die ich nicht zuständig bin. Und ich mache jede Woche zehn Überstunden.',
    ],
    ['Nina', 'Hast du schon mit ihm gesprochen?'],
    [
      'Felix',
      'Ja, aber nichts ist passiert. Deshalb habe ich mich schon bei einer anderen Firma beworben.',
    ],
    ['Nina', 'Und? Weißt du schon, ob sie dich nehmen?'],
    ['Felix', 'Noch nicht. Ich frage mich, wann sie antworten.'],
  ],
  DE_B1_RATE,
);

export const DE_B1_U05: DeUnitDef = {
  names: [
    'Sara',
    'Jonas',
    'Claudia',
    'Anna',
    'Max',
    'Elena',
    'Huber',
    'Ruiz',
    'Felix',
    'Nina',
    'Stuttgart',
    'Wien',
    'Madrid',
    'Zürich',
    'Basel',
    'Berlin',
    'Österreich',
    'Schweiz',
  ],
  support: [
    'baut',
    'team',
    'liebes',
    'gesprochen',
    'internationalen',
    'frage',
    'fragen',
    'weiter',
    'bei',
    'beworben',
    'gekündigt',
    'unterschrieben',
    'diesen',
  ],
  unit: {
    position: 5,
    title: 'El mundo del trabajo',
    titleEn: 'Die Arbeitswelt',
    description:
      'Habla de tu trabajo: la empresa, los departamentos, los clientes, el horario y las tareas. Describe personas y cosas con oraciones de relativo (der Kollege, der…; den…; dem…) y pregunta con cortesía con preguntas indirectas (Können Sie mir sagen, wann…?; Ich weiß nicht, ob…).',
    emoji: '💼',
    objective:
      'Puedes describir tu trabajo y a tus colegas, hablar de tu horario y tus tareas, postularte a un puesto y hacer preguntas indirectas con cortesía.',
    grammar: {
      title:
        'Oraciones de relativo (der, die, das; den, dem) · preguntas indirectas con W-Wort y ob',
      explanation:
        'La oración de relativo describe a una persona o una cosa; va entre comas y con el verbo al final. El relativo tiene el género de la palabra a la que se refiere y el caso de su propia oración: der Kollege, der aus Wien kommt (sujeto); der Kunde, den ich anrufe (acusativo: sólo cambia el masculino); der Kollege, dem ich helfe (dativo); die Kollegin, mit der ich arbeite (con preposición, que va delante). Las preguntas indirectas también llevan el verbo al final: con una palabra interrogativa (Können Sie mir sagen, wann die Besprechung ist?) o, si la pregunta es de sí o no, con ob (Ich weiß nicht, ob er kommt = «no sé si viene»). Ob no es wenn: wenn es «si» de condición.',
      examples: [
        {
          target: 'Ich habe einen Kollegen, der aus Wien kommt.',
          base: 'Tengo un colega que es de Viena.',
        },
        {
          target: 'Können Sie mir sagen, wann die Besprechung ist?',
          base: '¿Puede decirme cuándo es la reunión?',
        },
        {
          target: 'Ich weiß nicht, ob ich kündigen soll.',
          base: 'No sé si debería renunciar.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U5). Sin revisión nativa: revisar «in Teilzeit / in Vollzeit arbeiten» (también se dice «Teilzeit arbeiten», aceptado); «zuständig» traducido como «encargado» (con «responsable» aceptado); «erledigen» como «resolver» (¿mejor «hacer, despachar»?); «sich bei einem Unternehmen bewerben» (traducido «postularse en», latinoamericano: en España sería «presentarse a»); «kündigen» como «renunciar» (también «despedir» si lo hace la empresa: jemandem kündigen); «Danach sehen wir weiter» como fórmula natural; «Liebes Team» en un correo interno. «Herr Huber» figura como hablante con el título; ¿mejor sólo «Huber»? El relativo con preposición («über die wir gesprochen haben») puede ser difícil en B1: ¿dejarlo sólo en el texto de lectura?',
    },
    words: [
      w(
        'de-arbeitszeit',
        'die Arbeitszeit',
        'el horario de trabajo',
        'Meine Arbeitszeit ist von neun bis fünf.',
        'Mi horario de trabajo es de nueve a cinco.',
        ['work'],
        { emoji: '🕘', acceptedTranslations: ['la jornada laboral', 'el horario laboral'] },
      ),
      w(
        'de-unternehmen',
        'das Unternehmen',
        'la empresa',
        'Das Unternehmen hat 200 Mitarbeiter.',
        'La empresa tiene 200 empleados.',
        ['work'],
        { emoji: '🏢', acceptedTranslations: ['la compañía'] },
      ),
      w(
        'de-mitarbeiter',
        'der Mitarbeiter',
        'el empleado',
        'Die Firma sucht neue Mitarbeiter.',
        'La empresa busca empleados nuevos.',
        ['work'],
        { acceptedTranslations: ['el trabajador', 'el colaborador'] },
      ),
      w(
        'de-abteilung',
        'die Abteilung',
        'el departamento',
        'Sie arbeitet in einer anderen Abteilung.',
        'Ella trabaja en otro departamento.',
        ['work'],
        { acceptedTranslations: ['el área', 'la sección'] },
      ),
      w(
        'de-besprechung',
        'die Besprechung',
        'la reunión',
        'Um zehn Uhr haben wir eine Besprechung.',
        'A las diez tenemos una reunión.',
        ['work'],
        { emoji: '👥' },
      ),
      w(
        'de-aufgabe',
        'die Aufgabe',
        'la tarea',
        'Das ist eine wichtige Aufgabe.',
        'Es una tarea importante.',
        ['work'],
        { emoji: '📋' },
      ),
      w(
        'de-zustandig',
        'zuständig',
        'encargado',
        'Wer ist für die Kunden zuständig?',
        '¿Quién se encarga de los clientes?',
        ['work'],
        { acceptedTranslations: ['responsable', 'a cargo'], acceptedTexts: ['zustaendig'] },
      ),
      w(
        'de-erledigen',
        'erledigen',
        'resolver',
        'Ich erledige das heute.',
        'Lo resuelvo hoy.',
        ['work'],
        { acceptedTranslations: ['terminar', 'hacer', 'encargarse de'] },
      ),
      w(
        'de-uberstunden',
        'die Überstunden',
        'las horas extra',
        'Diese Woche habe ich viele Überstunden gemacht.',
        'Esta semana hice muchas horas extra.',
        ['work'],
        { acceptedTexts: ['die Ueberstunden'] },
      ),
      w(
        'de-teilzeit',
        'die Teilzeit',
        'la media jornada',
        'Ich arbeite in Teilzeit.',
        'Trabajo a media jornada.',
        ['work'],
        { acceptedTranslations: ['el tiempo parcial'] },
      ),
      w(
        'de-vollzeit',
        'die Vollzeit',
        'la jornada completa',
        'Meine Schwester arbeitet in Vollzeit.',
        'Mi hermana trabaja a jornada completa.',
        ['work'],
        { acceptedTranslations: ['el tiempo completo'] },
      ),
      w(
        'de-lebenslauf',
        'der Lebenslauf',
        'el currículum',
        'Ich schicke Ihnen meinen Lebenslauf.',
        'Le envío mi currículum.',
        ['work'],
        { emoji: '📄', acceptedTranslations: ['el currículo', 'el CV'] },
      ),
      w(
        'de-sich-bewerben',
        'sich bewerben',
        'postularse',
        'Ich bewerbe mich bei einem Unternehmen in Wien.',
        'Me postulo en una empresa de Viena.',
        ['work'],
        { acceptedTranslations: ['presentarse', 'solicitar un puesto'] },
      ),
      w(
        'de-kundigen',
        'kündigen',
        'renunciar',
        'Mein Kollege hat gekündigt.',
        'Mi colega renunció.',
        ['work'],
        { acceptedTranslations: ['dejar el trabajo', 'despedir'], acceptedTexts: ['kuendigen'] },
      ),
      w(
        'de-kunde',
        'der Kunde',
        'el cliente',
        'Der Kunde aus Zürich kommt heute.',
        'El cliente de Zúrich viene hoy.',
        ['work'],
      ),
      w('de-ob', 'ob', 'si', 'Ich weiß nicht, ob er heute kommt.', 'No sé si viene hoy.', [
        'connectors',
      ]),
      w(
        'de-vertrag',
        'der Vertrag',
        'el contrato',
        'Ich habe den Vertrag unterschrieben.',
        'Firmé el contrato.',
        ['work'],
        { emoji: '✍️' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ein Unternehmen, das…',
        objective: 'Presentar una empresa y a sus empleados con oraciones de relativo.',
        intro: {
          explanation:
            'Para describir a alguien o algo, el alemán usa una oración de relativo: va después de una coma y con el verbo al final. El relativo tiene el género de la palabra a la que se refiere: der Kollege, der…; die Kollegin, die…; das Unternehmen, das…; en plural, die. En español casi siempre es «que».',
          examples: [
            {
              target: 'Ich habe einen Kollegen, der aus Wien kommt.',
              base: 'Tengo un colega que es de Viena.',
            },
            {
              target: 'Das ist ein Unternehmen, das Fahrräder baut.',
              base: 'Es una empresa que fabrica bicicletas.',
            },
          ],
        },
        takeaways: [
          'Describes personas y cosas con der, die, das + verbo al final.',
          'Hablas de una empresa, sus empleados, sus departamentos y sus clientes.',
        ],
        exercises: [
          ex.translationChoice(
            'das Unternehmen',
            'la empresa',
            ['el trabajo', 'la oficina', 'el jefe'],
            ['de-unternehmen'],
            { id: 'de.ex.tz3iv30sdgrrmf' },
          ),
          ex.matchPairs(
            [
              ['das Unternehmen', 'la empresa'],
              ['der Mitarbeiter', 'el empleado'],
              ['die Abteilung', 'el departamento'],
              ['der Kunde', 'el cliente'],
            ],
            ['de-unternehmen', 'de-mitarbeiter', 'de-abteilung', 'de-kunde'],
            { id: 'de.ex.23s8wqvc0ab17p' },
          ),
          ex.listenChoice(
            'Wir suchen einen Mitarbeiter, der gut Englisch spricht.',
            [
              'Wir suchen eine Mitarbeiterin, die gut Englisch spricht.',
              'Wir suchen einen Mitarbeiter, der gut Deutsch spricht.',
              'Wir haben einen Mitarbeiter, der gut Englisch spricht.',
            ],
            ['de-mitarbeiter'],
            { id: 'de.ex.6hsi8f8tfixhs1' },
          ),
          ex.fillBlank(
            'Ich habe einen Kollegen, ___ aus Wien kommt.',
            'Tengo un colega que es de Viena.',
            'der',
            ['die', 'das', 'dem'],
            ['de-mitarbeiter'],
            {
              id: 'de.ex.j3mgnovvg0cb0i',
              explanation: 'Der Kollege es masculino y es el sujeto de kommt: der.',
            },
          ),
          ex.fillBlank(
            'Das ist ein Unternehmen, ___ Fahrräder baut.',
            'Es una empresa que fabrica bicicletas.',
            'das',
            ['der', 'die', 'dem'],
            ['de-unternehmen'],
            { id: 'de.ex.1nbcfoxl9gj18o', explanation: 'Das Unternehmen es neutro: das.' },
          ),
          ex.fillBlank(
            'Wir haben eine Kundin, die in Zürich ___.',
            'Tenemos una clienta que vive en Zúrich.',
            'wohnt',
            ['wohnen', 'wohne', 'wohnst'],
            ['de-kunde'],
            {
              id: 'de.ex.q7z8l4mlws85gc',
              explanation:
                'En la oración de relativo, el verbo va al final y concuerda con la clienta: wohnt.',
            },
          ),
          question(
            'de.ex.c5aowegrn5sgcb',
            FIRMA,
            '¿Qué hace la empresa?',
            'Fabrica bicicletas.',
            ['Vende autos.', 'Organiza viajes en bicicleta.', 'Enseña inglés.'],
            ['de-unternehmen'],
            'El texto dice «Wir sind ein kleines Unternehmen in Stuttgart, das Fahrräder baut».',
          ),
          question(
            'de.ex.zqrk5ksfnatt2z',
            FIRMA,
            '¿Qué empleado busca la empresa?',
            'Uno que hable bien inglés.',
            [
              'Uno que viva en Stuttgart.',
              'Uno que ande mucho en bicicleta.',
              'Uno que trabaje en los tres departamentos.',
            ],
            ['de-mitarbeiter'],
            'El texto termina con «Jetzt suchen wir einen Mitarbeiter, der gut Englisch spricht».',
          ),
          ex.translateWrite(
            'Tengo una colega que habla muy bien inglés.',
            'Ich habe eine Kollegin, die sehr gut Englisch spricht.',
            ['de-mitarbeiter'],
            {
              id: 'de.ex.vg4307bprpk1qf',
              acceptedAnswers: ['Ich habe eine Kollegin, die sehr gut Englisch spricht!'],
            },
          ),
          ex.shortAnswer(
            'Was für ein Unternehmen ist das?',
            '¿Qué tipo de empresa es? (Responde que es una empresa que fabrica bicicletas.)',
            'Das ist ein Unternehmen, das Fahrräder baut.',
            [
              'Ein Unternehmen, das Fahrräder baut.',
              'Es ist ein Unternehmen, das Fahrräder baut.',
              'Das ist eine Firma, die Fahrräder baut.',
            ],
            ['de-unternehmen'],
            { id: 'de.ex.gzapnd7nanaf4h' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Teilzeit oder Vollzeit?',
        objective: 'Hablar de tu horario de trabajo y usar el relativo en acusativo (den).',
        intro: {
          explanation:
            'In Teilzeit arbeiten es trabajar a media jornada; in Vollzeit, a jornada completa. Die Überstunden (siempre en plural) son las horas extra: Überstunden machen. Si el relativo es el complemento directo de su oración, va en acusativo, y sólo cambia el masculino: der Kunde, den ich anrufe («el cliente al que llamo»); die Arbeitszeit, die ich möchte; das Auto, das ich kaufe.',
          examples: [
            { target: 'Ich arbeite in Teilzeit.', base: 'Trabajo a media jornada.' },
            {
              target: 'Das ist der Kunde, den ich heute anrufe.',
              base: 'Ese es el cliente al que llamo hoy.',
            },
          ],
        },
        takeaways: [
          'Hablas de tu horario con Arbeitszeit, Teilzeit, Vollzeit y Überstunden.',
          'Usas den en el relativo cuando la persona o cosa masculina es el complemento.',
        ],
        exercises: [
          ex.translationChoice(
            'die Überstunden',
            'las horas extra',
            ['las vacaciones', 'el sueldo', 'el fin de semana'],
            ['de-uberstunden'],
            { id: 'de.ex.7su750dlo3qmdq' },
          ),
          ex.translationChoice(
            'die Teilzeit',
            'la media jornada',
            ['la jornada completa', 'las horas extra', 'la noche'],
            ['de-teilzeit'],
            { id: 'de.ex.vkt7er4scixq4l' },
          ),
          ex.listenChoice(
            'Ich arbeite in Teilzeit, von acht bis zwölf.',
            [
              'Ich arbeite in Vollzeit, von acht bis fünf.',
              'Ich arbeite in Teilzeit, von acht bis elf.',
              'Ich arbeite in Teilzeit, von neun bis zwölf.',
            ],
            ['de-teilzeit', 'de-vollzeit'],
            { id: 'de.ex.ntekfh5dvjboya' },
          ),
          ex.fillBlank(
            'Das ist der Kunde, ___ ich heute anrufe.',
            'Ese es el cliente al que llamo hoy.',
            'den',
            ['der', 'dem', 'das'],
            ['de-kunde'],
            {
              id: 'de.ex.jd6gapt0ed6ckz',
              explanation:
                'Der Kunde es el complemento de anrufe (ich rufe den Kunden an): acusativo masculino, den.',
            },
          ),
          ex.fillBlank(
            'Diese Woche habe ich viele ___ gemacht.',
            'Esta semana hice muchas horas extra.',
            'Überstunden',
            ['Arbeitszeit', 'Teilzeit', 'Vollzeit'],
            ['de-uberstunden'],
            { id: 'de.ex.jva0a841x8iy82', skill: 'vocabulary' },
          ),
          question(
            'de.ex.2glvyyydrcy1vs',
            TEILZEIT,
            '¿Qué problema tiene Sara?',
            'Trabaja a jornada completa y hace horas extra todas las semanas.',
            ['Trabaja a media jornada y gana poco.', 'Su jefa no es amable.', 'No tiene trabajo.'],
            ['de-vollzeit', 'de-uberstunden'],
            'Sara dice «Ich arbeite in Vollzeit und mache jede Woche Überstunden. Das ist zu viel!».',
          ),
          question(
            'de.ex.xcr0tkk38eh5xf',
            TEILZEIT,
            '¿Qué desventaja ve Sara en trabajar a media jornada?',
            'Que ganaría menos dinero.',
            [
              'Que tendría menos tiempo para sus hijos.',
              'Que tendría que hablar con la jefa.',
              'Que trabajaría sólo por la noche.',
            ],
            ['de-teilzeit'],
            'Sara dice «Aber dann verdiene ich weniger Geld».',
          ),
          question(
            'de.ex.vcddmmqxmng4b5',
            TEILZEIT,
            '¿Cuál es el horario de trabajo de Jonas?',
            'De ocho a doce, sólo por la mañana.',
            ['De ocho a cinco.', 'Sólo por la tarde.', 'De nueve a cinco.'],
            ['de-arbeitszeit'],
            'Jonas dice «Ich arbeite nur morgens, von acht bis zwölf».',
          ),
          ex.translateWrite(
            'Trabajo a media jornada.',
            'Ich arbeite in Teilzeit.',
            ['de-teilzeit'],
            { id: 'de.ex.kfakj8loxgpah0', acceptedAnswers: ['Ich arbeite Teilzeit.'] },
          ),
          ex.shortAnswer(
            'Wie ist deine Arbeitszeit?',
            '¿Cuál es tu horario de trabajo? (Responde que trabajas de nueve a cinco.)',
            'Ich arbeite von neun bis fünf.',
            [
              'Von neun bis fünf.',
              'Meine Arbeitszeit ist von neun bis fünf.',
              'Ich arbeite von neun bis fünf Uhr.',
            ],
            ['de-arbeitszeit'],
            { id: 'de.ex.8ib4rpqfdnok26' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Wer ist zuständig?',
        objective: 'Hablar de tareas, reuniones y de quién se encarga de qué.',
        intro: {
          explanation:
            'Die Aufgabe es la tarea; erledigen, resolverla o terminarla (eine Aufgabe erledigen). Zuständig für + acusativo es «encargado de»: ich bin für die Kunden zuständig. Die Besprechung es la reunión de trabajo. En el relativo, si el verbo o la preposición piden dativo, el relativo va en dativo: der Kollege, dem ich helfe; die Kollegin, mit der ich arbeite (la preposición va delante del relativo).',
          examples: [
            {
              target: 'Wer ist für die Kunden zuständig?',
              base: '¿Quién se encarga de los clientes?',
            },
            {
              target: 'Die Kollegin, mit der ich arbeite, ist sehr nett.',
              base: 'La colega con la que trabajo es muy amable.',
            },
          ],
        },
        takeaways: [
          'Dices quién se encarga de qué con zuständig für.',
          'Usas dem / der en el relativo después de mit, für… o con verbos como helfen.',
        ],
        exercises: [
          ex.translationChoice(
            'die Aufgabe',
            'la tarea',
            ['la reunión', 'la pregunta', 'la empresa'],
            ['de-aufgabe'],
            { id: 'de.ex.dunjje9o5cdeke' },
          ),
          ex.matchPairs(
            [
              ['die Aufgabe', 'la tarea'],
              ['die Besprechung', 'la reunión'],
              ['zuständig', 'encargado'],
              ['erledigen', 'resolver'],
            ],
            ['de-aufgabe', 'de-besprechung', 'de-zustandig', 'de-erledigen'],
            { id: 'de.ex.fig3vh2njzfrev' },
          ),
          ex.listenChoice(
            'Wer ist für die Kunden zuständig?',
            [
              'Wer ist für die Besprechung zuständig?',
              'Wer ist für den Kunden zuständig?',
              'Wo sind heute die Kunden?',
            ],
            ['de-zustandig'],
            { id: 'de.ex.fhr4o939n9ubce' },
          ),
          ex.fillBlank(
            'Die Kollegin, mit ___ ich arbeite, ist sehr nett.',
            'La colega con la que trabajo es muy amable.',
            'der',
            ['die', 'dem', 'den'],
            ['de-mitarbeiter'],
            {
              id: 'de.ex.m2czb4x4pzwo9v',
              explanation: 'Mit pide dativo; die Kollegin es femenino: mit der.',
            },
          ),
          ex.fillBlank(
            'Der Kollege, ___ ich helfe, ist neu.',
            'El colega al que ayudo es nuevo.',
            'dem',
            ['den', 'der', 'das'],
            ['de-mitarbeiter'],
            {
              id: 'de.ex.ufkh4fh4flv0ax',
              explanation: 'Helfen va con dativo (ich helfe dem Kollegen): dem.',
            },
          ),
          ex.fillBlank(
            'Ich muss diese Aufgabe heute ___.',
            'Tengo que terminar esta tarea hoy.',
            'erledigen',
            ['erledige', 'erledigt', 'erledigst'],
            ['de-erledigen'],
            {
              id: 'de.ex.9dps5218u3sphb',
              explanation: 'Después de muss, el infinitivo va al final.',
            },
          ),
          question(
            'de.ex.v1yldq11wcyzgl',
            TEAM,
            '¿Quién se encarga del cliente nuevo de Viena?',
            'Anna.',
            ['Max.', 'Claudia.', 'Una colega de otro departamento.'],
            ['de-zustandig', 'de-kunde'],
            'Claudia escribe «Anna ist für diesen Kunden zuständig».',
          ),
          question(
            'de.ex.65zsr59wn7c3ez',
            TEAM,
            '¿Qué tiene que hacer Max antes del miércoles?',
            'Terminar las tareas de las que hablaron la semana pasada.',
            [
              'Preparar la reunión del jueves.',
              'Llamar al cliente de Viena.',
              'Pedir 500 bicicletas.',
            ],
            ['de-aufgabe', 'de-erledigen'],
            'Claudia le pide «bis Mittwoch die Aufgaben erledigen, über die wir letzte Woche gesprochen haben».',
          ),
          ex.translateWrite(
            '¿Quién se encarga de la reunión?',
            'Wer ist für die Besprechung zuständig?',
            ['de-zustandig', 'de-besprechung'],
            { id: 'de.ex.2cfvjnz2r91dai' },
          ),
          ex.shortAnswer(
            'Wann ist die Besprechung?',
            '¿Cuándo es la reunión? (Responde que es el jueves a las diez.)',
            'Die Besprechung ist am Donnerstag um zehn Uhr.',
            [
              'Am Donnerstag um zehn Uhr.',
              'Am Donnerstag um zehn.',
              'Sie ist am Donnerstag um zehn Uhr.',
            ],
            ['de-besprechung'],
            { id: 'de.ex.w8czmhdwa4mjvn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Die Bewerbung',
        objective: 'Postularte a un puesto y hacer preguntas indirectas con cortesía.',
        intro: {
          explanation:
            'Sich bewerben es postularse: ich bewerbe mich bei einem Unternehmen (en una empresa); en Perfekt, ich habe mich beworben. Para la postulación mandas tu Lebenslauf (currículum), y al final firmas el Vertrag (contrato). Para preguntar con cortesía, el alemán usa preguntas indirectas: Können Sie mir sagen, wann…? La palabra interrogativa va primero y el verbo, al final: wie lange der Vertrag ist.',
          examples: [
            {
              target: 'Ich bewerbe mich bei einem Unternehmen in Wien.',
              base: 'Me postulo en una empresa de Viena.',
            },
            {
              target: 'Können Sie mir sagen, wie lange der Vertrag ist?',
              base: '¿Puede decirme cuánto dura el contrato?',
            },
          ],
        },
        takeaways: [
          'Te postulas con sich bewerben bei y hablas del currículum y del contrato.',
          'Preguntas con cortesía: Können Sie mir sagen, wann / wo / wie… + verbo al final?',
        ],
        exercises: [
          ex.translationChoice(
            'der Lebenslauf',
            'el currículum',
            ['la carta', 'el contrato', 'la entrevista'],
            ['de-lebenslauf'],
            { id: 'de.ex.4onrslitl7fn5m' },
          ),
          ex.translationChoice(
            'sich bewerben',
            'postularse',
            ['renunciar', 'trabajar', 'despedirse'],
            ['de-sich-bewerben'],
            { id: 'de.ex.c35ajnask0wx3z' },
          ),
          ex.listenChoice(
            'Können Sie mir sagen, wie lange der Vertrag ist?',
            [
              'Können Sie mir sagen, wann der Vertrag kommt?',
              'Können Sie mir sagen, wie lange die Besprechung ist?',
              'Wie lange ist der Vertrag?',
            ],
            ['de-vertrag'],
            { id: 'de.ex.1awqhkaeu7ajjh' },
          ),
          ex.fillBlank(
            'Ich bewerbe ___ bei einem Unternehmen in Wien.',
            'Me postulo en una empresa de Viena.',
            'mich',
            ['mir', 'sich', 'ich'],
            ['de-sich-bewerben'],
            {
              id: 'de.ex.vld3bqp0ymekxx',
              explanation: 'Sich bewerben es reflexivo: ich bewerbe mich.',
            },
          ),
          ex.fillBlank(
            'Können Sie mir sagen, wann die Besprechung ___?',
            '¿Puede decirme cuándo es la reunión?',
            'ist',
            ['sind', 'bin', 'bist'],
            ['de-besprechung'],
            {
              id: 'de.ex.rwbb86gypxfq37',
              explanation:
                'En la pregunta indirecta, el verbo va al final: wann die Besprechung ist.',
            },
          ),
          ex.orderWords(
            'Ich weiß nicht, wo mein Lebenslauf ist.',
            'No sé dónde está mi currículum.',
            ['de-lebenslauf'],
            { id: 'de.ex.l1c9ry0gi62hm7' },
          ),
          question(
            'de.ex.xzp809pem3ry7u',
            GESPRAECH,
            '¿Por qué se postula Elena?',
            'Quiere trabajar en una empresa internacional.',
            [
              'Quiere volver a Madrid.',
              'Quiere trabajar a media jornada.',
              'No le gusta su trabajo en Viena.',
            ],
            ['de-sich-bewerben'],
            'Elena dice «Jetzt möchte ich in einem internationalen Unternehmen arbeiten».',
          ),
          question(
            'de.ex.lwr39bmq08d5sx',
            GESPRAECH,
            '¿Cuánto dura el contrato al principio?',
            'Un año.',
            ['Tres años.', 'Hasta marzo.', 'No lo dice.'],
            ['de-vertrag'],
            'Elena pregunta cuánto dura el contrato y el señor Huber responde «Zuerst ein Jahr».',
          ),
          ex.translateWrite(
            'Le envío mi currículum.',
            'Ich schicke Ihnen meinen Lebenslauf.',
            ['de-lebenslauf'],
            { id: 'de.ex.3nlye8mt2lxxp1', acceptedAnswers: ['Ich sende Ihnen meinen Lebenslauf.'] },
          ),
          ex.shortAnswer(
            'Wo haben Sie sich beworben?',
            '¿Dónde se postuló? (Responde que te postulaste en una empresa de Berlín.)',
            'Ich habe mich bei einem Unternehmen in Berlin beworben.',
            [
              'Bei einem Unternehmen in Berlin.',
              'Ich habe mich bei einer Firma in Berlin beworben.',
              'Bei einer Firma in Berlin.',
            ],
            ['de-sich-bewerben'],
            { id: 'de.ex.c66s5jxcqtpxai' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ob ich kündigen soll?',
        objective: 'Hacer preguntas indirectas de sí o no con ob y hablar de renunciar.',
        intro: {
          explanation:
            'Si la pregunta es de sí o no, la pregunta indirecta va con ob («si»): Kommt er? → Ich weiß nicht, ob er kommt. El verbo va al final. Ojo: el «si» de condición es wenn (wenn ich Zeit habe…); el «si» de una pregunta indirecta es ob. Kündigen es renunciar (ich kündige, ich habe gekündigt); si lo hace la empresa, es despedir.',
          examples: [
            {
              target: 'Ich weiß nicht, ob ich kündigen soll.',
              base: 'No sé si debería renunciar.',
            },
            {
              target: 'Weißt du, ob der Kunde heute kommt?',
              base: '¿Sabes si el cliente viene hoy?',
            },
          ],
        },
        takeaways: [
          'Preguntas de forma indirecta con ob + verbo al final.',
          'Distingues ob (pregunta) de wenn (condición), y hablas de renunciar con kündigen.',
        ],
        exercises: [
          ex.translationChoice(
            'kündigen',
            'renunciar',
            ['postularse', 'firmar', 'descansar'],
            ['de-kundigen'],
            { id: 'de.ex.rc415rtq0ecqrv' },
          ),
          ex.translationChoice('ob', 'si', ['que', 'porque', 'cuando'], ['de-ob'], {
            id: 'de.ex.qeygobs09knvk1',
            explanation: 'Ob es el «si» de una pregunta indirecta (no sé si…).',
          }),
          ex.listenChoice(
            'Ich weiß nicht, ob ich kündigen soll.',
            [
              'Ich weiß nicht, ob ich kommen soll.',
              'Ich weiß nicht, wann ich kündigen soll.',
              'Ich weiß, dass ich kündigen soll.',
            ],
            ['de-ob', 'de-kundigen'],
            { id: 'de.ex.mmyy5v1q9clzi2' },
          ),
          ex.fillBlank(
            'Weißt du, ___ der Kunde heute kommt?',
            '¿Sabes si el cliente viene hoy?',
            'ob',
            ['dass', 'wenn', 'weil'],
            ['de-ob'],
            {
              id: 'de.ex.n47ghy84xkfj48',
              explanation:
                'Es una pregunta de sí o no dentro de otra: ob. Wenn es el «si» de condición.',
            },
          ),
          ex.fillBlank(
            'Kannst du mir sagen, ob der Chef heute im Büro ___?',
            '¿Puedes decirme si el jefe está hoy en la oficina?',
            'ist',
            ['bist', 'sind', 'bin'],
            ['de-ob'],
            {
              id: 'de.ex.utzugn2bi39esg',
              explanation: 'Después de ob, el verbo va al final: ob der Chef … ist.',
            },
          ),
          question(
            'de.ex.1pmmpl7zyypru5',
            KUENDIGEN,
            '¿Por qué Felix piensa renunciar?',
            'Su jefe le da tareas que no le corresponden y hace muchas horas extra.',
            [
              'Gana muy poco dinero.',
              'Quiere trabajar por su cuenta.',
              'Su empresa se va a otra ciudad.',
            ],
            ['de-kundigen', 'de-zustandig'],
            'Felix dice «Mein Chef gibt mir immer Aufgaben, für die ich nicht zuständig bin. Und ich mache jede Woche zehn Überstunden».',
          ),
          question(
            'de.ex.9ao7rd5hqrzta3',
            KUENDIGEN,
            '¿Qué hizo Felix ya?',
            'Se postuló en otra empresa.',
            ['Renunció.', 'Firmó un contrato nuevo.', 'Habló con la otra empresa.'],
            ['de-sich-bewerben'],
            'Felix dice «Deshalb habe ich mich schon bei einer anderen Firma beworben».',
          ),
          question(
            'de.ex.ff8zezhyqt1wqi',
            KUENDIGEN,
            '¿Qué no sabe Felix todavía?',
            'Si la otra empresa lo va a contratar.',
            ['Si su jefe está enojado.', 'Dónde está la otra empresa.', 'Si quiere renunciar.'],
            ['de-ob'],
            'Nina pregunta «Weißt du schon, ob sie dich nehmen?» y Felix responde «Noch nicht».',
          ),
          ex.translateWrite(
            'No sé si quiero renunciar.',
            'Ich weiß nicht, ob ich kündigen will.',
            ['de-ob', 'de-kundigen'],
            {
              id: 'de.ex.blsyvrasir9per',
              acceptedAnswers: ['Ich weiß nicht, ob ich kündigen möchte.'],
            },
          ),
          ex.shortAnswer(
            'Weißt du, ob Anna heute kommt?',
            '¿Sabes si Anna viene hoy? (Responde que no sabes si viene.)',
            'Ich weiß nicht, ob sie kommt.',
            [
              'Nein, ich weiß nicht, ob sie kommt.',
              'Ich weiß nicht, ob sie heute kommt.',
              'Nein, ich weiß nicht, ob sie heute kommt.',
            ],
            ['de-ob'],
            { id: 'de.ex.9oyecm60wr9u0o' },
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

/** Personas y cosas del trabajo que suelen llevar una oración de relativo detrás. */
const WORK_NOUNS =
  'kollege|kollegen|kollegin|kolleginnen|chef|chefin|unternehmen|firma|mitarbeiter|mitarbeiterin|kunde|kunden|kundin|abteilung|aufgabe|aufgaben|arbeit|büro';

/** Tareas de escritura de la unidad (docs/DE_B1.md). */
export const DE_B1_U05_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.arbeit',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u05-l05',
    title: 'Tu trabajo',
    instructions:
      'Describe tu trabajo (real o inventado) o el trabajo que te gustaría tener: la empresa, tu horario, tus tareas y tus colegas. Usa al menos una oración de relativo (eine Kollegin, die…; ein Unternehmen, das…) y una pregunta indirecta (ich weiß nicht, ob…; können Sie mir sagen, wann…?).',
    prompts: ['Wo arbeitest du?', 'Wie ist deine Arbeitszeit?', 'Was sind deine Aufgaben?'],
    requirements: [
      {
        id: 'relative',
        label: 'Describes a alguien o algo con una oración de relativo (eine Kollegin, die…)',
        kind: 'pattern',
        patterns: [[WORK_NOUNS, 'der|die|das|den|dem|mit|für']],
      },
      {
        id: 'indirect',
        label: 'Haces una pregunta indirecta (ich weiß nicht, ob…; sagen, wann…)',
        kind: 'pattern',
        patterns: [['ob'], ['sagen', 'wann|wo|wie|was|wer|warum|wohin|woher']],
      },
      {
        id: 'work',
        label: 'Hablas de tu horario o tus tareas (Arbeitszeit, Teilzeit, Überstunden, Aufgabe…)',
        kind: 'pattern',
        patterns: [
          [
            'arbeitszeit|teilzeit|vollzeit|überstunden|ueberstunden|aufgabe|aufgaben|besprechung|besprechungen',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      'Ich arbeite in einem Unternehmen in Basel, das Fahrräder baut. Ich bin in der Abteilung für Kunden und arbeite in Teilzeit, von acht bis eins. Meine Aufgaben sind interessant: Ich spreche mit Kunden, die aus vielen Ländern kommen. Ich habe eine Kollegin, die sehr nett ist und mir oft hilft. Manchmal machen wir Überstunden, aber nicht oft. Ich weiß noch nicht, ob ich nächstes Jahr in Vollzeit arbeite.',
    glossary: [
      { term: 'interessant', meaning: 'interesante' },
      { term: 'Ländern', meaning: 'países (das Land, die Länder)' },
      { term: 'manchmal', meaning: 'a veces' },
      { term: 'nächstes', meaning: 'próximo (nächstes Jahr = el año que viene)' },
      { term: 'eins', meaning: 'la una (von acht bis eins = de ocho a una)' },
    ],
    checklist: [
      'En la oración de relativo, el relativo tiene el género de la palabra (der, die, das) y el verbo va al final.',
      'Después de ob o de una palabra interrogativa en una pregunta indirecta, el verbo va al final.',
      'Hablo de mi horario y de mis tareas con el vocabulario de la unidad.',
    ],
  },
];
