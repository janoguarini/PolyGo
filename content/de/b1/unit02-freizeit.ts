import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U2 «Tiempo libre y compromiso» (docs/DE_B1.md §3): hablar de pasatiempos, clubes
 * (Verein) y voluntariado (Ehrenamt) con el infinitivo con zu (ich versuche, … zu …; es macht Spaß,
 * … zu …; hast du Lust, … zu …?), con el zu en el medio de los separables (anzufangen, aufzuhören,
 * kennenzulernen) y con um … zu para la finalidad («para» + infinitivo).
 * Diferencia con el español: «intento leer» lleva zu en alemán (ich versuche zu lesen) y el
 * infinitivo va al final; los verbos modales (kann, muss, will) no llevan zu.
 * Cultura: el Verein (club) y el Ehrenamt son parte de la vida de barrio en Alemania.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const VEREIN = dialogue(
  'de.stim.b1-u2-verein',
  'Max le pregunta a su compañera de trabajo Sara qué hace en su tiempo libre.',
  [
    ['Max', 'Sara, was machst du in deiner Freizeit?'],
    [
      'Sara',
      'Ich spiele Fußball in einem Verein. Wir trainieren regelmäßig, zweimal in der Woche.',
    ],
    ['Max', 'Super! Ich habe auch Lust, mehr Sport zu machen.'],
    ['Sara', 'Dann komm doch mit! Unsere Mannschaft sucht noch Leute.'],
    ['Max', 'Aber ich habe vor fünf Jahren aufgehört zu spielen.'],
    [
      'Sara',
      'Kein Problem. Wir spielen gemeinsam, nur zum Spaß. Du musst dich nur online anmelden.',
    ],
    ['Max', 'Gut, ich versuche es! Wann fängt das Training an?'],
    ['Sara', 'Am Mittwoch um sieben. Bis dann!'],
  ],
  DE_B1_RATE,
);

const HOBBY = dialogue(
  'de.stim.b1-u2-hobby',
  'Tim y su amiga Klara hablan por teléfono un domingo por la tarde.',
  [
    ['Tim', 'Am Wochenende langweile ich mich immer.'],
    ['Klara', 'Dann such dir doch ein Hobby! Interessierst du dich für Kunst?'],
    [
      'Tim',
      'Nein, nicht so sehr. Als Kind habe ich Briefmarken gesammelt, aber dann habe ich aufgehört.',
    ],
    ['Klara', 'Und malen? Ich habe vor einem Jahr angefangen zu malen. Es macht mir viel Spaß.'],
    ['Tim', 'Aber ich kann nicht malen!'],
    [
      'Klara',
      'Das musst du auch nicht. Komm am Samstag in meinen Kurs, um es zu versuchen. Er kostet nichts.',
    ],
    ['Tim', 'Gut, ich versuche es. Und vielleicht fange ich wieder an, Briefmarken zu sammeln!'],
  ],
  DE_B1_RATE,
);

const PROGRAMM = reading(
  'de.stim.b1-u2-programm',
  'schedule',
  'El programa de actividades de un fin de semana en Colonia.',
  [
    'Das Wochenende in Köln: Für jeden gibt es etwas!',
    'Samstag, 10 Uhr: Wir wandern gemeinsam zum See. Wir treffen uns am Bahnhof.',
    'Samstag, 15 Uhr: Malen für Kinder im Museum. Bitte melden Sie sich bis Freitag an.',
    'Sonntag, 11 Uhr: Neue Ausstellung „Spielzeug von früher“. Eintritt: 5 Euro.',
    'Sonntag, 18 Uhr: Konzert im Park. Der Eintritt ist frei.',
  ],
  { title: 'Veranstaltungen am Wochenende' },
);

const EHRENAMT = reading(
  'de.stim.b1-u2-ehrenamt',
  'description',
  'Un diario de barrio de Friburgo presenta a una vecina.',
  [
    'Emma ist 68 Jahre alt und wohnt in Freiburg.',
    'Seit zwei Jahren arbeitet sie nicht mehr.',
    'Aber sie wollte sich nicht langweilen.',
    'Deshalb macht sie jetzt ein Ehrenamt in einer Schule.',
    'Zweimal in der Woche liest sie mit Kindern Bücher, um ihnen beim Lernen zu helfen.',
    'Sie verdient nichts, aber sie ist sehr glücklich.',
    'Sie sagt: „Es ist wichtig, anderen Menschen zu helfen.“',
  ],
  { title: 'Emma hilft Kindern beim Lesen' },
);

export const DE_B1_U02: DeUnitDef = {
  names: ['Freiburg'],
  support: [
    'trainieren',
    'training',
    'doch',
    'unser',
    'aufgehört',
    'online',
    'sport',
    'fangen',
    'anzufangen',
    'angefangen',
    'melden',
    'kennenzulernen',
    'hobby',
    'kunst',
    'gesammelt',
    'wieder',
    'briefmarke',
    'see',
    'eintritt',
    'konzert',
    'mensch',
  ],
  unit: {
    position: 2,
    title: 'Tiempo libre y compromiso',
    titleEn: 'Freizeit und Ehrenamt',
    description:
      'Habla de tus pasatiempos, de tu club y del voluntariado con el infinitivo con zu (ich versuche, … zu …; es macht Spaß, … zu …) y explica para qué haces algo con um … zu.',
    emoji: '⚽',
    objective:
      'Puedes contar qué haces en tu tiempo libre, decir qué intentas o empiezas a hacer, explicar para qué lo haces e inscribirte en una actividad.',
    grammar: {
      title: 'Infinitivo con zu · um … zu',
      explanation:
        'Después de verbos como versuchen (intentar), anfangen (empezar) y aufhören (dejar de), y de expresiones como es macht Spaß (es divertido), ich habe Lust (tengo ganas) o es ist wichtig (es importante), el segundo verbo va al final, en infinitivo y con zu: ich versuche, mehr zu lesen. En los verbos separables, zu va en el medio: anzufangen, aufzuhören, kennenzulernen. Para decir para qué haces algo: um … zu + infinitivo al final (um Sport zu machen = para hacer deporte). Los verbos modales (ich kann, ich muss, ich will) no llevan zu.',
      examples: [
        {
          target: 'Ich versuche, jeden Tag Deutsch zu lernen.',
          base: 'Intento aprender alemán todos los días.',
        },
        { target: 'Es macht Spaß, gemeinsam zu kochen.', base: 'Es divertido cocinar juntos.' },
        {
          target: 'Ich gehe in einen Verein, um neue Leute kennenzulernen.',
          base: 'Voy a un club para conocer gente nueva.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U2). Sin revisión nativa: revisar la coma antes del infinitivo con zu (la ponemos siempre, aunque a veces es opcional), «ich habe vor fünf Jahren aufgehört zu spielen» sin coma, «wandern» traducido como «hacer senderismo», «gemeinsam» como «juntos (en grupo)» frente a zusammen, «das Ehrenamt» como «el voluntariado», «Briefmarken» como «estampillas» (léxico latinoamericano) y si «um zu» como palabra (texto «um zu») funciona bien en los repasos generados.',
    },
    words: [
      w(
        'de-versuchen',
        'versuchen',
        'intentar',
        'Ich versuche, jeden Tag Deutsch zu lernen.',
        'Intento aprender alemán todos los días.',
        ['free-time'],
        { acceptedTranslations: ['tratar de', 'probar'] },
      ),
      w(
        'de-anfangen',
        'anfangen',
        'empezar',
        'Der Kurs fängt um sieben Uhr an.',
        'El curso empieza a las siete.',
        ['free-time'],
        { acceptedTranslations: ['comenzar'] },
      ),
      w(
        'de-aufhoren',
        'aufhören',
        'dejar de',
        'Ich höre um sechs Uhr auf zu arbeiten.',
        'Dejo de trabajar a las seis.',
        ['free-time'],
        { acceptedTranslations: ['terminar', 'parar'], acceptedTexts: ['aufhoeren'] },
      ),
      w(
        'de-gemeinsam',
        'gemeinsam',
        'juntos (en grupo)',
        'Am Samstag kochen wir gemeinsam.',
        'El sábado cocinamos juntos.',
        ['free-time'],
        { acceptedTranslations: ['en común'] },
      ),
      w(
        'de-sich-anmelden',
        'sich anmelden',
        'inscribirse',
        'Ich melde mich für den Kurs an.',
        'Me inscribo en el curso.',
        ['free-time'],
        { acceptedTranslations: ['anotarse', 'registrarse'] },
      ),
      w(
        'de-um-zu',
        'um zu',
        'para (+ infinitivo)',
        'Ich lerne Deutsch, um in Deutschland zu arbeiten.',
        'Aprendo alemán para trabajar en Alemania.',
        ['free-time'],
        { acceptedTranslations: ['para', 'a fin de'] },
      ),
      w(
        'de-verein',
        'der Verein',
        'el club',
        'Ich spiele Fußball in einem Verein.',
        'Juego al fútbol en un club.',
        ['free-time'],
        { acceptedTranslations: ['la asociación'] },
      ),
      w(
        'de-ehrenamt',
        'das Ehrenamt',
        'el voluntariado',
        'Emma macht ein Ehrenamt in einer Schule.',
        'Emma hace un voluntariado en una escuela.',
        ['free-time'],
        { acceptedTranslations: ['el trabajo voluntario'], emoji: '🤝' },
      ),
      w(
        'de-ausstellung',
        'die Ausstellung',
        'la exposición',
        'Die Ausstellung im Museum ist sehr schön.',
        'La exposición del museo es muy linda.',
        ['free-time'],
        { acceptedTranslations: ['la muestra'], emoji: '🖼️' },
      ),
      w(
        'de-mannschaft',
        'die Mannschaft',
        'el equipo',
        'Unsere Mannschaft spielt am Sonntag.',
        'Nuestro equipo juega el domingo.',
        ['free-time'],
      ),
      w(
        'de-wandern',
        'wandern',
        'hacer senderismo',
        'Am Wochenende wandern wir in den Bergen.',
        'Los fines de semana hacemos senderismo en las montañas.',
        ['free-time'],
        { acceptedTranslations: ['hacer excursiones', 'caminar por la montaña'], emoji: '🥾' },
      ),
      w(
        'de-sammeln',
        'sammeln',
        'coleccionar',
        'Mein Opa sammelt Briefmarken.',
        'Mi abuelo colecciona estampillas.',
        ['free-time'],
        { acceptedTranslations: ['juntar'] },
      ),
      w(
        'de-malen',
        'malen',
        'pintar',
        'Meine Tochter malt sehr gern.',
        'A mi hija le gusta mucho pintar.',
        ['free-time'],
        { emoji: '🎨' },
      ),
      w(
        'de-sich-interessieren',
        'sich interessieren',
        'interesarse',
        'Ich interessiere mich für Musik.',
        'Me interesa la música.',
        ['free-time'],
      ),
      w(
        'de-sich-langweilen',
        'sich langweilen',
        'aburrirse',
        'Am Sonntag langweile ich mich oft.',
        'Los domingos me aburro a menudo.',
        ['free-time'],
      ),
      w(
        'de-veranstaltung',
        'die Veranstaltung',
        'el evento',
        'Am Samstag gibt es eine Veranstaltung im Park.',
        'El sábado hay un evento en el parque.',
        ['free-time'],
        { acceptedTranslations: ['la actividad'] },
      ),
      w(
        'de-regelmassig',
        'regelmäßig',
        'regularmente',
        'Wir trainieren regelmäßig, zweimal in der Woche.',
        'Entrenamos regularmente, dos veces por semana.',
        ['free-time'],
        { acceptedTranslations: ['con regularidad'], acceptedTexts: ['regelmaessig'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich versuche, … zu …',
        objective: 'Decir qué intentas, empiezas o dejas de hacer con el infinitivo con zu.',
        intro: {
          explanation:
            'Después de versuchen (intentar), anfangen (empezar), aufhören (dejar de) y de expresiones como es macht Spaß o ich habe Lust (tengo ganas), el otro verbo va al final con zu: ich versuche, mehr zu lesen. Anfangen y aufhören son separables: der Kurs fängt um sieben an; ich höre um sechs auf. Con zu, el zu va en el medio: es ist zu spät, jetzt anzufangen. Los modales no llevan zu: ich kann lesen.',
          examples: [
            {
              target: 'Ich versuche, jeden Tag Deutsch zu lernen.',
              base: 'Intento aprender alemán todos los días.',
            },
            {
              target: 'Es macht Spaß, mit Freunden zu kochen.',
              base: 'Es divertido cocinar con amigos.',
            },
          ],
        },
        takeaways: [
          'Dices qué intentas, empiezas o dejas de hacer con zu + infinitivo al final.',
          'En los verbos separables, zu va en el medio: anzufangen.',
        ],
        exercises: [
          ex.translationChoice(
            'versuchen',
            'intentar',
            ['empezar', 'dejar de', 'aburrirse'],
            ['de-versuchen'],
            { id: 'de.ex.7eiac7pe0m41i9' },
          ),
          ex.matchPairs(
            [
              ['versuchen', 'intentar'],
              ['anfangen', 'empezar'],
              ['aufhören', 'dejar de'],
              ['Lust haben', 'tener ganas'],
            ],
            ['de-versuchen', 'de-anfangen', 'de-aufhoren'],
            { id: 'de.ex.bwi8d19mog6tj0' },
          ),
          ex.listenChoice(
            'Ich versuche, mehr zu lesen.',
            [
              'Ich versuche, mehr zu schlafen.',
              'Ich versuche, weniger zu lesen.',
              'Ich fange an, mehr zu lesen.',
            ],
            ['de-versuchen'],
            { id: 'de.ex.r7ju6mpgr4vv4b' },
          ),
          ex.fillBlank(
            'Ich versuche, jeden Tag Deutsch ___.',
            'Intento aprender alemán todos los días.',
            'zu lernen',
            ['lernen', 'zu lerne', 'gelernt'],
            ['de-versuchen'],
            {
              id: 'de.ex.4elgo4kw5mk6u2',
              explanation: 'Después de versuchen, el otro verbo va al final con zu: zu lernen.',
            },
          ),
          ex.fillBlank(
            'Ich habe keine Lust, heute ___.',
            'No tengo ganas de trabajar hoy.',
            'zu arbeiten',
            ['arbeiten', 'arbeite zu', 'zu gearbeitet'],
            ['de-versuchen'],
            {
              id: 'de.ex.4o68mn03pelg8v',
              explanation: 'Ich habe Lust / keine Lust + zu + infinitivo.',
            },
          ),
          ex.fillBlank(
            'Es ist zu spät, jetzt ___.',
            'Es demasiado tarde para empezar ahora.',
            'anzufangen',
            ['zu anfangen', 'anfangen', 'fange an'],
            ['de-anfangen'],
            {
              id: 'de.ex.gucdgj5zyff43j',
              explanation: 'Anfangen es separable: el zu va en el medio (anzufangen).',
            },
          ),
          ex.fillBlank(
            'Wann ___ der Kurs an?',
            '¿Cuándo empieza el curso?',
            'fängt',
            ['fange', 'fangen', 'anfängt'],
            ['de-anfangen'],
            {
              id: 'de.ex.grpl0n0feuj38h',
              explanation:
                'En la oración, anfangen se separa: fängt … an (con er/es, con diéresis).',
            },
          ),
          ex.orderWords(
            'Ich höre um sechs Uhr auf zu arbeiten.',
            'Dejo de trabajar a las seis.',
            ['de-aufhoren'],
            { id: 'de.ex.0t7saiqswcfezd' },
          ),
          ex.translateWrite(
            'Intento dormir más.',
            'Ich versuche, mehr zu schlafen.',
            ['de-versuchen'],
            { id: 'de.ex.zur9w9ll7besm0', acceptedAnswers: ['Ich versuche mehr zu schlafen.'] },
          ),
          ex.shortAnswer(
            'Wann hast du angefangen, Deutsch zu lernen?',
            '¿Cuándo empezaste a aprender alemán? (Responde que empezaste hace dos años.)',
            'Ich habe vor zwei Jahren angefangen.',
            [
              'Vor zwei Jahren.',
              'Vor zwei Jahren!',
              'Ich habe vor zwei Jahren angefangen, Deutsch zu lernen.',
              'Ich habe vor zwei Jahren angefangen Deutsch zu lernen.',
              'Vor zwei Jahren habe ich angefangen.',
            ],
            ['de-anfangen'],
            { id: 'de.ex.jmqygclnswp6xu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Im Verein',
        objective: 'Hablar de tu club y explicar para qué haces algo con um … zu.',
        intro: {
          explanation:
            'Um … zu es «para» + infinitivo: ich spiele in einem Verein, um gesund zu bleiben. Um va al principio y zu + infinitivo, al final. Der Verein es el club (de fútbol, de música, de barrio): en Alemania hay uno para casi todo. Para inscribirte: sich anmelden, que es separable: ich melde mich für den Kurs an. Regelmäßig es «regularmente» y gemeinsam, «juntos».',
          examples: [
            {
              target: 'Ich spiele in einem Verein, um gesund zu bleiben.',
              base: 'Juego en un club para mantenerme sano.',
            },
            { target: 'Ich melde mich für den Kurs an.', base: 'Me inscribo en el curso.' },
          ],
        },
        takeaways: [
          'Explicas para qué haces algo con um … zu + infinitivo.',
          'Te inscribes con ich melde mich … an.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['der Verein', 'el club'],
              ['die Mannschaft', 'el equipo'],
              ['regelmäßig', 'regularmente'],
              ['gemeinsam', 'juntos (en grupo)'],
            ],
            ['de-verein', 'de-mannschaft', 'de-regelmassig', 'de-gemeinsam'],
            { id: 'de.ex.hwvmuj52n835fd' },
          ),
          ex.translationChoice(
            'sich anmelden',
            'inscribirse',
            ['interesarse', 'aburrirse', 'intentar'],
            ['de-sich-anmelden'],
            { id: 'de.ex.lbp26vlug92z9a' },
          ),
          ex.listenChoice(
            'Ich melde mich für den Kurs an.',
            [
              'Ich melde mich für den Verein an.',
              'Ich melde mich heute an.',
              'Wir melden uns für den Kurs an.',
            ],
            ['de-sich-anmelden'],
            { id: 'de.ex.5qhjb27f7b38sf' },
          ),
          ex.fillBlank(
            'Ich gehe in den Verein, ___ neue Leute kennenzulernen.',
            'Voy al club para conocer gente nueva.',
            'um',
            ['zu', 'für', 'weil'],
            ['de-um-zu', 'de-verein'],
            {
              id: 'de.ex.zkeh4dueumoh7z',
              explanation: 'Para + infinitivo es um … zu: um neue Leute kennenzulernen.',
            },
          ),
          ex.fillBlank(
            'Wir spielen ___ Fußball, jeden Mittwoch.',
            'Jugamos al fútbol regularmente, todos los miércoles.',
            'regelmäßig',
            ['mehrmals', 'noch nie', 'schon einmal'],
            ['de-regelmassig'],
            { id: 'de.ex.mq0wopshvrcjmf', skill: 'vocabulary' },
          ),
          question(
            'de.ex.jygwzzl7z3q86d',
            VEREIN,
            '¿Con qué frecuencia entrena el equipo de Sara?',
            'Dos veces por semana.',
            ['Una vez por semana.', 'Todos los días.', 'Tres veces por semana.'],
            ['de-regelmassig', 'de-verein'],
            'Sara dice «Wir trainieren regelmäßig, zweimal in der Woche».',
          ),
          question(
            'de.ex.a8ccn8h0aki3bq',
            VEREIN,
            '¿Qué tiene que hacer Max para jugar con el equipo?',
            'Inscribirse por internet.',
            ['Pagar una cuota.', 'Entrenar solo primero.', 'Hablar con el entrenador.'],
            ['de-sich-anmelden', 'de-mannschaft'],
            'Sara dice «Du musst dich nur online anmelden».',
          ),
          ex.orderWords(
            'Unsere Mannschaft trainiert zweimal in der Woche.',
            'Nuestro equipo entrena dos veces por semana.',
            ['de-mannschaft'],
            { id: 'de.ex.iyxcjefaiahbnv' },
          ),
          ex.translateWrite(
            'Aprendo alemán para trabajar en Alemania.',
            'Ich lerne Deutsch, um in Deutschland zu arbeiten.',
            ['de-um-zu'],
            {
              id: 'de.ex.y2rsy4auec2ssj',
              acceptedAnswers: ['Ich lerne Deutsch um in Deutschland zu arbeiten.'],
            },
          ),
          ex.shortAnswer(
            'Warum gehst du in einen Verein?',
            '¿Por qué vas a un club? (Responde con um … zu: para hacer deporte.)',
            'Um Sport zu machen.',
            [
              'Um Sport zu machen!',
              'Ich gehe in einen Verein, um Sport zu machen.',
              'Ich gehe in einen Verein um Sport zu machen.',
              'Um Sport zu treiben.',
              'Ich gehe in einen Verein, um Sport zu treiben.',
            ],
            ['de-um-zu', 'de-verein'],
            { id: 'de.ex.lfnk8lo5oqta9t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Hobbys',
        objective: 'Hablar de pasatiempos, de lo que te interesa y de cuándo te aburres.',
        intro: {
          explanation:
            'Interesarse por algo es sich interessieren für + acusativo: ich interessiere mich für Kunst (me interesa el arte). Aburrirse es sich langweilen: ich langweile mich. Como en español, el pronombre cambia con la persona: ich … mich, du … dich, er … sich. Pasatiempos: wandern (hacer senderismo), sammeln (coleccionar: ich sammle, sin la e del medio) y malen (pintar).',
          examples: [
            { target: 'Ich interessiere mich für Musik.', base: 'Me interesa la música.' },
            {
              target: 'Am Wochenende wandern wir in den Bergen.',
              base: 'Los fines de semana hacemos senderismo en las montañas.',
            },
          ],
        },
        takeaways: [
          'Dices qué te interesa con ich interessiere mich für…',
          'Hablas de pasatiempos: wandern, sammeln, malen.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['wandern', 'hacer senderismo'],
              ['sammeln', 'coleccionar'],
              ['malen', 'pintar'],
              ['sich langweilen', 'aburrirse'],
            ],
            ['de-wandern', 'de-sammeln', 'de-malen', 'de-sich-langweilen'],
            { id: 'de.ex.sxby313ewh8wng' },
          ),
          ex.translationChoice(
            'sich interessieren',
            'interesarse',
            ['aburrirse', 'inscribirse', 'acordarse'],
            ['de-sich-interessieren'],
            { id: 'de.ex.1a8p86gl4ze6bj' },
          ),
          ex.listenChoice(
            'Mein Opa sammelt Briefmarken.',
            ['Mein Opa malt gern.', 'Meine Oma sammelt Briefmarken.', 'Mein Opa sammelt nichts.'],
            ['de-sammeln'],
            { id: 'de.ex.y2ldtyitqugwwl' },
          ),
          ex.fillBlank(
            'Ich interessiere ___ für Kunst.',
            'Me interesa el arte.',
            'mich',
            ['mir', 'sich', 'meine'],
            ['de-sich-interessieren'],
            { id: 'de.ex.1rv3rvlg5e173u', explanation: 'Con ich: ich interessiere mich.' },
          ),
          ex.fillBlank(
            'Interessierst du dich ___ Fußball?',
            '¿Te interesa el fútbol?',
            'für',
            ['an', 'mit', 'über'],
            ['de-sich-interessieren'],
            {
              id: 'de.ex.zxizq94eniu5yt',
              explanation: 'Sich interessieren va con für + acusativo.',
            },
          ),
          ex.fillBlank(
            'Am Sonntag habe ich nichts zu tun. Ich ___ mich.',
            'El domingo no tengo nada que hacer. Me aburro.',
            'langweile',
            ['interessiere', 'langweilst', 'erinnere'],
            ['de-sich-langweilen'],
            { id: 'de.ex.y5qszw4066cthp' },
          ),
          question(
            'de.ex.jea2fnpd53dfee',
            HOBBY,
            '¿Qué problema tiene Tim?',
            'Se aburre los fines de semana.',
            ['No sabe pintar.', 'No tiene tiempo libre.', 'Perdió sus estampillas.'],
            ['de-sich-langweilen'],
            'Tim dice «Am Wochenende langweile ich mich immer».',
          ),
          question(
            'de.ex.3889jvrprlv5kv',
            HOBBY,
            '¿Qué le propone Klara?',
            'Ir el sábado a su curso de pintura para probar.',
            [
              'Coleccionar estampillas con ella.',
              'Ir a una exposición de arte.',
              'Comprar un libro de pintura.',
            ],
            ['de-malen', 'de-um-zu'],
            'Klara dice «Komm am Samstag in meinen Kurs, um es zu versuchen. Er kostet nichts».',
          ),
          ex.translateWrite(
            'Los fines de semana hacemos senderismo.',
            'Am Wochenende wandern wir.',
            ['de-wandern'],
            { id: 'de.ex.3c7em9rmj0v7at', acceptedAnswers: ['Wir wandern am Wochenende.'] },
          ),
          ex.shortAnswer(
            'Interessierst du dich für Kunst?',
            '¿Te interesa el arte? (Responde que no, que te interesa la música.)',
            'Nein, ich interessiere mich für Musik.',
            [
              'Nein, für Musik.',
              'Nein. Ich interessiere mich für Musik.',
              'Nein, ich interessiere mich mehr für Musik.',
              'Nein, aber ich interessiere mich für Musik.',
            ],
            ['de-sich-interessieren'],
            { id: 'de.ex.d6x7o0j4k9z8hg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Veranstaltungen',
        objective: 'Leer un programa de actividades e invitar a alguien a un evento.',
        intro: {
          explanation:
            'Die Veranstaltung es un evento o actividad organizada (un concierto, un curso, una caminata); die Ausstellung, una exposición. Para invitar: hast du Lust, … zu …? (¿tienes ganas de…?). En los programas: Bitte melden Sie sich bis Freitag an (inscríbase hasta el viernes) y Eintritt frei (entrada libre).',
          examples: [
            {
              target: 'Hast du Lust, am Sonntag eine Ausstellung zu sehen?',
              base: '¿Tienes ganas de ver una exposición el domingo?',
            },
            {
              target: 'Bitte melden Sie sich bis Freitag an.',
              base: 'Por favor, inscríbase hasta el viernes.',
            },
          ],
        },
        takeaways: [
          'Entiendes un programa de eventos y sus condiciones.',
          'Invitas con hast du Lust, … zu …?',
        ],
        exercises: [
          ex.translationChoice(
            'die Ausstellung',
            'la exposición',
            ['el evento', 'el club', 'el equipo'],
            ['de-ausstellung'],
            { id: 'de.ex.l7oog8stucgrno' },
          ),
          ex.translationChoice(
            'die Veranstaltung',
            'el evento',
            ['la exposición', 'el voluntariado', 'el equipo'],
            ['de-veranstaltung'],
            { id: 'de.ex.xkbstzvc0k54ow' },
          ),
          ex.listenChoice(
            'Die Ausstellung ist bis Sonntag im Museum.',
            [
              'Die Ausstellung ist bis Samstag im Museum.',
              'Die Veranstaltung ist bis Sonntag im Museum.',
              'Die Ausstellung ist am Sonntag im Park.',
            ],
            ['de-ausstellung'],
            { id: 'de.ex.hr8s6mvavthvsn' },
          ),
          ex.fillBlank(
            'Hast du Lust, am Sonntag eine Ausstellung ___?',
            '¿Tienes ganas de ver una exposición el domingo?',
            'zu sehen',
            ['sehen', 'zu sieht', 'gesehen'],
            ['de-ausstellung'],
            {
              id: 'de.ex.qo22l30ntyqmhx',
              explanation: 'Hast du Lust + zu + infinitivo al final: zu sehen.',
            },
          ),
          question(
            'de.ex.g4pze9o27mzgmt',
            PROGRAMM,
            '¿Qué hay que hacer para la actividad de pintura para niños?',
            'Inscribirse hasta el viernes.',
            ['Pagar 5 euros.', 'Llevar pinturas.', 'Ir al parque a las seis.'],
            ['de-sich-anmelden', 'de-malen'],
            'El programa dice «Malen für Kinder im Museum. Bitte melden Sie sich bis Freitag an».',
          ),
          question(
            'de.ex.34be5ww1y5ed48',
            PROGRAMM,
            '¿Qué actividad cuesta dinero?',
            'La exposición del domingo.',
            ['El concierto en el parque.', 'La caminata al lago.', 'Ninguna: todas son gratis.'],
            ['de-ausstellung', 'de-veranstaltung'],
            'Para la exposición dice «Eintritt: 5 Euro»; para el concierto, «Der Eintritt ist frei».',
          ),
          ex.fillBlank(
            'Bitte melden Sie sich bis Freitag ___.',
            'Por favor, inscríbase hasta el viernes.',
            'an',
            ['auf', 'um', 'zu'],
            ['de-sich-anmelden'],
            { id: 'de.ex.7j7yuuglg2df9c', explanation: 'Anmelden es separable: melden … an.' },
          ),
          ex.orderWords(
            'Wir wandern am Samstag gemeinsam zum See.',
            'El sábado hacemos senderismo juntos hasta el lago.',
            ['de-wandern', 'de-gemeinsam'],
            { id: 'de.ex.a7uvlmoqb01myo' },
          ),
          ex.translateWrite(
            'El sábado hay un evento en el parque.',
            'Am Samstag gibt es eine Veranstaltung im Park.',
            ['de-veranstaltung'],
            {
              id: 'de.ex.xgyxjnm7pevk98',
              acceptedAnswers: [
                'Es gibt am Samstag eine Veranstaltung im Park.',
                'Am Samstag ist eine Veranstaltung im Park.',
              ],
            },
          ),
          ex.shortAnswer(
            'Hast du Lust, morgen eine Ausstellung zu sehen?',
            '¿Tienes ganas de ver una exposición mañana? (Responde que sí, que tienes muchas ganas.)',
            'Ja, ich habe große Lust!',
            [
              'Ja, ich habe große Lust.',
              'Ja, ich habe Lust!',
              'Ja, ich habe Lust.',
              'Ja, sehr gern!',
              'Ja, gern!',
              'Ja, gerne!',
            ],
            ['de-ausstellung'],
            { id: 'de.ex.3fwrwetp3xb1ei' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Das Ehrenamt',
        objective: 'Hablar del voluntariado y repasar el infinitivo con zu y um … zu.',
        intro: {
          explanation:
            'Das Ehrenamt es el voluntariado: un trabajo sin sueldo para los demás, en un club, una escuela o el barrio. En Alemania es muy común. Para explicar por qué es importante: es ist wichtig, … zu … (es importante…). Para decir para qué: um … zu: ich lese mit Kindern, um ihnen zu helfen.',
          examples: [
            {
              target: 'Sie macht ein Ehrenamt in einer Schule.',
              base: 'Hace un voluntariado en una escuela.',
            },
            {
              target: 'Es ist wichtig, anderen Menschen zu helfen.',
              base: 'Es importante ayudar a otras personas.',
            },
          ],
        },
        takeaways: [
          'Hablas del voluntariado con das Ehrenamt.',
          'Explicas por qué y para qué con es ist wichtig, … zu … y um … zu.',
        ],
        exercises: [
          ex.translationChoice(
            'das Ehrenamt',
            'el voluntariado',
            ['el club', 'el evento', 'el equipo'],
            ['de-ehrenamt'],
            { id: 'de.ex.061z7qbmy8wieq' },
          ),
          ex.matchPairs(
            [
              ['das Ehrenamt', 'el voluntariado'],
              ['die Veranstaltung', 'el evento'],
              ['die Ausstellung', 'la exposición'],
              ['die Mannschaft', 'el equipo'],
            ],
            ['de-ehrenamt', 'de-veranstaltung', 'de-ausstellung', 'de-mannschaft'],
            { id: 'de.ex.8zhfcus8hh2at9' },
          ),
          ex.listenChoice(
            'Ich helfe regelmäßig im Verein.',
            [
              'Ich spiele regelmäßig im Verein.',
              'Ich helfe regelmäßig in der Schule.',
              'Wir helfen regelmäßig im Verein.',
            ],
            ['de-regelmassig', 'de-verein'],
            { id: 'de.ex.n4csd04s8ltxpe' },
          ),
          ex.fillBlank(
            'Emma liest mit Kindern, ___ ihnen zu helfen.',
            'Emma lee con niños para ayudarlos.',
            'um',
            ['zu', 'für', 'dass'],
            ['de-um-zu'],
            { id: 'de.ex.585moms78pqn8b' },
          ),
          question(
            'de.ex.xph2o8ufgda6j8',
            EHRENAMT,
            '¿Por qué empezó Emma el voluntariado?',
            'Porque no quería aburrirse.',
            [
              'Porque necesitaba dinero.',
              'Porque es maestra en esa escuela.',
              'Porque sus nietos van a esa escuela.',
            ],
            ['de-sich-langweilen', 'de-ehrenamt'],
            'El texto dice «Aber sie wollte sich nicht langweilen. Deshalb macht sie jetzt ein Ehrenamt».',
          ),
          question(
            'de.ex.j2weurm3ophu09',
            EHRENAMT,
            '¿Cuánto gana Emma con su voluntariado?',
            'Nada.',
            ['Mucho dinero.', 'Lo mismo que antes.', 'No lo dice.'],
            ['de-ehrenamt'],
            'El texto dice «Sie verdient nichts, aber sie ist sehr glücklich».',
          ),
          ex.fillBlank(
            'Es ist wichtig, anderen Menschen ___.',
            'Es importante ayudar a otras personas.',
            'zu helfen',
            ['helfen', 'zu helft', 'helfe'],
            ['de-ehrenamt'],
            {
              id: 'de.ex.5of81f9wzq8cnc',
              explanation: 'Es ist wichtig + zu + infinitivo al final.',
            },
          ),
          ex.translateWrite(
            'Hago un voluntariado para conocer gente nueva.',
            'Ich mache ein Ehrenamt, um neue Leute kennenzulernen.',
            ['de-ehrenamt', 'de-um-zu'],
            {
              id: 'de.ex.4mbmfm475898ar',
              acceptedAnswers: ['Ich mache ein Ehrenamt um neue Leute kennenzulernen.'],
            },
          ),
          ex.shortAnswer(
            'Machst du ein Ehrenamt?',
            '¿Haces un voluntariado? (Responde que sí: ayudas regularmente en un club.)',
            'Ja, ich helfe regelmäßig in einem Verein.',
            [
              'Ja, ich helfe regelmäßig im Verein.',
              'Ja, ich helfe regelmäßig in einem Verein!',
              'Ja, regelmäßig in einem Verein.',
              'Ja, ich arbeite regelmäßig in einem Verein.',
            ],
            ['de-ehrenamt', 'de-regelmassig'],
            { id: 'de.ex.ntyhpm3wb0ra54' },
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
export const DE_B1_U02_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.freizeit',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u02-l05',
    title: 'Mi tiempo libre',
    instructions:
      'Cuenta qué haces en tu tiempo libre (real o inventado): un pasatiempo, un club o un voluntariado. Di con qué frecuencia lo haces, desde cuándo y para qué (um … zu), y algo que te gustaría intentar. Usa al menos una vez el infinitivo con zu (ich versuche, … zu …; es macht mir Spaß, … zu …; ich habe Lust, … zu …).',
    prompts: [
      'Was machst du in deiner Freizeit?',
      'Warum machst du das? Was möchtest du gern versuchen?',
    ],
    requirements: [
      {
        id: 'zu-infinitive',
        label: 'Usas versuchen, Spaß, Lust o un separable con zu (anzufangen…) + infinitivo',
        kind: 'pattern',
        patterns: [
          ['versuche|versuchst|versucht|versuchen', '<WORD>'],
          ['spaß|spass', '<WORD>'],
          ['lust', '<WORD>'],
          ['anzufangen|aufzuhören|kennenzulernen|anzumelden'],
        ],
      },
      {
        id: 'um-zu',
        label: 'Dices para qué lo haces con um … zu',
        kind: 'pattern',
        patterns: [
          ['um', '<WORD>', 'zu'],
          ['um', '<WORD>', '<WORD>', 'zu'],
          ['um', '<WORD>', '<WORD>', '<WORD>', 'zu'],
          ['um', '<WORD>', '<WORD>', '<WORD>', '<WORD>', 'zu'],
          ['um', '<WORD>', 'kennenzulernen|anzufangen|anzumelden'],
          ['um', '<WORD>', '<WORD>', 'kennenzulernen|anzufangen|anzumelden'],
        ],
      },
      {
        id: 'frequency',
        label: 'Dices con qué frecuencia (regelmäßig, jeden Samstag, zweimal in der Woche…)',
        kind: 'pattern',
        patterns: [
          ['regelmäßig|regelmaessig'],
          ['jeden|jede|jedes'],
          ['einmal|zweimal|dreimal'],
          ['montags|samstags|sonntags|abends|morgens|mittags'],
          ['oft|immer'],
        ],
      },
      ...common(5),
    ],
    model:
      'In meiner Freizeit spiele ich Fußball in einem Verein. Ich habe vor drei Jahren angefangen, um neue Leute kennenzulernen. Wir trainieren regelmäßig, zweimal in der Woche, und am Samstag spielen wir gemeinsam gegen andere Mannschaften. Außerdem mache ich ein Ehrenamt: Ich helfe Kindern beim Lesen. Es macht mir viel Spaß, mit ihnen zu arbeiten. Nächstes Jahr möchte ich versuchen, auch zu malen.',
    checklist: [
      'Uso el infinitivo con zu al final de la oración (… zu machen) y, en los separables, en el medio (anzufangen).',
      'Explico para qué hago algo con um … zu.',
      'Digo con qué frecuencia y desde cuándo (regelmäßig, zweimal in der Woche, vor drei Jahren).',
    ],
  },
];
