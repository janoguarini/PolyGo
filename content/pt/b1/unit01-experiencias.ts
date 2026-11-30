import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { PtUnitDef } from '../../pt-course';
import { dialogue, ex, PT_B1_RATE, question, reading, w } from '../helpers';

/**
 * PT-BR B1 U1 «Experiencias de vida» (docs/PT_B1.md §3): la experiencia sin fecha con el perfeito
 * simple (Você já foi a Salvador? Nunca andei de avião.), que coincide con el pretérito latinoamericano
 * (¿Ya fuiste…?, ¿Alguna vez fuiste…?) y no con un tiempo compuesto; los marcadores já, nunca, ainda
 * não, alguma vez, na vida, pela primeira vez, várias vezes; repaso del perfeito (hecho con fecha)
 * frente al imperfeito (escena, costumbre); y el perfeito composto (tenho feito, tenho estudado), falso
 * amigo del «he hecho» español: es una acción repetida hasta ahora («he estado haciendo», «vengo
 * haciendo»).
 * Falsos amigos: experimentar (probar), o sonho (lo que sueñas) frente a o sono (ganas de dormir),
 * tenho feito ≠ «he hecho», a língua (idioma y también la lengua del cuerpo), o exterior (el
 * extranjero), esquisito (raro).
 * Variante: portugués de Brasil, você y a gente, pronombre antes del verbo (me surpreendeu).
 * Escenarios: Recife, Belo Horizonte, Ouro Preto, Salvador (Pelourinho, acarajé, capoeira), Fortaleza.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'pt.stim.b1-u1-radio',
  'Una entrevista en una radio de Recife a Luana, una viajera de la ciudad.',
  [
    [
      'Apresentador',
      'Boa tarde! Hoje a gente conversa com a Luana, de Recife. Luana, você já morou no exterior?',
    ],
    ['Luana', 'Já, sim! Morei dois anos em Lisboa e depois fui para o Chile.'],
    ['Apresentador', 'Qual foi a experiência mais emocionante da sua vida?'],
    ['Luana', 'Foi no Chile: vi neve pela primeira vez. Foi inesquecível!'],
    ['Apresentador', 'E a língua? Você já falava espanhol?'],
    ['Luana', 'Não, nunca estudei antes. No começo foi difícil, mas hoje eu falo bem.'],
    ['Apresentador', 'E agora, o que você tem feito?'],
    ['Luana', 'Tenho estudado inglês, porque o meu sonho é conhecer o Canadá.'],
  ],
  PT_B1_RATE,
);

const LISTA = reading(
  'pt.stim.b1-u1-lista',
  'post',
  'Bia publica en una red social la lista de cosas que hizo antes de cumplir 30 años.',
  [
    'Ontem fiz 30 anos e pensei nas coisas que fiz na vida.',
    'Morei seis meses no exterior, em Buenos Aires, e aprendi uma língua nova.',
    'Andei de avião pela primeira vez aos 20 anos, numa viagem para Fortaleza.',
    'Experimentei comidas de muitos países: a mais esquisita foi o polvo em Lisboa.',
    'No ano passado, realizei um sonho: corri uma meia maratona.',
    'Mas nunca fui ao Carnaval de Salvador. Está na minha lista para os 31!',
  ],
  { title: 'Coisas que fiz antes dos 30' },
);

const FESTA = dialogue(
  'pt.stim.b1-u1-festa',
  'Una conversación en una fiesta en Belo Horizonte entre Tânia y Rafa, que llegó hace poco a la ciudad.',
  [
    ['Tânia', 'Prazer, Rafa! Você é de Belo Horizonte?'],
    ['Rafa', 'Não, sou de Manaus. Moro aqui faz três meses.'],
    ['Tânia', 'E você já experimentou o pão de queijo de Minas?'],
    ['Rafa', 'Já! Comi várias vezes. Mas uma coisa me surpreendeu: o frio!'],
    ['Tânia', 'É verdade, em julho faz muito frio. Você já foi a Ouro Preto?'],
    ['Rafa', 'Ainda não. Nunca fui a uma cidade histórica.'],
    ['Tânia', 'Então vamos no sábado! É uma experiência inesquecível.'],
    ['Rafa', 'Topo! Vai ser a minha primeira viagem aqui em Minas.'],
  ],
  PT_B1_RATE,
);

const CORREIO = reading(
  'pt.stim.b1-u1-correio',
  'email',
  'Júlia le escribe a su amiga Carol desde Salvador.',
  [
    'Querida Carol,',
    'Estou em Salvador faz uma semana e estou adorando!',
    'Ontem experimentei acarajé pela primeira vez: muito gostoso, mas com muita pimenta!',
    'Também fui ao Pelourinho e assisti a duas aulas de capoeira.',
    'Tenho feito muitas coisas novas aqui e tenho dormido pouco, mas estou feliz.',
    'A cidade me surpreendeu: as pessoas são muito simpáticas e tem música em todo lugar.',
    'Nunca mais quero passar as férias em casa! Beijos, Júlia',
  ],
  { from: 'Júlia', to: 'Carol' },
);

export const PT_B1_U01: PtUnitDef = {
  names: [
    'Luana',
    'Tânia',
    'Rafa',
    'Bia',
    'Júlia',
    'Carol',
    'Apresentador',
    'Recife',
    'Lisboa',
    'Chile',
    'Canadá',
    'Buenos Aires',
    'Fortaleza',
    'Manaus',
    'Belo Horizonte',
    'Minas',
    'Ouro Preto',
    'Salvador',
    'Pelourinho',
  ],
  support: [
    // Perfeito y participios nuevos
    'andei',
    'andou',
    'aprendi',
    'morou',
    'corri',
    'experimentei',
    'experimentou',
    'realizei',
    'comido',
    'trabalhado',
    'dormido',
    // Otras formas
    'falava',
    'estudava',
    'conhecer',
    'adorando',
    'ultimamente',
    // Léxico
    'neve',
    'inglês',
    'começo',
    'maratona',
    'pimenta',
    'lugar',
    'capoeira',
    'lista',
    'sono',
  ],
  unit: {
    position: 1,
    title: 'Experiencias de vida',
    titleEn: 'Experiências de vida',
    description:
      'Habla de lo que hiciste (o nunca hiciste) en la vida con el perfeito y já, nunca, alguma vez y pela primeira vez, y cuenta qué vienes haciendo últimamente con el perfeito composto (tenho feito), que no es el «he hecho» del español.',
    emoji: '🌍',
    objective:
      'Puedes hablar de experiencias de vida, preguntar si alguien alguna vez hizo algo, contar cuándo pasó y decir qué vienes haciendo últimamente.',
    grammar: {
      title: 'Perfeito para la experiencia · já, nunca, alguma vez · tenho feito',
      explanation:
        'Para hablar de experiencias sin fecha, el portugués de Brasil usa el perfeito simple, el mismo tiempo de «ayer»: Você já foi a Salvador? (¿Alguna vez fuiste / has ido a Salvador?), Já comi acarajé várias vezes, Nunca andei de avião. No hay un tiempo compuesto para esto: no digas «tenho ido» ni «tenho comido» para una experiencia. Marcadores: já (alguna vez, ya), nunca, ainda não, alguma vez (más enfático: Você alguma vez já…?), na vida (Nunca vi neve na vida), pela primeira vez, várias vezes. Repaso: con fecha o un hecho terminado va el perfeito (Em 2020 eu morei em Lisboa); para describir la escena o una costumbre del pasado, el imperfeito (Eu morava em Lisboa e trabalhava num hotel). Atención, falso amigo: el perfeito composto (tenho feito, tenho estudado = ter en presente + participio) NO es «he hecho»: es una acción que se repite desde hace un tiempo y sigue hasta hoy, como «he estado haciendo» o «vengo haciendo»: Tenho estudado muito ultimamente.',
      examples: [
        { target: 'Você já foi a Salvador?', base: '¿Alguna vez fuiste a Salvador?' },
        { target: 'Nunca andei de avião na vida.', base: 'Nunca me subí a un avión en la vida.' },
        {
          target: 'Ultimamente tenho estudado muito.',
          base: 'Últimamente he estado estudiando mucho.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U1), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) la regla «experiencia sin fecha = perfeito simple» y la prohibición de «tenho ido / tenho comido» para experiencias: ¿es demasiado tajante?; (2) «Você alguma vez já…?» presentado como más enfático: comprobar orden y frecuencia real en el habla (¿«Você já… alguma vez?»); (3) «tenho feito» traducido «he estado haciendo / vengo haciendo»: ¿se entiende en todo Latinoamérica?; (4) «Moro aqui faz três meses» frente a «há três meses» en el habla de Minas; (5) «Andei de avião pela primeira vez» frente a «Viajei de avião»: ¿cuál es más natural?; (6) «experimentar» como «probar comida» y como «probarse ropa»: confirmar que en Brasil se usa igual que «provar» en los dos casos; (7) «o exterior» como «el extranjero»: ¿«morar fora» es más frecuente en el habla?; (8) el correo de Júlia: «tem música em todo lugar» (tem existencial) y «estou adorando»; (9) el distractor «tenho comido» en «Eu já ___ acarajé duas vezes»: confirmar que es claramente incorrecto; (10) «Topo!» como respuesta a una invitación en Minas; (11) «a mais esquisita foi o polvo» (concordancia con «comida» elidida); (12) el distractor «surpreendeu me» (sin guion): ¿confunde más de lo que enseña?',
    },
    words: [
      w(
        'pt-a-experiencia',
        'a experiência',
        'la experiencia',
        'Morar no exterior foi uma experiência inesquecível.',
        'Vivir en el extranjero fue una experiencia inolvidable.',
        ['b1', 'experiences'],
        { acceptedTexts: ['experiência'] },
      ),
      w(
        'pt-pela-primeira-vez',
        'pela primeira vez',
        'por primera vez',
        'Vi neve pela primeira vez no Chile.',
        'Vi nieve por primera vez en Chile.',
        ['b1', 'experiences'],
        { emoji: '🥇' },
      ),
      w(
        'pt-varias-vezes',
        'várias vezes',
        'varias veces',
        'Já comi acarajé várias vezes.',
        'Ya comí acarajé varias veces.',
        ['b1', 'experiences', 'frequency'],
        { acceptedTranslations: ['muchas veces'] },
      ),
      w(
        'pt-alguma-vez',
        'alguma vez',
        'alguna vez',
        'Você alguma vez já andou de avião?',
        '¿Alguna vez te subiste a un avión?',
        ['b1', 'experiences'],
      ),
      w(
        'pt-na-vida',
        'na vida',
        'en la vida',
        'Nunca vi neve na vida.',
        'Nunca vi nieve en la vida.',
        ['b1', 'experiences'],
        { acceptedTranslations: ['en mi vida'] },
      ),
      w(
        'pt-inesquecivel',
        'inesquecível',
        'inolvidable',
        'A viagem para Ouro Preto foi inesquecível.',
        'El viaje a Ouro Preto fue inolvidable.',
        ['b1', 'experiences', 'adjectives'],
        { emoji: '✨' },
      ),
      w(
        'pt-o-sonho',
        'o sonho',
        'el sueño (lo que sueñas, una ilusión)',
        'O meu sonho é morar no exterior.',
        'Mi sueño es vivir en el extranjero.',
        ['b1', 'experiences', 'false-friends'],
        { acceptedTranslations: ['el sueño', 'la ilusión'], emoji: '💭' },
      ),
      w(
        'pt-realizar-um-sonho',
        'realizar um sonho',
        'cumplir un sueño',
        'No ano passado, realizei um sonho: corri uma maratona.',
        'El año pasado cumplí un sueño: corrí una maratón.',
        ['b1', 'experiences'],
        { acceptedTranslations: ['realizar un sueño', 'hacer realidad un sueño'] },
      ),
      w(
        'pt-experimentar',
        'experimentar',
        'probar (comida, ropa, algo nuevo)',
        'Você já experimentou acarajé?',
        '¿Ya probaste el acarajé?',
        ['b1', 'experiences', 'false-friends'],
        { acceptedTranslations: ['probar', 'probarse'] },
      ),
      w(
        'pt-o-exterior',
        'o exterior',
        'el extranjero (otro país)',
        'Morei dois anos no exterior.',
        'Viví dos años en el extranjero.',
        ['b1', 'experiences', 'travel'],
        { acceptedTranslations: ['el extranjero'], emoji: '✈️' },
      ),
      w(
        'pt-a-lingua',
        'a língua',
        'la lengua, el idioma',
        'No exterior, aprendi uma língua nova.',
        'En el extranjero aprendí un idioma nuevo.',
        ['b1', 'experiences', 'languages', 'false-friends'],
        { acceptedTranslations: ['el idioma', 'la lengua'], acceptedTexts: ['língua'] },
      ),
      w(
        'pt-tenho-feito',
        'tenho feito',
        'he estado haciendo',
        'O que você tem feito ultimamente?',
        '¿Qué has estado haciendo últimamente?',
        ['b1', 'grammar', 'perfeito-composto', 'false-friends'],
        { acceptedTranslations: ['vengo haciendo'], acceptedTexts: ['tem feito'] },
      ),
      w(
        'pt-tenho-estudado',
        'tenho estudado',
        'he estado estudiando',
        'Tenho estudado inglês todos os dias.',
        'He estado estudiando inglés todos los días.',
        ['b1', 'grammar', 'perfeito-composto'],
        { acceptedTranslations: ['vengo estudiando'] },
      ),
      w(
        'pt-me-surpreendeu',
        'me surpreendeu',
        'me sorprendió',
        'A cidade me surpreendeu: as pessoas são muito simpáticas.',
        'La ciudad me sorprendió: la gente es muy simpática.',
        ['b1', 'experiences', 'feelings'],
        { emoji: '😮' },
      ),
      w(
        'pt-emocionante',
        'emocionante',
        'emocionante, que da emoción',
        'Foi a experiência mais emocionante da minha vida.',
        'Fue la experiencia más emocionante de mi vida.',
        ['b1', 'experiences', 'adjectives'],
        { acceptedTranslations: ['que emociona', 'apasionante'] },
      ),
      w(
        'pt-nunca-mais',
        'nunca mais',
        'nunca más',
        'Nunca mais quero passar as férias em casa!',
        '¡Nunca más quiero pasar las vacaciones en casa!',
        ['b1', 'experiences'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Você já…?',
        objective:
          'Preguntar y contar experiencias sin fecha con el perfeito y já, nunca, alguma vez, na vida y pela primeira vez.',
        intro: {
          explanation:
            'Para preguntar si alguien vivió algo alguna vez, el portugués de Brasil usa el perfeito, el mismo tiempo que usas para ayer: Você já foi a Salvador? (¿Alguna vez fuiste a Salvador?). Já aquí no significa «ya» de tiempo, sino «alguna vez». Las respuestas: Já, sim! / Já fui. / Ainda não. / Nunca fui. Si en tu país dices «¿Has ido…?», ojo: el portugués no usa aquí un tiempo compuesto. Alguma vez refuerza la pregunta, na vida refuerza el nunca (Nunca vi neve na vida) y pela primeira vez marca la primera experiencia (pela = por + a).',
          examples: [
            { target: 'Você já foi a Salvador?', base: '¿Alguna vez fuiste a Salvador?' },
            {
              target: 'Vi neve pela primeira vez no Chile.',
              base: 'Vi nieve por primera vez en Chile.',
            },
          ],
        },
        takeaways: [
          'Preguntas por experiencias con Você já + perfeito? y respondes con já, ainda não o nunca.',
          'Usas pela primeira vez, alguma vez y na vida para dar detalles de una experiencia.',
        ],
        exercises: [
          ex.translationChoice(
            'pela primeira vez',
            'por primera vez',
            ['por última vez', 'otra vez', 'a veces'],
            ['pt-pela-primeira-vez'],
            { id: 'pt.ex.a4sjjfo3nad50a' },
          ),
          ex.fillBlank(
            'Você ___ foi a Salvador?',
            '¿Alguna vez fuiste a Salvador?',
            'já',
            ['ainda', 'mais', 'muito'],
            ['pt-alguma-vez'],
            {
              id: 'pt.ex.p7ugp87mf5xtq7',
              explanation:
                'En la pregunta por una experiencia, já significa «alguna vez»: Você já foi…? Ainda, mais o muito solas no tienen sentido aquí (ainda necesita não: Você ainda não foi?).',
            },
          ),
          ex.listenChoice(
            'Nunca vi neve na vida.',
            ['Nunca vi neve no Chile.', 'Já vi neve na vida.'],
            ['pt-na-vida'],
            { id: 'pt.ex.i00f915qxfkg7l' },
          ),
          ex.fillBlank(
            'Eu já ___ acarajé duas vezes.',
            'Ya comí acarajé dos veces.',
            'comi',
            ['tenho comido', 'comer', 'como'],
            ['pt-alguma-vez'],
            {
              id: 'pt.ex.w0wg8lghjqura2',
              explanation:
                'Una experiencia contada (dos veces) va en perfeito: comi. «Tenho comido» no es «he comido»: significa «he estado comiendo» (algo que se repite hasta hoy), comer es el infinitivo y como es presente.',
            },
          ),
          ex.matchPairs(
            [
              ['pela primeira vez', 'por primera vez'],
              ['alguma vez', 'alguna vez'],
              ['na vida', 'en la vida'],
              ['a experiência', 'la experiencia'],
            ],
            ['pt-pela-primeira-vez', 'pt-alguma-vez', 'pt-na-vida', 'pt-a-experiencia'],
            { id: 'pt.ex.4fp72b5qxso6p6' },
          ),
          question(
            'pt.ex.pmhpaxvzja5b6q',
            LISTA,
            '¿Qué hizo Bia en Buenos Aires?',
            'Vivió seis meses allí y aprendió un idioma nuevo',
            ['Se subió a un avión por primera vez', 'Probó el pulpo', 'Corrió una media maratón'],
            ['pt-o-exterior', 'pt-a-lingua'],
            'Bia escribe «Morei seis meses no exterior, em Buenos Aires, e aprendi uma língua nova». O exterior es «el extranjero» y a língua, «el idioma».',
          ),
          question(
            'pt.ex.7cd4tbztdthvn0',
            LISTA,
            '¿Qué cosa nunca hizo Bia?',
            'Ir al Carnaval de Salvador',
            ['Vivir en el extranjero', 'Correr una media maratón', 'Probar el pulpo'],
            ['pt-a-experiencia', 'pt-realizar-um-sonho'],
            'Bia escribe «Mas nunca fui ao Carnaval de Salvador. Está na minha lista para os 31!».',
          ),
          ex.orderWords(
            'Você alguma vez já andou de avião?',
            '¿Alguna vez te subiste a un avión?',
            ['pt-alguma-vez'],
            { id: 'pt.ex.m7q0ce0r2pque5' },
          ),
          ex.translateWrite(
            'Nunca vi el mar en la vida.',
            'Nunca vi o mar na vida.',
            ['pt-na-vida'],
            {
              id: 'pt.ex.adftb70ikxav5g',
              acceptedAnswers: ['Eu nunca vi o mar na vida.', 'Nunca na vida vi o mar.'],
            },
          ),
          ex.shortAnswer(
            'Você já foi a Recife?',
            '¿Fuiste alguna vez a Recife? (Responde que no, que nunca fuiste.)',
            'Não, nunca fui.',
            [
              'Nunca fui.',
              'Não, nunca fui a Recife.',
              'Não, eu nunca fui.',
              'Não, eu nunca fui a Recife.',
              'Nunca fui a Recife.',
              'Ainda não.',
              'Não, ainda não.',
            ],
            ['pt-alguma-vez'],
            { id: 'pt.ex.n9m10mjhi3foq1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Várias vezes',
        objective:
          'Contar cuántas veces hiciste algo, decir que probaste algo nuevo y valorar una experiencia (inesquecível, me surpreendeu).',
        intro: {
          explanation:
            'Falso amigo: experimentar significa «probar» (una comida, una ropa, algo nuevo): Você já experimentou acarajé? (¿Ya probaste el acarajé?). Para contar las veces: uma vez, duas vezes, várias vezes. Para valorar: foi inesquecível (inolvidable), foi emocionante (dio emoción). Me surpreendeu (me sorprendió) lleva el pronombre antes del verbo, como se habla en Brasil. Y otro falso amigo que ya conoces: esquisito no es «exquisito», sino «raro».',
          examples: [
            { target: 'Você já experimentou acarajé?', base: '¿Ya probaste el acarajé?' },
            {
              target: 'A cidade me surpreendeu: foi inesquecível.',
              base: 'La ciudad me sorprendió: fue inolvidable.',
            },
          ],
        },
        takeaways: [
          'Usas experimentar para probar comida o algo nuevo, y várias vezes para contar cuántas veces.',
          'Valoras una experiencia con inesquecível, emocionante y me surpreendeu.',
        ],
        exercises: [
          ex.translationChoice(
            'experimentar',
            'probar (comida, ropa, algo nuevo)',
            ['hacer un experimento', 'recordar', 'olvidar'],
            ['pt-experimentar'],
            { id: 'pt.ex.gkzn4zob94nfgp' },
          ),
          ex.fillBlank(
            'Você já ___ o pão de queijo de Minas?',
            '¿Ya probaste el pan de queso de Minas?',
            'experimentou',
            ['experimentei', 'experimentar', 'surpreendeu'],
            ['pt-experimentar'],
            {
              id: 'pt.ex.ppfjvecccwx5r0',
              explanation:
                'Con você va la forma de él / ella del perfeito: experimentou. Experimentei es «yo probé», experimentar es el infinitivo y surpreendeu es «sorprendió».',
            },
          ),
          ex.listenChoice(
            'Já comi várias vezes.',
            ['Já comi duas vezes.', 'Nunca comi na vida.'],
            ['pt-varias-vezes'],
            { id: 'pt.ex.z2qfks2s2pmnn3' },
          ),
          question(
            'pt.ex.0haea8m4zhsuhq',
            FESTA,
            '¿Qué le sorprendió a Rafa de Belo Horizonte?',
            'El frío',
            ['El pan de queso', 'Las fiestas', 'El tamaño de la ciudad'],
            ['pt-me-surpreendeu'],
            'Rafa dice «Mas uma coisa me surpreendeu: o frio!».',
          ),
          question(
            'pt.ex.16gw2pk02hor8j',
            FESTA,
            '¿Cuántas veces comió Rafa pan de queso?',
            'Varias veces',
            ['Nunca lo probó', 'Una sola vez', 'Solo en Manaus'],
            ['pt-varias-vezes', 'pt-experimentar'],
            'Tânia pregunta «você já experimentou o pão de queijo de Minas?» y Rafa responde «Já! Comi várias vezes».',
          ),
          question(
            'pt.ex.ik4tdcdiamqehx',
            FESTA,
            '¿Qué le propone Tânia a Rafa?',
            'Ir a Ouro Preto el sábado',
            [
              'Volver a Manaus en julio',
              'Comer pan de queso en su casa',
              'Ir a otra fiesta el sábado',
            ],
            ['pt-inesquecivel'],
            'Rafa dice «Nunca fui a uma cidade histórica» y Tânia responde «Então vamos no sábado! É uma experiência inesquecível».',
          ),
          ex.fillBlank(
            'A viagem para Ouro Preto foi ___: quero ir de novo!',
            'El viaje a Ouro Preto fue inolvidable: ¡quiero ir otra vez!',
            'inesquecível',
            ['esquisita', 'chata', 'horrível'],
            ['pt-inesquecivel'],
            {
              id: 'pt.ex.l3no5yhni2lhlr',
              skill: 'vocabulary',
              explanation:
                'Inesquecível (inolvidable) es positivo y va con «quero ir de novo». Esquisita no es «exquisita»: significa «rara»; chata (aburrida) y horrível no van con ganas de repetir.',
            },
          ),
          ex.matchPairs(
            [
              ['experimentar', 'probar (comida, ropa, algo nuevo)'],
              ['várias vezes', 'varias veces'],
              ['inesquecível', 'inolvidable'],
              ['me surpreendeu', 'me sorprendió'],
              ['emocionante', 'emocionante, que da emoción'],
            ],
            [
              'pt-experimentar',
              'pt-varias-vezes',
              'pt-inesquecivel',
              'pt-me-surpreendeu',
              'pt-emocionante',
            ],
            { id: 'pt.ex.5hytbjf39i8ktq' },
          ),
          ex.translateWrite(
            'Ya probé el acarajé varias veces.',
            'Já experimentei acarajé várias vezes.',
            ['pt-experimentar', 'pt-varias-vezes'],
            {
              id: 'pt.ex.v8q2ok3khz0old',
              acceptedAnswers: [
                'Eu já experimentei acarajé várias vezes.',
                'Já experimentei o acarajé várias vezes.',
                'Eu já experimentei o acarajé várias vezes.',
                'Já provei acarajé várias vezes.',
                'Eu já provei acarajé várias vezes.',
                'Já comi acarajé várias vezes.',
                'Eu já comi acarajé várias vezes.',
              ],
            },
          ),
          ex.shortAnswer(
            'Como foi a viagem?',
            '¿Cómo fue el viaje? (Responde que fue inolvidable.)',
            'Foi inesquecível!',
            [
              'Foi inesquecível.',
              'A viagem foi inesquecível!',
              'A viagem foi inesquecível.',
              'Foi uma viagem inesquecível!',
              'Foi uma viagem inesquecível.',
            ],
            ['pt-inesquecivel'],
            { id: 'pt.ex.611goq3zzmre61' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Sonhos e línguas',
        objective:
          'Hablar de sueños cumplidos y por cumplir, de vivir en el extranjero y de aprender una lengua.',
        intro: {
          explanation:
            'Falso amigo: o sonho es el sueño que deseas (o meu sonho é…), mientras que el sueño de dormir es o sono (estou com sono = tengo sueño). Cumplir un sueño se dice realizar um sonho. O exterior es «el extranjero»: morar no exterior (vivir en otro país). A língua es el idioma (aprender uma língua) y también la lengua del cuerpo. Repaso: con fecha o un hecho terminado usas el perfeito (Morei dois anos em Lisboa); para la escena o la costumbre, el imperfeito (Eu falava pouco espanhol).',
          examples: [
            {
              target: 'O meu sonho é morar no exterior.',
              base: 'Mi sueño es vivir en el extranjero.',
            },
            {
              target: 'No exterior, aprendi uma língua nova.',
              base: 'En el extranjero aprendí un idioma nuevo.',
            },
          ],
        },
        takeaways: [
          'Distingues o sonho (lo que deseas) de o sono (ganas de dormir) y dices realizar um sonho.',
          'Hablas de vivir no exterior y de aprender uma língua.',
        ],
        exercises: [
          ex.translationChoice(
            'o sonho',
            'el sueño (lo que sueñas, una ilusión)',
            ['las ganas de dormir', 'la sonrisa', 'el sonido'],
            ['pt-o-sonho'],
            { id: 'pt.ex.dku07l01wc41sv' },
          ),
          ex.fillBlank(
            'O meu ___ é conhecer o Canadá.',
            'Mi sueño es conocer Canadá.',
            'sonho',
            ['sono', 'sorriso', 'segredo'],
            ['pt-o-sonho'],
            {
              id: 'pt.ex.tlwfhep8hi71of',
              skill: 'vocabulary',
              explanation:
                'O sonho es el deseo, la ilusión. O sono es el sueño de dormir (estou com sono = tengo sueño): en español es una sola palabra, pero en portugués son dos. Sorriso es «sonrisa» y segredo, «secreto».',
            },
          ),
          ex.listenChoice(
            'Morei dois anos no exterior.',
            ['Morei dois anos no interior.', 'Moro dois anos no exterior.'],
            ['pt-o-exterior'],
            { id: 'pt.ex.445ltynz2g4pts' },
          ),
          question(
            'pt.ex.dppijgc04j2cyk',
            RADIO,
            '¿Dónde vio Luana nieve por primera vez?',
            'En Chile',
            ['En Lisboa', 'En Recife', 'En Canadá'],
            ['pt-pela-primeira-vez', 'pt-emocionante'],
            'Luana dice «Foi no Chile: vi neve pela primeira vez. Foi inesquecível!».',
          ),
          question(
            'pt.ex.4c31zt71septlq',
            RADIO,
            '¿Hablaba Luana español antes de vivir en Chile?',
            'No, nunca lo había estudiado y al principio fue difícil',
            ['Sí, lo hablaba muy bien', 'Sí, lo estudió en Recife', 'No, y todavía no lo habla'],
            ['pt-a-lingua'],
            'Luana responde «Não, nunca estudei antes. No começo foi difícil, mas hoje eu falo bem».',
          ),
          question(
            'pt.ex.vtsh0w16u054ro',
            RADIO,
            '¿Cuál es el sueño de Luana?',
            'Conocer Canadá',
            ['Vivir otra vez en Lisboa', 'Aprender español', 'Volver a Recife'],
            ['pt-o-sonho', 'pt-tenho-estudado', 'pt-tenho-feito'],
            'Luana dice «Tenho estudado inglês, porque o meu sonho é conhecer o Canadá».',
          ),
          ex.fillBlank(
            'No ano passado, eu ___ um sonho: corri uma maratona.',
            'El año pasado cumplí un sueño: corrí una maratón.',
            'realizei',
            ['experimentei', 'aprendi', 'andei'],
            ['pt-realizar-um-sonho'],
            {
              id: 'pt.ex.yoe6ciis00atxh',
              skill: 'vocabulary',
              explanation:
                'Cumplir un sueño es realizar um sonho (perfeito: realizei). Experimentei es «probé», aprendi es «aprendí» y andei, «anduve»: ninguno va con un sueño.',
            },
          ),
          ex.matchPairs(
            [
              ['o sonho', 'el sueño (lo que sueñas, una ilusión)'],
              ['realizar um sonho', 'cumplir un sueño'],
              ['o exterior', 'el extranjero (otro país)'],
              ['a língua', 'la lengua, el idioma'],
            ],
            ['pt-o-sonho', 'pt-realizar-um-sonho', 'pt-o-exterior', 'pt-a-lingua'],
            { id: 'pt.ex.qum08h95nktppg' },
          ),
          ex.translateWrite(
            'Mi sueño es vivir en el extranjero.',
            'O meu sonho é morar no exterior.',
            ['pt-o-sonho', 'pt-o-exterior'],
            {
              id: 'pt.ex.jvhq3rcffz0qs2',
              acceptedAnswers: [
                'Meu sonho é morar no exterior.',
                'O meu sonho é viver no exterior.',
                'Meu sonho é viver no exterior.',
                'O meu sonho é morar fora.',
                'Meu sonho é morar fora.',
              ],
            },
          ),
          ex.shortAnswer(
            'Você já morou no exterior?',
            '¿Viviste alguna vez en el extranjero? (Responde que sí, que viviste dos años en Lisboa.)',
            'Já, morei dois anos em Lisboa.',
            [
              'Sim, morei dois anos em Lisboa.',
              'Já! Morei dois anos em Lisboa.',
              'Morei dois anos em Lisboa.',
              'Já, sim. Morei dois anos em Lisboa.',
              'Sim, eu morei dois anos em Lisboa.',
              'Já, eu morei dois anos em Lisboa.',
            ],
            ['pt-o-exterior'],
            { id: 'pt.ex.92yf8jh0y67gpc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'O que você tem feito?',
        objective:
          'Decir qué vienes haciendo últimamente con el perfeito composto y no confundirlo con el «he hecho» español.',
        intro: {
          explanation:
            'Falso amigo de gramática: tenho feito, tenho estudado (ter en presente + participio) se parecen a «he hecho», «he estudiado», pero no significan lo mismo. En portugués es una acción que se repite desde hace un tiempo y sigue hasta hoy: «he estado haciendo», «vengo estudiando». O que você tem feito? = ¿Qué has estado haciendo (últimamente)? Para un hecho terminado («hoy he comido pizza», «ayer estudié») el portugués usa el perfeito simple: comi, estudei. El participio regular termina en -ado (estudado, trabalhado) o -ido (dormido, comido); fazer tiene participio irregular: feito.',
          examples: [
            {
              target: 'O que você tem feito ultimamente?',
              base: '¿Qué has estado haciendo últimamente?',
            },
            {
              target: 'Tenho estudado inglês todos os dias.',
              base: 'He estado estudiando inglés todos los días.',
            },
          ],
        },
        takeaways: [
          'Usas tenho feito, tenho estudado para lo que vienes haciendo desde hace un tiempo.',
          'Para un hecho terminado usas el perfeito simple (estudei, comi), no el composto.',
        ],
        exercises: [
          ex.translationChoice(
            'tenho feito',
            'he estado haciendo',
            ['había hecho', 'voy a hacer', 'hacía'],
            ['pt-tenho-feito'],
            { id: 'pt.ex.4fd2j7zm77x8ac' },
          ),
          ex.fillBlank(
            'Ultimamente eu ___ muito: todos os dias depois do trabalho.',
            'Últimamente he estado estudiando mucho: todos los días después del trabajo.',
            'tenho estudado',
            ['estudava', 'estudar'],
            ['pt-tenho-estudado'],
            {
              id: 'pt.ex.9ezvwb85nmfyzz',
              explanation:
                'Ultimamente + algo que se repite hasta hoy: perfeito composto, tenho estudado. Estudava es imperfeito (una costumbre del pasado que ya terminó), y el infinitivo estudar no va después de eu.',
            },
          ),
          ex.listenChoice(
            'O que você tem feito?',
            ['O que você tem feito hoje?', 'O que você fez ontem?'],
            ['pt-tenho-feito'],
            { id: 'pt.ex.z7w3cnnv0xjtll' },
          ),
          ex.fillBlank(
            'Ontem eu ___ cinco horas para a prova.',
            'Ayer estudié cinco horas para el examen.',
            'estudei',
            ['tenho estudado', 'estudo'],
            ['pt-tenho-estudado'],
            {
              id: 'pt.ex.4oshfniitnn93u',
              explanation:
                'Ontem marca un hecho terminado con fecha: perfeito simple, estudei. Tenho estudado es «he estado estudiando» (hasta hoy) y no va con ontem; estudo es presente.',
            },
          ),
          question(
            'pt.ex.hvjgrte2228m2n',
            CORREIO,
            '¿Cómo ha estado durmiendo Júlia en Salvador?',
            'Poco, porque está haciendo muchas cosas nuevas',
            ['Mucho, porque está de vacaciones', 'Bien, en un hotel tranquilo', 'No lo dice'],
            ['pt-tenho-feito'],
            'Júlia escribe «Tenho feito muitas coisas novas aqui e tenho dormido pouco, mas estou feliz».',
          ),
          question(
            'pt.ex.32sumlmvcumnmi',
            CORREIO,
            '¿Qué probó Júlia por primera vez?',
            'El acarajé',
            ['La capoeira', 'El pan de queso', 'La feijoada'],
            ['pt-experimentar', 'pt-pela-primeira-vez'],
            'Júlia escribe «Ontem experimentei acarajé pela primeira vez». De capoeira tomó dos clases, pero no dice que las probara por primera vez.',
          ),
          ex.matchPairs(
            [
              ['tenho feito', 'he estado haciendo'],
              ['tenho estudado', 'he estado estudiando'],
              ['nunca mais', 'nunca más'],
              ['a língua', 'la lengua, el idioma'],
            ],
            ['pt-tenho-feito', 'pt-tenho-estudado', 'pt-nunca-mais', 'pt-a-lingua'],
            { id: 'pt.ex.feha0hcdntfqcm' },
          ),
          ex.orderWords(
            'Tenho estudado inglês todos os dias.',
            'He estado estudiando inglés todos los días.',
            ['pt-tenho-estudado'],
            { id: 'pt.ex.rgp6g2u5fnxhi3' },
          ),
          ex.translateWrite(
            'Últimamente he estado trabajando mucho.',
            'Ultimamente tenho trabalhado muito.',
            ['pt-tenho-feito'],
            {
              id: 'pt.ex.vyqzmsnzcmv1dg',
              acceptedAnswers: [
                'Ultimamente eu tenho trabalhado muito.',
                'Tenho trabalhado muito ultimamente.',
                'Eu tenho trabalhado muito ultimamente.',
                'Ultimamente tenho trabalhado bastante.',
                'Ultimamente ando trabalhando muito.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você tem feito ultimamente?',
            '¿Qué has estado haciendo últimamente? (Responde que has estado estudiando portugués.)',
            'Tenho estudado português.',
            [
              'Eu tenho estudado português.',
              'Tenho estudado português!',
              'Ultimamente tenho estudado português.',
              'Tenho estudado português ultimamente.',
              'Ultimamente eu tenho estudado português.',
            ],
            ['pt-tenho-estudado', 'pt-tenho-feito'],
            { id: 'pt.ex.7tyg2e3aidyfw9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Uma experiência inesquecível',
        objective:
          'Entender y contar una experiencia completa: qué hiciste por primera vez, qué te sorprendió y qué vienes haciendo desde entonces.',
        intro: {
          explanation:
            'Para contar una experiencia combina todo: el perfeito para los hechos (fui, experimentei, assisti), el imperfeito para la escena (estava frio, as pessoas eram simpáticas), pela primeira vez para lo nuevo, me surpreendeu para lo inesperado, tenho feito para lo que vienes haciendo y nunca mais para cerrar con fuerza. Nunca mais significa «nunca más» y va antes del verbo: Nunca mais quero… Un correo a una amiga empieza con Querida… y termina con Beijos.',
          examples: [
            {
              target: 'Ontem experimentei acarajé pela primeira vez.',
              base: 'Ayer probé acarajé por primera vez.',
            },
            {
              target: 'Nunca mais quero passar as férias em casa!',
              base: '¡Nunca más quiero pasar las vacaciones en casa!',
            },
          ],
        },
        takeaways: [
          'Cuentas una experiencia con el perfeito, pela primeira vez, me surpreendeu y nunca mais.',
          'Entiendes una publicación y un correo sobre experiencias de vida.',
        ],
        exercises: [
          ex.translationChoice(
            'nunca mais',
            'nunca más',
            ['una vez más', 'todavía no', 'a veces'],
            ['pt-nunca-mais'],
            { id: 'pt.ex.os9qlx2dr9vn9n' },
          ),
          question(
            'pt.ex.t3qnt2l7a9ckkj',
            CORREIO,
            '¿Qué le sorprendió a Júlia de Salvador?',
            'Que la gente es muy simpática y hay música en todas partes',
            ['Que hace mucho frío', 'Que la comida no tiene picante', 'Que hay poca gente'],
            ['pt-me-surpreendeu'],
            'Júlia escribe «A cidade me surpreendeu: as pessoas são muito simpáticas e tem música em todo lugar».',
          ),
          ex.listenChoice(
            'Nunca mais quero passar as férias em casa!',
            ['Ainda quero passar as férias em casa!', 'Nunca quero passar as férias em casa!'],
            ['pt-nunca-mais'],
            { id: 'pt.ex.spglnphpscl4tx' },
          ),
          question(
            'pt.ex.tiw3hq60pvctam',
            LISTA,
            '¿Qué sueño cumplió Bia el año pasado?',
            'Correr una media maratón',
            ['Ir al Carnaval de Salvador', 'Vivir en Buenos Aires', 'Subirse a un avión'],
            ['pt-realizar-um-sonho', 'pt-o-exterior'],
            'Bia escribe «No ano passado, realizei um sonho: corri uma meia maratona».',
          ),
          ex.fillBlank(
            'Foi a experiência mais ___ da minha vida!',
            '¡Fue la experiencia más emocionante de mi vida!',
            'emocionante',
            ['cansado', 'pesado', 'atrasado'],
            ['pt-emocionante', 'pt-a-experiencia'],
            {
              id: 'pt.ex.0jh7dcbof0mlhr',
              skill: 'vocabulary',
              explanation:
                'Emocionante (que da emoción) sirve para masculino y femenino y concuerda con experiência. Cansado, pesado y atrasado son masculinos (no concuerdan con experiência) y no tienen sentido aquí.',
            },
          ),
          ex.fillBlank(
            'A cidade ___: as pessoas são muito simpáticas.',
            'La ciudad me sorprendió: la gente es muy simpática.',
            'me surpreendeu',
            ['me experimentou', 'me realizei'],
            ['pt-me-surpreendeu'],
            {
              id: 'pt.ex.bdvkjyv0r6km2d',
              explanation:
                'Me surpreendeu (me sorprendió), con el pronombre antes del verbo como en el habla de Brasil. «Me experimentou» sería «me probó» y «me realizei», «me realicé»: no tienen sentido con la ciudad.',
            },
          ),
          ex.orderWords(
            'Foi uma experiência inesquecível.',
            'Fue una experiencia inolvidable.',
            ['pt-a-experiencia', 'pt-inesquecivel'],
            { id: 'pt.ex.er57c3jtg2od4u' },
          ),
          ex.matchPairs(
            [
              ['nunca mais', 'nunca más'],
              ['emocionante', 'emocionante, que da emoción'],
              ['realizar um sonho', 'cumplir un sueño'],
              ['pela primeira vez', 'por primera vez'],
            ],
            ['pt-nunca-mais', 'pt-emocionante', 'pt-realizar-um-sonho', 'pt-pela-primeira-vez'],
            { id: 'pt.ex.dor405a36yjtfs' },
          ),
          ex.translateWrite(
            'Fue la experiencia más emocionante de mi vida.',
            'Foi a experiência mais emocionante da minha vida.',
            ['pt-emocionante', 'pt-a-experiencia'],
            {
              id: 'pt.ex.0hcwhfpwqziypa',
              acceptedAnswers: [
                'Foi a experiência mais emocionante da minha vida!',
                'Essa foi a experiência mais emocionante da minha vida.',
                'Foi a experiência mais emocionante de minha vida.',
              ],
            },
          ),
          ex.shortAnswer(
            'O que você fez pela primeira vez no ano passado?',
            '¿Qué hiciste por primera vez el año pasado? (Responde que te subiste a un avión por primera vez.)',
            'Andei de avião pela primeira vez.',
            [
              'Eu andei de avião pela primeira vez.',
              'No ano passado, andei de avião pela primeira vez.',
              'Andei de avião pela primeira vez no ano passado.',
              'Viajei de avião pela primeira vez.',
              'Eu viajei de avião pela primeira vez.',
            ],
            ['pt-pela-primeira-vez'],
            { id: 'pt.ex.bvn7oleoiozs5y' },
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

const PERFEITO =
  'fui|foi|fiz|fez|comi|vi|conheci|viajei|morei|experimentei|andei|aprendi|assisti|realizei|corri|estive|tive|passei|gostei|adorei';

/** Tareas de escritura de la unidad (docs/PT_B1.md). */
export const PT_B1_U01_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'pt.b1.wt.experiencia',
    kind: 'guided',
    codes: [],
    lesson: 'pt-b1-u01-l05',
    title: 'Una experiencia inolvidable',
    instructions:
      'Cuenta una experiencia inolvidable de tu vida (real o inventada): dónde fue, qué hiciste por primera vez, qué te sorprendió y si lo quieres repetir. Usa el perfeito y por lo menos uno de estos marcadores: já, nunca, pela primeira vez.',
    prompts: [
      'Qual foi a experiência mais emocionante da sua vida?',
      'O que você fez pela primeira vez?',
      'O que te surpreendeu?',
    ],
    requirements: [
      {
        id: 'perfeito',
        label: 'Usas el perfeito (fui, fiz, experimentei, conheci…)',
        kind: 'pattern',
        patterns: [[PERFEITO]],
      },
      {
        id: 'marker',
        label: 'Usas já, nunca o pela primeira vez',
        kind: 'pattern',
        patterns: [['já'], ['nunca'], ['pela', 'primeira', 'vez']],
      },
      {
        id: 'feeling',
        label: 'Dices cómo fue (inesquecível, emocionante, me surpreendeu…)',
        kind: 'pattern',
        patterns: [['inesquecível|emocionante|surpreendeu']],
      },
      ...common(5),
    ],
    model:
      'A experiência mais emocionante da minha vida foi uma viagem para Salvador, no ano passado. Andei de avião pela primeira vez. Em Salvador, experimentei acarajé e assisti a duas aulas de capoeira. A cidade me surpreendeu: as pessoas são muito simpáticas. Foi inesquecível e nunca mais quero passar as férias em casa!',
    checklist: [
      'Uso el perfeito para los hechos (fui, experimentei, assisti).',
      'Uso já, nunca o pela primeira vez como en portugués, sin tiempo compuesto.',
      'No uso tenho feito para algo que hice una sola vez.',
    ],
  },
];
