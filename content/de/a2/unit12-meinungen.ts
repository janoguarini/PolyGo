import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U12 «Opiniones, problemas y soluciones» (docs/DE_A1_A2.md): dar una opinión (ich finde,
 * ich glaube, dass… con el verbo al final; meiner Meinung nach con el verbo en segundo lugar),
 * estar de acuerdo o no (das stimmt, einverstanden, richtig, falsch), conectar ideas (deshalb,
 * trotzdem, außerdem: el verbo va justo después) y dar consejos (du solltest + infinitivo,
 * an deiner Stelle würde ich + infinitivo, el condicional del español).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FORUM = reading(
  'de.stim.a2-u12-forum',
  'post',
  'Jonas responde en un foro a la pregunta «¿Ciudad o pueblo?».',
  [
    'Ich wohne seit fünf Jahren in einem Dorf.',
    'Meiner Meinung nach ist ein Dorf schöner als eine Stadt.',
    'Es gibt einen Garten, und die Wohnungen sind billiger.',
    'Mein Freund glaubt, dass es in einem Dorf keine Arbeit gibt. Das stimmt nicht!',
    'Ich arbeite zu Hause, am Computer.',
  ],
  { title: 'Stadt oder Dorf?', from: 'Jonas' },
);

const PROBLEM = dialogue('de.stim.a2-u12-problem', 'Tom le cuenta un problema a su amiga Mia.', [
  ['Mia', 'Tom, was ist passiert?'],
  ['Tom', 'Ich habe ein Problem. Mein Nachbar spielt immer abends Musik. Ich kann nicht schlafen.'],
  ['Mia', 'Du solltest mit ihm sprechen.'],
  ['Tom', 'Das habe ich schon gemacht, aber er spielt trotzdem Musik.'],
  ['Mia', 'Dann solltest du ihn zum Essen einladen. Vielleicht ist er dann nett!'],
  ['Tom', 'Das ist eine gute Lösung!'],
]);

const RAT = dialogue(
  'de.stim.a2-u12-rat',
  'Sophie llama a su amiga Lena para pedirle un consejo.',
  [
    ['Sophie', 'Lena, ich habe ein Problem. Morgen habe ich eine Prüfung, aber ich bin krank.'],
    ['Lena', 'Hast du Fieber?'],
    ['Sophie', 'Ja, ein bisschen. Was würdest du machen?'],
    ['Lena', 'An deiner Stelle würde ich heute zum Arzt gehen.'],
    ['Sophie', 'Das stimmt. Trotzdem möchte ich morgen die Prüfung machen.'],
    ['Lena', 'Dann solltest du heute viel schlafen. Gute Besserung!'],
  ],
);

export const DE_A2_U12: DeUnitDef = {
  names: ['Jonas', 'Mia', 'Tom', 'Sophie', 'Lena', 'Berlin'],
  support: [],
  unit: {
    position: 12,
    title: 'Opiniones, problemas y soluciones',
    titleEn: 'Meiner Meinung nach…',
    description:
      'Dar tu opinión (ich finde, dass…; meiner Meinung nach), estar de acuerdo o no, conectar ideas con deshalb y trotzdem, y dar consejos con du solltest e ich würde.',
    emoji: '💬',
    objective:
      'Puedes dar tu opinión, decir si estás de acuerdo, contar un problema y proponer una solución o un consejo.',
    grammar: {
      title: 'Ich finde, dass… · deshalb, trotzdem · du solltest, ich würde',
      explanation:
        'Con ich finde / ich glaube + dass, el verbo va al final: ich glaube, dass er krank ist. Sin dass, el orden es normal: ich finde, Berlin ist schön. Meiner Meinung nach (en mi opinión) ocupa el primer lugar, así que el verbo va justo después: meiner Meinung nach ist das falsch. Lo mismo con deshalb (por eso), trotzdem (aun así) y außerdem (además): deshalb gehe ich nach Hause. Para aconsejar: du solltest (deberías) + infinitivo al final; para el condicional del español (yo iría, yo compraría): ich würde + infinitivo.',
      examples: [
        { target: 'Ich glaube, dass er krank ist.', base: 'Creo que está enfermo.' },
        {
          target: 'Ich bin müde, deshalb gehe ich nach Hause.',
          base: 'Estoy cansado, por eso me voy a casa.',
        },
        {
          target: 'An deiner Stelle würde ich zum Arzt gehen.',
          base: 'Yo en tu lugar iría al médico.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U12). Sin revisión nativa: revisar «ich würde» traducido como «yo haría / yo iría» (en realidad es el auxiliar del condicional), «Wie findest du das Kleid?» = ¿qué te parece…?, la coma antes de deshalb («Ich bin müde, deshalb gehe ich…») y si «das Problem» (casi cognado, palabra del programa) conviene reemplazarla en los repasos.',
    },
    words: [
      w(
        'de-ich-finde',
        'ich finde',
        'me parece',
        'Ich finde, dass Berlin sehr schön ist.',
        'Me parece que Berlín es muy lindo.',
        ['opinions'],
        { acceptedTranslations: ['opino', 'encuentro'] },
      ),
      w(
        'de-ich-glaube',
        'ich glaube',
        'creo',
        'Ich glaube, dass er krank ist.',
        'Creo que está enfermo.',
        ['opinions'],
        { acceptedTranslations: ['yo creo', 'pienso'] },
      ),
      w(
        'de-meiner-meinung-nach',
        'meiner Meinung nach',
        'en mi opinión',
        'Meiner Meinung nach ist das falsch.',
        'En mi opinión, eso es incorrecto.',
        ['opinions'],
        { acceptedTranslations: ['para mí', 'según mi opinión'] },
      ),
      w(
        'de-das-stimmt',
        'das stimmt',
        'es cierto',
        'Ja, das stimmt.',
        'Sí, es cierto.',
        ['opinions'],
        {
          acceptedTranslations: ['es verdad', 'así es'],
        },
      ),
      w(
        'de-einverstanden',
        'einverstanden',
        'de acuerdo',
        'Wir treffen uns um acht. Einverstanden?',
        'Nos encontramos a las ocho. ¿De acuerdo?',
        ['opinions'],
        { emoji: '🤝' },
      ),
      w(
        'de-deshalb',
        'deshalb',
        'por eso',
        'Ich bin müde, deshalb gehe ich nach Hause.',
        'Estoy cansado, por eso me voy a casa.',
        ['connectors'],
        { acceptedTranslations: ['por lo tanto', 'por esa razón'] },
      ),
      w(
        'de-trotzdem',
        'trotzdem',
        'aun así',
        'Es regnet. Trotzdem gehen wir in den Park.',
        'Llueve. Aun así, vamos al parque.',
        ['connectors'],
        { acceptedTranslations: ['de todos modos', 'sin embargo'] },
      ),
      w(
        'de-ausserdem',
        'außerdem',
        'además',
        'Die Wohnung ist schön. Außerdem ist sie billig.',
        'El apartamento es lindo. Además, es barato.',
        ['connectors'],
        { acceptedTexts: ['ausserdem'] },
      ),
      w(
        'de-du-solltest',
        'du solltest',
        'deberías',
        'Du solltest mehr schlafen.',
        'Deberías dormir más.',
        ['advice'],
        { acceptedTranslations: ['tú deberías'] },
      ),
      w(
        'de-ich-wurde',
        'ich würde',
        'yo haría',
        'An deiner Stelle würde ich zum Arzt gehen.',
        'Yo en tu lugar iría al médico.',
        ['advice'],
        { acceptedTranslations: ['yo iría'], acceptedTexts: ['ich wuerde'] },
      ),
      w(
        'de-problem',
        'das Problem',
        'el problema',
        'Ich habe ein Problem: Mein Handy ist kaputt.',
        'Tengo un problema: mi celular está roto.',
        ['problems'],
      ),
      w(
        'de-losung',
        'die Lösung',
        'la solución',
        'Das ist eine gute Lösung!',
        '¡Es una buena solución!',
        ['problems'],
        { emoji: '💡' },
      ),
      w(
        'de-wichtig',
        'wichtig',
        'importante',
        'Die Familie ist sehr wichtig.',
        'La familia es muy importante.',
        ['opinions'],
      ),
      w('de-richtig', 'richtig', 'correcto', 'Das ist richtig.', 'Eso es correcto.', ['opinions'], {
        emoji: '✅',
      }),
      w(
        'de-falsch',
        'falsch',
        'incorrecto',
        'Nein, das ist falsch.',
        'No, eso es incorrecto.',
        ['opinions'],
        {
          emoji: '❌',
          acceptedTranslations: ['falso', 'equivocado'],
        },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich finde, ich glaube',
        objective: 'Dar tu opinión con ich finde e ich glaube.',
        intro: {
          explanation:
            'Ich finde es «me parece» (opinión sobre algo que conoces: ich finde Berlin schön); ich glaube, «creo» (algo que supones). Con dass, el verbo va al final: ich glaube, dass er krank ist. Sin dass, el orden es el de siempre: ich finde, Berlin ist schön. Para preguntar la opinión: wie findest du…? (¿qué te parece…?).',
          examples: [
            { target: 'Ich finde, Berlin ist schön.', base: 'Me parece que Berlín es lindo.' },
            { target: 'Ich glaube, dass er krank ist.', base: 'Creo que está enfermo.' },
          ],
        },
        takeaways: [
          'Das tu opinión con ich finde e ich glaube.',
          'Después de dass pones el verbo al final.',
        ],
        exercises: [
          ex.translationChoice(
            'ich finde',
            'me parece',
            ['creo', 'es cierto', 'de acuerdo'],
            ['de-ich-finde'],
            { id: 'de.ex.7d5iqabouakhk3' },
          ),
          ex.translationChoice(
            'ich glaube',
            'creo',
            ['me parece', 'en mi opinión', 'deberías'],
            ['de-ich-glaube'],
            { id: 'de.ex.5f72natg6m31oe' },
          ),
          ex.translationChoice(
            'wichtig',
            'importante',
            ['correcto', 'incorrecto', 'barato'],
            ['de-wichtig'],
            { id: 'de.ex.pxviprqwn9106n' },
          ),
          ex.listenChoice(
            'Ich finde, dass die Wohnung schön ist.',
            [
              'Ich finde, dass die Wohnung klein ist.',
              'Ich glaube, dass die Wohnung schön ist.',
              'Ich finde die Wohnung nicht schön.',
            ],
            ['de-ich-finde'],
            { id: 'de.ex.424eo8jnt331ob' },
          ),
          ex.fillBlank(
            'Ich glaube, dass er krank ___.',
            'Creo que está enfermo.',
            'ist',
            ['bin', 'sind', 'bist'],
            ['de-ich-glaube'],
            {
              id: 'de.ex.jkp8s9a5v47m2e',
              explanation: 'Dass manda el verbo al final: …, dass er krank ist.',
            },
          ),
          ex.fillBlank(
            'Wie ___ du das Kleid? — Sehr schön!',
            '¿Qué te parece el vestido? — ¡Muy lindo!',
            'findest',
            ['finde', 'glaube', 'findet'],
            ['de-ich-finde'],
            {
              id: 'de.ex.b4a0pokdlssmmz',
              explanation: 'Con du: wie findest du…? (¿qué te parece…?).',
            },
          ),
          ex.matchPairs(
            [
              ['ich finde', 'me parece'],
              ['ich glaube', 'creo'],
              ['sehr wichtig', 'muy importante'],
              ['nicht wichtig', 'no es importante'],
            ],
            ['de-ich-finde', 'de-ich-glaube', 'de-wichtig'],
            { id: 'de.ex.o37i1ttq67x77a' },
          ),
          ex.orderWords(
            'Ich finde Fußball sehr wichtig.',
            'El fútbol me parece muy importante.',
            ['de-ich-finde', 'de-wichtig'],
            { id: 'de.ex.z4j7cvrov9v8qa' },
          ),
          ex.translateWrite(
            'Creo que es importante.',
            'Ich glaube, dass es wichtig ist.',
            ['de-ich-glaube', 'de-wichtig'],
            {
              id: 'de.ex.frkbt0ekf5w2za',
              acceptedAnswers: [
                'Ich glaube, es ist wichtig.',
                'Ich glaube, das ist wichtig.',
                'Ich glaube, dass das wichtig ist.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wie findest du Berlin?',
            '¿Qué te parece Berlín? (Responde que te parece muy lindo.)',
            'Ich finde Berlin sehr schön.',
            [
              'Ich finde Berlin sehr schön!',
              'Ich finde es sehr schön.',
              'Ich finde, Berlin ist sehr schön.',
              'Ich finde, dass Berlin sehr schön ist.',
              'Sehr schön!',
            ],
            ['de-ich-finde'],
            { id: 'de.ex.6vg3zpjrua2rtu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Das stimmt!',
        objective: 'Decir si estás de acuerdo y si algo es correcto o incorrecto.',
        intro: {
          explanation:
            'Meiner Meinung nach es «en mi opinión»; cuenta como primer lugar, así que el verbo va justo después: meiner Meinung nach ist das falsch (no «meiner Meinung nach das ist»). Para estar de acuerdo: das stimmt (es cierto) o einverstanden (de acuerdo); para no estarlo: das stimmt nicht. Richtig es correcto y falsch, incorrecto o falso.',
          examples: [
            {
              target: 'Meiner Meinung nach ist das falsch.',
              base: 'En mi opinión, eso es incorrecto.',
            },
            { target: 'Das stimmt! Einverstanden.', base: '¡Es cierto! De acuerdo.' },
          ],
        },
        takeaways: [
          'Das tu opinión con meiner Meinung nach + verbo.',
          'Dices si estás de acuerdo con das stimmt, einverstanden, richtig o falsch.',
        ],
        exercises: [
          ex.translationChoice(
            'meiner Meinung nach',
            'en mi opinión',
            ['creo', 'de acuerdo', 'por eso'],
            ['de-meiner-meinung-nach'],
            { id: 'de.ex.art4p59q9md8si' },
          ),
          ex.matchPairs(
            [
              ['das stimmt', 'es cierto'],
              ['einverstanden', 'de acuerdo'],
              ['richtig', 'correcto'],
              ['falsch', 'incorrecto'],
            ],
            ['de-das-stimmt', 'de-einverstanden', 'de-richtig', 'de-falsch'],
            { id: 'de.ex.ya5i0mbspvermo' },
          ),
          ex.listenChoice(
            'Meiner Meinung nach ist das richtig.',
            [
              'Meiner Meinung nach ist das falsch.',
              'Ich glaube, das ist richtig.',
              'Meiner Meinung nach ist das wichtig.',
            ],
            ['de-meiner-meinung-nach', 'de-richtig'],
            { id: 'de.ex.vk0gvd2epgu8ve' },
          ),
          ex.fillBlank(
            'Meiner Meinung nach ___ das falsch.',
            'En mi opinión, eso es incorrecto.',
            'ist',
            ['bin', 'sind', 'bist'],
            ['de-meiner-meinung-nach', 'de-falsch'],
            {
              id: 'de.ex.5cozd0jrqys6qd',
              explanation:
                'Meiner Meinung nach ocupa el primer lugar: el verbo (ist) va justo después.',
            },
          ),
          ex.fillBlank(
            'Berlin ist in Spanien. — Nein, das ist ___!',
            'Berlín está en España. — ¡No, eso es falso!',
            'falsch',
            ['richtig', 'wichtig', 'schön'],
            ['de-falsch'],
            { id: 'de.ex.dyohw73vjjkl39', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Meiner Meinung nach ist die Wohnung zu teuer.',
            'En mi opinión, el apartamento es demasiado caro.',
            ['de-meiner-meinung-nach'],
            { id: 'de.ex.re5qm6zfjsm3t8' },
          ),
          question(
            'de.ex.x5z0w8jlb8irv2',
            FORUM,
            '¿Dónde prefiere vivir Jonas?',
            'En un pueblo.',
            ['En una ciudad grande.', 'En Berlín.', 'No lo dice.'],
            ['de-meiner-meinung-nach'],
            'Escribe «Meiner Meinung nach ist ein Dorf schöner als eine Stadt».',
          ),
          question(
            'de.ex.6lsidd6tgizmg6',
            FORUM,
            '¿Qué opina Jonas de lo que cree su amigo?',
            'Que no es cierto: en el pueblo él trabaja desde casa.',
            [
              'Que es cierto: en el pueblo no hay trabajo.',
              'Que está de acuerdo con él.',
              'Que la ciudad es más barata.',
            ],
            ['de-das-stimmt', 'de-ich-glaube'],
            'El amigo cree que en un pueblo no hay trabajo; Jonas responde «Das stimmt nicht!» y cuenta que trabaja en casa.',
          ),
          ex.translateWrite(
            'Es cierto. Estoy de acuerdo.',
            'Das stimmt. Ich bin einverstanden.',
            ['de-das-stimmt', 'de-einverstanden'],
            {
              id: 'de.ex.uzwfaq2ysp0xbq',
              acceptedAnswers: ['Das stimmt, ich bin einverstanden.', 'Das stimmt. Einverstanden.'],
            },
          ),
          ex.shortAnswer(
            'Wir treffen uns um acht vor dem Kino. Einverstanden?',
            'Nos encontramos a las ocho delante del cine. ¿De acuerdo? (Responde que sí, que estás de acuerdo.)',
            'Ja, einverstanden!',
            [
              'Ja, einverstanden.',
              'Einverstanden!',
              'Einverstanden.',
              'Ja, ich bin einverstanden.',
            ],
            ['de-einverstanden'],
            { id: 'de.ex.1j6f9pnorcqumv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Deshalb, trotzdem, außerdem',
        objective: 'Unir ideas con por eso, aun así y además.',
        intro: {
          explanation:
            'Deshalb (por eso), trotzdem (aun así) y außerdem (además) ocupan el primer lugar de su frase, así que el verbo va justo después y el sujeto, detrás: deshalb gehe ich, trotzdem gehen wir. En español el orden no cambia; en alemán, sí. Si no tienes ß en el teclado, puedes escribir ausserdem.',
          examples: [
            {
              target: 'Ich bin müde, deshalb gehe ich nach Hause.',
              base: 'Estoy cansado, por eso me voy a casa.',
            },
            {
              target: 'Es regnet. Trotzdem gehen wir in den Park.',
              base: 'Llueve. Aun así, vamos al parque.',
            },
          ],
        },
        takeaways: [
          'Unes ideas con deshalb, trotzdem y außerdem.',
          'Después de estas palabras pones primero el verbo y luego el sujeto.',
        ],
        exercises: [
          ex.translationChoice(
            'deshalb',
            'por eso',
            ['aun así', 'además', 'de acuerdo'],
            ['de-deshalb'],
            { id: 'de.ex.qiiyx3ij8n7n7n' },
          ),
          ex.translationChoice(
            'trotzdem',
            'aun así',
            ['por eso', 'además', 'en mi opinión'],
            ['de-trotzdem'],
            { id: 'de.ex.bxcwz6ubrmwszi' },
          ),
          ex.translationChoice(
            'außerdem',
            'además',
            ['por eso', 'aun así', 'es cierto'],
            ['de-ausserdem'],
            { id: 'de.ex.oh36ll7r7sv6aa' },
          ),
          ex.listenChoice(
            'Ich bin krank, deshalb arbeite ich heute nicht.',
            [
              'Ich bin krank, trotzdem arbeite ich heute.',
              'Ich bin müde, deshalb arbeite ich heute nicht.',
              'Ich bin krank, deshalb schlafe ich heute.',
            ],
            ['de-deshalb'],
            { id: 'de.ex.j9ifty2vyd35a3' },
          ),
          ex.fillBlank(
            'Es regnet. ___ gehen wir in den Park.',
            'Llueve. Aun así, vamos al parque.',
            'Trotzdem',
            ['Deshalb', 'Außerdem', 'Dass'],
            ['de-trotzdem'],
            { id: 'de.ex.hx45828dp9e5wg', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich bin müde, deshalb ___ ich nach Hause.',
            'Estoy cansado, por eso me voy a casa.',
            'gehe',
            ['gehen', 'geht', 'gehst'],
            ['de-deshalb'],
            {
              id: 'de.ex.m06neloxr3odkn',
              explanation:
                'Después de deshalb va el verbo conjugado (gehe) y luego el sujeto (ich).',
            },
          ),
          ex.fillBlank(
            'Die Wohnung ist schön. ___ ist sie billig.',
            'El apartamento es lindo. Además, es barato.',
            'Außerdem',
            ['Trotzdem', 'Deshalb', 'Dass'],
            ['de-ausserdem'],
            { id: 'de.ex.t03fkriscpt74o', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Außerdem ist die Wohnung sehr teuer.',
            'Además, el apartamento es muy caro.',
            ['de-ausserdem'],
            { id: 'de.ex.zac5t7t73vkarl' },
          ),
          ex.translateWrite(
            'Estoy enfermo, por eso hoy no trabajo.',
            'Ich bin krank, deshalb arbeite ich heute nicht.',
            ['de-deshalb'],
            {
              id: 'de.ex.8phg3mfv3ji2cl',
              acceptedAnswers: ['Ich bin krank. Deshalb arbeite ich heute nicht.'],
            },
          ),
          ex.translateWrite(
            'Hace frío. Aun así, vamos al parque.',
            'Es ist kalt. Trotzdem gehen wir in den Park.',
            ['de-trotzdem'],
            {
              id: 'de.ex.tj3jt2mucbk9ku',
              acceptedAnswers: ['Es ist kalt, trotzdem gehen wir in den Park.'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Du solltest…',
        objective: 'Contar un problema y dar un consejo con du solltest.',
        intro: {
          explanation:
            'Para contar un problema: ich habe ein Problem. Para aconsejar a un amigo: du solltest (deberías) + infinitivo al final: du solltest mehr schlafen. Es más suave que du musst (tienes que). Die Lösung es la solución: das ist eine gute Lösung!',
          examples: [
            {
              target: 'Ich habe ein Problem: Mein Handy ist kaputt.',
              base: 'Tengo un problema: mi celular está roto.',
            },
            { target: 'Du solltest mehr schlafen.', base: 'Deberías dormir más.' },
          ],
        },
        takeaways: [
          'Cuentas un problema con ich habe ein Problem.',
          'Das un consejo con du solltest + infinitivo al final.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['das Problem', 'el problema'],
              ['die Lösung', 'la solución'],
              ['du solltest', 'deberías'],
              ['wichtig', 'importante'],
            ],
            ['de-problem', 'de-losung', 'de-du-solltest', 'de-wichtig'],
            { id: 'de.ex.j8jl0qv6ndhvur' },
          ),
          ex.translationChoice(
            'die Lösung',
            'la solución',
            ['el problema', 'la opinión', 'la pregunta'],
            ['de-losung'],
            { id: 'de.ex.pfuwd0x0f7xmrc' },
          ),
          ex.translationChoice(
            'du solltest',
            'deberías',
            ['tienes que', 'quieres', 'puedes'],
            ['de-du-solltest'],
            {
              id: 'de.ex.m28ejpoac2gdw7',
              explanation:
                'Du solltest es un consejo (deberías); du musst es una obligación (tienes que).',
            },
          ),
          ex.listenChoice(
            'Du solltest mehr schlafen.',
            [
              'Du solltest weniger arbeiten.',
              'Du musst mehr schlafen.',
              'Du solltest mehr lernen.',
            ],
            ['de-du-solltest'],
            { id: 'de.ex.k5nkldjl2ivu0l' },
          ),
          ex.fillBlank(
            'Du bist krank. Du ___ zum Arzt gehen.',
            'Estás enfermo. Deberías ir al médico.',
            'solltest',
            ['willst', 'kannst', 'möchtest'],
            ['de-du-solltest'],
            { id: 'de.ex.g6bfmimsfkkomg', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Du solltest mehr ___.',
            'Deberías dormir más.',
            'schlafen',
            ['schläfst', 'schlafe', 'schläft'],
            ['de-du-solltest'],
            {
              id: 'de.ex.dlbjbzbl19i19k',
              explanation: 'Después de du solltest, el verbo va en infinitivo y al final.',
            },
          ),
          question(
            'de.ex.qr7vae5497k2vj',
            PROBLEM,
            '¿Cuál es el problema de Tom?',
            'Su vecino pone música todas las noches y él no puede dormir.',
            [
              'Su celular está roto.',
              'Tiene un examen y está enfermo.',
              'Su vecino nunca está en casa.',
            ],
            ['de-problem', 'de-nachbar'],
            'Tom dice «Mein Nachbar spielt immer abends Musik. Ich kann nicht schlafen».',
          ),
          question(
            'de.ex.z2ibsganrq36pb',
            PROBLEM,
            '¿Qué le aconseja Mia al final?',
            'Invitar a comer al vecino.',
            ['Hablar con el vecino.', 'Mudarse a otro apartamento.', 'Escuchar música él también.'],
            ['de-du-solltest', 'de-losung'],
            'Hablar con él ya no funcionó; al final Mia dice «Dann solltest du ihn zum Essen einladen».',
          ),
          ex.translateWrite(
            'Tengo un problema: mi celular está roto.',
            'Ich habe ein Problem: Mein Handy ist kaputt.',
            ['de-problem'],
            {
              id: 'de.ex.nn8bj0wz6tsyvq',
              acceptedAnswers: [
                'Ich habe ein Problem: mein Handy ist kaputt.',
                'Ich habe ein Problem. Mein Handy ist kaputt.',
              ],
            },
          ),
          ex.shortAnswer(
            'Ich bin immer müde.',
            'Siempre estoy cansado. (Aconséjale que debería dormir más.)',
            'Du solltest mehr schlafen.',
            ['Du solltest mehr schlafen!', 'Du solltest viel schlafen.'],
            ['de-du-solltest'],
            { id: 'de.ex.f3ovhyeyei3fwp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'An deiner Stelle würde ich…',
        objective: 'Dar consejos con ich würde y repasar la unidad.',
        intro: {
          explanation:
            'El condicional del español (yo iría, yo compraría) se arma en alemán con würde + infinitivo al final: ich würde zum Arzt gehen. Para aconsejar: an deiner Stelle würde ich… (yo en tu lugar…). Para preguntar: was würdest du machen? (¿qué harías?).',
          examples: [
            {
              target: 'An deiner Stelle würde ich zum Arzt gehen.',
              base: 'Yo en tu lugar iría al médico.',
            },
            { target: 'Ich würde mit dem Chef sprechen.', base: 'Yo hablaría con el jefe.' },
          ],
        },
        takeaways: [
          'Dices qué harías con ich würde + infinitivo.',
          'Aconsejas con an deiner Stelle würde ich… o du solltest…',
        ],
        exercises: [
          question(
            'de.ex.7fadu0tj48trqo',
            RAT,
            '¿Qué haría Lena en lugar de Sophie?',
            'Iría hoy al médico.',
            ['No haría el examen.', 'Estudiaría toda la noche.', 'Llamaría al profesor.'],
            ['de-ich-wurde'],
            'Lena dice «An deiner Stelle würde ich heute zum Arzt gehen».',
          ),
          question(
            'de.ex.6hk36na9gyu1e7',
            RAT,
            '¿Qué decide Sophie sobre el examen?',
            'Quiere hacerlo de todos modos.',
            ['No va a hacerlo.', 'Lo hace la semana que viene.', 'No lo dice.'],
            ['de-trotzdem'],
            'Sophie dice «Trotzdem möchte ich morgen die Prüfung machen».',
          ),
          ex.translationChoice(
            'ich würde kaufen',
            'yo compraría',
            ['yo compro', 'yo compré', 'yo voy a comprar'],
            ['de-ich-wurde'],
            {
              id: 'de.ex.fidr194a53rire',
              explanation: 'Würde + infinitivo es el condicional del español: compraría.',
            },
          ),
          ex.listenChoice(
            'An deiner Stelle würde ich zum Arzt gehen.',
            [
              'An deiner Stelle würde ich nach Hause gehen.',
              'An deiner Stelle würde ich mehr schlafen.',
              'Ich würde heute zum Arzt gehen.',
            ],
            ['de-ich-wurde'],
            { id: 'de.ex.0rr2e07hg5gq5l' },
          ),
          ex.fillBlank(
            'An deiner Stelle ___ ich mit dem Chef sprechen.',
            'Yo en tu lugar hablaría con el jefe.',
            'würde',
            ['werde', 'will', 'muss'],
            ['de-ich-wurde'],
            {
              id: 'de.ex.v3r42fwq2rx1zk',
              explanation: 'Hablaría (condicional) = würde + sprechen.',
            },
          ),
          ex.fillBlank(
            'Ich würde ein neues Handy ___.',
            'Yo compraría un celular nuevo.',
            'kaufen',
            ['kaufe', 'kauft', 'gekauft'],
            ['de-ich-wurde'],
            {
              id: 'de.ex.af69u2025l38gu',
              explanation: 'Con würde, el otro verbo va en infinitivo y al final.',
            },
          ),
          ex.matchPairs(
            [
              ['du solltest', 'deberías'],
              ['ich würde gehen', 'yo iría'],
              ['deshalb', 'por eso'],
              ['trotzdem', 'aun así'],
            ],
            ['de-du-solltest', 'de-ich-wurde', 'de-deshalb', 'de-trotzdem'],
            { id: 'de.ex.82ubxy5ehsm5u5' },
          ),
          ex.orderWords(
            'Ich würde mit dem Chef sprechen.',
            'Yo hablaría con el jefe.',
            ['de-ich-wurde'],
            {
              id: 'de.ex.s87q4jufdw69se',
            },
          ),
          ex.translateWrite(
            'Yo en tu lugar compraría un celular nuevo.',
            'An deiner Stelle würde ich ein neues Handy kaufen.',
            ['de-ich-wurde'],
            {
              id: 'de.ex.wjs3esf4d8tdao',
              acceptedAnswers: ['Ich würde an deiner Stelle ein neues Handy kaufen.'],
            },
          ),
          ex.shortAnswer(
            'Mein Computer ist kaputt. Was würdest du machen?',
            'Mi computadora está rota. ¿Qué harías? (Responde que comprarías una computadora nueva.)',
            'Ich würde einen neuen Computer kaufen.',
            [
              'Ich würde einen neuen Computer kaufen!',
              'An deiner Stelle würde ich einen neuen Computer kaufen.',
              'Ich würde an deiner Stelle einen neuen Computer kaufen.',
            ],
            ['de-ich-wurde'],
            { id: 'de.ex.6b70nov4d9452x' },
          ),
        ],
      },
    ],
  },
};
