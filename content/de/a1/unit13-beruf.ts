import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U13 «Profesiones y trabajo» (docs/DE_A1_A2.md): preguntar la profesión con was bist du
 * von Beruf? / was sind Sie von Beruf?, responder sin artículo (ich bin Lehrerin), formar el
 * femenino con -in (Lehrerin, Ärztin, Köchin), decir dónde trabajas (in einem Büro, in einer
 * Schule) y completar sein con ihr seid (ihr = ustedes en confianza).
 * Contraste con el español: la profesión va sin artículo como en «soy profesora», nunca «ich bin
 * eine Lehrerin»; Arzt y Koch ponen diéresis en el femenino; die Firma es la empresa (falso amigo);
 * ihr corresponde al «ustedes» de confianza (en España, «vosotros»). Cultura: el Feierabend.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ARBEIT = dialogue(
  'de.stim.a1-u13-arbeit',
  'Paul se encuentra con su amiga Lena en la calle.',
  [
    ['Paul', 'Hallo, Lena! Wo arbeitest du jetzt?'],
    ['Lena', 'Ich arbeite in einem Krankenhaus. Ich bin Ärztin.'],
    ['Paul', 'Schön! Und deine Schwester?'],
    ['Lena', 'Sie ist Lehrerin. Sie arbeitet in einer Schule in der Nähe.'],
  ],
  DE_A1_RATE,
);

const KOLLEGEN = dialogue(
  'de.stim.a1-u13-kollegen',
  'Max conoce a Sophie y a Jonas en un curso de alemán.',
  [
    ['Max', 'Hallo! Seid ihr auch Studenten?'],
    ['Sophie', 'Nein, wir sind Kollegen. Wir arbeiten in einer Firma.'],
    ['Max', 'Was seid ihr von Beruf?'],
    ['Sophie', 'Ich bin Ingenieurin und Jonas ist Verkäufer.'],
    ['Max', 'Und ich bin Student. Ich lerne hier Deutsch.'],
  ],
  DE_A1_RATE,
);

const FAMILIE = reading(
  'de.stim.a1-u13-familie',
  'post',
  'Paul cuenta en una red social en qué trabaja su familia.',
  [
    'Mein Vater ist Koch. Er kocht sehr gut!',
    'Meine Mutter ist Ärztin. Sie arbeitet in einem Krankenhaus.',
    'Mein Bruder ist Kellner und meine Schwester ist Studentin.',
    'Ich bin Ingenieur und ich arbeite in einem Büro.',
    'Um fünf Uhr ist Feierabend!',
  ],
  { title: 'Meine Familie', from: 'Paul' },
);

export const DE_A1_U13: DeUnitDef = {
  names: ['Berlin'],
  support: ['feierabend'],
  unit: {
    position: 13,
    title: 'Profesiones y trabajo',
    titleEn: 'Was bist du von Beruf?',
    description:
      'Was bist du von Beruf?, la profesión sin artículo (ich bin Lehrerin), el femenino con -in (Ärztin, Köchin), in einem Büro / in einer Schule, ihr seid.',
    emoji: '💼',
    objective:
      'Puedes preguntar y decir a qué se dedica alguien, nombrar profesiones en masculino y femenino, decir dónde trabajas y hablar con ihr a varios amigos.',
    grammar: {
      title: 'Ich bin Lehrerin · -in · ihr seid',
      explanation:
        'Para preguntar la profesión: was bist du von Beruf? (con Sie: was sind Sie von Beruf?). Se responde sin artículo, como en español: ich bin Lehrer (soy profesor), nunca «ich bin ein Lehrer». El femenino se forma con -in: Lehrerin, Verkäuferin; Arzt y Koch además ponen diéresis: Ärztin, Köchin. Para decir dónde trabajas: in einem Büro (das), in einer Schule (die). Ihr es el plural de du (ustedes, en confianza): ihr seid.',
      examples: [
        {
          target: 'Was bist du von Beruf? — Ich bin Lehrerin.',
          base: '¿A qué te dedicas? — Soy profesora.',
        },
        { target: 'Er ist Arzt und sie ist Ärztin.', base: 'Él es médico y ella es médica.' },
        { target: 'Ihr seid Kollegen.', base: 'Ustedes son compañeros de trabajo.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U13). Sin revisión nativa: revisar «in einem Büro / in einem Krankenhaus» (más natural «im Büro», que se evitó porque im viene del apoyo de U6), «Seid ihr auch Studenten?» en un curso de idiomas (¿Kursteilnehmer?) y der Kollege como «el colega / compañero de trabajo». Kellner traducido como «el mesero» (guía de español neutro).',
    },
    words: [
      w(
        'de-beruf',
        'der Beruf',
        'la profesión',
        'Was ist dein Beruf?',
        '¿Cuál es tu profesión?',
        ['work'],
        { emoji: '💼', acceptedTranslations: ['el oficio'] },
      ),
      w(
        'de-arzt',
        'der Arzt',
        'el médico',
        'Mein Vater ist Arzt.',
        'Mi padre es médico.',
        ['work'],
        {
          emoji: '🩺',
          acceptedTranslations: ['el doctor'],
        },
      ),
      w('de-lehrer', 'der Lehrer', 'el profesor', 'Ich bin Lehrer.', 'Soy profesor.', ['work'], {
        emoji: '🧑‍🏫',
        acceptedTranslations: ['el maestro'],
      }),
      w(
        'de-ingenieur',
        'der Ingenieur',
        'el ingeniero',
        'Sie ist Ingenieurin.',
        'Ella es ingeniera.',
        ['work'],
        { emoji: '👷' },
      ),
      w(
        'de-verkaufer',
        'der Verkäufer',
        'el vendedor',
        'Er ist Verkäufer in einem Geschäft.',
        'Él es vendedor en una tienda.',
        ['work'],
      ),
      w(
        'de-koch',
        'der Koch',
        'el cocinero',
        'Der Koch kocht sehr gut.',
        'El cocinero cocina muy bien.',
        ['work'],
        { emoji: '🧑‍🍳' },
      ),
      w(
        'de-kellner',
        'der Kellner',
        'el mesero',
        'Mein Bruder ist Kellner.',
        'Mi hermano es mesero.',
        ['work'],
        { acceptedTranslations: ['el camarero', 'el mozo'] },
      ),
      w(
        'de-student',
        'der Student',
        'el estudiante',
        'Ich bin Student und lerne Deutsch.',
        'Soy estudiante y aprendo alemán.',
        ['work'],
        { emoji: '🎓' },
      ),
      w(
        'de-buro',
        'das Büro',
        'la oficina',
        'Ich arbeite in einem Büro.',
        'Trabajo en una oficina.',
        ['work'],
        { emoji: '🏢' },
      ),
      w(
        'de-krankenhaus',
        'das Krankenhaus',
        'el hospital',
        'Meine Mutter arbeitet in einem Krankenhaus.',
        'Mi madre trabaja en un hospital.',
        ['work', 'city'],
        { emoji: '🏥' },
      ),
      w(
        'de-schule',
        'die Schule',
        'la escuela',
        'Die Kinder gehen in die Schule.',
        'Los niños van a la escuela.',
        ['work'],
        { emoji: '🏫', acceptedTranslations: ['el colegio'] },
      ),
      w(
        'de-firma',
        'die Firma',
        'la empresa',
        'Die Firma ist in Berlin.',
        'La empresa está en Berlín.',
        ['work'],
      ),
      w(
        'de-kollege',
        'der Kollege',
        'el colega',
        'Das ist mein Kollege Paul.',
        'Este es mi colega Paul.',
        ['work'],
        { acceptedTranslations: ['el compañero de trabajo'] },
      ),
      w(
        'de-ihr-seid',
        'ihr seid',
        'ustedes son',
        'Ihr seid Studenten.',
        'Ustedes son estudiantes.',
        ['verbs'],
        { acceptedTranslations: ['vosotros sois', 'ustedes están'] },
      ),
      w(
        'de-was-bist-du-von-beruf',
        'was bist du von Beruf?',
        '¿a qué te dedicas?',
        'Was bist du von Beruf? — Ich bin Koch.',
        '¿A qué te dedicas? — Soy cocinero.',
        ['work', 'questions'],
        { acceptedTranslations: ['¿cuál es tu profesión?', '¿en qué trabajas?'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Was bist du von Beruf?',
        objective: 'Preguntar y decir la profesión.',
        intro: {
          explanation:
            'Para preguntar la profesión: was bist du von Beruf? (literalmente, «¿qué eres de profesión?»); con Sie, was sind Sie von Beruf? Se responde como en español, sin artículo: ich bin Lehrer (soy profesor), nunca «ich bin ein Lehrer». Las profesiones son sustantivos, así que van con mayúscula.',
          examples: [
            {
              target: 'Was bist du von Beruf? — Ich bin Lehrer.',
              base: '¿A qué te dedicas? — Soy profesor.',
            },
            { target: 'Mein Vater ist Arzt.', base: 'Mi padre es médico.' },
          ],
        },
        takeaways: [
          'Preguntas la profesión con was bist du von Beruf? / was sind Sie von Beruf?',
          'Respondes sin artículo: ich bin Lehrer, er ist Arzt.',
        ],
        exercises: [
          ex.translationChoice(
            'was bist du von Beruf?',
            '¿a qué te dedicas?',
            ['¿cómo te llamas?', '¿de dónde eres?', '¿cuántos años tienes?'],
            ['de-was-bist-du-von-beruf'],
            { id: 'de.ex.u68xrosqcweodo' },
          ),
          ex.translationChoice(
            'der Arzt',
            'el médico',
            ['el profesor', 'el estudiante', 'el cocinero'],
            ['de-arzt'],
            { id: 'de.ex.qc9udbnyjmu6zm' },
          ),
          ex.matchPairs(
            [
              ['der Beruf', 'la profesión'],
              ['der Arzt', 'el médico'],
              ['der Lehrer', 'el profesor'],
              ['der Student', 'el estudiante'],
            ],
            ['de-beruf', 'de-arzt', 'de-lehrer', 'de-student'],
            { id: 'de.ex.qibboqq8g8ezuq' },
          ),
          ex.listenChoice(
            'Was sind Sie von Beruf?',
            ['Was bist du von Beruf?', 'Wer sind Sie?', 'Was machen Sie heute?'],
            ['de-was-bist-du-von-beruf', 'de-beruf'],
            { id: 'de.ex.cfmfib797224r6' },
          ),
          ex.fillBlank(
            'Ich bin ___.',
            'Soy estudiante.',
            'Student',
            ['ein Student', 'Lehrer', 'Arzt'],
            ['de-student'],
            {
              id: 'de.ex.izyhowbuy5pgdc',
              explanation:
                'La profesión va sin artículo: ich bin Student, no «ich bin ein Student».',
            },
          ),
          ex.fillBlank(
            'Mein Vater ___ Arzt.',
            'Mi padre es médico.',
            'ist',
            ['bist', 'bin', 'sind'],
            ['de-arzt'],
            { id: 'de.ex.5yq6wijz90dfv3', explanation: 'Mein Vater es er: er ist.' },
          ),
          ex.translationChoice(
            'der Lehrer',
            'el profesor',
            ['el médico', 'el vendedor', 'el estudiante'],
            ['de-lehrer'],
            { id: 'de.ex.1kvezdhf0sggny' },
          ),
          ex.listenChoice(
            'Ich bin Student und ich lerne Deutsch.',
            [
              'Ich bin Lehrer und ich lerne Deutsch.',
              'Ich bin Student und ich lerne Spanisch.',
              'Du bist Student und du lernst Deutsch.',
            ],
            ['de-student'],
            { id: 'de.ex.gzq2giz95uwzhd' },
          ),
          ex.translateWrite('Soy profesor.', 'Ich bin Lehrer.', ['de-lehrer'], {
            id: 'de.ex.xzyorru6uugm81',
          }),
          ex.shortAnswer(
            'Was bist du von Beruf?',
            '¿A qué te dedicas? (Responde que eres médico o médica.)',
            'Ich bin Arzt.',
            ['Ich bin Ärztin.', 'Ich bin Arzt von Beruf.', 'Ich bin Ärztin von Beruf.'],
            ['de-arzt', 'de-was-bist-du-von-beruf'],
            { id: 'de.ex.4e4qq8z9yd3r15' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Lehrerin, Ärztin, Köchin',
        objective: 'Formar el femenino de las profesiones con -in.',
        intro: {
          explanation:
            'Casi todas las profesiones forman el femenino con -in: der Lehrer → die Lehrerin, der Verkäufer → die Verkäuferin, der Ingenieur → die Ingenieurin. Algunas además ponen diéresis: der Arzt → die Ärztin, der Koch → die Köchin. Ö suena como una e dicha con los labios redondeados. Der Kellner es el mesero; la mesera es die Kellnerin.',
          examples: [
            { target: 'Anna ist Ärztin.', base: 'Anna es médica.' },
            { target: 'Meine Mutter ist Köchin.', base: 'Mi madre es cocinera.' },
          ],
        },
        takeaways: [
          'Formas el femenino con -in: Lehrerin, Verkäuferin, Kellnerin.',
          'Recuerdas la diéresis de Ärztin y Köchin.',
        ],
        exercises: [
          ex.translationChoice(
            'der Koch',
            'el cocinero',
            ['el mesero', 'el vendedor', 'el ingeniero'],
            ['de-koch'],
            { id: 'de.ex.t2vne83qk0kaqe' },
          ),
          ex.translationChoice(
            'der Kellner',
            'el mesero',
            ['el cocinero', 'el médico', 'el profesor'],
            ['de-kellner'],
            { id: 'de.ex.y89x80pw1splm9' },
          ),
          ex.matchPairs(
            [
              ['der Koch', 'el cocinero'],
              ['der Kellner', 'el mesero'],
              ['der Verkäufer', 'el vendedor'],
              ['der Ingenieur', 'el ingeniero'],
            ],
            ['de-koch', 'de-kellner', 'de-verkaufer', 'de-ingenieur'],
            { id: 'de.ex.qnvtea97kwr9l2' },
          ),
          ex.listenChoice(
            'Meine Schwester ist Ingenieurin.',
            [
              'Meine Schwester ist Lehrerin.',
              'Meine Mutter ist Ingenieurin.',
              'Mein Bruder ist Ingenieur.',
            ],
            ['de-ingenieur'],
            { id: 'de.ex.qt2imeu9tfsm7v' },
          ),
          ex.fillBlank(
            'Lena ist ___.',
            'Lena es cocinera.',
            'Köchin',
            ['Koch', 'Köche'],
            ['de-koch'],
            {
              id: 'de.ex.0w35dd3k07hlkx',
              explanation: 'Koch → Köchin: femenino con -in y diéresis.',
            },
          ),
          ex.fillBlank(
            'Herr Weber ist ___.',
            'El señor Weber es vendedor.',
            'Verkäufer',
            ['Verkäuferin', 'ein Verkäufer'],
            ['de-verkaufer'],
            {
              id: 'de.ex.556pyxalaq791w',
              explanation: 'Herr Weber es un hombre: Verkäufer, y sin artículo.',
            },
          ),
          ex.translationChoice(
            'der Verkäufer',
            'el vendedor',
            ['el mesero', 'el cocinero', 'el estudiante'],
            ['de-verkaufer'],
            { id: 'de.ex.t8mnkppa67f6kl' },
          ),
          ex.listenChoice(
            'Er ist Kellner und sie ist Köchin.',
            [
              'Er ist Koch und sie ist Kellnerin.',
              'Er ist Kellner und sie ist Kellnerin.',
              'Sie ist Kellnerin und er ist Koch.',
            ],
            ['de-kellner', 'de-koch'],
            { id: 'de.ex.p00r4c356nspm0' },
          ),
          ex.translateWrite(
            'Mi madre es ingeniera.',
            'Meine Mutter ist Ingenieurin.',
            ['de-ingenieur'],
            { id: 'de.ex.w385j1jqjghvpc' },
          ),
          ex.translateWrite(
            'Anna es mesera y Paul es cocinero.',
            'Anna ist Kellnerin und Paul ist Koch.',
            ['de-kellner', 'de-koch'],
            { id: 'de.ex.2w1qa0l1xorulj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Büro, Schule, Krankenhaus',
        objective: 'Decir dónde trabajas.',
        intro: {
          explanation:
            'Para decir dónde trabajas: ich arbeite in einem Büro, in einem Krankenhaus (palabras das) o in einer Schule, in einer Firma (palabras die). Después de in, cuando dice dónde, ein cambia a einem y eine a einer. Falso amigo: die Firma es la empresa, no la firma que pones en un papel.',
          examples: [
            { target: 'Ich arbeite in einem Büro.', base: 'Trabajo en una oficina.' },
            {
              target: 'Sie arbeitet in einer Firma in Berlin.',
              base: 'Ella trabaja en una empresa en Berlín.',
            },
          ],
        },
        takeaways: [
          'Nombras lugares de trabajo: das Büro, das Krankenhaus, die Schule, die Firma.',
          'Dices dónde trabajas con in einem / in einer…',
        ],
        exercises: [
          ex.translationChoice(
            'das Krankenhaus',
            'el hospital',
            ['la escuela', 'la oficina', 'la empresa'],
            ['de-krankenhaus'],
            { id: 'de.ex.3ftoy8vfwkn0k9' },
          ),
          ex.translationChoice(
            'die Firma',
            'la empresa',
            ['la firma', 'la oficina', 'la tienda'],
            ['de-firma'],
            { id: 'de.ex.o86fvdjr2sktr9', explanation: 'Falso amigo: die Firma es la empresa.' },
          ),
          ex.matchPairs(
            [
              ['das Büro', 'la oficina'],
              ['das Krankenhaus', 'el hospital'],
              ['die Schule', 'la escuela'],
              ['die Firma', 'la empresa'],
            ],
            ['de-buro', 'de-krankenhaus', 'de-schule', 'de-firma'],
            { id: 'de.ex.znwp9mf6u2734u' },
          ),
          ex.listenChoice(
            'Ich arbeite in einem Büro.',
            [
              'Ich arbeite in einer Schule.',
              'Ich arbeite in einem Krankenhaus.',
              'Du arbeitest in einem Büro.',
            ],
            ['de-buro'],
            { id: 'de.ex.c9mtnnbq2k2gki' },
          ),
          ex.fillBlank(
            'Der Lehrer arbeitet in einer ___.',
            'El profesor trabaja en una escuela.',
            'Schule',
            ['Büro', 'Krankenhaus', 'Arzt'],
            ['de-schule', 'de-lehrer'],
            { id: 'de.ex.o0tnujnwksksta', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Sie arbeitet in ___ Firma.',
            'Ella trabaja en una empresa.',
            'einer',
            ['einem', 'ein', 'eine'],
            ['de-firma'],
            {
              id: 'de.ex.j0zrtn3aaiidzt',
              explanation: 'Firma es die: in einer Firma. Con der y das: in einem Büro.',
            },
          ),
          question(
            'de.ex.567zxhj4sf9hcq',
            ARBEIT,
            '¿Qué hace Lena?',
            'Es médica y trabaja en un hospital.',
            [
              'Es profesora y trabaja en una escuela.',
              'Es médica y trabaja en una oficina.',
              'Es estudiante.',
            ],
            ['de-arzt', 'de-krankenhaus'],
            'Lena dice «Ich arbeite in einem Krankenhaus. Ich bin Ärztin».',
          ),
          question(
            'de.ex.znnk44xdd4ie9c',
            ARBEIT,
            '¿Dónde trabaja la hermana de Lena?',
            'En una escuela que queda cerca.',
            ['En un hospital.', 'En una escuela que queda lejos.', 'En una empresa.'],
            ['de-schule', 'de-lehrer'],
            'Lena dice «Sie ist Lehrerin. Sie arbeitet in einer Schule in der Nähe».',
          ),
          ex.translateWrite(
            'Trabajo en un hospital.',
            'Ich arbeite in einem Krankenhaus.',
            ['de-krankenhaus'],
            { id: 'de.ex.szz3plqlz84qv5' },
          ),
          ex.shortAnswer(
            'Wo arbeitest du?',
            '¿Dónde trabajas? (Responde que trabajas en una oficina.)',
            'Ich arbeite in einem Büro.',
            ['In einem Büro.'],
            ['de-buro'],
            { id: 'de.ex.q64e7xrntaw2bj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ihr seid Kollegen',
        objective: 'Hablar con varios amigos con ihr y presentar a tus colegas.',
        intro: {
          explanation:
            'Ihr es el plural de du: se usa con dos o más amigos o familiares (en Latinoamérica es «ustedes»; en España, «vosotros»). Con sein: ihr seid. Con desconocidos, también en plural, se usa Sie: Sind Sie Kollegen? Der Kollege es el colega, el compañero de trabajo; la compañera es die Kollegin.',
          examples: [
            {
              target: 'Seid ihr Kollegen? — Ja, wir sind Kollegen.',
              base: '¿Ustedes son colegas? — Sí, somos colegas.',
            },
            { target: 'Was seid ihr von Beruf?', base: '¿A qué se dedican ustedes?' },
          ],
        },
        takeaways: [
          'Hablas con varios amigos con ihr: ihr seid.',
          'Presentas a tus colegas: das ist mein Kollege, meine Kollegin.',
        ],
        exercises: [
          ex.translationChoice(
            'ihr seid',
            'ustedes son',
            ['nosotros somos', 'ellos son', 'tú eres'],
            ['de-ihr-seid'],
            {
              id: 'de.ex.zu1zw96o2a07qi',
              explanation: 'Ihr es el plural de du: ustedes, en confianza.',
            },
          ),
          ex.translationChoice(
            'der Kollege',
            'el colega',
            ['el profesor', 'el hermano', 'el vecino'],
            ['de-kollege'],
            { id: 'de.ex.u2de7xc7uzx5xj' },
          ),
          ex.fillBlank(
            'Ihr ___ Kollegen.',
            'Ustedes son colegas.',
            'seid',
            ['sind', 'ist', 'bist'],
            ['de-ihr-seid', 'de-kollege'],
            { id: 'de.ex.rafhk4ubcv3eny', explanation: 'Con ihr: ihr seid. Con wir y Sie: sind.' },
          ),
          ex.fillBlank(
            'Wir ___ Kollegen.',
            'Somos colegas.',
            'sind',
            ['seid', 'ist', 'bin'],
            ['de-kollege'],
            { id: 'de.ex.dhoigvv4arfety', explanation: 'Con wir: wir sind.' },
          ),
          ex.listenChoice(
            'Seid ihr Kollegen?',
            ['Sind Sie Kollegen?', 'Ihr seid Kollegen.', 'Seid ihr Studenten?'],
            ['de-ihr-seid', 'de-kollege'],
            { id: 'de.ex.3g8vt3eyf9jssr' },
          ),
          ex.orderWords(
            'Was seid ihr von Beruf?',
            '¿A qué se dedican ustedes?',
            ['de-ihr-seid', 'de-beruf'],
            { id: 'de.ex.fo8uyfuay1h99u' },
          ),
          question(
            'de.ex.95yhc0shqkoqtg',
            KOLLEGEN,
            '¿Qué relación hay entre Sophie y Jonas?',
            'Son colegas: trabajan en la misma empresa.',
            ['Son estudiantes del curso.', 'Son hermanos.', 'Son profesor y alumna.'],
            ['de-kollege', 'de-firma', 'de-ihr-seid'],
            'Sophie dice «Nein, wir sind Kollegen. Wir arbeiten in einer Firma».',
          ),
          question(
            'de.ex.wiw1m6w2h3dpjk',
            KOLLEGEN,
            '¿A qué se dedica Jonas?',
            'Es vendedor.',
            ['Es ingeniero.', 'Es estudiante.', 'Es cocinero.'],
            ['de-verkaufer'],
            'Sophie dice «Ich bin Ingenieurin und Jonas ist Verkäufer».',
          ),
          ex.translateWrite(
            'Ustedes son estudiantes.',
            'Ihr seid Studenten.',
            ['de-ihr-seid', 'de-student'],
            { id: 'de.ex.gmi4ys2amm2fqx', acceptedAnswers: ['Sie sind Studenten.'] },
          ),
          ex.shortAnswer(
            'Seid ihr Kollegen?',
            '¿Ustedes son colegas? (Responde que sí.)',
            'Ja, wir sind Kollegen.',
            ['Ja, wir sind Kolleginnen.', 'Ja, wir sind Kollegen!'],
            ['de-kollege'],
            { id: 'de.ex.1u3biqhs1h8byc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Feierabend!',
        objective: 'Contar en qué trabaja tu familia.',
        intro: {
          explanation:
            'Feierabend es el momento en que termina la jornada de trabajo, y en Alemania se respeta mucho: después del Feierabend casi nadie contesta correos del trabajo. Para hablar de tu familia y sus trabajos, junta todo: la profesión sin artículo, el femenino con -in y el lugar con in einem / in einer.',
          examples: [
            { target: 'Um fünf Uhr ist Feierabend!', base: '¡A las cinco se termina el trabajo!' },
            {
              target: 'Mein Vater ist Koch. Er kocht sehr gut.',
              base: 'Mi padre es cocinero. Cocina muy bien.',
            },
          ],
        },
        takeaways: [
          'Cuentas en qué trabajan las personas de tu familia y dónde.',
          'Conoces el Feierabend, el fin de la jornada.',
        ],
        exercises: [
          question(
            'de.ex.dafh7y0bhqious',
            FAMILIE,
            '¿Quién trabaja en un hospital?',
            'La madre de Paul.',
            ['El padre de Paul.', 'El hermano de Paul.', 'La hermana de Paul.'],
            ['de-krankenhaus', 'de-arzt'],
            'Paul escribe «Meine Mutter ist Ärztin. Sie arbeitet in einem Krankenhaus».',
          ),
          question(
            'de.ex.nhpydmlbby07o7',
            FAMILIE,
            '¿Qué hace la hermana de Paul?',
            'Estudia.',
            ['Es mesera.', 'Es médica.', 'Es ingeniera.'],
            ['de-student', 'de-kellner'],
            'Paul escribe «meine Schwester ist Studentin»; el mesero (Kellner) es su hermano.',
          ),
          ex.translationChoice(
            'das Büro',
            'la oficina',
            ['el hospital', 'la escuela', 'la empresa'],
            ['de-buro'],
            { id: 'de.ex.srofedqp4q891x' },
          ),
          ex.listenChoice(
            'Mein Kollege ist Arzt in einem Krankenhaus.',
            [
              'Mein Kollege ist Arzt in einer Schule.',
              'Meine Kollegin ist Ärztin in einem Krankenhaus.',
              'Mein Kollege ist Lehrer in einem Krankenhaus.',
            ],
            ['de-kollege', 'de-arzt', 'de-krankenhaus'],
            { id: 'de.ex.u92vpsfw0yl0yd' },
          ),
          ex.fillBlank(
            'Meine Kollegin ist ___.',
            'Mi colega es profesora.',
            'Lehrerin',
            ['Lehrer', 'Lehrerinnen'],
            ['de-lehrer', 'de-kollege'],
            {
              id: 'de.ex.vatvhw35cjrb8r',
              explanation: 'Una mujer: Lehrerin. Lehrerinnen es el plural (las profesoras).',
            },
          ),
          ex.translationChoice(
            'der Student',
            'el estudiante',
            ['el profesor', 'el colega', 'el vendedor'],
            ['de-student'],
            { id: 'de.ex.q2q782ckgw9g1h' },
          ),
          ex.orderWords(
            'Meine Mutter arbeitet in einem Krankenhaus.',
            'Mi madre trabaja en un hospital.',
            ['de-krankenhaus'],
            { id: 'de.ex.yayiwaa9l4wnui' },
          ),
          ex.listenChoice(
            'Was sind Sie von Beruf? — Ich bin Verkäuferin.',
            [
              'Was sind Sie von Beruf? — Ich bin Kellnerin.',
              'Wo arbeiten Sie? — In einem Geschäft.',
              'Was bist du von Beruf? — Ich bin Verkäuferin.',
            ],
            ['de-verkaufer', 'de-was-bist-du-von-beruf'],
            { id: 'de.ex.rv3gn5ildx6wvk' },
          ),
          ex.translateWrite(
            'Mi hermano es médico y trabaja en un hospital.',
            'Mein Bruder ist Arzt und arbeitet in einem Krankenhaus.',
            ['de-arzt', 'de-krankenhaus'],
            {
              id: 'de.ex.bhni2j88aqk1dr',
              acceptedAnswers: ['Mein Bruder ist Arzt und er arbeitet in einem Krankenhaus.'],
            },
          ),
          ex.shortAnswer(
            'Was bist du von Beruf und wo arbeitest du?',
            '¿A qué te dedicas y dónde trabajas? (Responde que eres profesor o profesora y trabajas en una escuela.)',
            'Ich bin Lehrerin und ich arbeite in einer Schule.',
            [
              'Ich bin Lehrerin und arbeite in einer Schule.',
              'Ich bin Lehrer und ich arbeite in einer Schule.',
              'Ich bin Lehrer und arbeite in einer Schule.',
            ],
            ['de-lehrer', 'de-schule'],
            { id: 'de.ex.7zpow0ixc0a4p3' },
          ),
        ],
      },
    ],
  },
};
