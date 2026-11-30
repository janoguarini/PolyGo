import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U4 «Planes y metas» («Planos e metas», docs/PT_B1.md §3): el futuro do presente (regular:
 * terei, poderei; irregulares farei, trarei) frente a ir + infinitivo (el futuro del habla), y el
 * futuro do subjuntivo en oraciones de tiempo y condición, sin equivalente vivo en español: quando eu
 * tiver (cuando tenga), quando terminar (cuando termine), se eu conseguir (si logro), assim que puder
 * (en cuanto pueda). Daqui a + tiempo (dentro de), algum dia.
 * Falsos amigos y contrastes: mudar (cambiar) / mudar de casa (mudarse); conseguir + infinitivo = lograr
 * (não consegui dormir = no pude dormir); el futuro do subjuntivo donde el español usa presente de
 * subjuntivo (cuando tenga) o indicativo (si logro).
 * Variante: Brasil (você, a gente + verbo en tercera persona: a gente terá). Escenarios: Brasília,
 * Belém, Florianópolis, la Chapada Diamantina.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DAQUI = reading(
  'pt.stim.b1-u4-daqui',
  'post',
  'Gabi publica en una red social cómo imagina su vida dentro de cinco años.',
  [
    'Daqui a cinco anos, eu terei trinta anos.',
    'Acho que vou morar em Florianópolis, perto da praia.',
    'Trabalharei em casa, com o meu computador, e poderei viajar muito.',
    'Quando eu tiver dinheiro, vou visitar a Chapada Diamantina.',
    'E quando eu visitar vocês, trarei um presente para cada um!',
    'Algum dia, quero ter uma casa com varanda e um cachorro.',
    'E vocês? O que vocês vão fazer daqui a cinco anos?',
  ],
  { title: 'Daqui a cinco anos…' },
);

const PROPOSITOS = reading(
  'pt.stim.b1-u4-propositos',
  'post',
  'Larissa escribe sus propósitos de año nuevo en su blog.',
  [
    'Este ano eu vou fazer diferente: estas são as minhas metas.',
    'Primeiro, vou economizar cinquenta reais por semana.',
    'Também farei um curso de espanhol, porque algum dia quero morar na Argentina.',
    'Quando eu tiver mais tempo, vou visitar a minha avó em Belém.',
    'Se eu conseguir um estágio, terei o meu primeiro salário!',
    'O meu objetivo é simples: ser mais feliz.',
  ],
  { title: 'As minhas metas para o ano novo' },
);

const MUDANCA = dialogue(
  'pt.stim.b1-u4-mudanca',
  'Renata y Fábio, una pareja de Brasília, hablan de mudarse.',
  [
    ['Renata', 'Fábio, tenho uma ideia: a gente poderia mudar de casa no ano que vem.'],
    ['Fábio', 'Mudar de casa? Para onde?'],
    [
      'Renata',
      'Para um apartamento perto do meu trabalho, aqui em Brasília. Eu perco duas horas no trânsito todo dia.',
    ],
    ['Fábio', 'Boa ideia, mas é caro. Quanto a gente terá que pagar?'],
    ['Renata', 'Se a gente economizar um pouco todo mês, daqui a um ano a gente terá o dinheiro.'],
    ['Fábio', 'Tá bom. Quando eu terminar o meu projeto no trabalho, vou ter um salário melhor.'],
    ['Renata', 'Perfeito! Então vamos planejar tudo juntos.'],
    ['Fábio', 'Combinado. E no apartamento novo, eu farei o churrasco de domingo!'],
  ],
  PT_B1_RATE,
);

const ORIENTADORA = dialogue(
  'pt.stim.b1-u4-orientadora',
  'Teresa, orientadora de una facultad, habla de metas con el estudiante Mateus.',
  [
    ['Teresa', 'Mateus, quais são os seus objetivos para o futuro?'],
    ['Mateus', 'Quando eu terminar a faculdade, quero trabalhar com engenharia.'],
    ['Teresa', 'Ótimo. E o que você vai fazer para conseguir isso?'],
    [
      'Mateus',
      'Primeiro, farei um estágio. Se eu conseguir uma vaga numa empresa boa, vai ser ótimo para o meu currículo.',
    ],
    ['Teresa', 'E daqui a cinco anos? Onde você quer estar?'],
    ['Mateus', 'Daqui a cinco anos, quero morar em São Paulo e trabalhar numa empresa grande.'],
    ['Teresa', 'E se não der certo?'],
    ['Mateus', 'Aí eu vou planejar outra coisa. Não vou desistir!'],
  ],
  PT_B1_RATE,
);

export const PT_B1_U04: PtUnitDef = {
  names: [
    'Gabi',
    'Larissa',
    'Renata',
    'Fábio',
    'Teresa',
    'Mateus',
    'Florianópolis',
    'Chapada Diamantina',
    'Argentina',
    'Belém',
    'Brasília',
    'São Paulo',
    'Salvador',
  ],
  support: [
    // Futuro do presente y otras formas verbales
    'trabalharei',
    'mudarei',
    'consegui',
    'conseguiu',
    'terminei',
  ],
  unit: {
    position: 4,
    title: 'Planes y metas',
    titleEn: 'Planos e metas',
    description:
      'Habla de tus metas y planes con el futuro (farei, terei, poderei) y con ir + infinitivo, di qué harás cuando algo pase con el futuro do subjuntivo (quando eu tiver, se eu conseguir) y en cuánto tiempo (daqui a cinco anos).',
    emoji: '🎯',
    objective:
      'Puedes hablar de tus metas y planes, decir qué harás cuando algo pase o si logras algo, y en cuánto tiempo.',
    grammar: {
      title: 'Futuro do presente · futuro do subjuntivo (quando eu tiver, se eu conseguir)',
      explanation:
        'El futuro do presente se forma como en español: infinitivo + -ei, -á, -emos, -ão (terei, terá, teremos, terão; poderei, poderá). Unos pocos verbos acortan la raíz: fazer → farei, trazer → trarei, dizer → direi. En el habla de Brasil el futuro más común es ir + infinitivo (vou fazer, a gente vai viajar); el futuro simple suena más firme o más formal: se usa en promesas, listas de metas y textos escritos. La gran diferencia con el español está después de quando, se, assim que y enquanto cuando hablan del futuro: el portugués usa el futuro do subjuntivo, un tiempo que el español ya no usa en el habla. Donde el español dice «cuando tenga» (presente de subjuntivo) o «si logro» (presente de indicativo), el portugués dice quando eu tiver y se eu conseguir. En los verbos regulares tiene la misma forma que el infinitivo: quando eu terminar, se eu conseguir, se a gente economizar. Los irregulares salen del perfeito de eles sin -am: tiveram → tiver, puderam → puder, quiseram → quiser, fizeram → fizer, foram → for. Nunca digas quando eu tenho (para el futuro) ni se eu consiga.',
      examples: [
        {
          target: 'No ano que vem, terei mais tempo para estudar.',
          base: 'El año que viene tendré más tiempo para estudiar.',
        },
        {
          target: 'Quando eu tiver dinheiro, vou viajar.',
          base: 'Cuando tenga dinero, voy a viajar.',
        },
        {
          target: 'Se eu conseguir a vaga, farei uma festa.',
          base: 'Si consigo el puesto, haré una fiesta.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U4), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) el reparto futuro simple (farei, terei) / ir + infinitivo: ¿la explicación «más firme o formal» describe bien el uso real en Brasil?; (2) «a gente terá» (a gente + futuro simple) en un diálogo informal: ¿suena forzado? (alternativa natural: «a gente vai ter»); (3) «Eu farei o churrasco de domingo» como promesa: ¿natural o demasiado formal?; (4) la regla del futuro do subjuntivo «perfeito de eles sin -am» (tiveram → tiver): simplificación pedagógica; (5) «se eu conseguir» traducido «si logro» y aceptado «si consigo»; (6) «daqui a» traducido «dentro de (tiempo)»; (7) «Eu não consegui dormir ontem» = «Ayer no pude dormir» (conseguir con valor de poder); (8) «mudar de casa» frente a «se mudar» / «me mudei»: en la unidad se enseña «mudar de casa» y se evita «me mudei» como distractor porque también es correcto; (9) «Trabalharei em casa» en una publicación informal; (10) «o meu objetivo» / «a minha meta» como casi sinónimos (¿meta es más concreta y medible?); (11) «Quanto a gente terá que pagar?» (ter que + futuro); (12) «um curso de espanhol» en los propósitos de una brasileña (elegido porque «inglês» no está enseñado).',
    },
    words: [
      w(
        'pt-objetivo',
        'o objetivo',
        'el objetivo',
        'O meu objetivo é trabalhar com engenharia.',
        'Mi objetivo es trabajar en ingeniería.',
        ['b1', 'plans'],
        { acceptedTranslations: ['el propósito'], acceptedTexts: ['objetivo'] },
      ),
      w(
        'pt-meta',
        'a meta',
        'la meta',
        'A minha meta é economizar dinheiro para viajar.',
        'Mi meta es ahorrar dinero para viajar.',
        ['b1', 'plans'],
        { acceptedTexts: ['meta'], emoji: '🎯' },
      ),
      w(
        'pt-conseguir',
        'conseguir',
        'lograr',
        'Eu consegui passar na prova!',
        '¡Logré aprobar el examen!',
        ['b1', 'plans', 'verbs'],
        { acceptedTranslations: ['alcanzar'] },
      ),
      w(
        'pt-economizar',
        'economizar',
        'ahorrar',
        'A gente vai economizar para mudar de casa.',
        'Vamos a ahorrar para mudarnos.',
        ['b1', 'plans', 'money'],
        { emoji: '🐷' },
      ),
      w(
        'pt-mudar-de-casa',
        'mudar de casa',
        'mudarse',
        'Daqui a um ano, a gente vai mudar de casa.',
        'Dentro de un año nos vamos a mudar.',
        ['b1', 'plans', 'home'],
        { acceptedTranslations: ['mudarse de casa'], emoji: '📦' },
      ),
      w(
        'pt-planejar',
        'planejar',
        'planear',
        'Vamos planejar as férias juntos?',
        '¿Planeamos las vacaciones juntos?',
        ['b1', 'plans', 'verbs'],
        { acceptedTranslations: ['planificar'] },
      ),
      w(
        'pt-farei',
        'farei',
        'haré',
        'Amanhã eu farei o almoço.',
        'Mañana haré el almuerzo.',
        ['b1', 'plans', 'future'],
        { acceptedTranslations: ['yo haré'] },
      ),
      w(
        'pt-trarei',
        'trarei',
        'traeré',
        'Na festa, eu trarei a sobremesa.',
        'En la fiesta, yo traeré el postre.',
        ['b1', 'plans', 'future'],
        { acceptedTranslations: ['yo traeré'] },
      ),
      w(
        'pt-terei',
        'terei',
        'tendré',
        'No ano que vem, terei mais tempo.',
        'El año que viene tendré más tiempo.',
        ['b1', 'plans', 'future'],
        { acceptedTranslations: ['yo tendré'] },
      ),
      w(
        'pt-poderei',
        'poderei',
        'podré',
        'No sábado, poderei ajudar você.',
        'El sábado podré ayudarte.',
        ['b1', 'plans', 'future'],
        { acceptedTranslations: ['yo podré'] },
      ),
      w(
        'pt-quando-eu-tiver',
        'quando eu tiver',
        'cuando tenga',
        'Quando eu tiver dinheiro, vou viajar.',
        'Cuando tenga dinero, voy a viajar.',
        ['b1', 'plans', 'subjunctive'],
        { acceptedTranslations: ['cuando yo tenga'] },
      ),
      w(
        'pt-quando-terminar',
        'quando terminar',
        'cuando termine',
        'Quando eu terminar a faculdade, vou morar no Rio.',
        'Cuando termine la facultad, voy a vivir en Río.',
        ['b1', 'plans', 'subjunctive'],
        {
          acceptedTranslations: ['cuando termines', 'cuando yo termine'],
          acceptedTexts: ['quando eu terminar'],
        },
      ),
      w(
        'pt-se-eu-conseguir',
        'se eu conseguir',
        'si logro',
        'Se eu conseguir a vaga, farei uma festa.',
        'Si consigo el puesto, haré una fiesta.',
        ['b1', 'plans', 'subjunctive'],
        { acceptedTranslations: ['si consigo', 'si lo logro'] },
      ),
      w(
        'pt-daqui-a',
        'daqui a',
        'dentro de (tiempo)',
        'Daqui a cinco anos, terei trinta anos.',
        'Dentro de cinco años tendré treinta años.',
        ['b1', 'plans', 'time'],
        { acceptedTranslations: ['dentro de'] },
      ),
      w(
        'pt-algum-dia',
        'algum dia',
        'algún día',
        'Algum dia, quero morar perto da praia.',
        'Algún día quiero vivir cerca de la playa.',
        ['b1', 'plans', 'time'],
        { acceptedTranslations: ['un día'] },
      ),
      w(
        'pt-projeto',
        'o projeto',
        'el proyecto',
        'O meu projeto vai terminar em março.',
        'Mi proyecto va a terminar en marzo.',
        ['b1', 'plans', 'work'],
        { acceptedTexts: ['projeto'] },
      ),
      w(
        'pt-futuro',
        'o futuro',
        'el futuro',
        'O que você quer fazer no futuro?',
        '¿Qué quieres hacer en el futuro?',
        ['b1', 'plans', 'time'],
        { acceptedTexts: ['futuro'], emoji: '🔮' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Farei, terei, poderei',
        objective:
          'Hablar de planes y promesas con el futuro do presente (farei, trarei, terei, poderei).',
        intro: {
          explanation:
            'El futuro simple del portugués se forma como el español: infinitivo + -ei (eu), -á (você, ele, a gente), -emos (nós), -ão (vocês, eles): ter → terei, terá; poder → poderei, poderá. Dos verbos muy usados acortan la raíz: fazer → farei (haré) y trazer → trarei (traeré). En la conversación de todos los días, los brasileños prefieren ir + infinitivo (vou fazer, vou ter); el futuro simple aparece en promesas, listas de metas, noticias y textos escritos. Ojo: no existe «fazerei» ni «trazerei».',
          examples: [
            {
              target: 'No ano que vem, terei mais tempo.',
              base: 'El año que viene tendré más tiempo.',
            },
            { target: 'Amanhã eu farei o almoço.', base: 'Mañana haré el almuerzo.' },
          ],
        },
        takeaways: [
          'Usas el futuro simple para planes y promesas: farei, trarei, terei, poderei.',
          'Sabes que en el habla también se dice vou fazer, vou ter.',
        ],
        exercises: [
          ex.translationChoice('farei', 'haré', ['hice', 'hago', 'traeré'], ['pt-farei'], {
            id: 'pt.ex.5p0isigouaniax',
          }),
          ex.fillBlank(
            'Amanhã eu ___ o almoço para a família.',
            'Mañana haré el almuerzo para la familia.',
            'farei',
            ['fiz', 'fez'],
            ['pt-farei'],
            {
              id: 'pt.ex.i3gvhgvg5kxrhu',
              explanation:
                'Amanhã pide futuro: farei (haré), con la raíz corta de fazer. Fiz es el perfeito («hice») y fez es la forma de você o ele en pasado.',
            },
          ),
          ex.listenChoice(
            'No ano que vem, terei mais tempo.',
            ['No ano passado, tive mais tempo.', 'No ano que vem, terá mais tempo.'],
            ['pt-terei'],
            { id: 'pt.ex.0kz9c9gwvu6lyh' },
          ),
          ex.translationChoice('trarei', 'traeré', ['traje', 'traigo', 'tendré'], ['pt-trarei'], {
            id: 'pt.ex.gxyovzca4nhxu4',
          }),
          ex.fillBlank(
            'Na festa, eu ___ a sobremesa.',
            'En la fiesta, yo traeré el postre.',
            'trarei',
            ['trazer', 'traz'],
            ['pt-trarei'],
            {
              id: 'pt.ex.jidafh9sfiw582',
              explanation:
                'Trazer acorta la raíz en el futuro: trarei (traeré), nunca «trazerei». Traz es el presente de você o ele, y trazer es el infinitivo.',
            },
          ),
          question(
            'pt.ex.d04rpljb675wd6',
            DAQUI,
            '¿Dónde cree Gabi que vivirá dentro de cinco años?',
            'En Florianópolis, cerca de la playa',
            [
              'En Belém, con su familia',
              'En la Chapada Diamantina',
              'En São Paulo, cerca del trabajo',
            ],
            ['pt-daqui-a', 'pt-terei', 'pt-poderei'],
            'Gabi escribe: «Daqui a cinco anos… Acho que vou morar em Florianópolis, perto da praia».',
          ),
          question(
            'pt.ex.rjpuj9sfov2vpm',
            DAQUI,
            '¿Qué les promete Gabi a sus amigos?',
            'Llevarles un regalo cuando los visite',
            ['Hacerles un asado en su casa', 'Llevarlos a la playa', 'Visitarlos todos los años'],
            ['pt-trarei', 'pt-quando-eu-tiver', 'pt-algum-dia'],
            'Gabi promete: «quando eu visitar vocês, trarei um presente para cada um!». Trarei es el futuro de trazer.',
          ),
          ex.matchPairs(
            [
              ['farei', 'haré'],
              ['trarei', 'traeré'],
              ['terei', 'tendré'],
              ['poderei', 'podré'],
            ],
            ['pt-farei', 'pt-trarei', 'pt-terei', 'pt-poderei'],
            { id: 'pt.ex.ush1eniikfau1z' },
          ),
          ex.translateWrite(
            'El sábado podré ayudarte.',
            'No sábado, poderei ajudar você.',
            ['pt-poderei'],
            {
              id: 'pt.ex.84jrf5efpnltsf',
              acceptedAnswers: [
                'No sábado poderei ajudar você.',
                'No sábado, eu poderei ajudar você.',
                'No sábado, poderei te ajudar.',
                'No sábado eu poderei te ajudar.',
                'Sábado poderei ajudar você.',
                'No sábado, vou poder ajudar você.',
                'No sábado, vou poder te ajudar.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você vai fazer no fim de semana?',
            '¿Qué vas a hacer el fin de semana? (Responde con el futuro de fazer: harás un asado con tu familia.)',
            'Farei um churrasco com a minha família.',
            [
              'Eu farei um churrasco com a minha família.',
              'Farei um churrasco com minha família.',
              'Eu farei um churrasco com minha família.',
              'No fim de semana, farei um churrasco com a minha família.',
              'No fim de semana, eu farei um churrasco com a minha família.',
            ],
            ['pt-farei'],
            { id: 'pt.ex.wkb7pftphqehv9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Metas e objetivos',
        objective: 'Hablar de tus metas y objetivos con conseguir, economizar y planejar.',
        intro: {
          explanation:
            'O objetivo y a meta son casi sinónimos: «el objetivo», «la meta» (a meta es femenina: a minha meta). Conseguir + infinitivo es «lograr»: consegui passar na prova (logré aprobar el examen). En negativo suele equivaler a «no poder»: não consegui dormir (no pude dormir). Economizar es «ahorrar» (economizar dinheiro, economizar tempo), y planejar es «planear», con j: vamos planejar as férias.',
          examples: [
            {
              target: 'A minha meta é economizar dinheiro para viajar.',
              base: 'Mi meta es ahorrar dinero para viajar.',
            },
            { target: 'Eu consegui passar na prova!', base: '¡Logré aprobar el examen!' },
          ],
        },
        takeaways: [
          'Dices cuáles son tus metas: a minha meta é…, o meu objetivo é…',
          'Usas conseguir + infinitivo para lo que logras (o no logras) hacer.',
        ],
        exercises: [
          ex.translationChoice(
            'conseguir',
            'lograr',
            ['ahorrar', 'seguir', 'planear'],
            ['pt-conseguir'],
            { id: 'pt.ex.0lxziz8i9o0tpq' },
          ),
          ex.fillBlank(
            'Eu não ___ dormir ontem.',
            'Ayer no pude dormir.',
            'consegui',
            ['conseguiu', 'conseguir'],
            ['pt-conseguir'],
            {
              id: 'pt.ex.gfb2zwgw3m0jk3',
              explanation:
                'Con eu y en pasado: consegui. Não consegui dormir = no pude dormir (no logré dormir). Conseguiu es la forma de você o ele, y conseguir es el infinitivo.',
            },
          ),
          ex.translationChoice(
            'economizar',
            'ahorrar',
            ['gastar', 'cobrar', 'cambiar'],
            ['pt-economizar'],
            { id: 'pt.ex.far96972bycj1r' },
          ),
          ex.listenChoice(
            'A minha meta é economizar dinheiro.',
            ['O meu objetivo é economizar dinheiro.', 'A minha meta é economizar tempo.'],
            ['pt-meta', 'pt-economizar'],
            { id: 'pt.ex.vlozmlk129k8ry' },
          ),
          ex.fillBlank(
            'O meu ___ é morar no Rio.',
            'Mi objetivo es vivir en Río.',
            'objetivo',
            ['meta', 'metas'],
            ['pt-objetivo'],
            {
              id: 'pt.ex.56odpc1hojdmkc',
              skill: 'vocabulary',
              explanation:
                'O meu pide una palabra masculina singular: o meu objetivo. Meta es femenina (a minha meta), y metas además es plural.',
            },
          ),
          question(
            'pt.ex.9mvzymy2at191t',
            PROPOSITOS,
            '¿Cuánto dinero quiere ahorrar Larissa?',
            'Cincuenta reales por semana',
            ['Cincuenta reales por mes', 'Quinientos reales por año', 'Todo su primer sueldo'],
            ['pt-economizar', 'pt-meta'],
            'Larissa escribe: «Primeiro, vou economizar cinquenta reais por semana».',
          ),
          question(
            'pt.ex.hrh6hkxa65w8f2',
            PROPOSITOS,
            '¿Qué pasará si Larissa consigue una pasantía?',
            'Tendrá su primer sueldo',
            ['Se mudará a Belém', 'Dejará el curso de español', 'Vivirá en Argentina'],
            ['pt-se-eu-conseguir', 'pt-terei', 'pt-objetivo'],
            'Larissa escribe: «Se eu conseguir um estágio, terei o meu primeiro salário!».',
          ),
          ex.matchPairs(
            [
              ['o objetivo', 'el objetivo'],
              ['a meta', 'la meta'],
              ['economizar', 'ahorrar'],
              ['planejar', 'planear'],
            ],
            ['pt-objetivo', 'pt-meta', 'pt-economizar', 'pt-planejar'],
            { id: 'pt.ex.jxv220l73ob629' },
          ),
          ex.translateWrite(
            'Mi meta es ahorrar dinero para viajar.',
            'A minha meta é economizar dinheiro para viajar.',
            ['pt-meta', 'pt-economizar'],
            {
              id: 'pt.ex.1q4hr93366tsep',
              acceptedAnswers: [
                'Minha meta é economizar dinheiro para viajar.',
                'O meu objetivo é economizar dinheiro para viajar.',
                'Meu objetivo é economizar dinheiro para viajar.',
                'A minha meta é economizar dinheiro pra viajar.',
                'Minha meta é economizar dinheiro pra viajar.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você conseguiu a vaga?',
            '¿Conseguiste el puesto? (Responde que sí, que lo lograste.)',
            'Sim, consegui!',
            [
              'Consegui!',
              'Sim, eu consegui!',
              'Consegui, sim!',
              'Sim, consegui a vaga!',
              'Sim, eu consegui a vaga.',
              'Consegui a vaga!',
            ],
            ['pt-conseguir'],
            { id: 'pt.ex.c130860azslvgb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Quando eu tiver…',
        objective:
          'Decir qué harás cuando algo pase o si logras algo con el futuro do subjuntivo (quando eu tiver, quando terminar, se eu conseguir).',
        intro: {
          explanation:
            'Después de quando, se y assim que, cuando hablas del futuro, el portugués usa el futuro do subjuntivo. El español pone presente de subjuntivo después de «cuando» (cuando tenga) y presente de indicativo después de «si» (si logro); el portugués usa la misma forma en los dos casos: quando eu tiver, se eu tiver. En los verbos regulares es igual al infinitivo: quando eu terminar (cuando termine), se eu conseguir (si logro), se a gente economizar. Los irregulares hay que aprenderlos: ter → tiver, poder → puder, querer → quiser, fazer → fizer, ser / ir → for. El resultado va en futuro o con ir + infinitivo: quando eu tiver dinheiro, vou viajar.',
          examples: [
            {
              target: 'Quando eu tiver dinheiro, vou viajar.',
              base: 'Cuando tenga dinero, voy a viajar.',
            },
            {
              target: 'Se eu conseguir a vaga, farei uma festa.',
              base: 'Si consigo el puesto, haré una fiesta.',
            },
          ],
        },
        takeaways: [
          'Dices qué harás cuando algo pase: quando eu tiver…, quando eu terminar…',
          'Pones condiciones sobre el futuro con se + futuro do subjuntivo: se eu conseguir…',
        ],
        exercises: [
          ex.translationChoice(
            'quando eu tiver',
            'cuando tenga',
            ['cuando tenía', 'cuando tuve', 'cuando tengo'],
            ['pt-quando-eu-tiver'],
            { id: 'pt.ex.vk1te1v38lgsvy' },
          ),
          ex.fillBlank(
            'Quando eu ___ dinheiro, vou viajar.',
            'Cuando tenga dinero, voy a viajar.',
            'tiver',
            ['tive', 'tinha'],
            ['pt-quando-eu-tiver'],
            {
              id: 'pt.ex.988ahkw5jly1gg',
              explanation:
                'Quando + futuro: futuro do subjuntivo, tiver (cuando tenga). Tive y tinha son pasados («tuve», «tenía») y no combinan con vou viajar.',
            },
          ),
          ex.listenChoice(
            'Quando eu terminar a faculdade, vou morar no Rio.',
            [
              'Quando ela terminar a faculdade, vai morar no Rio.',
              'Quando eu terminar a faculdade, vou morar em Recife.',
            ],
            ['pt-quando-terminar'],
            { id: 'pt.ex.5gs5xxxgjgz2ga' },
          ),
          ex.fillBlank(
            'Se eu ___ a vaga, farei uma festa.',
            'Si consigo el puesto, haré una fiesta.',
            'conseguir',
            ['consegui', 'conseguiu'],
            ['pt-se-eu-conseguir'],
            {
              id: 'pt.ex.gayn11nh946sdy',
              explanation:
                'El español dice «si consigo» (presente); el portugués, se + futuro do subjuntivo, que en los verbos regulares es igual al infinitivo: se eu conseguir. Consegui y conseguiu son pasados.',
            },
          ),
          ex.fillBlank(
            'Quando eu ___ o curso, farei uma viagem.',
            'Cuando termine el curso, haré un viaje.',
            'terminar',
            ['terminei', 'terminando'],
            ['pt-quando-terminar'],
            {
              id: 'pt.ex.ybolgh13sdgmvf',
              explanation:
                'Quando + futuro do subjuntivo: quando eu terminar (cuando termine), igual al infinitivo. Terminei es pasado («terminé») y terminando es gerundio.',
            },
          ),
          question(
            'pt.ex.wne9w2scsymzul',
            MUDANCA,
            '¿Cómo van a juntar el dinero para el apartamento?',
            'Ahorrando un poco todos los meses',
            ['Vendiendo el auto', 'Pidiendo dinero al banco', 'Trabajando los domingos'],
            ['pt-economizar', 'pt-daqui-a', 'pt-mudar-de-casa'],
            'Renata dice: «Se a gente economizar um pouco todo mês, daqui a um ano a gente terá o dinheiro».',
          ),
          question(
            'pt.ex.sgmh2jva3g6c26',
            MUDANCA,
            '¿Qué pasará cuando Fábio termine su proyecto?',
            'Va a tener un sueldo mejor',
            ['Va a cambiar de trabajo', 'Va a tener vacaciones', 'Va a trabajar desde casa'],
            ['pt-quando-terminar', 'pt-projeto', 'pt-planejar', 'pt-farei'],
            'Fábio dice: «Quando eu terminar o meu projeto no trabalho, vou ter um salário melhor».',
          ),
          ex.orderWords(
            'Vou visitar você quando eu tiver tempo.',
            'Voy a visitarte cuando tenga tiempo.',
            ['pt-quando-eu-tiver'],
            { id: 'pt.ex.1luz4j4wvj4087' },
          ),
          ex.translateWrite(
            'Si logro ahorrar, voy a mudarme el año que viene.',
            'Se eu conseguir economizar, vou mudar de casa no ano que vem.',
            ['pt-se-eu-conseguir', 'pt-economizar', 'pt-mudar-de-casa'],
            {
              id: 'pt.ex.7sqq2bek3ya5kf',
              acceptedAnswers: [
                'Se eu conseguir economizar, eu vou mudar de casa no ano que vem.',
                'Se conseguir economizar, vou mudar de casa no ano que vem.',
                'Se eu conseguir economizar, vou me mudar no ano que vem.',
                'Se eu conseguir economizar, no ano que vem vou mudar de casa.',
                'Se eu conseguir economizar, mudarei de casa no ano que vem.',
                'Se eu conseguir economizar, vou mudar de casa ano que vem.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você vai fazer quando tiver férias?',
            '¿Qué vas a hacer cuando tengas vacaciones? (Responde que cuando tengas vacaciones vas a viajar a la playa.)',
            'Quando eu tiver férias, vou viajar para a praia.',
            [
              'Quando tiver férias, vou viajar para a praia.',
              'Quando eu tiver férias, eu vou viajar para a praia.',
              'Quando eu tiver férias, vou para a praia.',
              'Quando eu tiver férias, vou viajar pra praia.',
              'Vou viajar para a praia quando eu tiver férias.',
            ],
            ['pt-quando-eu-tiver'],
            { id: 'pt.ex.ms2wyc2e4f2iz4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Daqui a cinco anos',
        objective:
          'Decir en cuánto tiempo harás algo (daqui a, algum dia) y hablar de mudarte y de tu futuro.',
        intro: {
          explanation:
            'Daqui a + tiempo es «dentro de»: daqui a dois anos (dentro de dos años), contado desde ahora. No lo confundas con faz / há + tiempo, que mira al pasado (faz dois anos = hace dos años). Algum dia es «algún día». Falso amigo: mudar es «cambiar» (mudar de ideia, cambiar de idea), y «mudarse» es mudar de casa: eu mudei de casa no ano passado. O futuro es «el futuro»: no futuro (en el futuro).',
          examples: [
            {
              target: 'Daqui a um ano, a gente vai mudar de casa.',
              base: 'Dentro de un año nos vamos a mudar.',
            },
            {
              target: 'Algum dia, quero morar perto da praia.',
              base: 'Algún día quiero vivir cerca de la playa.',
            },
          ],
        },
        takeaways: [
          'Dices en cuánto tiempo pasará algo con daqui a + tiempo, y algum dia.',
          'Dices «mudarse» con mudar de casa (mudar solo es «cambiar»).',
        ],
        exercises: [
          ex.translationChoice(
            'daqui a',
            'dentro de (tiempo)',
            ['desde aquí', 'hace (tiempo)', 'hasta'],
            ['pt-daqui-a'],
            { id: 'pt.ex.bn67vx2esl3hkg' },
          ),
          ex.fillBlank(
            '___ três meses, eu terei férias.',
            'Dentro de tres meses tendré vacaciones.',
            'Daqui a',
            ['Faz', 'Há'],
            ['pt-daqui-a'],
            {
              id: 'pt.ex.ep97ukhsgscypm',
              skill: 'vocabulary',
              explanation:
                'Daqui a + tiempo mira al futuro: daqui a três meses = dentro de tres meses. Faz y há + tiempo miran al pasado («hace tres meses») y no van con terei.',
            },
          ),
          ex.listenChoice(
            'Daqui a um ano, a gente vai mudar de casa.',
            ['Faz um ano que eu mudei de casa.', 'Daqui a um mês, a gente vai mudar de casa.'],
            ['pt-daqui-a', 'pt-mudar-de-casa'],
            { id: 'pt.ex.o8jputr280y1nu' },
          ),
          ex.translationChoice(
            'mudar de casa',
            'mudarse',
            ['cambiar los muebles', 'limpiar la casa', 'salir de casa'],
            ['pt-mudar-de-casa'],
            { id: 'pt.ex.cro3jv0iem0ecs' },
          ),
          ex.fillBlank(
            'Eu ___ de casa no ano passado.',
            'Me mudé el año pasado.',
            'mudei',
            ['mudar', 'mudarei'],
            ['pt-mudar-de-casa'],
            {
              id: 'pt.ex.x4na5c49vkokgo',
              explanation:
                'No ano passado pide el perfeito: eu mudei de casa (me mudé). Mudarei es futuro («me mudaré») y mudar es el infinitivo.',
            },
          ),
          question(
            'pt.ex.54bo0kq7t8e47m',
            ORIENTADORA,
            '¿Dónde quiere estar Mateus dentro de cinco años?',
            'En São Paulo, trabajando en una empresa grande',
            [
              'En Brasília, con su familia',
              'En la facultad, como profesor',
              'En el extranjero, estudiando',
            ],
            ['pt-daqui-a', 'pt-futuro', 'pt-objetivo'],
            'Mateus responde: «Daqui a cinco anos, quero morar em São Paulo e trabalhar numa empresa grande».',
          ),
          question(
            'pt.ex.fuatlc6bhczgkp',
            ORIENTADORA,
            '¿Qué hará Mateus si las cosas no salen bien?',
            'Planear otra cosa: no se va a rendir',
            ['Volver a vivir con sus padres', 'Dejar la facultad', 'Pedirle un trabajo a Teresa'],
            ['pt-planejar', 'pt-futuro'],
            'Teresa pregunta «E se não der certo?» y Mateus responde: «Aí eu vou planejar outra coisa. Não vou desistir!».',
          ),
          ex.matchPairs(
            [
              ['daqui a', 'dentro de (tiempo)'],
              ['algum dia', 'algún día'],
              ['mudar de casa', 'mudarse'],
              ['o futuro', 'el futuro'],
            ],
            ['pt-daqui-a', 'pt-algum-dia', 'pt-mudar-de-casa', 'pt-futuro'],
            { id: 'pt.ex.57ng1ambpas5on' },
          ),
          ex.translateWrite(
            'Dentro de cinco años voy a vivir en Salvador.',
            'Daqui a cinco anos, vou morar em Salvador.',
            ['pt-daqui-a'],
            {
              id: 'pt.ex.c2269oog65nmci',
              acceptedAnswers: [
                'Daqui a cinco anos vou morar em Salvador.',
                'Daqui a cinco anos, eu vou morar em Salvador.',
                'Daqui a cinco anos eu vou morar em Salvador.',
                'Vou morar em Salvador daqui a cinco anos.',
              ],
            },
          ),
          ex.shortAnswer(
            'E o seu futuro?',
            '¿Y tu futuro? (Responde que algún día vas a vivir en Brasil.)',
            'Algum dia, vou morar no Brasil.',
            [
              'Algum dia vou morar no Brasil.',
              'Algum dia, eu vou morar no Brasil.',
              'Algum dia eu vou morar no Brasil.',
              'Vou morar no Brasil algum dia.',
              'Algum dia, quero morar no Brasil.',
            ],
            ['pt-algum-dia', 'pt-futuro'],
            { id: 'pt.ex.haao2uou3126xu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Planos para o futuro',
        objective: 'Entender y contar planes completos: qué harás, cuándo y con qué condición.',
        intro: {
          explanation:
            'Para contar un plan completo juntas lo de toda la unidad: la meta (o meu objetivo é…, a minha meta é…), el tiempo (daqui a um ano, algum dia), la condición o el momento con el futuro do subjuntivo (se eu conseguir…, quando eu terminar…, assim que eu puder…) y el resultado en futuro (farei, terei, poderei) o con ir + infinitivo. O projeto es «el proyecto», en el trabajo o en la vida.',
          examples: [
            {
              target: 'Quando eu terminar o projeto, vou planejar as férias.',
              base: 'Cuando termine el proyecto, voy a planear las vacaciones.',
            },
            {
              target: 'Assim que eu puder, ligo para você.',
              base: 'En cuanto pueda, te llamo.',
            },
          ],
        },
        takeaways: [
          'Cuentas un plan con meta, tiempo, condición y resultado.',
          'Usas assim que / quando / se + futuro do subjuntivo para lo que todavía no pasó.',
        ],
        exercises: [
          ex.translationChoice(
            'o projeto',
            'el proyecto',
            ['el objetivo', 'el horario', 'el contrato'],
            ['pt-projeto'],
            { id: 'pt.ex.arqdgaqz48e9n5' },
          ),
          question(
            'pt.ex.t8o5rnsv0iptqf',
            MUDANCA,
            '¿Qué hará Fábio en el apartamento nuevo?',
            'El asado del domingo',
            [
              'La cena de los sábados',
              'Una fiesta para los vecinos',
              'El almuerzo de todos los días',
            ],
            ['pt-farei', 'pt-mudar-de-casa'],
            'Fábio promete: «E no apartamento novo, eu farei o churrasco de domingo!».',
          ),
          question(
            'pt.ex.b9zuc0avynn05e',
            ORIENTADORA,
            '¿Qué hará Mateus primero?',
            'Una pasantía',
            ['Un posgrado', 'Un viaje a São Paulo', 'Un curso de idiomas'],
            ['pt-farei', 'pt-se-eu-conseguir'],
            'Mateus dice: «Primeiro, farei um estágio». O estágio es la pasantía.',
          ),
          question(
            'pt.ex.f8cjlqscuibp6a',
            DAQUI,
            '¿Qué hará Gabi cuando tenga dinero?',
            'Visitar la Chapada Diamantina',
            ['Comprar un auto', 'Mudarse a Belém', 'Dejar de trabajar'],
            ['pt-quando-eu-tiver', 'pt-algum-dia'],
            'Gabi escribe: «Quando eu tiver dinheiro, vou visitar a Chapada Diamantina».',
          ),
          ex.listenChoice(
            'Se eu conseguir terminar o projeto, poderei viajar.',
            [
              'Se eu conseguir terminar o projeto, vou viajar.',
              'Quando eu terminar o projeto, poderei viajar.',
            ],
            ['pt-se-eu-conseguir', 'pt-projeto', 'pt-poderei'],
            { id: 'pt.ex.mckwloznxrdf7j' },
          ),
          ex.fillBlank(
            'Assim que eu ___, ligo para você.',
            'En cuanto pueda, te llamo.',
            'puder',
            ['posso', 'poder'],
            ['pt-poderei'],
            {
              id: 'pt.ex.d5eyl5uiwse9kc',
              explanation:
                'Assim que + futuro: futuro do subjuntivo. Poder es irregular: puder (en cuanto pueda). Posso es el presente («puedo») y poder es el infinitivo.',
            },
          ),
          ex.fillBlank(
            'O ___ da empresa vai terminar em março.',
            'El proyecto de la empresa va a terminar en marzo.',
            'projeto',
            ['meta', 'metas'],
            ['pt-projeto'],
            {
              id: 'pt.ex.du48cmlww1bxt2',
              skill: 'vocabulary',
              explanation:
                'O pide una palabra masculina singular: o projeto. Meta es femenina (a meta) y metas es plural.',
            },
          ),
          ex.orderWords(
            'Vou planejar as férias quando eu terminar o projeto.',
            'Voy a planear las vacaciones cuando termine el proyecto.',
            ['pt-planejar', 'pt-quando-terminar', 'pt-projeto'],
            { id: 'pt.ex.25owoub1y6hxzp' },
          ),
          ex.translateWrite(
            'Cuando tenga tiempo, haré un curso de portugués.',
            'Quando eu tiver tempo, farei um curso de português.',
            ['pt-quando-eu-tiver', 'pt-farei'],
            {
              id: 'pt.ex.jzm3ms2uv1k92h',
              acceptedAnswers: [
                'Quando tiver tempo, farei um curso de português.',
                'Quando eu tiver tempo, vou fazer um curso de português.',
                'Quando tiver tempo, vou fazer um curso de português.',
                'Quando eu tiver tempo, eu farei um curso de português.',
                'Farei um curso de português quando eu tiver tempo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual é o seu objetivo para o ano que vem?',
            '¿Cuál es tu objetivo para el año que viene? (Responde que tu objetivo es ahorrar dinero.)',
            'O meu objetivo é economizar dinheiro.',
            [
              'Meu objetivo é economizar dinheiro.',
              'O meu objetivo é economizar.',
              'Meu objetivo é economizar.',
              'A minha meta é economizar dinheiro.',
              'Minha meta é economizar dinheiro.',
              'O meu objetivo para o ano que vem é economizar dinheiro.',
            ],
            ['pt-objetivo', 'pt-economizar'],
            { id: 'pt.ex.rbwgmbftpjzhti' },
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

/** Futuros simples frecuentes (sobre todo eu y a gente / você). */
const FUTUROS =
  'farei|fará|faremos|trarei|trará|terei|terá|teremos|poderei|poderá|poderemos|direi|serei|será|estarei|estará|irei|morarei|morará|viajarei|viajará|trabalharei|trabalhará|estudarei|economizarei|conseguirei|comprarei|mudarei|visitarei|falarei|falará';

/** Futuro do subjuntivo (en los regulares, igual al infinitivo). */
const SUBJUNTIVOS =
  'tiver|tivermos|tiverem|puder|pudermos|quiser|fizer|for|formos|der|estiver|souber|terminar|terminarmos|conseguir|conseguirmos|economizar|mudar|morar|viajar|estudar|trabalhar|voltar|sair|chegar|visitar';

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U04_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.metas',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u04-l05',
    title: 'Tus metas',
    instructions:
      'Escribe sobre tus metas para los próximos años (reales o inventadas): qué quieres lograr, qué harás cuando algo pase o si logras algo (quando / se + futuro do subjuntivo) y cuándo (daqui a…, algum dia). Usa el futuro (farei, terei, poderei…).',
    prompts: ['Quais são as suas metas?', 'O que você vai fazer quando terminar a faculdade?'],
    requirements: [
      {
        id: 'future',
        label: 'Usas el futuro simple (farei, terei, poderei, trabalharei…)',
        kind: 'pattern',
        patterns: [[FUTUROS]],
      },
      {
        id: 'subjunctive',
        label: 'Usas quando o se + futuro do subjuntivo (quando eu tiver…, se eu conseguir…)',
        kind: 'pattern',
        patterns: [
          ['quando|se', SUBJUNTIVOS],
          ['quando|se', 'eu|você|ele|ela|nós|vocês|eles|elas', SUBJUNTIVOS],
          ['quando|se', 'a', 'gente', SUBJUNTIVOS],
          ['assim', 'que', SUBJUNTIVOS],
          ['assim', 'que', 'eu|você|ele|ela|nós', SUBJUNTIVOS],
        ],
      },
      {
        id: 'time',
        label: 'Dices cuándo con daqui a o algum dia',
        kind: 'pattern',
        patterns: [
          ['daqui', 'a'],
          ['algum', 'dia'],
        ],
      },
      ...common(5),
    ],
    model:
      'Tenho três metas para o futuro. Primeiro, vou economizar dinheiro todo mês. Quando eu terminar a faculdade, farei um estágio numa empresa grande. Se eu conseguir um bom salário, vou mudar de casa. Daqui a cinco anos, poderei viajar para a Argentina. Algum dia, terei uma casa perto da praia!',
    checklist: [
      'Uso el futuro para metas y promesas (farei, terei, poderei) o ir + infinitivo (vou economizar).',
      'Después de quando y se, uso el futuro do subjuntivo, nunca el presente: quando eu tiver, se eu conseguir.',
      'Digo cuándo con daqui a + tiempo o algum dia.',
    ],
  },
  {
    ...base,
    id: 'pt.b1.wt.daqui-a-dez-anos',
    kind: 'free',
    codes: [],
    lesson: 'pt-b1-u04-final',
    block: 1,
    title: 'Escritura libre: tu vida dentro de diez años',
    instructions:
      'Imagina tu vida dentro de diez años: dónde vivirás, qué harás, con quién estarás y qué será diferente. Di qué harás cuando ciertas cosas pasen. No hay una respuesta correcta: compara tu texto con el modelo y revisa la lista de control.',
    prompts: [
      'Onde você vai morar daqui a dez anos?',
      'O que você vai fazer quando tiver mais tempo?',
      'Qual é a sua maior meta?',
    ],
    requirements: [
      {
        id: 'future',
        label: 'Pista: usa el futuro (terei, morarei, poderei…)',
        kind: 'pattern',
        patterns: [[FUTUROS]],
        optional: true,
      },
      {
        id: 'subjunctive',
        label: 'Pista: di qué harás cuando algo pase (quando eu tiver…, se eu conseguir…)',
        kind: 'pattern',
        patterns: [
          ['quando|se', SUBJUNTIVOS],
          ['quando|se', 'eu|você|ele|ela|nós|vocês|eles|elas', SUBJUNTIVOS],
          ['quando|se', 'a', 'gente', SUBJUNTIVOS],
        ],
        optional: true,
      },
      {
        id: 'time',
        label: 'Pista: di cuándo (daqui a…, algum dia)',
        kind: 'pattern',
        patterns: [
          ['daqui', 'a'],
          ['algum', 'dia'],
        ],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 80 palabras', kind: 'min_words', min: 80, optional: true },
    ],
    model:
      'Daqui a dez anos, terei trinta e cinco anos. Acho que vou morar em Curitiba, num apartamento perto de um parque, porque lá a vida é mais tranquila. Trabalharei numa empresa grande e poderei falar português muito bem. Quando eu tiver filhos, vou sair menos à noite, mas farei viagens com eles para a praia todo verão. Aos domingos, farei um almoço grande para toda a família. Não sei se vou conseguir tudo, mas a minha meta é clara: algum dia terei a vida que eu quero.',
    checklist: [
      'Uso el futuro para lo que imagino (terei, trabalharei, poderei) y también ir + infinitivo (vou morar).',
      'Uso quando / se + futuro do subjuntivo para lo que depende de otra cosa (quando eu tiver filhos…).',
      'Digo cuándo (daqui a dez anos, algum dia) y doy una razón con porque.',
    ],
  },
];
