import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U6 «La casa» (docs/DE_A1_A2.md): describir dónde vives, qué hay (es gibt + acusativo:
 * einen Garten, eine Küche, ein Bad; kein → keinen) y dónde está algo (wo ist…?, hier, dort, im /
 * in der como fórmula). Géneros que no coinciden con el español: das Zimmer, das Bett, das Fenster,
 * die Tür. Adjetivo después de ist sin terminación (das Bett ist neu). Cultura: en los anuncios
 * alemanes «drei Zimmer» cuenta las habitaciones sin la cocina ni el baño.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const WOHNUNG = dialogue(
  'de.stim.a1-u6-wohnung',
  'Max visita el apartamento nuevo de Lena.',
  [
    ['Max', 'Hallo, Lena! Ist das deine Wohnung?'],
    ['Lena', 'Ja! Die Wohnung hat drei Zimmer.'],
    ['Max', 'Gibt es einen Garten?'],
    ['Lena', 'Nein, es gibt keinen Garten.'],
    ['Lena', 'Aber es gibt ein Wohnzimmer und zwei Schlafzimmer.'],
  ],
  DE_A1_RATE,
);

const SUCHE = dialogue(
  'de.stim.a1-u6-suche',
  'Lukas busca sus cosas en casa y Anna lo ayuda.',
  [
    ['Lukas', 'Anna, wo ist mein Handy?'],
    ['Anna', 'Dein Handy? Es ist im Schlafzimmer.'],
    ['Lukas', 'Nein, im Schlafzimmer ist es nicht.'],
    ['Anna', 'Hier ist es! In der Küche.'],
    ['Lukas', 'Danke! Und wo ist mein Schlüssel?'],
    ['Anna', 'Dort, im Bad.'],
  ],
  DE_A1_RATE,
);

const ANZEIGE = reading(
  'de.stim.a1-u6-anzeige',
  'ad',
  'Un anuncio de un apartamento en alquiler.',
  [
    'Schöne Wohnung in Berlin!',
    'Drei Zimmer, Küche, Bad.',
    'Die Wohnung ist neu.',
    'Es gibt zwei Schlafzimmer und ein Wohnzimmer.',
    'Das Wohnzimmer ist groß und hat vier Fenster.',
    'Es gibt auch einen Garten.',
  ],
  { title: 'Wohnung in Berlin' },
);

export const DE_A1_U06: DeUnitDef = {
  names: ['Lena', 'Max', 'Lukas', 'Anna', 'Berlin'],
  support: ['im'],
  unit: {
    position: 6,
    title: 'La casa',
    titleEn: 'Meine Wohnung',
    description:
      'Casa y apartamento, las habitaciones, es gibt + einen, wo ist…?, hier y dort, im / in der.',
    emoji: '🏠',
    objective:
      'Puedes describir tu casa o tu apartamento, decir qué hay y qué no hay, y preguntar y decir dónde está algo.',
    grammar: {
      title: 'Es gibt + einen · wo ist…? · im / in der',
      explanation:
        'Es gibt es «hay» y siempre va igual, con una cosa o con varias. Lo que viene después va en acusativo: sólo cambia el masculino (der Garten → es gibt einen Garten; kein → keinen); eine Küche y ein Bad no cambian. Para preguntar dónde está algo se usa wo ist…? (¿dónde está…?), como en español «hay» frente a «está». En + el lugar se dice im con der y das (im Bad, im Garten) e in der con die (in der Küche). Ojo con el género: das Zimmer, das Bett, das Fenster y die Tür no coinciden con el español.',
      examples: [
        { target: 'Es gibt einen Garten.', base: 'Hay un jardín.' },
        { target: 'Wo ist das Bad? — Dort.', base: '¿Dónde está el baño? — Allí.' },
        { target: 'Die Tasche ist in der Küche.', base: 'La bolsa está en la cocina.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U6). Sin revisión nativa: revisar «im» e «in der» como fórmula (sin explicar el dativo), «Gibt es einen Garten?», «Es gibt kein Bett» y la naturalidad del anuncio («Drei Zimmer, Küche, Bad»). Wohnung se traduce «el apartamento» (neutro) y acepta departamento y piso; Wohnzimmer, «la sala».',
    },
    words: [
      w(
        'de-wohnung',
        'die Wohnung',
        'el apartamento',
        'Die Wohnung ist klein.',
        'El apartamento es pequeño.',
        ['home'],
        { emoji: '🏢', acceptedTranslations: ['el departamento', 'el piso'] },
      ),
      w('de-haus', 'das Haus', 'la casa', 'Das Haus ist groß.', 'La casa es grande.', ['home'], {
        emoji: '🏠',
      }),
      w(
        'de-zimmer',
        'das Zimmer',
        'la habitación',
        'Die Wohnung hat drei Zimmer.',
        'El apartamento tiene tres habitaciones.',
        ['home'],
        { acceptedTranslations: ['el cuarto'] },
      ),
      w(
        'de-kuche',
        'die Küche',
        'la cocina',
        'Die Küche ist hier.',
        'La cocina está aquí.',
        ['home'],
        { emoji: '🍳' },
      ),
      w('de-bad', 'das Bad', 'el baño', 'Wo ist das Bad?', '¿Dónde está el baño?', ['home'], {
        emoji: '🛁',
      }),
      w(
        'de-schlafzimmer',
        'das Schlafzimmer',
        'el dormitorio',
        'Das Schlafzimmer ist klein.',
        'El dormitorio es pequeño.',
        ['home'],
        { acceptedTranslations: ['la recámara'] },
      ),
      w(
        'de-wohnzimmer',
        'das Wohnzimmer',
        'la sala',
        'Das Wohnzimmer ist schön.',
        'La sala es bonita.',
        ['home'],
        { emoji: '🛋️', acceptedTranslations: ['el living', 'la sala de estar'] },
      ),
      w('de-bett', 'das Bett', 'la cama', 'Das Bett ist neu.', 'La cama es nueva.', ['home'], {
        emoji: '🛏️',
      }),
      w(
        'de-fenster',
        'das Fenster',
        'la ventana',
        'Das Zimmer hat zwei Fenster.',
        'La habitación tiene dos ventanas.',
        ['home'],
        { emoji: '🪟' },
      ),
      w('de-tur', 'die Tür', 'la puerta', 'Die Tür ist rot.', 'La puerta es roja.', ['home'], {
        emoji: '🚪',
      }),
      w(
        'de-garten',
        'der Garten',
        'el jardín',
        'Es gibt einen Garten.',
        'Hay un jardín.',
        ['home'],
        { emoji: '🌳' },
      ),
      w(
        'de-es-gibt',
        'es gibt',
        'hay',
        'Es gibt eine Küche und ein Bad.',
        'Hay una cocina y un baño.',
        ['grammar'],
      ),
      w('de-hier', 'hier', 'aquí', 'Hier ist die Küche.', 'Aquí está la cocina.', ['places'], {
        acceptedTranslations: ['acá'],
      }),
      w('de-dort', 'dort', 'allí', 'Das Bad ist dort.', 'El baño está allí.', ['places'], {
        acceptedTranslations: ['allá', 'ahí'],
      }),
      w(
        'de-schoen',
        'schön',
        'bonito',
        'Die Wohnung ist schön.',
        'El apartamento es bonito.',
        ['adjectives'],
        { acceptedTranslations: ['lindo', 'hermoso', 'bonita'] },
      ),
      w('de-neu', 'neu', 'nuevo', 'Das Haus ist neu.', 'La casa es nueva.', ['adjectives'], {
        acceptedTranslations: ['nueva'],
      }),
      w('de-alt', 'alt', 'viejo', 'Das Fenster ist alt.', 'La ventana es vieja.', ['adjectives'], {
        acceptedTranslations: ['vieja', 'antiguo'],
      }),
      w('de-wo-ist', 'wo ist?', '¿dónde está?', 'Wo ist mein Schlüssel?', '¿Dónde está mi llave?', [
        'questions',
      ]),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Das Haus, die Wohnung',
        objective: 'Decir dónde vives y nombrar las partes de la casa.',
        intro: {
          explanation:
            'Das Haus es la casa y die Wohnung, el apartamento. Cada sustantivo trae su artículo y no siempre coincide con el español: das Zimmer (la habitación) y das Bad (el baño) son neutros; die Küche (la cocina) es femenino. Apréndelos siempre con el artículo. Para decir dónde vives: ich wohne in einer Wohnung (die) o in einem Haus (das).',
          examples: [
            { target: 'Das ist meine Wohnung.', base: 'Este es mi apartamento.' },
            { target: 'Ich wohne in einem Haus.', base: 'Vivo en una casa.' },
          ],
        },
        takeaways: [
          'Nombras la casa con das Haus, die Wohnung, das Zimmer, die Küche y das Bad.',
          'Dices dónde vives con ich wohne in einer Wohnung o in einem Haus.',
        ],
        exercises: [
          ex.translationChoice(
            'die Wohnung',
            'el apartamento',
            ['la casa', 'la habitación', 'la cocina'],
            ['de-wohnung'],
            { id: 'de.ex.9ots3k4jinnheg' },
          ),
          ex.translationChoice(
            'das Haus',
            'la casa',
            ['el apartamento', 'el baño', 'la habitación'],
            ['de-haus'],
            { id: 'de.ex.ugajx52rt290we' },
          ),
          ex.matchPairs(
            [
              ['das Zimmer', 'la habitación'],
              ['die Küche', 'la cocina'],
              ['das Bad', 'el baño'],
              ['das Haus', 'la casa'],
            ],
            ['de-zimmer', 'de-kuche', 'de-bad', 'de-haus'],
            { id: 'de.ex.rvnncn8se34kcn' },
          ),
          ex.listenChoice(
            'Ich wohne in einem Haus.',
            ['Ich wohne in einer Wohnung.', 'Ich wohne in Deutschland.', 'Das ist mein Haus.'],
            ['de-haus', 'de-wohnung'],
            { id: 'de.ex.7fcqh7oovkqnd8' },
          ),
          ex.fillBlank(
            'Das ist ___ Küche.',
            'Esta es la cocina.',
            'die',
            ['der', 'das'],
            ['de-kuche'],
            {
              id: 'de.ex.73c9plomvzblxy',
              explanation: 'Küche es femenino, como «la cocina»: die Küche.',
            },
          ),
          ex.fillBlank('Das ist ___ Bad.', 'Este es el baño.', 'das', ['der', 'die'], ['de-bad'], {
            id: 'de.ex.fq9uqcw52j2m79',
            explanation: 'Bad es neutro: das Bad, aunque en español «el baño» sea masculino.',
          }),
          ex.translationChoice(
            'das Zimmer',
            'la habitación',
            ['el baño', 'la cocina', 'la casa'],
            ['de-zimmer'],
            {
              id: 'de.ex.n5hgjrqxxyxe6w',
              explanation: 'Zimmer es neutro: das Zimmer. El plural es igual: drei Zimmer.',
            },
          ),
          ex.listenChoice(
            'Die Wohnung hat drei Zimmer.',
            [
              'Die Wohnung hat zwei Zimmer.',
              'Das Haus hat drei Zimmer.',
              'Die Wohnung hat vier Zimmer.',
            ],
            ['de-wohnung', 'de-zimmer'],
            { id: 'de.ex.0to6fvcwiajkrz' },
          ),
          ex.translateWrite(
            'Vivo en un apartamento.',
            'Ich wohne in einer Wohnung.',
            ['de-wohnung'],
            { id: 'de.ex.3yyyovfcaeb38g' },
          ),
          ex.shortAnswer(
            'Wohnst du in einem Haus?',
            '¿Vives en una casa? (Responde que no, que vives en un apartamento.)',
            'Nein, ich wohne in einer Wohnung.',
            ['Nein. Ich wohne in einer Wohnung.', 'Nein, in einer Wohnung.'],
            ['de-wohnung', 'de-haus'],
            { id: 'de.ex.fibshi1xpui309' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Es gibt einen Garten',
        objective: 'Decir qué hay y qué no hay en una casa.',
        intro: {
          explanation:
            'Es gibt es «hay». Lo que hay va en acusativo, y en el acusativo sólo cambia el masculino: der Garten → es gibt einen Garten. Femenino y neutro no cambian: es gibt eine Küche, es gibt ein Bad. Para decir que no hay: keinen Garten, keine Küche, kein Bad. Dato útil: en un anuncio, «drei Zimmer» son tres habitaciones (sala y dormitorios), sin contar la cocina ni el baño.',
          examples: [
            { target: 'Es gibt einen Garten.', base: 'Hay un jardín.' },
            { target: 'Es gibt keinen Garten.', base: 'No hay jardín.' },
          ],
        },
        takeaways: [
          'Dices qué hay con es gibt + einen, eine o ein.',
          'Dices qué no hay con keinen, keine o kein.',
        ],
        exercises: [
          ex.translationChoice('es gibt', 'hay', ['es', 'tiene', 'está'], ['de-es-gibt'], {
            id: 'de.ex.t7xwo24fe1d5i6',
          }),
          ex.translationChoice(
            'das Schlafzimmer',
            'el dormitorio',
            ['la sala', 'la cocina', 'el jardín'],
            ['de-schlafzimmer'],
            {
              id: 'de.ex.yvfqlomqghc6z1',
              explanation: 'Schlafzimmer = schlafen (dormir) + Zimmer: el cuarto para dormir.',
            },
          ),
          ex.matchPairs(
            [
              ['es gibt', 'hay'],
              ['der Garten', 'el jardín'],
              ['das Wohnzimmer', 'la sala'],
              ['das Schlafzimmer', 'el dormitorio'],
            ],
            ['de-es-gibt', 'de-garten', 'de-wohnzimmer', 'de-schlafzimmer'],
            { id: 'de.ex.frr5nsqrmh2ebw' },
          ),
          ex.listenChoice(
            'Es gibt einen Garten.',
            ['Es gibt keinen Garten.', 'Es gibt ein Bad.', 'Es gibt eine Küche.'],
            ['de-es-gibt', 'de-garten'],
            { id: 'de.ex.on67t350sqylfq' },
          ),
          ex.fillBlank(
            'Es gibt ___ Garten.',
            'Hay un jardín.',
            'einen',
            ['ein', 'eine'],
            ['de-es-gibt', 'de-garten'],
            {
              id: 'de.ex.783a83edkyxcm5',
              explanation:
                'Garten es masculino (der Garten): después de es gibt, ein pasa a einen.',
            },
          ),
          ex.fillBlank(
            'Die Wohnung hat ___ Garten.',
            'El apartamento no tiene jardín.',
            'keinen',
            ['kein', 'nicht'],
            ['de-garten', 'de-wohnung'],
            {
              id: 'de.ex.ikt5obzo899cou',
              explanation:
                'Con un sustantivo se niega con kein, no con nicht. Garten es masculino: keinen Garten.',
            },
          ),
          question(
            'de.ex.stkghkjfpe5obh',
            WOHNUNG,
            '¿Hay jardín en el apartamento de Lena?',
            'No, no hay jardín.',
            ['Sí, hay un jardín.', 'Sí, hay dos jardines.', 'No lo dice.'],
            ['de-garten', 'de-es-gibt'],
            'Lena dice «Nein, es gibt keinen Garten».',
          ),
          question(
            'de.ex.y9zffrz511sv2r',
            WOHNUNG,
            '¿Cuántos dormitorios tiene el apartamento?',
            'Dos.',
            ['Uno.', 'Tres.', 'Ninguno.'],
            ['de-schlafzimmer'],
            'Lena dice «zwei Schlafzimmer». Las tres habitaciones (drei Zimmer) son la sala y los dos dormitorios.',
          ),
          ex.translateWrite(
            'Hay un jardín y una cocina.',
            'Es gibt einen Garten und eine Küche.',
            ['de-es-gibt', 'de-garten', 'de-kuche'],
            { id: 'de.ex.fn331l0pc3tck6' },
          ),
          ex.shortAnswer(
            'Gibt es ein Wohnzimmer?',
            '¿Hay sala? (Responde que sí, que hay una sala.)',
            'Ja, es gibt ein Wohnzimmer.',
            ['Ja. Es gibt ein Wohnzimmer.', 'Ja, ein Wohnzimmer.', 'Ja, es gibt ein Wohnzimmer'],
            ['de-es-gibt', 'de-wohnzimmer'],
            { id: 'de.ex.c173qfw49ennk8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Das Bett ist neu',
        objective: 'Describir los muebles y las partes de la casa.',
        intro: {
          explanation:
            'Das Bett (la cama) y das Fenster (la ventana) son neutros; die Tür (la puerta) es femenino. Después de ist, el adjetivo va sin terminación, aunque en español concuerde: das Bett ist neu (la cama es nueva), die Tür ist alt (la puerta es vieja). Alt sirve para personas (Jahre alt) y para cosas: lo contrario de neu.',
          examples: [
            { target: 'Das Bett ist neu.', base: 'La cama es nueva.' },
            { target: 'Das Haus ist alt, aber schön.', base: 'La casa es vieja, pero bonita.' },
          ],
        },
        takeaways: [
          'Nombras das Bett, das Fenster y die Tür con su artículo.',
          'Describes con ist + schön, neu, alt o un color, sin terminación.',
        ],
        exercises: [
          ex.translationChoice(
            'das Bett',
            'la cama',
            ['la puerta', 'la ventana', 'la mesa'],
            ['de-bett'],
            { id: 'de.ex.lnvukw3fia7wmw' },
          ),
          ex.translationChoice(
            'das Fenster',
            'la ventana',
            ['la puerta', 'la cama', 'el jardín'],
            ['de-fenster'],
            { id: 'de.ex.yehup18pk6z2an' },
          ),
          ex.matchPairs(
            [
              ['die Tür', 'la puerta'],
              ['schön', 'bonito'],
              ['neu', 'nuevo'],
              ['alt', 'viejo'],
            ],
            ['de-tur', 'de-schoen', 'de-neu', 'de-alt'],
            { id: 'de.ex.envddv2f0uqm8x' },
          ),
          ex.listenChoice(
            'Das Haus ist alt, aber schön.',
            [
              'Das Haus ist neu und schön.',
              'Das Haus ist alt und klein.',
              'Die Wohnung ist alt, aber schön.',
            ],
            ['de-alt', 'de-schoen', 'de-haus'],
            { id: 'de.ex.3odms5g18icape' },
          ),
          ex.fillBlank(
            'Das Bett ist ___.',
            'La cama es nueva.',
            'neu',
            ['neue', 'neuen'],
            ['de-bett', 'de-neu'],
            {
              id: 'de.ex.wdagway49l6qb1',
              explanation:
                'Después de ist el adjetivo no lleva terminación: das Bett ist neu, aunque en español digas «nueva».',
            },
          ),
          ex.fillBlank(
            '___ Tür ist blau.',
            'La puerta es azul.',
            'Die',
            ['Der', 'Das'],
            ['de-tur'],
            {
              id: 'de.ex.c6kg86q4stvsah',
              explanation: 'Tür es femenino, como «la puerta»: die Tür.',
            },
          ),
          ex.orderWords(
            'Mein Zimmer hat zwei Fenster.',
            'Mi habitación tiene dos ventanas.',
            ['de-zimmer', 'de-fenster'],
            { id: 'de.ex.1lb2ind9kznc6b' },
          ),
          ex.listenChoice(
            'Die Tür ist schwarz und das Fenster ist weiß.',
            [
              'Die Tür ist weiß und das Fenster ist schwarz.',
              'Die Tür ist schwarz und das Bett ist weiß.',
              'Die Tür ist rot und das Fenster ist weiß.',
            ],
            ['de-tur', 'de-fenster'],
            { id: 'de.ex.0cb768jtefudje' },
          ),
          ex.translateWrite(
            'La cama es nueva y bonita.',
            'Das Bett ist neu und schön.',
            ['de-bett', 'de-neu', 'de-schoen'],
            { id: 'de.ex.ue1ehxwzpdh6lw' },
          ),
          ex.shortAnswer(
            'Ist dein Haus neu?',
            '¿Tu casa es nueva? (Responde que no, que es vieja pero bonita.)',
            'Nein, es ist alt, aber schön.',
            [
              'Nein, mein Haus ist alt, aber schön.',
              'Nein, es ist alt aber schön.',
              'Nein. Es ist alt, aber schön.',
            ],
            ['de-alt', 'de-schoen', 'de-neu'],
            { id: 'de.ex.10m86ffa1d8tje' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Wo ist das Bad?',
        objective: 'Preguntar y decir dónde está algo en la casa.',
        intro: {
          explanation:
            'Wo ist…? es ¿dónde está…?, y se responde con hier (aquí) o dort (allí). Igual que en español, «hay» (es gibt) presenta algo y «está» (ist) dice dónde está. Para decir «en la cocina» o «en el baño», aprende estas dos fórmulas: im con der y das (im Bad, im Garten, im Zimmer) e in der con die (in der Küche, in der Wohnung).',
          examples: [
            { target: 'Wo ist das Bad? — Hier.', base: '¿Dónde está el baño? — Aquí.' },
            { target: 'Die Tasche ist in der Küche.', base: 'La bolsa está en la cocina.' },
          ],
        },
        takeaways: [
          'Preguntas wo ist…? y respondes hier o dort.',
          'Dices dónde está algo con im (der, das) o in der (die).',
        ],
        exercises: [
          ex.translationChoice(
            'wo ist?',
            '¿dónde está?',
            ['¿qué es?', 'hay', 'aquí'],
            ['de-wo-ist'],
            { id: 'de.ex.7zh5uox9pg1nyg' },
          ),
          ex.translationChoice('dort', 'allí', ['aquí', 'dónde', 'hay'], ['de-dort', 'de-hier'], {
            id: 'de.ex.8z7sog0s8gxw33',
          }),
          ex.listenChoice(
            'Wo ist das Bad? — Dort.',
            ['Wo ist das Bad? — Hier.', 'Wo ist die Küche? — Dort.', 'Das Bad ist hier.'],
            ['de-wo-ist', 'de-dort'],
            { id: 'de.ex.00qurhq1649kwz' },
          ),
          ex.fillBlank(
            'Das Handy ist ___ Bad.',
            'El celular está en el baño.',
            'im',
            ['in der', 'in'],
            ['de-bad'],
            {
              id: 'de.ex.4a7avnvpikkhpx',
              explanation: 'Bad es neutro (das Bad): en el baño se dice im Bad.',
            },
          ),
          ex.fillBlank(
            'Die Tasche ist ___ Küche.',
            'La bolsa está en la cocina.',
            'in der',
            ['im', 'in'],
            ['de-kuche'],
            {
              id: 'de.ex.276i89ndrkwgc9',
              explanation: 'Küche es femenino (die Küche): en la cocina se dice in der Küche.',
            },
          ),
          ex.fillBlank(
            '___ ist mein Schlüssel?',
            '¿Dónde está mi llave?',
            'Wo',
            ['Was', 'Wie'],
            ['de-wo-ist'],
            { id: 'de.ex.x8iyphpp8aced8', skill: 'vocabulary' },
          ),
          question(
            'de.ex.1ydzx666qvjd6z',
            SUCHE,
            '¿Dónde está el celular de Lukas?',
            'En la cocina.',
            ['En el dormitorio.', 'En el baño.', 'En el jardín.'],
            ['de-kuche', 'de-wo-ist'],
            'Primero Anna piensa que está en el dormitorio, pero lo encuentra: «Hier ist es! In der Küche».',
          ),
          question(
            'de.ex.2hlpwf7pgj7mdn',
            SUCHE,
            '¿Dónde está la llave?',
            'En el baño.',
            ['En la cocina.', 'En el dormitorio.', 'Anna no lo sabe.'],
            ['de-bad', 'de-dort'],
            'Anna responde «Dort, im Bad»: allí, en el baño.',
          ),
          ex.translateWrite(
            '¿Dónde está la cocina? — Aquí.',
            'Wo ist die Küche? — Hier.',
            ['de-wo-ist', 'de-hier', 'de-kuche'],
            {
              id: 'de.ex.hv8d8uc0cheebd',
              acceptedAnswers: ['Wo ist die Küche? Hier.'],
            },
          ),
          ex.shortAnswer(
            'Wo ist dein Handy?',
            '¿Dónde está tu celular? (Responde que está en el dormitorio.)',
            'Es ist im Schlafzimmer.',
            ['Mein Handy ist im Schlafzimmer.', 'Im Schlafzimmer.', 'Es ist im Schlafzimmer'],
            ['de-schlafzimmer', 'de-wo-ist'],
            { id: 'de.ex.vwopxfb0sprxva' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Eine Wohnung in Berlin',
        objective: 'Entender un anuncio y describir un apartamento.',
        intro: {
          explanation:
            'Los anuncios de vivienda en Alemania son cortos: «Drei Zimmer, Küche, Bad». Para describir un lugar ya tienes todo: es gibt (lo que hay), ist + adjetivo (cómo es) y wo ist…? (dónde está). Recuerda la regla del alemán: el verbo va en segundo lugar. Si la frase empieza con el lugar, el sujeto va después del verbo: im Garten gibt es einen Tisch.',
          examples: [
            { target: 'Die Wohnung ist neu und schön.', base: 'El apartamento es nuevo y bonito.' },
            { target: 'Im Garten gibt es einen Tisch.', base: 'En el jardín hay una mesa.' },
          ],
        },
        takeaways: [
          'Entiendes un anuncio corto de un apartamento.',
          'Describes una vivienda con es gibt, ist y wo ist…?',
        ],
        exercises: [
          question(
            'de.ex.is30j3bgb7yagu',
            ANZEIGE,
            '¿Cómo es el apartamento del anuncio?',
            'Nuevo.',
            ['Viejo.', 'Pequeño.', 'No lo dice.'],
            ['de-neu', 'de-wohnung'],
            'El anuncio dice «Die Wohnung ist neu».',
          ),
          question(
            'de.ex.tbrnys34wjzl22',
            ANZEIGE,
            '¿Qué tiene además de las habitaciones, la cocina y el baño?',
            'Un jardín.',
            ['Una puerta roja.', 'Dos baños.', 'Nada más.'],
            ['de-garten', 'de-es-gibt'],
            'La última línea dice «Es gibt auch einen Garten»: también hay un jardín.',
          ),
          ex.listenChoice(
            'Es gibt zwei Schlafzimmer und ein Bad.',
            [
              'Es gibt drei Schlafzimmer und ein Bad.',
              'Es gibt zwei Zimmer und ein Bad.',
              'Es gibt zwei Schlafzimmer und eine Küche.',
            ],
            ['de-es-gibt', 'de-schlafzimmer', 'de-bad'],
            { id: 'de.ex.fp7ht2yakex7yy' },
          ),
          ex.translationChoice(
            'das Wohnzimmer',
            'la sala',
            ['el dormitorio', 'el baño', 'la cocina'],
            ['de-wohnzimmer'],
            { id: 'de.ex.tlp5vhjhns96mi' },
          ),
          ex.translationChoice('schön', 'bonito', ['nuevo', 'viejo', 'pequeño'], ['de-schoen'], {
            id: 'de.ex.blnsxzsqd5x47f',
          }),
          ex.fillBlank(
            'Mein Handy ist ___.',
            'Mi celular está aquí.',
            'hier',
            ['dort', 'wo'],
            ['de-hier'],
            { id: 'de.ex.glc6qb8de1w5bu', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Im Garten gibt es einen Tisch.',
            'En el jardín hay una mesa.',
            ['de-garten', 'de-es-gibt'],
            {
              id: 'de.ex.7oghw0fs1y68v0',
              acceptedAnswers: ['Es gibt einen Tisch im Garten.', 'Es gibt im Garten einen Tisch.'],
              explanation:
                'Si la frase empieza con im Garten, el verbo (gibt) va segundo y es después.',
            },
          ),
          ex.fillBlank(
            'Es gibt ___ Bett.',
            'No hay cama.',
            'kein',
            ['keinen', 'nicht'],
            ['de-bett', 'de-es-gibt'],
            {
              id: 'de.ex.qxuxjkxbohkuo1',
              explanation: 'Bett es neutro: kein no cambia (kein Bett). Keinen es para masculinos.',
            },
          ),
          ex.translateWrite(
            'El apartamento es nuevo y tiene un jardín.',
            'Die Wohnung ist neu und hat einen Garten.',
            ['de-wohnung', 'de-neu', 'de-garten'],
            { id: 'de.ex.hhn9zzrtilqz79' },
          ),
          ex.translateWrite('¿Dónde está el baño?', 'Wo ist das Bad?', ['de-wo-ist', 'de-bad'], {
            id: 'de.ex.bsek0bn9dexwoq',
          }),
        ],
      },
    ],
  },
};
