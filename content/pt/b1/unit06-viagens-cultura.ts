import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U6 «Viajes y cultura» (docs/PT_B1.md §3): el subjuntivo para recomendar (recomendo que,
 * sugiro que, é melhor que + presente do subjuntivo), el futuro do subjuntivo después de se / quando
 * con valor futuro (se você for, se puder, quando você chegar), que no existe vivo en español (allí va
 * presente: si vas, cuando llegues), y el imperativo con você (prove, leve, não deixe), que tiene la
 * forma del subjuntivo.
 * Falsos amigos: a feira (mercado al aire libre; y segunda-feira), cumprimentar (saludar, no
 * «cumplimentar»), educado (cortés, no «instruido»), o passeio (excursión además de paseo), se você
 * for (futuro do subjuntivo de ir y de ser, no un pasado).
 * Variante: Brasil, você y a gente, o senhor / a senhora en el aeropuerto.
 * Escenarios: Salvador (guía), Manaus (aeropuerto), Belém y Porto Alegre (costumbres: açaí con
 * pescado, chimarrão, el Ver-o-Peso), una publicación sobre buenos modales en Brasil.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GUIA = reading(
  'pt.stim.b1-u6-guia',
  'description',
  'Una guía de Salvador para visitantes.',
  [
    'Salvador é um dos destinos mais bonitos do Brasil.',
    'Se você for ao Pelourinho, recomendo que vá de manhã, quando tem menos gente.',
    'Prove o acarajé: é uma tradição da cidade.',
    'Para a hospedagem, é melhor que você faça a reserva cedo, porque em fevereiro tem Carnaval e tudo fica caro.',
    'E, se puder, faça um passeio de barco no fim da tarde.',
  ],
  { title: 'Dicas de Salvador' },
);

const AEROPORTO = dialogue(
  'pt.stim.b1-u6-aeroporto',
  'En el mostrador de una aerolínea en el aeropuerto de Manaus. La empleada trata de «o senhor» a Diego.',
  [
    ['Atendente', 'Boa tarde. Infelizmente o voo para Belém está com um atraso de três horas.'],
    ['Diego', 'Três horas? Mas eu tenho uma reserva num hotel em Belém hoje à noite!'],
    [
      'Atendente',
      'Eu entendo, senhor. Sugiro que o senhor ligue para o hotel e avise que vai chegar tarde.',
    ],
    ['Diego', 'E se o voo for cancelado?'],
    ['Atendente', 'Se for cancelado, a companhia paga a hospedagem aqui em Manaus.'],
    ['Diego', 'Tá bom. Tem um café aqui perto?'],
    ['Atendente', 'Tem, sim, ali à esquerda. Mas é melhor que o senhor fique perto do portão 5.'],
    ['Diego', 'Obrigado pela ajuda!'],
  ],
  PT_B1_RATE,
);

const COSTUMES = dialogue(
  'pt.stim.b1-u6-costumes',
  'Nayara, de Belém, y Gustavo, de Porto Alegre, comparan costumbres de sus ciudades.',
  [
    ['Gustavo', 'Nayara, me fala uma tradição de Belém.'],
    ['Nayara', 'O açaí! Mas lá a gente come açaí com peixe, no almoço.'],
    [
      'Gustavo',
      'Com peixe? Sério? Em Porto Alegre a tradição é o chimarrão: a gente toma todo dia.',
    ],
    ['Nayara', 'Até no calor?'],
    ['Gustavo', 'Até no calor! E se eu for a Belém, qual passeio é melhor?'],
    ['Nayara', 'Recomendo que você vá ao Ver-o-Peso, a feira mais antiga da cidade.'],
    ['Gustavo', 'Lá dá para pechinchar?'],
    ['Nayara', 'Dá, sim! E tem muito artesanato bonito.'],
  ],
  PT_B1_RATE,
);

const POST = reading(
  'pt.stim.b1-u6-post',
  'post',
  'Una publicación en una red social con consejos para extranjeros que visitan Brasil.',
  [
    '1. Não deixe de cumprimentar todo mundo quando chegar a um lugar.',
    '2. Numa festa na casa de alguém, não chegue na hora: é melhor chegar um pouco depois.',
    '3. Não pechinche em loja de shopping: pechinchar é para a feira.',
    '4. Não fale alto no ônibus nem no metrô: é grosseiro.',
    '5. E nunca recuse um cafezinho: para o brasileiro, é uma tradição.',
  ],
  { title: 'Cinco coisas que você não deve fazer no Brasil', from: 'Nayara' },
);

export const PT_B1_U06: PtUnitDef = {
  names: [
    'Nayara',
    'Gustavo',
    'Manaus',
    'Belém',
    'Ver-o-Peso',
    'Florianópolis',
    'Paraty',
    'Rio',
    'Bahia',
  ],
  support: [
    // Presente do subjuntivo e imperativo (formas nuevas)
    'visite',
    'prove',
    'saia',
    'deixe',
    'recuse',
    'avise',
    // Futuro do subjuntivo
    // Otras formas
    'entendo',
    'paga',
    'cancelado',
    'deve',
    // Léxico
    'infelizmente',
    'barco',
    'açaí',
    'chimarrão',
    'sério',
    'antiga',
    'shopping',
  ],
  unit: {
    position: 6,
    title: 'Viajes y cultura',
    titleEn: 'Viagens e cultura',
    description:
      'Recomienda lugares y costumbres con recomendo que, sugiro que y é melhor que + subjuntivo, da consejos con se você for / se puder + imperativo, resuelve un retraso en el aeropuerto y aprende qué es cortés y qué es grosero en Brasil.',
    emoji: '🧳',
    objective:
      'Puedes recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación en el aeropuerto y comportarte con cortesía en otra cultura.',
    grammar: {
      title: 'Recomendo que + subjuntivo · se / quando + futuro do subjuntivo · imperativo',
      explanation:
        'Para recomendar se usa el presente do subjuntivo, como en español: recomendo que você visite (te recomiendo que visites), sugiro que você leve, é melhor que a gente saia cedo. El imperativo con você tiene la misma forma: prove o acarajé, leve uma garrafa de água, não deixe de ir. La gran diferencia con el español es el futuro do subjuntivo, que se usa después de se y quando cuando hablan del futuro: se você for a Salvador (si vas a Salvador), se puder (si puedes), quando você chegar (cuando llegues). En español va presente de indicativo después de «si» y presente de subjuntivo después de «cuando»; en portugués, las dos llevan futuro do subjuntivo. En los verbos regulares es igual al infinitivo (quando você chegar, se você visitar); en los irregulares sale del perfeito de eles sin -am: foram → for, puderam → puder, tiveram → tiver, quiseram → quiser, fizeram → fizer. Ojo: for es a la vez de ir y de ser (se você for a Belém = si vas; se for cancelado = si lo cancelan).',
      examples: [
        {
          target: 'Recomendo que você visite o Pelourinho.',
          base: 'Te recomiendo que visites el Pelourinho.',
        },
        {
          target: 'Se você for a Salvador, prove o acarajé.',
          base: 'Si vas a Salvador, prueba el acarajé.',
        },
        {
          target: 'Quando você chegar ao hotel, me mande uma mensagem.',
          base: 'Cuando llegues al hotel, mándame un mensaje.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U6), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) la regla del futuro do subjuntivo «perfeito de eles sin -am» (simplificación) y su contraste con el español; (2) el imperativo con você en la forma del subjuntivo (prove, leve, não deixe) frente al imperativo coloquial del habla (prova, leva, liga): ¿mencionarlo?; (3) «é melhor que» como palabra: también es comparativo («é melhor que o outro»); se enseña sólo con subjuntivo; (4) «educado» presentado como falso amigo parcial (en español también es «de buenos modales»; el distractor «instruido» busca el sentido de «con estudios»); (5) «cumprimentar» también puede ser «felicitar»: se evitó ese distractor; (6) «Ao chegar, cumprimente todo mundo» y «Não deixe de cumprimentar»; (7) «açaí com peixe no almoço» en Belém y «chimarrão até no calor» en Porto Alegre: confirmar que no resulte estereotipado; (8) «Ver-o-Peso, a feira mais antiga da cidade»; (9) «não chegue na hora: é melhor chegar um pouco depois» como costumbre de fiestas: ¿es justo?; (10) «a companhia paga a hospedagem» (¿«a companhia aérea»?); (11) «Lá dá para pechinchar?»; (12) «a feira» traducida «el mercado (al aire libre)», con «la feria» aceptada (Chile, Argentina).',
    },
    words: [
      w(
        'pt-recomendo-que',
        'recomendo que',
        'te recomiendo que',
        'Recomendo que você visite o Pelourinho.',
        'Te recomiendo que visites el Pelourinho.',
        ['b1', 'subjunctive', 'travel'],
        { acceptedTranslations: ['recomiendo que'] },
      ),
      w(
        'pt-sugiro-que',
        'sugiro que',
        'sugiero que',
        'Sugiro que você leve uma mala pequena.',
        'Te sugiero que lleves una maleta pequeña.',
        ['b1', 'subjunctive', 'travel'],
        { acceptedTranslations: ['te sugiero que'] },
      ),
      w(
        'pt-e-melhor-que',
        'é melhor que',
        'es mejor que',
        'É melhor que você chegue cedo ao aeroporto.',
        'Es mejor que llegues temprano al aeropuerto.',
        ['b1', 'subjunctive', 'travel'],
      ),
      w(
        'pt-a-tradicao',
        'a tradição',
        'la tradición',
        'O acarajé é uma tradição da Bahia.',
        'El acarajé es una tradición de Bahía.',
        ['b1', 'culture'],
        { acceptedTexts: ['tradição'] },
      ),
      w(
        'pt-o-destino',
        'o destino',
        'el destino',
        'Florianópolis é um destino ótimo para o verão.',
        'Florianópolis es un destino excelente para el verano.',
        ['b1', 'travel'],
        { acceptedTexts: ['destino'], emoji: '📍' },
      ),
      w(
        'pt-a-hospedagem',
        'a hospedagem',
        'el alojamiento',
        'A hospedagem em Paraty é cara em janeiro.',
        'El alojamiento en Paraty es caro en enero.',
        ['b1', 'travel'],
        { acceptedTexts: ['hospedagem'], acceptedTranslations: ['el hospedaje'] },
      ),
      w(
        'pt-o-passeio',
        'o passeio',
        'el paseo, la excursión',
        'O passeio de barco é no fim da tarde.',
        'La excursión en barco es al final de la tarde.',
        ['b1', 'travel', 'false-friend'],
        { acceptedTranslations: ['el paseo', 'la excursión'] },
      ),
      w(
        'pt-o-atraso',
        'o atraso',
        'el retraso',
        'O voo teve um atraso de duas horas.',
        'El vuelo tuvo un retraso de dos horas.',
        ['b1', 'travel'],
        { acceptedTranslations: ['la demora'] },
      ),
      w(
        'pt-a-reserva',
        'a reserva',
        'la reserva',
        'Eu fiz a reserva do hotel pelo aplicativo.',
        'Hice la reserva del hotel por la aplicación.',
        ['b1', 'travel'],
        { acceptedTranslations: ['la reservación'] },
      ),
      w(
        'pt-a-feira',
        'a feira',
        'el mercado (al aire libre)',
        'Aos domingos tem feira na praça.',
        'Los domingos hay mercado en la plaza.',
        ['b1', 'culture', 'false-friend'],
        { acceptedTranslations: ['el mercado', 'la feria'], emoji: '🧺' },
      ),
      w(
        'pt-o-artesanato',
        'o artesanato',
        'las artesanías',
        'Eu comprei artesanato na feira de Belém.',
        'Compré artesanías en el mercado de Belém.',
        ['b1', 'culture'],
        { acceptedTexts: ['artesanato'], acceptedTranslations: ['la artesanía'] },
      ),
      w(
        'pt-pechinchar',
        'pechinchar',
        'regatear',
        'Na feira, você pode pechinchar um pouco.',
        'En el mercado puedes regatear un poco.',
        ['b1', 'culture'],
        { acceptedTexts: ['pechinche'] },
      ),
      w(
        'pt-educado',
        'educado',
        'cortés, amable',
        'O atendente foi muito educado.',
        'El empleado fue muy amable.',
        ['b1', 'culture', 'false-friend'],
        { acceptedTexts: ['educada'], acceptedTranslations: ['cortés', 'amable', 'bien educado'] },
      ),
      w(
        'pt-grosseiro',
        'grosseiro',
        'grosero',
        'Falar alto no ônibus é grosseiro.',
        'Hablar alto en el autobús es grosero.',
        ['b1', 'culture'],
        { acceptedTexts: ['grosseira'], acceptedTranslations: ['maleducado'] },
      ),
      w(
        'pt-cumprimentar',
        'cumprimentar',
        'saludar',
        'Ao chegar, cumprimente todo mundo com um sorriso.',
        'Al llegar, saluda a todos con una sonrisa.',
        ['b1', 'culture', 'false-friend'],
        { acceptedTexts: ['cumprimente'] },
      ),
      w(
        'pt-se-voce-for',
        'se você for',
        'si vas',
        'Se você for a Salvador, prove o acarajé.',
        'Si vas a Salvador, prueba el acarajé.',
        ['b1', 'subjunctive', 'conditions'],
        { acceptedTexts: ['se for', 'se eu for'], acceptedTranslations: ['si eres', 'si va'] },
      ),
      w(
        'pt-se-puder',
        'se puder',
        'si puedes',
        'Se puder, leve uma garrafa de água.',
        'Si puedes, lleva una botella de agua.',
        ['b1', 'subjunctive', 'conditions'],
        { acceptedTexts: ['se você puder'], acceptedTranslations: ['si puede'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Recomendo que…',
        objective:
          'Recomendar lugares y actividades a un visitante con recomendo que, sugiro que y é melhor que + subjuntivo.',
        intro: {
          explanation:
            'Para recomendar, igual que en español, va que + subjuntivo: recomendo que você visite o Pelourinho (te recomiendo que visites el Pelourinho), sugiro que você leve uma mala pequena. Ojo: en portugués no hace falta el «te»: recomendo que você… ya dice a quién. É melhor que también lleva subjuntivo: é melhor que a gente saia cedo. Repaso del subjuntivo: visito → visite, levo → leve, saio → saia, vou → vá. O destino es el lugar al que viajas, y o passeio puede ser un paseo corto o una excursión organizada (o passeio de barco).',
          examples: [
            {
              target: 'Recomendo que você visite o Pelourinho.',
              base: 'Te recomiendo que visites el Pelourinho.',
            },
            {
              target: 'É melhor que a gente saia cedo.',
              base: 'Es mejor que salgamos temprano.',
            },
          ],
        },
        takeaways: [
          'Recomiendas con recomendo que, sugiro que y é melhor que + subjuntivo.',
          'Hablas de destinos y passeios para un visitante.',
        ],
        exercises: [
          ex.translationChoice(
            'recomendo que',
            'te recomiendo que',
            ['te prometo que', 'creo que', 'sé que'],
            ['pt-recomendo-que'],
            { id: 'pt.ex.gq06asc9mh4ac2' },
          ),
          ex.fillBlank(
            'Recomendo que você ___ o Pelourinho.',
            'Te recomiendo que visites el Pelourinho.',
            'visite',
            ['visito', 'visitar', 'visitei'],
            ['pt-recomendo-que'],
            {
              id: 'pt.ex.4bpwfgcfai3yw3',
              explanation:
                'Después de recomendo que con otro sujeto va el subjuntivo: visito → visite (como «visites»). Visito es el presente de eu, visitei es pasado y visitar es el infinitivo.',
            },
          ),
          ex.listenChoice(
            'Sugiro que você leve uma mala pequena.',
            ['Sugiro que você leve uma mala grande.', 'Eu levo uma mala pequena.'],
            ['pt-sugiro-que'],
            { id: 'pt.ex.hrucuhacu2g2zg' },
          ),
          ex.translationChoice(
            'é melhor que',
            'es mejor que',
            ['es peor que', 'es igual que', 'es posible que'],
            ['pt-e-melhor-que'],
            { id: 'pt.ex.kqt7q0mcsldgoc' },
          ),
          ex.fillBlank(
            'É melhor que a gente ___ cedo para o aeroporto.',
            'Es mejor que salgamos temprano hacia el aeropuerto.',
            'saia',
            ['sai', 'sair', 'saiu'],
            ['pt-e-melhor-que'],
            {
              id: 'pt.ex.wj9gkpeewu6fw7',
              explanation:
                'É melhor que + subjuntivo. De saio sale saia, y con a gente se usa la forma de ele: que a gente saia (que salgamos). Sai es el presente normal y saiu es el pasado.',
            },
          ),
          ex.translationChoice(
            'o passeio',
            'el paseo, la excursión',
            ['el pasaporte', 'el pasaje', 'el pasillo'],
            ['pt-o-passeio'],
            { id: 'pt.ex.ysnf2tzrs3w94i' },
          ),
          ex.matchPairs(
            [
              ['recomendo que', 'te recomiendo que'],
              ['sugiro que', 'sugiero que'],
              ['o destino', 'el destino'],
              ['o passeio', 'el paseo, la excursión'],
            ],
            ['pt-recomendo-que', 'pt-sugiro-que', 'pt-o-destino', 'pt-o-passeio'],
            { id: 'pt.ex.7ryunadlxu20hs' },
          ),
          ex.fillBlank(
            'Florianópolis é um ___ ótimo para o verão.',
            'Florianópolis es un destino excelente para el verano.',
            'destino',
            ['almoço', 'cardápio', 'barulho'],
            ['pt-o-destino'],
            {
              id: 'pt.ex.rlp90750gaeo6p',
              skill: 'vocabulary',
              explanation:
                'O destino es el lugar al que viajas, igual que en español. Almoço, cardápio y barulho (almuerzo, menú y ruido) no son lugares.',
            },
          ),
          ex.translateWrite(
            'Te recomiendo que pruebes el acarajé.',
            'Recomendo que você prove o acarajé.',
            ['pt-recomendo-que'],
            {
              id: 'pt.ex.6f36l0dvinxdh2',
              acceptedAnswers: [
                'Recomendo que prove o acarajé.',
                'Eu recomendo que você prove o acarajé.',
                'Recomendo que você prove o acarajé',
              ],
            },
          ),
          ex.shortAnswer(
            'Vou visitar Salvador. Alguma dica?',
            'Recomiéndale que visite el Pelourinho (empieza con «Recomendo que você»).',
            'Recomendo que você visite o Pelourinho.',
            [
              'Recomendo que você visite o Pelourinho',
              'Recomendo que visite o Pelourinho.',
              'Eu recomendo que você visite o Pelourinho.',
              'Recomendo que você vá ao Pelourinho.',
            ],
            ['pt-recomendo-que'],
            { id: 'pt.ex.qr7vcufdz7smms' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Se você for…',
        objective:
          'Dar consejos de viaje con se você for, se puder y quando você chegar + imperativo.',
        intro: {
          explanation:
            'Para hablar de una condición o un momento futuros, el portugués usa el futuro do subjuntivo después de se y quando: se você for a Salvador (si vas), se puder (si puedes), se você tiver tempo (si tienes tiempo), quando você chegar (cuando llegues). El español usa presente: no digas «se você vai» ni «se você pode» en este caso. Lo que sigue suele ser un imperativo con la forma del subjuntivo: prove, leve, faça. En los verbos regulares el futuro do subjuntivo es igual al infinitivo (quando você chegar); los irregulares hay que aprenderlos: for, puder, tiver, quiser, fizer.',
          examples: [
            {
              target: 'Se você for a Salvador, prove o acarajé.',
              base: 'Si vas a Salvador, prueba el acarajé.',
            },
            {
              target: 'Se puder, leve uma garrafa de água.',
              base: 'Si puedes, lleva una botella de agua.',
            },
          ],
        },
        takeaways: [
          'Usas el futuro do subjuntivo después de se y quando: se você for, se puder, quando você chegar.',
          'Das consejos de viaje con imperativo: prove, leve, faça.',
        ],
        exercises: [
          ex.translationChoice(
            'se você for',
            'si vas',
            ['si fuiste', 'si vienes', 'cuando fuiste'],
            ['pt-se-voce-for'],
            { id: 'pt.ex.sfjar21wasify9' },
          ),
          ex.fillBlank(
            'Se você ___ a Salvador, prove o acarajé.',
            'Si vas a Salvador, prueba el acarajé.',
            'for',
            ['foi', 'ir', 'vá'],
            ['pt-se-voce-for', 'pt-a-tradicao'],
            {
              id: 'pt.ex.ergdsz37c329jc',
              explanation:
                'Después de se con valor futuro va el futuro do subjuntivo: ir → for (de foram sin -am). Foi es pasado (si fuiste); «se você ir» es un error frecuente, y vá es presente do subjuntivo, que no va después de se.',
            },
          ),
          ex.listenChoice(
            'Se puder, leve uma garrafa de água.',
            ['Se quiser, leve uma garrafa de água.', 'Se der, leve uma garrafa de água.'],
            ['pt-se-puder'],
            { id: 'pt.ex.tfyj3qmw5cdf75' },
          ),
          ex.fillBlank(
            'Eu fiz a ___ do hotel pelo aplicativo.',
            'Hice la reserva del hotel por la aplicación.',
            'reserva',
            ['tradição', 'mala', 'hospedagem'],
            ['pt-a-reserva', 'pt-a-hospedagem'],
            {
              id: 'pt.ex.mdrlh02cce2zk6',
              skill: 'vocabulary',
              explanation:
                'A reserva es igual que en español: fazer a reserva (hacer la reserva). A hospedagem es el alojamiento mismo (el hotel, la pousada), no la reserva.',
            },
          ),
          ex.fillBlank(
            'Se você ___ tempo, faça um passeio de barco.',
            'Si tienes tiempo, haz una excursión en barco.',
            'tiver',
            ['teve', 'ter', 'tenha'],
            ['pt-o-passeio'],
            {
              id: 'pt.ex.kbswxclfgxtkfx',
              explanation:
                'Ter es irregular: tiveram → tiver (futuro do subjuntivo). Teve es pasado; «se você ter» es un error frecuente, y tenha es presente do subjuntivo, que no va después de se.',
            },
          ),
          question(
            'pt.ex.qj34e1o0nht61q',
            GUIA,
            '¿Cuándo es mejor ir al Pelourinho, según la guía?',
            'Por la mañana, porque hay menos gente',
            ['Por la noche, porque hay música', 'En Carnaval', 'Al final de la tarde'],
            ['pt-se-voce-for', 'pt-recomendo-que'],
            'La guía dice «Se você for ao Pelourinho, recomendo que vá de manhã, quando tem menos gente».',
          ),
          question(
            'pt.ex.9uflibfj0olyyx',
            GUIA,
            '¿Qué dice la guía del acarajé?',
            'Que es una tradición de la ciudad',
            ['Que es caro', 'Que es mejor no probarlo', 'Que solo se come en Carnaval'],
            ['pt-a-tradicao'],
            'La guía dice «Prove o acarajé: é uma tradição da cidade». Prove es imperativo con você.',
          ),
          question(
            'pt.ex.s19r5cjgdi2kqs',
            GUIA,
            '¿Por qué es mejor hacer temprano la reserva del alojamiento?',
            'Porque en febrero es Carnaval y todo se pone caro',
            [
              'Porque los hoteles cierran en febrero',
              'Porque en el Pelourinho hay pocos hoteles',
              'Porque el paseo en barco está incluido',
            ],
            ['pt-a-hospedagem', 'pt-a-reserva', 'pt-e-melhor-que'],
            'La guía dice «é melhor que você faça a reserva cedo, porque em fevereiro tem Carnaval e tudo fica caro».',
          ),
          ex.translateWrite(
            'Si vas a Salvador, prueba el acarajé.',
            'Se você for a Salvador, prove o acarajé.',
            ['pt-se-voce-for'],
            {
              id: 'pt.ex.we7qe546hb4f7p',
              acceptedAnswers: [
                'Se for a Salvador, prove o acarajé.',
                'Se você for para Salvador, prove o acarajé.',
                'Se for para Salvador, prove o acarajé.',
                'Se você for a Salvador, prove o acarajé',
              ],
            },
          ),
          ex.shortAnswer(
            'Vou para o Rio amanhã. O que eu levo?',
            'Tu amigo viaja a Río. Dile que, si puede, lleve una maleta pequeña (empieza con «Se puder»).',
            'Se puder, leve uma mala pequena.',
            [
              'Se puder, leve uma mala pequena',
              'Se você puder, leve uma mala pequena.',
              'Se puder leve uma mala pequena.',
            ],
            ['pt-se-puder'],
            { id: 'pt.ex.loqcgai05j25cg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'No aeroporto',
        objective:
          'Resolver un retraso o una cancelación en el aeropuerto y hablar de reservas y alojamiento.',
        intro: {
          explanation:
            'O atraso es el retraso (y atrasado, retrasado): o voo está com atraso. Si cancelan el vuelo: o voo foi cancelado. En el mostrador te van a tratar de o senhor / a senhora, y los consejos llegan con sugiro que o é melhor que + subjuntivo: sugiro que o senhor ligue para o hotel. Ligar para alguien es llamar a alguien (con para). A hospedagem es el alojamiento: el hotel, la pousada o el apartamento donde duermes.',
          examples: [
            {
              target: 'O voo para Belém está com um atraso de três horas.',
              base: 'El vuelo a Belém tiene un retraso de tres horas.',
            },
            {
              target: 'Sugiro que o senhor ligue para o hotel.',
              base: 'Le sugiero que llame al hotel.',
            },
          ],
        },
        takeaways: [
          'Entiendes avisos de retraso y cancelación en el aeropuerto.',
          'Das y entiendes consejos con sugiro que y é melhor que + subjuntivo.',
        ],
        exercises: [
          ex.translationChoice(
            'o atraso',
            'el retraso',
            ['el regreso', 'el atajo', 'la salida'],
            ['pt-o-atraso'],
            { id: 'pt.ex.t0aumuyyk7k7kt' },
          ),
          ex.fillBlank(
            'O voo teve um ___ de duas horas.',
            'El vuelo tuvo un retraso de dos horas.',
            'atraso',
            ['passeio', 'destino', 'cardápio'],
            ['pt-o-atraso'],
            {
              id: 'pt.ex.k08hmqclhy4bgn',
              skill: 'vocabulary',
              explanation:
                'O atraso es el retraso: um atraso de duas horas. O passeio es la excursión y o destino es el lugar al que vas.',
            },
          ),
          ex.listenChoice(
            'O voo para Belém está com atraso.',
            ['O voo para Belém está no horário.', 'O voo para Manaus está com atraso.'],
            ['pt-o-atraso'],
            { id: 'pt.ex.at6lprrek094g2' },
          ),
          ex.translationChoice(
            'a hospedagem',
            'el alojamiento',
            ['el hospital', 'la recepción', 'el viaje'],
            ['pt-a-hospedagem'],
            { id: 'pt.ex.pphcpbftfjmpsu' },
          ),
          ex.fillBlank(
            'Sugiro que o senhor ___ para o hotel.',
            'Le sugiero que llame al hotel.',
            'ligue',
            ['liga', 'ligar', 'ligou'],
            ['pt-sugiro-que'],
            {
              id: 'pt.ex.xqvp2mxpkrq2yr',
              explanation:
                'Sugiro que + subjuntivo: ligo → ligue (la g pasa a gu, como en «llegue»). Liga es el presente normal y ligou es el pasado.',
            },
          ),
          question(
            'pt.ex.1c5rbyqcwjd1fz',
            AEROPORTO,
            '¿Qué problema tiene el vuelo de Diego?',
            'Tiene un retraso de tres horas',
            ['Lo cancelaron', 'Sale tres horas antes', 'No hay más lugares'],
            ['pt-o-atraso'],
            'La empleada dice «o voo para Belém está com um atraso de três horas».',
          ),
          question(
            'pt.ex.5d8mvyx5hp5p7c',
            AEROPORTO,
            '¿Qué le sugiere la empleada a Diego?',
            'Que llame al hotel y avise que va a llegar tarde',
            [
              'Que cancele la reserva',
              'Que tome otro vuelo a Manaus',
              'Que busque un hotel en Manaus',
            ],
            ['pt-sugiro-que', 'pt-a-reserva'],
            'La empleada dice «Sugiro que o senhor ligue para o hotel e avise que vai chegar tarde». Ligue y avise son subjuntivos.',
          ),
          question(
            'pt.ex.e82wgrahv91bz5',
            AEROPORTO,
            '¿Qué pasa si cancelan el vuelo?',
            'La aerolínea paga el alojamiento en Manaus',
            [
              'Diego tiene que pagar otro hotel',
              'La aerolínea paga un taxi a Belém',
              'Diego vuela al día siguiente sin hotel',
            ],
            ['pt-a-hospedagem', 'pt-se-voce-for'],
            'La empleada dice «Se for cancelado, a companhia paga a hospedagem aqui em Manaus». Se for cancelado = si lo cancelan (for de ser).',
          ),
          ex.translateWrite(
            'Es mejor que llegues temprano al aeropuerto.',
            'É melhor que você chegue cedo ao aeroporto.',
            ['pt-e-melhor-que'],
            {
              id: 'pt.ex.m6a58t8uy2lfww',
              acceptedAnswers: [
                'É melhor que chegue cedo ao aeroporto.',
                'É melhor que você chegue cedo no aeroporto.',
                'É melhor que chegue cedo no aeroporto.',
                'É melhor você chegar cedo ao aeroporto.',
                'É melhor você chegar cedo no aeroporto.',
              ],
            },
          ),
          ex.shortAnswer(
            'O meu voo está com atraso. O que eu faço?',
            'Sugiérele a tu amigo que llame al hotel (empieza con «Sugiro que você»).',
            'Sugiro que você ligue para o hotel.',
            [
              'Sugiro que você ligue para o hotel',
              'Sugiro que ligue para o hotel.',
              'Eu sugiro que você ligue para o hotel.',
            ],
            ['pt-sugiro-que', 'pt-o-atraso'],
            { id: 'pt.ex.77p5z82lzdh660' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Na feira',
        objective:
          'Comprar en un mercado, regatear con cortesía y comparar tradiciones de distintas ciudades de Brasil.',
        intro: {
          explanation:
            'A feira es el mercado al aire libre (frutas, comida, artesanato), no una «feria» de exposiciones; por eso los días de la semana son segunda-feira, terça-feira… O artesanato son las artesanías. Pechinchar es regatear: en la feira se puede pechinchar un poco; en una tienda de shopping, no. Para preguntar si algo se puede hacer, en el habla se dice dá para: dá para pechinchar?',
          examples: [
            {
              target: 'Aos domingos tem feira na praça.',
              base: 'Los domingos hay mercado en la plaza.',
            },
            {
              target: 'Na feira, você pode pechinchar um pouco.',
              base: 'En el mercado puedes regatear un poco.',
            },
          ],
        },
        takeaways: [
          'Hablas de la feira, el artesanato y de pechinchar.',
          'Comparas tradiciones de dos ciudades brasileñas.',
        ],
        exercises: [
          ex.translationChoice(
            'a feira',
            'el mercado (al aire libre)',
            ['la fiesta', 'la fábrica', 'el viernes'],
            ['pt-a-feira'],
            { id: 'pt.ex.jwny3m24pdb8zc' },
          ),
          ex.fillBlank(
            'Aos domingos tem ___ na praça.',
            'Los domingos hay mercado en la plaza.',
            'feira',
            ['hospedagem', 'reserva', 'tradição'],
            ['pt-a-feira'],
            {
              id: 'pt.ex.nhnfl3w1za27ni',
              skill: 'vocabulary',
              explanation:
                'A feira es el mercado al aire libre, que en muchas ciudades se arma un día fijo en una plaza o una calle. Hospedagem, reserva y tradição no se «arman» en la plaza.',
            },
          ),
          ex.listenChoice(
            'Na feira, você pode pechinchar.',
            ['Na feira, você não pode pechinchar.', 'Na loja, você pode pechinchar.'],
            ['pt-pechinchar'],
            { id: 'pt.ex.irgua6oqmmz4ej' },
          ),
          ex.translationChoice(
            'pechinchar',
            'regatear',
            ['pescar', 'pagar', 'prestar'],
            ['pt-pechinchar'],
            { id: 'pt.ex.gwculvp1jiocpg' },
          ),
          ex.fillBlank(
            'Eu comprei ___ na feira de Belém.',
            'Compré artesanías en el mercado de Belém.',
            'artesanato',
            ['atraso', 'destino', 'passeio'],
            ['pt-o-artesanato', 'pt-a-feira'],
            {
              id: 'pt.ex.8wuxvwar9t46xh',
              skill: 'vocabulary',
              explanation:
                'O artesanato son las artesanías (en singular en portugués: comprei artesanato). Atraso, destino y passeio no se compran.',
            },
          ),
          question(
            'pt.ex.e36m5werr02r0b',
            COSTUMES,
            '¿Cómo se come el açaí en Belém, según Nayara?',
            'Con pescado, en el almuerzo',
            ['Con azúcar, en el desayuno', 'Solo en verano, como helado', 'Con carne, en la cena'],
            ['pt-a-tradicao'],
            'Nayara dice «lá a gente come açaí com peixe, no almoço».',
          ),
          question(
            'pt.ex.pxfrr9kvhpzgmv',
            COSTUMES,
            '¿Qué tradición de Porto Alegre cuenta Gustavo?',
            'Tomar chimarrão todos los días, incluso con calor',
            ['Comer açaí con pescado', 'Ir al mercado los domingos', 'Regatear en las tiendas'],
            ['pt-a-tradicao'],
            'Gustavo dice «Em Porto Alegre a tradição é o chimarrão: a gente toma todo dia» y luego «Até no calor!».',
          ),
          question(
            'pt.ex.9ihv1slnrzke15',
            COSTUMES,
            '¿Qué le recomienda Nayara a Gustavo?',
            'Ir al Ver-o-Peso, el mercado más antiguo de la ciudad',
            ['Probar el chimarrão de Belém', 'No regatear en el mercado', 'Ir a Belém en verano'],
            ['pt-recomendo-que', 'pt-a-feira', 'pt-pechinchar', 'pt-o-artesanato'],
            'Nayara dice «Recomendo que você vá ao Ver-o-Peso, a feira mais antiga da cidade», y que allí «dá para pechinchar».',
          ),
          ex.translateWrite(
            'En el mercado puedes regatear un poco.',
            'Na feira, você pode pechinchar um pouco.',
            ['pt-a-feira', 'pt-pechinchar'],
            {
              id: 'pt.ex.es430rzuw0d9xx',
              acceptedAnswers: [
                'Na feira você pode pechinchar um pouco.',
                'Na feira, dá para pechinchar um pouco.',
                'Na feira dá para pechinchar um pouco.',
                'Na feira, pode pechinchar um pouco.',
              ],
            },
          ),
          ex.shortAnswer(
            'Onde eu compro artesanato?',
            'Recomiéndale ir al mercado (empieza con «Recomendo que você»).',
            'Recomendo que você vá à feira.',
            [
              'Recomendo que você vá à feira',
              'Recomendo que vá à feira.',
              'Eu recomendo que você vá à feira.',
              'Recomendo que você vá na feira.',
              'Recomendo que você vá para a feira.',
            ],
            ['pt-recomendo-que', 'pt-a-feira', 'pt-o-artesanato'],
            { id: 'pt.ex.1iz2rys5dzong0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Boas maneiras',
        objective:
          'Saber qué es cortés y qué es grosero en Brasil, y dar consejos de comportamiento con el imperativo.',
        intro: {
          explanation:
            'Cumprimentar es saludar (no «cumplimentar»): cumprimente todo mundo ao chegar. Educado es cortés, amable (o atendente foi muito educado); para «con estudios» se dice culto o estudado. Grosseiro es grosero. Para aconsejar qué no hacer, imperativo negativo con la forma del subjuntivo: não fale alto, não pechinche na loja, não deixe de cumprimentar (no dejes de saludar).',
          examples: [
            {
              target: 'Ao chegar, cumprimente todo mundo com um sorriso.',
              base: 'Al llegar, saluda a todos con una sonrisa.',
            },
            {
              target: 'Falar alto no ônibus é grosseiro.',
              base: 'Hablar alto en el autobús es grosero.',
            },
          ],
        },
        takeaways: [
          'Distingues lo educado (cortés) de lo grosseiro en Brasil.',
          'Das consejos con el imperativo negativo: não fale, não deixe de…',
        ],
        exercises: [
          ex.translationChoice(
            'cumprimentar',
            'saludar',
            ['cumplir', 'completar', 'comprar'],
            ['pt-cumprimentar'],
            { id: 'pt.ex.ufx8673qiuh13y' },
          ),
          ex.fillBlank(
            'No Brasil, é educado ___ todo mundo ao chegar.',
            'En Brasil, es cortés saludar a todos al llegar.',
            'cumprimentar',
            ['pechinchar', 'apagar', 'desligar'],
            ['pt-cumprimentar', 'pt-educado'],
            {
              id: 'pt.ex.lvyfscbuxmighe',
              skill: 'vocabulary',
              explanation:
                'Cumprimentar es saludar (falso amigo de «cumplimentar»). Pechinchar es regatear, y apagar y desligar no se hacen con personas.',
            },
          ),
          ex.listenChoice(
            'Falar alto no ônibus é grosseiro.',
            ['Falar baixo no ônibus é educado.', 'Falar alto no metrô é grosseiro.'],
            ['pt-grosseiro', 'pt-educado'],
            { id: 'pt.ex.d0z60y6ble8kwd' },
          ),
          ex.translationChoice(
            'educado',
            'cortés, amable',
            ['instruido, que estudió mucho', 'divertido', 'tímido'],
            ['pt-educado'],
            { id: 'pt.ex.nxio5tlo8vkhfk' },
          ),
          ex.translationChoice(
            'grosseiro',
            'grosero',
            ['gordo', 'grande', 'gracioso'],
            ['pt-grosseiro'],
            { id: 'pt.ex.j83lq7l7dh65ej' },
          ),
          question(
            'pt.ex.a9pwj8cmixuh04',
            POST,
            '¿Qué debes hacer siempre al llegar a un lugar, según la publicación?',
            'Saludar a todos',
            ['Llegar puntual', 'Llevar un regalo', 'Hablar poco'],
            ['pt-cumprimentar'],
            'La publicación dice «Não deixe de cumprimentar todo mundo quando chegar a um lugar». Quando chegar es futuro do subjuntivo.',
          ),
          question(
            'pt.ex.ae3i036ysl4vfk',
            POST,
            '¿Dónde está bien regatear, según la publicación?',
            'En el mercado, no en las tiendas del shopping',
            ['En las tiendas del shopping', 'En ningún lugar', 'En el autobús'],
            ['pt-pechinchar', 'pt-a-feira'],
            'La publicación dice «Não pechinche em loja de shopping: pechinchar é para a feira».',
          ),
          question(
            'pt.ex.05nsuo6zzyg809',
            POST,
            '¿Qué dice la publicación sobre el cafezinho?',
            'Que nunca lo rechaces, porque es una tradición',
            ['Que es mejor pedir té', 'Que solo se toma por la mañana', 'Que es grosero pedirlo'],
            ['pt-a-tradicao', 'pt-grosseiro'],
            'La publicación dice «nunca recuse um cafezinho: para o brasileiro, é uma tradição».',
          ),
          ex.translateWrite(
            'Hablar alto en el autobús es grosero.',
            'Falar alto no ônibus é grosseiro.',
            ['pt-grosseiro'],
            {
              id: 'pt.ex.5yz221mn3w36v9',
              acceptedAnswers: [
                'Falar alto no ônibus é grosseiro',
                'É grosseiro falar alto no ônibus.',
              ],
            },
          ),
          ex.shortAnswer(
            'Como foi o atendente do hotel?',
            'Responde que fue muy amable (usa «educado»).',
            'Ele foi muito educado.',
            [
              'Ele foi muito educado',
              'Foi muito educado.',
              'O atendente foi muito educado.',
              'Ele foi educado.',
            ],
            ['pt-educado'],
            { id: 'pt.ex.h47zd766y6646i' },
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

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U06_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.conselhos-viagem',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u06-l05',
    title: 'Consejos para un visitante',
    instructions:
      'Un amigo va a visitar tu ciudad (o una ciudad de Brasil que conozcas). Escríbele consejos: qué lugares le recomiendas (recomendo que + subjuntivo), qué hacer si va a algún lugar o si puede (se você for…, se puder…) y qué es cortés o grosero. Usa você.',
    prompts: [
      'Qual destino você recomenda?',
      'O que é melhor fazer?',
      'Se ele for, o que ele deve provar?',
    ],
    requirements: [
      {
        id: 'recommend',
        label: 'Recomiendas con recomendo que, sugiro que o é melhor que',
        kind: 'pattern',
        patterns: [
          ['recomendo', 'que'],
          ['sugiro', 'que'],
          ['melhor', 'que'],
        ],
      },
      {
        id: 'future-subjunctive',
        label:
          'Usas se o quando + futuro do subjuntivo (se você for, se puder, quando você chegar…)',
        kind: 'pattern',
        patterns: [
          ['se', 'você', 'for|puder|quiser|tiver'],
          ['se', 'for|puder|quiser|tiver|der'],
          ['quando', 'você', 'for|chegar|tiver|puder'],
          ['quando', 'chegar'],
        ],
      },
      ...common(5),
    ],
    model:
      'Oi, Gustavo! Recomendo que você visite o Pelourinho de manhã, quando tem menos gente. Se você for à feira, pechinche um pouco: lá pode. Prove o acarajé, que é uma tradição da cidade. Se puder, faça um passeio de barco no fim da tarde. E não deixe de cumprimentar todo mundo: aqui é muito educado!',
    checklist: [
      'Después de recomendo que, sugiro que o é melhor que, el verbo va en subjuntivo (visite, faça, vá).',
      'Después de se o quando con valor futuro uso futuro do subjuntivo (for, puder, chegar), no presente.',
      'Doy consejos con imperativo: prove, leve, não deixe de…',
    ],
  },
];
