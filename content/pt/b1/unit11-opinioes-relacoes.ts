import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U11 «Opiniones y relaciones» («Opiniões e relações», docs/PT_B1.md §3): argumentar,
 * aceptar y rechazar una opinión (a discussão, a vantagem / a desvantagem, ser contra, por um lado /
 * por outro lado, em compensação) y la hipótesis irreal: se + imperfeito do subjuntivo (se eu tivesse,
 * se eu pudesse, se fosse) + futuro do pretérito (iria, faria), igual que en español (si tuviera,
 * iría). Relaciones: a amizade, a confiança, o respeito, o namoro, brigar.
 * Falsos amigos y contrastes: ser contra (≠ «estar en contra»: con ser), brigar (pelear, no «bregar»),
 * o namoro / namorar (el noviazgo, ser novios), a discussão (discusión y también debate tranquilo),
 * em compensação (en cambio, por otro lado; no es un pago).
 * Variante: Brasil (você, a gente, se eu fosse você). Escenarios: São Paulo, Belo Horizonte, Recife.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DEBATE = dialogue(
  'pt.stim.b1-u11-debate',
  'En una clase de São Paulo, la profesora Cláudia organiza una discusión sobre trabajar desde casa.',
  [
    ['Cláudia', 'Hoje a nossa discussão é sobre trabalhar de casa. Quem é a favor?'],
    ['Diego', 'Eu! A maior vantagem é não perder tempo no trânsito.'],
    ['Paula', 'Eu sou contra. Em casa eu não falo com ninguém.'],
    ['Diego', 'Mas em casa a gente trabalha mais tranquilo, sem barulho.'],
    ['Paula', 'É verdade. Mas a desvantagem é que a gente trabalha mais horas.'],
    ['Cláudia', 'Então cada um tem uma opinião diferente. Ótima discussão!'],
    ['Diego', 'Eu acho que o melhor é ter os dois: alguns dias em casa e outros no escritório.'],
  ],
  PT_B1_RATE,
);

const FORUM = reading(
  'pt.stim.b1-u11-forum',
  'post',
  'En un foro, Renan responde a la pregunta «Morar na cidade ou no interior?».',
  [
    'Eu moro em Belo Horizonte, mas sou do interior de Minas Gerais.',
    'Por um lado, a cidade grande tem mais trabalho, cinemas e restaurantes.',
    'Por outro lado, a vida é cara e o trânsito é horrível.',
    'No interior tem menos trabalho e menos coisas para fazer.',
    'Em compensação, as casas são mais baratas e tudo é perto.',
    'Na minha opinião, o interior é melhor para ter filhos.',
    'E vocês, o que acham?',
  ],
  { title: 'Morar na cidade ou no interior?' },
);

const PREMIO = dialogue(
  'pt.stim.b1-u11-premio',
  'Tres amigos de Recife imaginan qué harían con un premio de un millón de reales.',
  [
    ['Bia', 'Léo, se você tivesse um milhão de reais, o que você faria?'],
    ['Léo', 'Eu iria viajar pelo mundo! Primeiro, para o Japão.'],
    ['Bia', 'Que legal! Eu compraria uma casa para os meus pais.'],
    ['Léo', 'E você, Rafa?'],
    ['Rafa', 'Eu faria uma festa grande para todos os amigos.'],
    ['Bia', 'E se você pudesse escolher um lugar para morar?'],
    ['Rafa', 'Se eu pudesse, moraria em Fernando de Noronha, perto do mar.'],
    ['Léo', 'Seria um sonho!'],
  ],
  PT_B1_RATE,
);

const CARTA = reading(
  'pt.stim.b1-u11-carta',
  'email',
  'Una lectora le escribe a la columna de consejos de una revista, y la columnista le responde.',
  [
    'Querida Dona Lúcia, o meu namoro com o Caio já tem dois anos.',
    'Mas agora a gente briga muito, por coisas pequenas.',
    'Ele não respeita os meus amigos, e eu não tenho mais confiança. O que eu faço?',
    'Querida leitora, um namoro precisa de respeito e de confiança.',
    'No seu lugar, eu conversaria com ele com calma.',
    'E não esqueça: a amizade também é importante num namoro.',
  ],
  { title: 'Conversa com a Dona Lúcia' },
);

export const PT_B1_U11: PtUnitDef = {
  names: [
    'Cláudia',
    'Diego',
    'Paula',
    'Renan',
    'Bia',
    'Léo',
    'Rafa',
    'Lúcia',
    'Caio',
    'São Paulo',
    'Belo Horizonte',
    'Minas Gerais',
    'Recife',
    'Japão',
    'Fernando de Noronha',
  ],
  support: [
    // Futuro do pretérito e imperfeito do subjuntivo de otros verbos
    'compraria',
    'moraria',
    'conversaria',
    'trabalharia',
    'brigaria',
    // Otras formas
    'brigo',
    'briga',
    'respeita',
    'leitora',
    'milhão',
    'escolher',
  ],
  unit: {
    position: 11,
    title: 'Opiniones y relaciones',
    titleEn: 'Opiniões e relações',
    description:
      'Da tu opinión con argumentos (por um lado, por outro lado, em compensação), di si estás a favor o en contra (sou contra), habla de amistad y de pareja e imagina situaciones con se eu tivesse, se eu pudesse + iria, faria.',
    emoji: '💬',
    objective:
      'Puedes dar una opinión con argumentos, aceptar o rechazar la de otro con cortesía e imaginar situaciones hipotéticas.',
    grammar: {
      title: 'Se eu tivesse… iria / faria · por um lado, por outro lado',
      explanation:
        'Para imaginar algo que no es real, el portugués funciona como el español: se + imperfeito do subjuntivo + futuro do pretérito. Se eu tivesse tempo, faria um curso = si tuviera tiempo, haría un curso. El imperfeito do subjuntivo sale del perfeito de eles sin -ram + -sse: tiveram → tivesse, puderam → pudesse, foram → fosse, fizeram → fizesse; en los regulares: falaram → falasse. El futuro do pretérito es el condicional del español: infinitivo + -ia (moraria, compraria, iria); fazer, trazer y dizer acortan la raíz: faria, traria, diria. No lo confundas con el futuro do subjuntivo de la U4 (se eu tiver = si tengo, algo posible): se eu tivesse es «si tuviera», algo imaginado. En el habla, muchos brasileños usan el imperfeito en lugar del condicional (eu ia, eu fazia), pero en este curso usarás iria y faria. Para argumentar: por um lado… por outro lado (por un lado… por otro lado), em compensação (en cambio, como punto a favor) y ser contra (estar en contra), siempre con ser: eu sou contra.',
      examples: [
        {
          target: 'Se eu tivesse tempo, faria um curso de violão.',
          base: 'Si tuviera tiempo, haría un curso de guitarra.',
        },
        {
          target: 'Se eu pudesse, iria para a praia hoje.',
          base: 'Si pudiera, iría a la playa hoy.',
        },
        {
          target: 'Por um lado, a cidade tem mais trabalho. Por outro lado, a vida é cara.',
          base: 'Por un lado, la ciudad tiene más trabajo. Por otro lado, la vida es cara.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U11), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «Eu iria viajar pelo mundo» (iria + infinitivo): ¿natural o es mejor «eu viajaria» / «eu ia viajar»?; (2) la nota sobre el habla («eu ia, eu fazia» en lugar del condicional): ¿describe bien el uso real?; (3) «ser contra» traducido «estar en contra» y presentado como la forma normal (¿«estar contra» suena mal en Brasil?); (4) «em compensação» explicado como «en cambio, como punto a favor»: ¿se usa también para un contraste negativo?; (5) «a discussão» con el valor de «debate tranquilo» en una clase («Ótima discussão!»); (6) «o namoro» traducido «el noviazgo» (en América Latina suena formal; se acepta «la relación de pareja»); (7) «Ele não respeita os meus amigos» y «não tenho mais confiança»: ¿natural?; (8) «No seu lugar, eu conversaria com ele com calma» (repetición de «com»); (9) «Se a passagem fosse barata, você iria ao Rio?» y «Se fosse perto, eu trabalharia no escritório»; (10) «No interior tem menos trabalho» (ter impersonal, propio del habla); (11) «Seria um sonho!» como reacción; (12) «Querida leitora» y «Conversa com a Dona Lúcia» como título de una columna de consejos.',
    },
    words: [
      w(
        'pt-a-discussao',
        'a discussão',
        'la discusión',
        'A discussão de hoje foi muito boa.',
        'La discusión de hoy fue muy buena.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['el debate'], acceptedTexts: ['discussão'], emoji: '🗣️' },
      ),
      w(
        'pt-a-vantagem',
        'a vantagem',
        'la ventaja',
        'A maior vantagem é não perder tempo no trânsito.',
        'La mayor ventaja es no perder tiempo en el tráfico.',
        ['b1', 'opinions'],
        { acceptedTexts: ['vantagem'], emoji: '👍' },
      ),
      w(
        'pt-a-desvantagem',
        'a desvantagem',
        'la desventaja',
        'A desvantagem é que a vida na cidade é cara.',
        'La desventaja es que la vida en la ciudad es cara.',
        ['b1', 'opinions'],
        { acceptedTexts: ['desvantagem'], emoji: '👎' },
      ),
      w(
        'pt-ser-contra',
        'ser contra',
        'estar en contra',
        'Eu sou contra essa ideia.',
        'Estoy en contra de esa idea.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['estar en contra de'] },
      ),
      w(
        'pt-por-um-lado',
        'por um lado',
        'por un lado',
        'Por um lado, a cidade tem mais trabalho.',
        'Por un lado, la ciudad tiene más trabajo.',
        ['b1', 'opinions', 'connectors'],
      ),
      w(
        'pt-por-outro-lado',
        'por outro lado',
        'por otro lado',
        'Por outro lado, a vida na cidade é cara.',
        'Por otro lado, la vida en la ciudad es cara.',
        ['b1', 'opinions', 'connectors'],
      ),
      w(
        'pt-em-compensacao',
        'em compensação',
        'en cambio',
        'O interior tem menos trabalho. Em compensação, as casas são mais baratas.',
        'El interior tiene menos trabajo. En cambio, las casas son más baratas.',
        ['b1', 'opinions', 'connectors'],
        { acceptedTranslations: ['a cambio'] },
      ),
      w(
        'pt-se-eu-tivesse',
        'se eu tivesse',
        'si tuviera',
        'Se eu tivesse tempo, faria um curso de violão.',
        'Si tuviera tiempo, haría un curso de guitarra.',
        ['b1', 'hypotheses', 'subjunctive'],
        { acceptedTranslations: ['si yo tuviera', 'si tuviese'] },
      ),
      w(
        'pt-se-eu-pudesse',
        'se eu pudesse',
        'si pudiera',
        'Se eu pudesse, iria para a praia hoje.',
        'Si pudiera, iría a la playa hoy.',
        ['b1', 'hypotheses', 'subjunctive'],
        { acceptedTranslations: ['si yo pudiera', 'si pudiese'] },
      ),
      w(
        'pt-se-fosse',
        'se fosse',
        'si fuera',
        'Se fosse perto, eu iria a pé.',
        'Si fuera cerca, iría a pie.',
        ['b1', 'hypotheses', 'subjunctive'],
        { acceptedTranslations: ['si fuese'] },
      ),
      w(
        'pt-iria',
        'iria',
        'iría',
        'Eu iria ao cinema, mas estou cansado.',
        'Iría al cine, pero estoy cansado.',
        ['b1', 'hypotheses', 'conditional'],
        { acceptedTranslations: ['yo iría'] },
      ),
      w(
        'pt-faria',
        'faria',
        'haría',
        'O que você faria no meu lugar?',
        '¿Qué harías en mi lugar?',
        ['b1', 'hypotheses', 'conditional'],
        { acceptedTranslations: ['yo haría'] },
      ),
      w(
        'pt-a-amizade',
        'a amizade',
        'la amistad',
        'A nossa amizade começou na escola.',
        'Nuestra amistad empezó en la escuela.',
        ['b1', 'relationships'],
        { acceptedTexts: ['amizade'], emoji: '🤝' },
      ),
      w(
        'pt-a-confianca',
        'a confiança',
        'la confianza',
        'Numa amizade, a confiança é muito importante.',
        'En una amistad, la confianza es muy importante.',
        ['b1', 'relationships'],
        { acceptedTexts: ['confiança'] },
      ),
      w(
        'pt-o-respeito',
        'o respeito',
        'el respeto',
        'Um namoro precisa de respeito.',
        'Un noviazgo necesita respeto.',
        ['b1', 'relationships'],
        { acceptedTexts: ['respeito'] },
      ),
      w(
        'pt-o-namoro',
        'o namoro',
        'el noviazgo',
        'O meu namoro com o Caio já tem dois anos.',
        'Mi noviazgo con Caio ya tiene dos años.',
        ['b1', 'relationships'],
        { acceptedTranslations: ['la relación de pareja'], acceptedTexts: ['namoro'], emoji: '💑' },
      ),
      w(
        'pt-brigar',
        'brigar',
        'pelear',
        'Eu não gosto de brigar com os meus amigos.',
        'No me gusta pelear con mis amigos.',
        ['b1', 'relationships', 'verbs'],
        { acceptedTranslations: ['pelearse'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'A favor ou contra?',
        objective:
          'Decir si estás a favor o en contra y nombrar ventajas y desventajas (a discussão, a vantagem, a desvantagem, ser contra).',
        intro: {
          explanation:
            'Para decir que estás en contra de algo, el portugués usa ser, no estar: eu sou contra (estoy en contra), a gente é contra. Lo contrario es ser a favor: eu sou a favor. A vantagem y a desvantagem son femeninas, como en español (a maior vantagem). Ojo con a discussão: puede ser una pelea, pero también un debate tranquilo, por ejemplo en clase (a discussão de hoje é sobre…).',
          examples: [
            { target: 'Eu sou contra essa ideia.', base: 'Estoy en contra de esa idea.' },
            {
              target: 'A maior vantagem é não perder tempo no trânsito.',
              base: 'La mayor ventaja es no perder tiempo en el tráfico.',
            },
          ],
        },
        takeaways: [
          'Dices si estás a favor o en contra con ser: eu sou contra, eu sou a favor.',
          'Nombras ventajas y desventajas: a vantagem, a desvantagem.',
        ],
        exercises: [
          ex.translationChoice(
            'a discussão',
            'la discusión',
            ['la decisión', 'la diversión', 'el acuerdo'],
            ['pt-a-discussao'],
            { id: 'pt.ex.dwlr6c0gwam61w' },
          ),
          ex.fillBlank(
            'Eu sou ___ essa ideia.',
            'Estoy en contra de esa idea.',
            'contra',
            ['a favor', 'de acordo'],
            ['pt-ser-contra'],
            {
              id: 'pt.ex.f837fipbbu2x52',
              explanation:
                'Estar en contra se dice ser contra, con ser y sin de: eu sou contra essa ideia. A favor es lo opuesto («a favor») y de acordo es «de acuerdo»; además, los dos pedirían de (a favor dessa ideia).',
            },
          ),
          ex.listenChoice(
            'Eu sou contra essa ideia.',
            ['Eu sou a favor da ideia.', 'Eu não sou contra essa ideia.'],
            ['pt-ser-contra'],
            { id: 'pt.ex.r71ogtx3fzfcki' },
          ),
          ex.translationChoice(
            'a vantagem',
            'la ventaja',
            ['la ventana', 'la desventaja', 'la verdad'],
            ['pt-a-vantagem'],
            { id: 'pt.ex.0jtklezlj6pk2r' },
          ),
          ex.fillBlank(
            'A maior ___ de trabalhar de casa é não perder tempo no trânsito.',
            'La mayor ventaja de trabajar desde casa es no perder tiempo en el tráfico.',
            'vantagem',
            ['desvantagem', 'discussão'],
            ['pt-a-vantagem', 'pt-a-desvantagem'],
            {
              id: 'pt.ex.qpmufs5lgdcdlj',
              skill: 'vocabulary',
              explanation:
                'No perder tiempo es algo bueno: a vantagem (la ventaja). A desvantagem es lo contrario (la desventaja) y a discussão es la discusión o el debate.',
            },
          ),
          question(
            'pt.ex.l8fo5nchwaaocn',
            DEBATE,
            '¿Por qué Diego está a favor de trabajar desde casa?',
            'Porque no pierde tiempo en el tráfico',
            [
              'Porque gana más dinero',
              'Porque vive lejos de la oficina',
              'Porque no le gustan sus compañeros',
            ],
            ['pt-a-vantagem', 'pt-a-discussao'],
            'Diego dice: «A maior vantagem é não perder tempo no trânsito».',
          ),
          question(
            'pt.ex.42w3tlaqyp9m0d',
            DEBATE,
            '¿Por qué Paula está en contra?',
            'Porque en casa no habla con nadie',
            [
              'Porque en casa hay mucho ruido',
              'Porque su casa está lejos',
              'Porque no tiene computadora',
            ],
            ['pt-ser-contra', 'pt-a-desvantagem'],
            'Paula dice: «Eu sou contra. Em casa eu não falo com ninguém».',
          ),
          ex.matchPairs(
            [
              ['a discussão', 'la discusión'],
              ['a vantagem', 'la ventaja'],
              ['a desvantagem', 'la desventaja'],
              ['ser contra', 'estar en contra'],
            ],
            ['pt-a-discussao', 'pt-a-vantagem', 'pt-a-desvantagem', 'pt-ser-contra'],
            { id: 'pt.ex.e24npq5sagec8s' },
          ),
          ex.translateWrite(
            'Estoy en contra de esa idea.',
            'Eu sou contra essa ideia.',
            ['pt-ser-contra'],
            {
              id: 'pt.ex.ghcz3z843osenf',
              acceptedAnswers: [
                'Sou contra essa ideia.',
                'Eu sou contra esta ideia.',
                'Sou contra esta ideia.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é a desvantagem de morar no centro?',
            '¿Cuál es la desventaja de vivir en el centro? (Responde que la desventaja es el ruido.)',
            'A desvantagem é o barulho.',
            [
              'A desvantagem é o barulho!',
              'A maior desvantagem é o barulho.',
              'É o barulho.',
              'O barulho.',
            ],
            ['pt-a-desvantagem'],
            { id: 'pt.ex.fe2c5k02xmhwk5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Por um lado, por outro lado',
        objective:
          'Comparar dos lados de un tema con por um lado, por outro lado y em compensação.',
        intro: {
          explanation:
            'Por um lado… por outro lado funciona igual que «por un lado… por otro lado»; fíjate en um (no «un») y en outro (no «otro»). Em compensação es un falso amigo: no habla de un pago, sino que presenta un punto a favor después de uno en contra, como «en cambio» o «pero, por otro lado»: o interior tem menos trabalho; em compensação, as casas são mais baratas.',
          examples: [
            {
              target: 'Por um lado, a cidade tem mais trabalho. Por outro lado, a vida é cara.',
              base: 'Por un lado, la ciudad tiene más trabajo. Por otro lado, la vida es cara.',
            },
            {
              target: 'O interior tem menos trabalho. Em compensação, as casas são mais baratas.',
              base: 'El interior tiene menos trabajo. En cambio, las casas son más baratas.',
            },
          ],
        },
        takeaways: [
          'Presentas los dos lados de un tema: por um lado…, por outro lado…',
          'Con em compensação das un punto a favor después de uno en contra.',
        ],
        exercises: [
          ex.translationChoice(
            'por outro lado',
            'por otro lado',
            ['al otro lado', 'por eso', 'al final'],
            ['pt-por-outro-lado'],
            { id: 'pt.ex.1aidf37najaari' },
          ),
          ex.fillBlank(
            'Por um lado, a cidade tem mais trabalho. Por ___ lado, a vida é cara.',
            'Por un lado, la ciudad tiene más trabajo. Por otro lado, la vida es cara.',
            'outro',
            ['um', 'o'],
            ['pt-por-um-lado', 'pt-por-outro-lado'],
            {
              id: 'pt.ex.r4qfss3rbt9ojl',
              explanation:
                'Después de por um lado, el segundo argumento va con por outro lado (por otro lado). Repetir por um lado no presenta el otro lado, y «por o lado» no existe (sería pelo lado).',
            },
          ),
          ex.listenChoice(
            'Por um lado, o interior é mais tranquilo.',
            [
              'Por outro lado, o interior é mais tranquilo.',
              'Por um lado, o interior é mais barato.',
            ],
            ['pt-por-um-lado'],
            { id: 'pt.ex.va75b5fda58zp6' },
          ),
          ex.translationChoice(
            'em compensação',
            'en cambio',
            ['un pago extra', 'por lo tanto', 'por eso'],
            ['pt-em-compensacao'],
            { id: 'pt.ex.dwn1t66kkk1184' },
          ),
          ex.fillBlank(
            'O interior tem menos trabalho. Em ___, a vida é mais barata.',
            'El interior tiene menos trabajo. En cambio, la vida es más barata.',
            'compensação',
            ['vantagem', 'discussão'],
            ['pt-em-compensacao'],
            {
              id: 'pt.ex.patqqhaw7j1mr5',
              skill: 'vocabulary',
              explanation:
                'Em compensação (en cambio) presenta un punto a favor después de uno en contra. «Em vantagem» y «em discussão» no conectan las dos ideas.',
            },
          ),
          question(
            'pt.ex.paukxzb9inchjr',
            FORUM,
            'Según Renan, ¿qué tiene de bueno la ciudad grande?',
            'Más trabajo, cines y restaurantes',
            ['Casas más baratas', 'Menos tráfico', 'Todo queda cerca'],
            ['pt-por-um-lado', 'pt-a-vantagem'],
            'Renan escribe: «Por um lado, a cidade grande tem mais trabalho, cinemas e restaurantes».',
          ),
          question(
            'pt.ex.jw8t2w4dmxawnc',
            FORUM,
            '¿Qué tiene de bueno el interior, aunque haya menos trabajo?',
            'Las casas son más baratas y todo queda cerca',
            [
              'Hay más cines y restaurantes',
              'Los sueldos son más altos',
              'Hay más cosas para hacer',
            ],
            ['pt-em-compensacao', 'pt-por-outro-lado'],
            'Renan escribe: «No interior tem menos trabalho… Em compensação, as casas são mais baratas e tudo é perto».',
          ),
          ex.orderWords(
            'Eu acho que a cidade tem mais vantagens.',
            'Creo que la ciudad tiene más ventajas.',
            ['pt-a-vantagem'],
            { id: 'pt.ex.c7uyp5ucxwawcn' },
          ),
          ex.translateWrite(
            'Por un lado, la ciudad es cara. Por otro lado, tiene más trabajo.',
            'Por um lado, a cidade é cara. Por outro lado, tem mais trabalho.',
            ['pt-por-um-lado', 'pt-por-outro-lado'],
            {
              id: 'pt.ex.7jx76f8x6ctvna',
              acceptedAnswers: [
                'Por um lado a cidade é cara. Por outro lado tem mais trabalho.',
                'Por um lado, a cidade é cara. Por outro lado, ela tem mais trabalho.',
                'Por um lado, a cidade é cara; por outro lado, tem mais trabalho.',
                'Por um lado, a cidade é cara, mas por outro lado tem mais trabalho.',
              ],
            },
          ),
          ex.shortAnswer(
            'A sua cidade é cara?',
            '¿Tu ciudad es cara? (Responde que sí, que es cara, pero que en cambio tiene mucho trabajo.)',
            'Sim, é cara. Em compensação, tem muito trabalho.',
            [
              'É cara. Em compensação, tem muito trabalho.',
              'Sim, é cara, mas em compensação tem muito trabalho.',
              'É cara, mas em compensação tem muito trabalho.',
              'Sim, ela é cara. Em compensação, tem muito trabalho.',
              'Sim. Em compensação, tem muito trabalho.',
            ],
            ['pt-em-compensacao'],
            { id: 'pt.ex.rg6o43qqffgd8h' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Se eu tivesse…',
        objective:
          'Imaginar situaciones con se eu tivesse, se eu pudesse + el condicional (iria, faria).',
        intro: {
          explanation:
            'Para imaginar algo que no es real, el portugués usa la misma estructura que el español: se + imperfeito do subjuntivo + futuro do pretérito (el condicional). Se eu tivesse dinheiro, iria para o Japão = si tuviera dinero, iría a Japón. Las formas salen del perfeito de eles: tiveram → tivesse, puderam → pudesse. El condicional es infinitivo + -ia: iria, compraria, moraria; fazer acorta la raíz: faria (haría). No lo confundas con se eu tiver (U4), que es «si tengo»: algo posible, no imaginado.',
          examples: [
            {
              target: 'Se eu tivesse um milhão de reais, faria uma festa grande.',
              base: 'Si tuviera un millón de reales, haría una fiesta grande.',
            },
            {
              target: 'Se eu pudesse, iria para a praia hoje.',
              base: 'Si pudiera, iría a la playa hoy.',
            },
          ],
        },
        takeaways: [
          'Imaginas situaciones con se eu tivesse…, se eu pudesse…',
          'Dices qué harías con el condicional: iria, faria, compraria.',
        ],
        exercises: [
          ex.translationChoice(
            'se eu tivesse',
            'si tuviera',
            ['si tengo', 'si tuve', 'cuando tenga'],
            ['pt-se-eu-tivesse'],
            { id: 'pt.ex.quvhqbgce4vljr' },
          ),
          ex.fillBlank(
            'Se eu ___ dinheiro, iria para o Japão.',
            'Si tuviera dinero, iría a Japón.',
            'tivesse',
            ['tiver', 'tenho'],
            ['pt-se-eu-tivesse', 'pt-iria'],
            {
              id: 'pt.ex.9k9s682a3jpw4k',
              explanation:
                'Con iria (iría) la condición es imaginada: se eu tivesse (si tuviera). Tiver es el futuro do subjuntivo («si tengo», algo posible) y pide vou o irei; tenho es el presente.',
            },
          ),
          ex.listenChoice(
            'Se eu pudesse, iria para a praia hoje.',
            ['Se eu puder, vou para a praia hoje.', 'Se eu pudesse, iria para a praia amanhã.'],
            ['pt-se-eu-pudesse', 'pt-iria'],
            { id: 'pt.ex.7yt08uhzcqjqv4' },
          ),
          ex.translationChoice('faria', 'haría', ['hizo', 'hará', 'hacía'], ['pt-faria'], {
            id: 'pt.ex.e2ijrwwnblcn75',
          }),
          ex.fillBlank(
            'Se eu tivesse um milhão de reais, eu ___ uma festa grande.',
            'Si tuviera un millón de reales, haría una fiesta grande.',
            'faria',
            ['farei', 'fiz'],
            ['pt-faria', 'pt-se-eu-tivesse'],
            {
              id: 'pt.ex.7144t8ue5038v6',
              explanation:
                'Después de se eu tivesse va el condicional: faria (haría). Farei es el futuro («haré») y fiz es el pasado («hice»): no combinan con una condición imaginada.',
            },
          ),
          question(
            'pt.ex.9zs80qko5jlhr1',
            PREMIO,
            '¿Qué haría Léo con el millón de reales?',
            'Viajar por todo el mundo',
            ['Comprar una casa para sus padres', 'Hacer una fiesta grande', 'Vivir cerca del mar'],
            ['pt-iria', 'pt-se-eu-tivesse', 'pt-faria'],
            'Bia pregunta «o que você faria?» y Léo responde: «Eu iria viajar pelo mundo!».',
          ),
          question(
            'pt.ex.ua05c6g8k3ebc7',
            PREMIO,
            '¿Dónde viviría Rafa si pudiera elegir?',
            'En Fernando de Noronha, cerca del mar',
            ['En Recife, con sus padres', 'En Japón', 'En una casa en el interior'],
            ['pt-se-eu-pudesse'],
            'Rafa dice: «Se eu pudesse, moraria em Fernando de Noronha, perto do mar».',
          ),
          ex.matchPairs(
            [
              ['se eu tivesse', 'si tuviera'],
              ['se eu pudesse', 'si pudiera'],
              ['iria', 'iría'],
              ['faria', 'haría'],
            ],
            ['pt-se-eu-tivesse', 'pt-se-eu-pudesse', 'pt-iria', 'pt-faria'],
            { id: 'pt.ex.7c7585v038hv2t' },
          ),
          ex.translateWrite(
            'Si pudiera, iría a la playa hoy.',
            'Se eu pudesse, iria para a praia hoje.',
            ['pt-se-eu-pudesse', 'pt-iria'],
            {
              id: 'pt.ex.quh6rd0te1srb0',
              acceptedAnswers: [
                'Se eu pudesse, eu iria para a praia hoje.',
                'Se pudesse, iria para a praia hoje.',
                'Se eu pudesse, iria à praia hoje.',
                'Se eu pudesse, hoje iria para a praia.',
                'Se eu pudesse, iria pra praia hoje.',
                'Se eu pudesse iria para a praia hoje.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você faria com um milhão de reais?',
            '¿Qué harías con un millón de reales? (Responde que comprarías una casa para tus padres.)',
            'Eu compraria uma casa para os meus pais.',
            [
              'Compraria uma casa para os meus pais.',
              'Eu compraria uma casa para meus pais.',
              'Compraria uma casa para meus pais.',
              'Eu compraria uma casa pros meus pais.',
              'Com um milhão de reais, eu compraria uma casa para os meus pais.',
            ],
            ['pt-faria'],
            { id: 'pt.ex.fda0on0346wdk7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Amizade e namoro',
        objective:
          'Hablar de amistad y de pareja: a amizade, a confiança, o respeito, o namoro, brigar.',
        intro: {
          explanation:
            'A amizade (la amistad) y a confiança (la confianza) son femeninas; o respeito (el respeto) es masculino. O namoro es la relación de novios, el noviazgo; namorar es «ser novios» o «salir con alguien» (eles namoram há dois anos), y o namorado / a namorada son el novio y la novia. Brigar es «pelear» o «discutir» (a gente briga muito); para jugar se usa brincar, que no tiene nada que ver.',
          examples: [
            {
              target: 'Numa amizade, a confiança é muito importante.',
              base: 'En una amistad, la confianza es muy importante.',
            },
            {
              target: 'Eu não gosto de brigar com os meus amigos.',
              base: 'No me gusta pelear con mis amigos.',
            },
          ],
        },
        takeaways: [
          'Hablas de lo que importa en una amistad o un noviazgo: confiança, respeito.',
          'Dices que alguien pelea con brigar (a gente briga, eu nunca brigo).',
        ],
        exercises: [
          ex.translationChoice(
            'a amizade',
            'la amistad',
            ['la amiga', 'el amor', 'la confianza'],
            ['pt-a-amizade'],
            { id: 'pt.ex.a0mhyimrvg6xbb' },
          ),
          ex.translationChoice('brigar', 'pelear', ['bromear', 'brillar', 'jugar'], ['pt-brigar'], {
            id: 'pt.ex.ylsppsre0k7ys1',
          }),
          ex.fillBlank(
            'Eu não gosto de ___ com os meus amigos.',
            'No me gusta pelear con mis amigos.',
            'brigar',
            ['brincar', 'ajudar'],
            ['pt-brigar'],
            {
              id: 'pt.ex.p4miw7863773gu',
              explanation:
                'Pelear es brigar. Brincar se parece, pero es «jugar» o «bromear», y ajudar es «ayudar»: ninguno es pelear.',
            },
          ),
          ex.listenChoice(
            'Numa amizade, a confiança é muito importante.',
            [
              'Num namoro, a confiança é muito importante.',
              'Numa amizade, o respeito é muito importante.',
            ],
            ['pt-a-confianca', 'pt-a-amizade', 'pt-o-respeito'],
            { id: 'pt.ex.zlfuen6wbvgh9d' },
          ),
          ex.fillBlank(
            'O meu ___ com o Caio já tem dois anos.',
            'Mi noviazgo con Caio ya tiene dos años.',
            'namoro',
            ['namorado', 'amizade'],
            ['pt-o-namoro'],
            {
              id: 'pt.ex.d8kj89thfpda6m',
              skill: 'vocabulary',
              explanation:
                'La relación es o namoro (el noviazgo). O namorado es la persona («el novio»), y amizade es femenina (a minha amizade), así que no va con o meu.',
            },
          ),
          question(
            'pt.ex.7wknyc4fldyfdw',
            CARTA,
            '¿Cuál es el problema de la lectora?',
            'Pelea mucho con su novio por cosas pequeñas',
            [
              'Su novio quiere mudarse a otra ciudad',
              'No tiene amigos en la ciudad',
              'Su novio no quiere conocer a sus padres',
            ],
            ['pt-brigar', 'pt-o-namoro', 'pt-a-confianca'],
            'La lectora escribe: «Mas agora a gente briga muito, por coisas pequenas».',
          ),
          question(
            'pt.ex.4d301torhvfw9r',
            CARTA,
            '¿Qué le aconseja Dona Lúcia?',
            'Hablar con él con calma',
            ['Terminar el noviazgo', 'Salir más con sus amigas', 'Dejar de ver a los amigos de él'],
            ['pt-o-respeito', 'pt-a-amizade'],
            'Dona Lúcia responde: «No seu lugar, eu conversaria com ele com calma».',
          ),
          ex.matchPairs(
            [
              ['a confiança', 'la confianza'],
              ['o respeito', 'el respeto'],
              ['o namoro', 'el noviazgo'],
              ['brigar', 'pelear'],
            ],
            ['pt-a-confianca', 'pt-o-respeito', 'pt-o-namoro', 'pt-brigar'],
            { id: 'pt.ex.o5jmep8jildgbh' },
          ),
          ex.translateWrite(
            'En una amistad, el respeto es muy importante.',
            'Numa amizade, o respeito é muito importante.',
            ['pt-a-amizade', 'pt-o-respeito'],
            {
              id: 'pt.ex.ig236iqncw0ged',
              acceptedAnswers: [
                'Numa amizade o respeito é muito importante.',
                'Em uma amizade, o respeito é muito importante.',
                'Em uma amizade o respeito é muito importante.',
                'O respeito é muito importante numa amizade.',
                'O respeito é muito importante em uma amizade.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você briga muito com os seus amigos?',
            '¿Peleas mucho con tus amigos? (Responde que no, que nunca peleas con tus amigos.)',
            'Não, eu nunca brigo com os meus amigos.',
            [
              'Não, nunca brigo com os meus amigos.',
              'Não, eu nunca brigo com meus amigos.',
              'Não, nunca brigo com meus amigos.',
              'Eu nunca brigo com os meus amigos.',
              'Nunca brigo com os meus amigos.',
              'Não, eu nunca brigo com eles.',
            ],
            ['pt-brigar'],
            { id: 'pt.ex.7j7bufy28gowb7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Se eu fosse você…',
        objective:
          'Dar consejos e imaginar con se fosse / se eu fosse você, y opinar con todo lo de la unidad.',
        intro: {
          explanation:
            'Se fosse es «si fuera»: sale de foram (ser e ir). Se eu fosse você es la forma más común de dar un consejo, igual que «si yo fuera tú»: se eu fosse você, conversaria com ele. También sirve para cosas: se fosse perto, eu iria a pé (si fuera cerca, iría a pie). No lo confundas con se for (futuro do subjuntivo, U6): se for perto, vou a pé = si es cerca, voy a pie.',
          examples: [
            {
              target: 'Se eu fosse você, conversaria com ele.',
              base: 'Si yo fuera tú, hablaría con él.',
            },
            { target: 'Se fosse perto, eu iria a pé.', base: 'Si fuera cerca, iría a pie.' },
          ],
        },
        takeaways: [
          'Das consejos con se eu fosse você + condicional.',
          'Opinas con argumentos y, si hace falta, imaginas otra situación.',
        ],
        exercises: [
          ex.translationChoice(
            'se fosse',
            'si fuera',
            ['si fue', 'si es', 'cuando sea'],
            ['pt-se-fosse'],
            { id: 'pt.ex.dsvofz676wrjwy' },
          ),
          ex.fillBlank(
            'Se eu ___ você, eu conversaria com ele.',
            'Si yo fuera tú, hablaría con él.',
            'fosse',
            ['for', 'fui'],
            ['pt-se-fosse'],
            {
              id: 'pt.ex.vh8k5mxhkv2l6g',
              explanation:
                'Con conversaria (hablaría) la condición es imaginada: se eu fosse você (si yo fuera tú). For es el futuro do subjuntivo («si soy», algo posible) y fui es el pasado («fui»).',
            },
          ),
          ex.listenChoice(
            'Se fosse perto, eu trabalharia no escritório.',
            ['Se for perto, eu trabalho no escritório.', 'Se fosse perto, eu iria ao escritório.'],
            ['pt-se-fosse', 'pt-iria'],
            { id: 'pt.ex.bqpboojvu7m8w6' },
          ),
          question(
            'pt.ex.qe6hhc3g4jwv7c',
            DEBATE,
            '¿Qué propone Diego al final?',
            'Trabajar algunos días en casa y otros en la oficina',
            [
              'Trabajar siempre desde casa',
              'Trabajar siempre en la oficina',
              'Trabajar menos horas',
            ],
            ['pt-por-um-lado', 'pt-a-discussao'],
            'Diego dice: «Eu acho que o melhor é ter os dois: alguns dias em casa e outros no escritório».',
          ),
          question(
            'pt.ex.otuken28gui0t4',
            FORUM,
            'Según Renan, ¿para qué es mejor el interior?',
            'Para tener hijos',
            ['Para trabajar', 'Para ir al cine', 'Para ahorrar en el auto'],
            ['pt-a-vantagem', 'pt-por-outro-lado'],
            'Renan escribe: «Na minha opinião, o interior é melhor para ter filhos».',
          ),
          question(
            'pt.ex.f7zqgyekzl5mal',
            PREMIO,
            '¿Qué haría Bia con el dinero?',
            'Comprar una casa para sus padres',
            ['Viajar a Japón', 'Hacer una fiesta grande', 'Vivir en Fernando de Noronha'],
            ['pt-se-eu-tivesse', 'pt-faria'],
            'Bia dice: «Eu compraria uma casa para os meus pais».',
          ),
          ex.fillBlank(
            'Eu ___ ao cinema hoje, mas estou muito cansado.',
            'Iría al cine hoy, pero estoy muy cansado.',
            'iria',
            ['fui', 'vai'],
            ['pt-iria'],
            {
              id: 'pt.ex.zki4c13suur8s8',
              explanation:
                'Algo que harías pero no vas a hacer va en condicional: iria (iría). Fui es el pasado («fui») y vai es la forma de você o ele, no la de eu.',
            },
          ),
          ex.orderWords(
            'Eu iria a pé se fosse perto.',
            'Iría a pie si fuera cerca.',
            ['pt-iria', 'pt-se-fosse'],
            { id: 'pt.ex.q6k25oru2vg5c5' },
          ),
          ex.translateWrite(
            'Si yo fuera tú, no pelearía con él.',
            'Se eu fosse você, não brigaria com ele.',
            ['pt-se-fosse', 'pt-brigar'],
            {
              id: 'pt.ex.friz9ffaqg0yqh',
              acceptedAnswers: [
                'Se eu fosse você, eu não brigaria com ele.',
                'Se eu fosse você não brigaria com ele.',
                'Se fosse você, não brigaria com ele.',
                'No seu lugar, eu não brigaria com ele.',
                'No seu lugar, não brigaria com ele.',
              ],
            },
          ),
          ex.shortAnswer(
            'Se a passagem fosse barata, você iria ao Rio?',
            'Si el pasaje fuera barato, ¿irías a Río? (Responde que sí: si fuera barato, irías.)',
            'Sim, se fosse barata, eu iria.',
            [
              'Sim, eu iria!',
              'Sim, iria!',
              'Sim, eu iria.',
              'Iria, sim!',
              'Se fosse barata, eu iria.',
              'Sim, se fosse barata, iria.',
              'Sim, se fosse barata, eu iria ao Rio.',
            ],
            ['pt-se-fosse', 'pt-iria'],
            { id: 'pt.ex.800medoyj2ffjn' },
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

const base = { language: 'pt', allowInvented: true as const, maxChars: 1500 };

/** Imperfeito do subjuntivo frecuente. */
const IMPERFEITOS =
  'tivesse|tivéssemos|pudesse|pudéssemos|fosse|fôssemos|fizesse|quisesse|morasse|ganhasse|trabalhasse';

/** Futuro do pretérito (condicional) frecuente. */
const CONDICIONAIS =
  'iria|iríamos|faria|faríamos|seria|seríamos|teria|poderia|compraria|moraria|trabalharia|viajaria|conversaria|ficaria|gostaria|preferiria|escolheria|brigaria|ajudaria|mudaria';

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U11_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.opiniao',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u11-l05',
    title: 'Tu opinión',
    instructions:
      'Da tu opinión sobre trabajar desde casa (o sobre vivir en la ciudad o en el interior): presenta los dos lados con por um lado / por outro lado o em compensação, di si estás a favor o en contra y cuenta qué harías si pudieras elegir (se eu pudesse…, se eu tivesse… + iria, faria…).',
    prompts: ['O que você acha de trabalhar de casa?', 'O que você faria se pudesse escolher?'],
    requirements: [
      {
        id: 'sides',
        label: 'Presentas dos lados (por um lado, por outro lado, em compensação)',
        kind: 'pattern',
        patterns: [
          ['por', 'um', 'lado'],
          ['por', 'outro', 'lado'],
          ['em', 'compensação'],
        ],
      },
      {
        id: 'hypothesis',
        label:
          'Imaginas una situación con se + imperfeito do subjuntivo (se eu pudesse, se eu tivesse…)',
        kind: 'pattern',
        patterns: [
          ['se', IMPERFEITOS],
          ['se', 'eu|você|ele|ela|nós|vocês|eles|elas', IMPERFEITOS],
          ['se', 'a', 'gente', IMPERFEITOS],
        ],
      },
      {
        id: 'conditional',
        label: 'Dices qué harías con el condicional (iria, faria, trabalharia…)',
        kind: 'pattern',
        patterns: [[CONDICIONAIS]],
      },
      ...common(5),
    ],
    model:
      'Hoje muitas pessoas trabalham de casa. Por um lado, a maior vantagem é não perder tempo no trânsito. Por outro lado, em casa a gente não fala com ninguém e trabalha mais horas. Eu não sou contra, mas acho que o melhor é ter os dois. Se eu pudesse escolher, trabalharia de casa dois dias por semana. Nos outros dias, eu iria ao escritório para ver os meus colegas.',
    checklist: [
      'Presento los dos lados del tema (por um lado…, por outro lado…, em compensação…).',
      'Digo mi opinión con cortesía: eu acho que…, eu sou contra…, eu sou a favor…',
      'Para imaginar, uso se + imperfeito do subjuntivo (se eu pudesse) y el condicional (trabalharia, iria).',
    ],
  },
];
