import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U17 «Transporte y planes» (docs/DE_A1_A2.md): los medios de transporte con mit dem / mit
 * der (dativo como fórmula), zu Fuß con gehen, fahren (du fährst, er fährt), fliegen, wohin? + nach,
 * wollen (ich will, du willst) con el infinitivo al final y comprar un boleto. Contraste: «en autobús»
 * = mit dem Bus (con el autobús); ich will = quiero (no «voy a»); fahren sólo para vehículos. Cultura:
 * la bicicleta en las ciudades alemanas, U-Bahn y Deutsche Bahn, el 3 de octubre.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const WEG = dialogue(
  'de.stim.a1-u17-weg',
  'Dos compañeros de trabajo hablan de cómo van a la oficina.',
  [
    ['Emma', 'Wie fährst du zur Arbeit, Felix?'],
    ['Felix', 'Mit der U-Bahn. Und du?'],
    ['Emma', 'Ich fahre mit dem Fahrrad. Das ist billig!'],
    ['Felix', 'Und im Winter?'],
    ['Emma', 'Im Winter gehe ich zu Fuß.'],
  ],
  DE_A1_RATE,
);

const PLAN = dialogue(
  'de.stim.a1-u17-plan',
  'Jonas y Lena hablan de sus planes para el fin de semana.',
  [
    ['Jonas', 'Wohin willst du am Wochenende fahren, Lena?'],
    ['Lena', 'Ich will nach Hamburg fahren. Mit dem Zug.'],
    ['Jonas', 'Mit dem Zug? Das ist teuer!'],
    ['Lena', 'Nein, die Fahrkarte ist ziemlich billig.'],
  ],
  DE_A1_RATE,
);

const REISE = reading(
  'de.stim.a1-u17-reise',
  'message',
  'Max le escribe a Anna antes de un viaje.',
  [
    'Hallo, Anna!',
    'Morgen fliege ich nach Madrid!',
    'Ich fahre um sieben Uhr mit der U-Bahn zum Flughafen.',
    'Die Fahrkarte kostet drei Euro.',
    'Bis bald!',
    'Max',
  ],
  { from: 'Max', to: 'Anna' },
);

export const DE_A1_U17: DeUnitDef = {
  names: ['Emma', 'Felix', 'Berlin', 'Hamburg', 'München', 'Madrid'],
  support: ['dem'],
  unit: {
    position: 17,
    title: 'Transporte y planes',
    titleEn: 'Mit dem Zug',
    description:
      'Mit dem Bus, mit der U-Bahn, zu Fuß; fahren (du fährst), fliegen, wohin?, ich will y comprar un boleto.',
    emoji: '🚆',
    objective:
      'Puedes decir cómo vas a un lugar, preguntar adónde va alguien, contar qué quieres hacer y comprar un boleto.',
    grammar: {
      title: 'Mit dem / mit der · fahren · wollen',
      explanation:
        'Para el medio de transporte se usa mit (con): mit dem Bus, mit dem Zug, mit dem Auto. Después de mit, der y das se vuelven dem y die se vuelve der: mit der U-Bahn (por ahora, como fórmula). A pie es zu Fuß, con gehen. Fahren (ir en un vehículo) cambia la vocal con du y er: du fährst, er fährt. Para el destino con ciudades y países: nach Berlin. Wollen es querer: ich will, du willst, y el segundo verbo va al final en infinitivo: ich will nach Berlin fahren.',
      examples: [
        { target: 'Ich fahre mit dem Bus.', base: 'Voy en autobús.' },
        { target: 'Wohin fährst du? — Nach Berlin.', base: '¿Adónde vas? — A Berlín.' },
        { target: 'Ich will mit dem Zug fahren.', base: 'Quiero ir en tren.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U17). Sin revisión nativa: revisar dem / der después de mit como fórmula (sin explicar el dativo), «Die Fahrkarte kostet drei Euro» (precio realista de un boleto de U-Bahn), ich will frente a ich möchte (directo / cortés), la traducción de die Fahrkarte como «el boleto» (acepta billete y pasaje) y si conviene mencionar S-Bahn. Dem va como apoyo (nach y Euro ya se enseñan antes); wir wollen sólo aparece en la explicación.',
    },
    words: [
      w(
        'de-bus',
        'der Bus',
        'el autobús',
        'Ich fahre mit dem Bus.',
        'Voy en autobús.',
        ['transport'],
        {
          acceptedTranslations: ['el bus', 'el colectivo'],
          emoji: '🚌',
        },
      ),
      w(
        'de-zug',
        'der Zug',
        'el tren',
        'Der Zug ist ziemlich teuer.',
        'El tren es bastante caro.',
        ['transport'],
        { emoji: '🚆' },
      ),
      w(
        'de-auto',
        'das Auto',
        'el coche',
        'Wir fahren mit dem Auto.',
        'Vamos en coche.',
        ['transport'],
        {
          acceptedTranslations: ['el auto', 'el carro'],
          emoji: '🚗',
        },
      ),
      w(
        'de-fahrrad',
        'das Fahrrad',
        'la bicicleta',
        'Ich fahre mit dem Fahrrad zur Arbeit.',
        'Voy al trabajo en bicicleta.',
        ['transport'],
        { acceptedTranslations: ['la bici'], emoji: '🚲' },
      ),
      w(
        'de-u-bahn',
        'die U-Bahn',
        'el metro',
        'Ich fahre mit der U-Bahn.',
        'Voy en metro.',
        ['transport'],
        { acceptedTranslations: ['el subte', 'el subterráneo'], emoji: '🚇' },
      ),
      w(
        'de-flugzeug',
        'das Flugzeug',
        'el avión',
        'Das Flugzeug ist groß.',
        'El avión es grande.',
        ['transport'],
        { emoji: '✈️' },
      ),
      w('de-mit', 'mit', 'con', 'Lena fährt mit dem Zug.', 'Lena va en tren.', ['transport']),
      w(
        'de-zu-fuss',
        'zu Fuß',
        'a pie',
        'Ich gehe zu Fuß zur Schule.',
        'Voy a pie a la escuela.',
        ['transport'],
        { acceptedTexts: ['zu fuss'], acceptedTranslations: ['caminando'], emoji: '🚶' },
      ),
      w(
        'de-fahren',
        'fahren',
        'ir (en un vehículo)',
        'Wir fahren nach Berlin.',
        'Vamos a Berlín.',
        ['transport', 'verbs'],
        { acceptedTranslations: ['manejar', 'conducir', 'viajar'] },
      ),
      w(
        'de-du-fahrst',
        'du fährst',
        'vas (en un vehículo)',
        'Wohin fährst du?',
        '¿Adónde vas?',
        ['transport', 'verbs'],
        { acceptedTranslations: ['manejas', 'conduces'] },
      ),
      w(
        'de-fliegen',
        'fliegen',
        'volar',
        'Wir fliegen nach Spanien.',
        'Volamos a España.',
        ['transport', 'verbs'],
        { acceptedTranslations: ['ir en avión'] },
      ),
      w(
        'de-ich-will',
        'ich will',
        'quiero',
        'Ich will nach Berlin fahren.',
        'Quiero ir a Berlín.',
        ['plans'],
      ),
      w(
        'de-du-willst',
        'du willst',
        'quieres',
        'Willst du mit dem Zug fahren?',
        '¿Quieres ir en tren?',
        ['plans'],
      ),
      w(
        'de-flughafen',
        'der Flughafen',
        'el aeropuerto',
        'Ich fahre zum Flughafen.',
        'Voy al aeropuerto.',
        ['transport', 'places'],
      ),
      w(
        'de-fahrkarte',
        'die Fahrkarte',
        'el boleto',
        'Eine Fahrkarte nach München, bitte.',
        'Un boleto a Múnich, por favor.',
        ['transport'],
        { acceptedTranslations: ['el billete', 'el pasaje'], emoji: '🎫' },
      ),
      w('de-wohin', 'wohin?', '¿adónde?', 'Wohin fliegst du?', '¿Adónde vuelas?', ['questions'], {
        acceptedTranslations: ['¿a dónde?'],
      }),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Mit dem Bus, mit dem Zug',
        objective: 'Decir en qué medio de transporte vas.',
        intro: {
          explanation:
            'Para decir en qué vas se usa mit (con): mit dem Bus, mit dem Zug, mit dem Auto. En español decimos «en autobús»; en alemán, «con el autobús». Después de mit, der y das se vuelven dem: der Bus → mit dem Bus, das Auto → mit dem Auto. Por ahora apréndelo como fórmula. Fahren es ir en un vehículo: ich fahre, wir fahren. Das Fahrrad, la bicicleta, se usa muchísimo en las ciudades alemanas.',
          examples: [
            { target: 'Ich fahre mit dem Bus.', base: 'Voy en autobús.' },
            { target: 'Wir fahren mit dem Auto.', base: 'Vamos en coche.' },
          ],
        },
        takeaways: [
          'Dices en qué vas con mit dem: mit dem Bus, mit dem Zug, mit dem Auto.',
          'Fahren es ir en un vehículo: ich fahre, wir fahren.',
        ],
        exercises: [
          ex.translationChoice(
            'der Bus',
            'el autobús',
            ['el tren', 'el coche', 'la bicicleta'],
            ['de-bus'],
            {
              id: 'de.ex.xzccamhh6xjjo1',
            },
          ),
          ex.translationChoice(
            'das Fahrrad',
            'la bicicleta',
            ['el coche', 'el avión', 'el tren'],
            ['de-fahrrad'],
            { id: 'de.ex.yhcx21uhlqbf2r' },
          ),
          ex.matchPairs(
            [
              ['der Bus', 'el autobús'],
              ['der Zug', 'el tren'],
              ['das Auto', 'el coche'],
              ['das Fahrrad', 'la bicicleta'],
            ],
            ['de-bus', 'de-zug', 'de-auto', 'de-fahrrad'],
            { id: 'de.ex.ijem75kjb2s2u6' },
          ),
          ex.listenChoice(
            'Ich fahre mit dem Zug.',
            ['Ich fahre mit dem Bus.', 'Wir fahren mit dem Zug.', 'Ich fahre mit dem Auto.'],
            ['de-fahren', 'de-zug', 'de-mit'],
            { id: 'de.ex.ud7n2vr1urjipi' },
          ),
          ex.fillBlank(
            'Ich fahre ___ dem Bus.',
            'Voy en autobús.',
            'mit',
            ['in', 'zu', 'um'],
            ['de-mit', 'de-bus'],
            {
              id: 'de.ex.d28w3skwbyc9oj',
              explanation:
                'Para el medio de transporte se usa mit: mit dem Bus. En español decimos «en».',
            },
          ),
          ex.fillBlank(
            'Wir fahren mit ___ Auto.',
            'Vamos en coche.',
            'dem',
            ['das', 'der', 'die'],
            ['de-auto', 'de-mit'],
            {
              id: 'de.ex.6yxfqr8gl7u9hg',
              explanation: 'Después de mit, das Auto se vuelve dem Auto.',
            },
          ),
          ex.translationChoice(
            'fahren',
            'ir (en un vehículo)',
            ['volar', 'caminar', 'comprar'],
            ['de-fahren'],
            {
              id: 'de.ex.61yeohharglcwp',
              explanation: 'Fahren es ir en un vehículo, o manejar. A pie se usa gehen.',
            },
          ),
          ex.orderWords(
            'Mein Vater fährt mit dem Fahrrad.',
            'Mi padre va en bicicleta.',
            ['de-fahrrad', 'de-fahren'],
            { id: 'de.ex.8k8sdsx0kcft16' },
          ),
          ex.translateWrite(
            'Hoy voy en bicicleta.',
            'Heute fahre ich mit dem Fahrrad.',
            ['de-fahren', 'de-fahrrad'],
            { id: 'de.ex.w61i4zz3p3daup', acceptedAnswers: ['Ich fahre heute mit dem Fahrrad.'] },
          ),
          ex.shortAnswer(
            'Fährst du mit dem Bus?',
            '¿Vas en autobús? (Responde que no, que vas en coche.)',
            'Nein, ich fahre mit dem Auto.',
            [
              'Nein, mit dem Auto.',
              'Nein. Ich fahre mit dem Auto.',
              'Nein, ich fahre nicht mit dem Bus. Ich fahre mit dem Auto.',
            ],
            ['de-auto', 'de-fahren'],
            { id: 'de.ex.wmtrrwdqhay9hy' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Mit der U-Bahn, zu Fuß',
        objective: 'Decir que vas en metro, en avión o a pie.',
        intro: {
          explanation:
            'Die U-Bahn (el metro) es femenina, y después de mit die se vuelve der: mit der U-Bahn. Das Flugzeug (el avión): mit dem Flugzeug. A pie no lleva mit: zu Fuß, y va con gehen, no con fahren: ich gehe zu Fuß. No confundas zu Fuß (a pie) con zu Hause (en casa).',
          examples: [
            { target: 'Ich fahre mit der U-Bahn.', base: 'Voy en metro.' },
            { target: 'Heute gehe ich zu Fuß.', base: 'Hoy voy a pie.' },
          ],
        },
        takeaways: [
          'Con die U-Bahn se dice mit der U-Bahn; con das Flugzeug, mit dem Flugzeug.',
          'A pie es zu Fuß, con gehen: ich gehe zu Fuß.',
        ],
        exercises: [
          ex.translationChoice(
            'die U-Bahn',
            'el metro',
            ['el autobús', 'el tren', 'el avión'],
            ['de-u-bahn'],
            { id: 'de.ex.e7xp56f620kpgv' },
          ),
          ex.translationChoice(
            'zu Fuß',
            'a pie',
            ['en coche', 'en metro', 'en casa'],
            ['de-zu-fuss'],
            {
              id: 'de.ex.pxnuurb7udfksl',
              explanation: 'Zu Fuß es a pie. No lo confundas con zu Hause, en casa.',
            },
          ),
          ex.matchPairs(
            [
              ['die U-Bahn', 'el metro'],
              ['das Flugzeug', 'el avión'],
              ['zu Fuß', 'a pie'],
              ['mit', 'con'],
            ],
            ['de-u-bahn', 'de-flugzeug', 'de-zu-fuss', 'de-mit'],
            { id: 'de.ex.rbohlqerxjzugn' },
          ),
          ex.listenChoice(
            'Ich gehe zu Fuß.',
            ['Ich fahre mit dem Bus.', 'Ich bin zu Hause.', 'Er geht zu Fuß.'],
            ['de-zu-fuss'],
            { id: 'de.ex.2xq9av5cgxvb97' },
          ),
          ex.fillBlank(
            'Ich fahre mit ___ U-Bahn.',
            'Voy en metro.',
            'der',
            ['dem', 'die', 'das'],
            ['de-u-bahn', 'de-mit'],
            {
              id: 'de.ex.a7ydjsayh776ka',
              explanation: 'Die U-Bahn es femenina: después de mit, der U-Bahn.',
            },
          ),
          ex.fillBlank(
            'Heute ___ ich zu Fuß.',
            'Hoy voy a pie.',
            'gehe',
            ['fahre', 'bin', 'habe'],
            ['de-zu-fuss'],
            {
              id: 'de.ex.3q6r0qtgpkm47z',
              explanation: 'A pie se va con gehen: ich gehe zu Fuß. Fahren es para vehículos.',
            },
          ),
          ex.listenChoice(
            'Das Flugzeug ist sehr groß.',
            [
              'Das Fahrrad ist sehr groß.',
              'Der Zug ist sehr groß.',
              'Das Flugzeug ist sehr klein.',
            ],
            ['de-flugzeug'],
            { id: 'de.ex.9gg8p0zl9n0tik' },
          ),
          ex.translationChoice(
            'das Flugzeug',
            'el avión',
            ['el aeropuerto', 'el tren', 'el coche'],
            ['de-flugzeug'],
            { id: 'de.ex.9n51g5mr7v6dy9' },
          ),
          ex.translateWrite(
            'Mi hermana va en metro.',
            'Meine Schwester fährt mit der U-Bahn.',
            ['de-u-bahn', 'de-mit'],
            { id: 'de.ex.ryccq44dm163dq' },
          ),
          ex.shortAnswer(
            'Fährst du heute mit dem Auto?',
            '¿Hoy vas en coche? (Responde que no, que vas a pie.)',
            'Nein, ich gehe zu Fuß.',
            ['Nein, heute gehe ich zu Fuß.', 'Nein. Ich gehe zu Fuß.', 'Nein, ich gehe zu Fuss.'],
            ['de-zu-fuss'],
            { id: 'de.ex.k4b117abdym0z5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Wohin fährst du?',
        objective: 'Preguntar adónde va alguien y decir tu destino.',
        intro: {
          explanation:
            'Fahren cambia la vocal con du y er / sie: ich fahre, du fährst, er fährt (la ä suena como una e). Fliegen es volar o ir en avión: ich fliege, wir fliegen. Para el destino con ciudades y países se usa nach: nach Berlin, nach Spanien. Y la pregunta es wohin? (¿adónde?); wo es dónde y woher, de dónde.',
          examples: [
            { target: 'Wohin fährst du? — Nach Berlin.', base: '¿Adónde vas? — A Berlín.' },
            { target: 'Wir fliegen nach Spanien.', base: 'Volamos a España.' },
          ],
        },
        takeaways: [
          'Conjugas fahren: ich fahre, du fährst, er fährt.',
          'Preguntas wohin? y respondes con nach + ciudad o país.',
        ],
        exercises: [
          ex.translationChoice(
            'du fährst',
            'vas (en un vehículo)',
            ['voy (en un vehículo)', 'vuelas', 'quieres'],
            ['de-du-fahrst'],
            { id: 'de.ex.m0dpbdhxt4nzfm', explanation: 'Con du, fahren lleva ä: du fährst.' },
          ),
          ex.translationChoice(
            'wohin?',
            '¿adónde?',
            ['¿dónde?', '¿de dónde?', '¿cuándo?'],
            ['de-wohin'],
            {
              id: 'de.ex.0i841whem6fgyb',
              explanation: 'Wo es dónde (lugar); wohin, adónde (destino); woher, de dónde.',
            },
          ),
          ex.matchPairs(
            [
              ['fliegen', 'volar'],
              ['wohin?', '¿adónde?'],
              ['du fährst', 'vas'],
              ['fahren', 'ir'],
            ],
            ['de-fliegen', 'de-wohin', 'de-du-fahrst', 'de-fahren'],
            { id: 'de.ex.c3zmmky401tj3y' },
          ),
          ex.listenChoice(
            'Wohin fährst du?',
            ['Woher kommst du?', 'Wo wohnst du?', 'Wohin fährt er?'],
            ['de-wohin', 'de-du-fahrst'],
            { id: 'de.ex.uvhwwt6xjao57f' },
          ),
          ex.fillBlank(
            'Du ___ mit dem Bus.',
            'Vas en autobús.',
            'fährst',
            ['fahre', 'fahren', 'gehst'],
            ['de-du-fahrst'],
            { id: 'de.ex.m8qoticl873uo1', explanation: 'Con du: du fährst, con ä.' },
          ),
          ex.fillBlank(
            'Wir ___ nach Spanien.',
            'Volamos a España.',
            'fliegen',
            ['fliege', 'fliegst', 'fliegt'],
            ['de-fliegen'],
            {
              id: 'de.ex.27oeo6od2miplv',
              explanation: 'Con wir, el verbo termina en -en: wir fliegen.',
            },
          ),
          question(
            'de.ex.6ng42uyvhof8j9',
            WEG,
            '¿Cómo va Felix al trabajo?',
            'En metro.',
            ['En autobús.', 'En bicicleta.', 'A pie.'],
            ['de-u-bahn', 'de-mit'],
            'Felix responde «Mit der U-Bahn».',
          ),
          question(
            'de.ex.95oin73uxila8g',
            WEG,
            '¿Cómo va Emma al trabajo en invierno?',
            'A pie.',
            ['En bicicleta.', 'En metro.', 'En coche.'],
            ['de-zu-fuss'],
            'Emma va en bicicleta, pero «Im Winter gehe ich zu Fuß».',
          ),
          ex.translateWrite(
            '¿Adónde vas? — A Hamburgo.',
            'Wohin fährst du? — Nach Hamburg.',
            ['de-wohin', 'de-du-fahrst'],
            { id: 'de.ex.56j0eurdoht8n0', acceptedAnswers: ['Wohin fährst du? Nach Hamburg.'] },
          ),
          ex.shortAnswer(
            'Wohin fliegst du?',
            '¿Adónde vuelas? (Responde que vuelas a Alemania.)',
            'Ich fliege nach Deutschland.',
            ['Nach Deutschland.', 'Ich fliege nach Deutschland!'],
            ['de-fliegen'],
            { id: 'de.ex.dqq2ssiyeri4sj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Ich will nach Berlin fahren',
        objective: 'Decir qué quieres hacer y adónde quieres ir.',
        intro: {
          explanation:
            'Wollen (querer) es irregular: ich will, du willst, er will. Ojo, falso amigo: ich will no es «yo voy a», es «quiero». Como con können, el segundo verbo va al final y en infinitivo: ich will nach Berlin fahren. Ich will suena directo; para pedir algo en un negocio es mejor ich möchte.',
          examples: [
            { target: 'Ich will nach Berlin fahren.', base: 'Quiero ir a Berlín.' },
            { target: 'Willst du mit dem Zug fahren?', base: '¿Quieres ir en tren?' },
          ],
        },
        takeaways: [
          'Dices lo que quieres hacer con ich will / du willst y el infinitivo al final.',
          'Para pedir algo con cortesía usas mejor ich möchte.',
        ],
        exercises: [
          ex.translationChoice(
            'ich will',
            'quiero',
            ['puedo', 'voy', 'quisiera'],
            ['de-ich-will'],
            {
              id: 'de.ex.axeisyh1rfzf0q',
              explanation: 'Falso amigo: ich will no es «voy a»; es quiero.',
            },
          ),
          ex.translationChoice(
            'du willst',
            'quieres',
            ['puedes', 'vas', 'quiero'],
            ['de-du-willst'],
            {
              id: 'de.ex.e0mpuf3f0u69y3',
            },
          ),
          ex.listenChoice(
            'Ich will nach Berlin fahren.',
            [
              'Ich kann nach Berlin fahren.',
              'Ich will nach Berlin fliegen.',
              'Du willst nach Berlin fahren.',
            ],
            ['de-ich-will'],
            { id: 'de.ex.kklg364xknw28h' },
          ),
          ex.fillBlank(
            'Willst du mit dem Zug ___?',
            '¿Quieres ir en tren?',
            'fahren',
            ['fährst', 'fahre', 'fliegen'],
            ['de-du-willst', 'de-fahren'],
            {
              id: 'de.ex.fgxnbzmgjovji0',
              explanation:
                'Después de willst, el segundo verbo va al final y en infinitivo: fahren.',
            },
          ),
          ex.fillBlank(
            'Ich ___ nach Spanien fliegen.',
            'Quiero volar a España.',
            'will',
            ['willst', 'kannst', 'bin'],
            ['de-ich-will', 'de-fliegen'],
            { id: 'de.ex.m9nzbhokkq0ut5', explanation: 'Con ich: ich will. Willst es para du.' },
          ),
          ex.orderWords(
            'Ich will heute zu Fuß gehen.',
            'Hoy quiero ir a pie.',
            ['de-ich-will', 'de-zu-fuss'],
            { id: 'de.ex.pb96d2wg4x1wp8' },
          ),
          question(
            'de.ex.em8a1fbx8io8fc',
            PLAN,
            '¿Adónde quiere ir Lena el fin de semana?',
            'A Hamburgo.',
            ['A Berlín.', 'A Múnich.', 'No lo dice.'],
            ['de-ich-will', 'de-wohin'],
            'Lena dice «Ich will nach Hamburg fahren».',
          ),
          question(
            'de.ex.dfou6jne3z3ssi',
            PLAN,
            '¿Qué piensa Jonas del tren?',
            'Que es caro.',
            ['Que es barato.', 'Que es lento.', 'Que es cómodo.'],
            ['de-zug', 'de-fahrkarte'],
            'Jonas dice «Mit dem Zug? Das ist teuer!». Lena responde que el boleto es bastante barato.',
          ),
          ex.translateWrite(
            'Quiero ir en bicicleta.',
            'Ich will mit dem Fahrrad fahren.',
            ['de-ich-will', 'de-fahrrad'],
            { id: 'de.ex.gp41omybijmtg0' },
          ),
          ex.shortAnswer(
            'Wohin willst du fahren?',
            '¿Adónde quieres ir? (Responde que quieres ir a Múnich.)',
            'Ich will nach München fahren.',
            ['Nach München.', 'Ich will nach München.', 'Ich will nach München fahren!'],
            ['de-ich-will'],
            { id: 'de.ex.wbdb1h05hv3hcs' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Die Fahrkarte und der Flughafen',
        objective: 'Comprar un boleto y decir cómo vas al aeropuerto.',
        intro: {
          explanation:
            'Para viajar: die Fahrkarte (el boleto de tren, autobús o metro) y der Flughafen (el aeropuerto; literalmente «puerto de vuelo»). Para comprar un boleto: eine Fahrkarte nach München, bitte. Para ir al aeropuerto: zum Flughafen. En Alemania los trenes de larga distancia son de la Deutsche Bahn, y en las ciudades grandes hay U-Bahn (metro) y S-Bahn (tren urbano).',
          examples: [
            {
              target: 'Eine Fahrkarte nach München, bitte.',
              base: 'Un boleto a Múnich, por favor.',
            },
            {
              target: 'Ich fahre mit dem Bus zum Flughafen.',
              base: 'Voy en autobús al aeropuerto.',
            },
          ],
        },
        takeaways: [
          'Compras un boleto con eine Fahrkarte nach …, bitte.',
          'Dices cómo vas al aeropuerto: mit dem Bus zum Flughafen.',
        ],
        exercises: [
          question(
            'de.ex.22tlseq1mh0o72',
            REISE,
            '¿Cómo va Max al aeropuerto?',
            'En metro.',
            ['En autobús.', 'En taxi.', 'A pie.'],
            ['de-u-bahn', 'de-flughafen'],
            'Max escribe «Ich fahre um sieben Uhr mit der U-Bahn zum Flughafen».',
          ),
          question(
            'de.ex.se8l3okk5xvx1n',
            REISE,
            '¿Cuánto cuesta el boleto?',
            'Tres euros.',
            ['Trece euros.', 'Treinta euros.', 'No lo dice.'],
            ['de-fahrkarte'],
            'El mensaje dice «Die Fahrkarte kostet drei Euro».',
          ),
          ex.translationChoice(
            'die Fahrkarte',
            'el boleto',
            ['el aeropuerto', 'el avión', 'la estación'],
            ['de-fahrkarte'],
            { id: 'de.ex.o1yby6idcjpoyr' },
          ),
          ex.translationChoice(
            'der Flughafen',
            'el aeropuerto',
            ['el avión', 'la estación', 'la parada'],
            ['de-flughafen'],
            {
              id: 'de.ex.8siumienzqmo4x',
              explanation: 'Der Flughafen es el aeropuerto; das Flugzeug, el avión.',
            },
          ),
          ex.listenChoice(
            'Eine Fahrkarte nach München, bitte.',
            [
              'Eine Fahrkarte nach Hamburg, bitte.',
              'Zwei Fahrkarten nach München, bitte.',
              'Eine Fahrkarte nach München? Danke.',
            ],
            ['de-fahrkarte'],
            { id: 'de.ex.ft45rqhd7ops9y' },
          ),
          ex.fillBlank(
            'Wie viel kostet die ___?',
            '¿Cuánto cuesta el boleto?',
            'Fahrkarte',
            ['Flughafen', 'Flugzeug', 'Fahrrad'],
            ['de-fahrkarte'],
            { id: 'de.ex.1lf7lzzsd9qmc3', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich fahre mit dem Bus zum ___.',
            'Voy en autobús al aeropuerto.',
            'Flughafen',
            ['Flugzeug', 'Fahrkarte', 'Zug'],
            ['de-flughafen'],
            { id: 'de.ex.vez534zd1p08s5', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['der Zug', 'el tren'],
              ['das Flugzeug', 'el avión'],
              ['der Flughafen', 'el aeropuerto'],
              ['die Fahrkarte', 'el boleto'],
            ],
            ['de-zug', 'de-flugzeug', 'de-flughafen', 'de-fahrkarte'],
            { id: 'de.ex.egoxsz3v09ndrb' },
          ),
          ex.translateWrite(
            'Un boleto a Berlín, por favor.',
            'Eine Fahrkarte nach Berlin, bitte.',
            ['de-fahrkarte'],
            { id: 'de.ex.4mfylc0iigbmag' },
          ),
          ex.shortAnswer(
            'Wie fährst du zum Flughafen?',
            '¿Cómo vas al aeropuerto? (Responde que vas en metro.)',
            'Ich fahre mit der U-Bahn.',
            [
              'Mit der U-Bahn.',
              'Ich fahre mit der U-Bahn zum Flughafen.',
              'Mit der U-Bahn zum Flughafen.',
            ],
            ['de-u-bahn', 'de-flughafen'],
            { id: 'de.ex.hjwzozhuknv3es' },
          ),
        ],
      },
    ],
  },
};
