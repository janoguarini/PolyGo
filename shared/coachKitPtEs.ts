/**
 * Kit del Coach para portugués de hispanohablantes (pt<es): textos de sus patrones en español neutro
 * con «tú», banco de ejercicios A1–A2 escrito a mano (cada frase practica UN patrón de
 * errorPatternsPtEs.ts) y diagnóstico exprés. Se registra solo al importarse.
 *
 * Las frases en portugués siguen el estilo del curso (content/pt: variante de Brasil, «você», artículo
 * delante de los nombres: «O Lucas é meu amigo»).
 */
import { duel, registerCoachKit, type CoachKit, type DrillSet } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { falseFriendOf, ptConjugationOf } from './errorPatternsPtEs';

const { q } = coachText('es');

/** Lo que significa cada expresión del curso (para «Confundes «obrigado» con «por favor»»). */
const EXPRESSION_MEANING: Record<string, string> = {
  oi: 'hola',
  olá: 'hola',
  tchau: 'adiós',
  'bom dia': 'buenos días',
  'boa tarde': 'buenas tardes',
  'boa noite': 'buenas noches',
  obrigado: 'gracias',
  obrigada: 'gracias',
  'muito obrigado': 'muchas gracias',
  'muito obrigada': 'muchas gracias',
  'por favor': 'por favor',
  'de nada': 'de nada',
  desculpa: 'perdón',
  desculpe: 'disculpe',
  'com licença': 'con permiso',
  prazer: 'mucho gusto',
  'muito prazer': 'mucho gusto',
  'até logo': 'hasta luego',
  'até amanhã': 'hasta mañana',
  'até mais': 'hasta luego',
  'tudo bem': '¿todo bien?, ¿cómo estás?',
  'bem-vindo': 'bienvenido',
  'bem-vinda': 'bienvenida',
};

const same = (title: (g: string, e: string) => string, explain: string): Copy => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};

const varied = (s: Parameters<Copy>[0]) => new Set(s.examples.map((x) => x.expected)).size > 1;

const CATALOG: Record<string, Copy> = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING[a];
    const mb = EXPRESSION_MEANING[b];
    if (ma && mb) {
      return {
        title: `Confundes ${q(a)} con ${q(b)}`,
        explain: `${q(a)} es ${q(ma)}; ${q(b)} es ${q(mb)}.`,
      };
    }
    return coachText('es').generic.confusion!(s, target);
  },
  'pt.verb_person': (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? '';
    const table = ptConjugationOf(g, e, word);
    const explain = table
      ? `Cada persona tiene su forma: ${table}. Con «você» el verbo va como con «ele»: você é, você tem.`
      : 'Cada persona tiene su forma: eu falo, você/ele/ela fala, nós falamos, vocês/eles/elas falam. Con «você» el verbo va como con «ele».';
    if (varied(s)) return { title: 'Mezclas las personas del verbo', explain };
    if (ptConjugationOf(word) && !ptConjugationOf(g)) {
      return { title: `${q(word)} es ${q(e)}, no ${q(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'pt.gostar_de': same(
    (g, e) => `Con gostar va «de»: ${q(e)}, no ${q(g)}`,
    'Gostar funciona al revés que «gustar»: la persona es el sujeto y lo que gusta va con «de». Eu gosto de chocolate, ela gosta do Brasil, você gosta de dançar? Nunca «me gosta».',
  ),
  'pt.contraction': same(
    (g, e) => `${q(g)} se dice ${q(e)}`,
    'En portugués em, de, a y por se juntan con el artículo: em + o = no, em + a = na, de + o = do, de + a = da, a + a = à, por + o = pelo. Eu moro no Brasil, a casa da Ana, vou à praia.',
  ),
  'pt.gender_es': same(
    (g, e) => `En portugués es ${q(e)}, no ${q(g)}`,
    'Algunas palabras cambian de género respecto del español: o leite, o sangue, o nariz, o mel; a viagem, a árvore, a ponte, a dor, a cor, a mensagem. Casi todas las que terminan en -agem son femeninas.',
  ),
  'pt.gender': same(
    (g, e) => `Cambias el género: ${q(g)} en lugar de ${q(e)}`,
    'Como en español, el artículo y el adjetivo concuerdan con la palabra: o livro novo, a casa nova, ela é brasileira. Ojo con meu/minha y um/uma: minha mãe, uma amiga.',
  ),
  'pt.spanish_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español: «y» es «e», «muy» es «muito», «pero» es «mas», «con» es «com» y «hay» es «tem». Lee la frase en voz baja antes de enviarla.',
    };
  },
  'pt.spelling_es': same(
    (g, e) => `Escribes ${q(g)} en lugar de ${q(e)}`,
    'Escribes la palabra como en español. En portugués la ñ es «nh» (amanhã), la ll es «lh» (mulher), -ción es -ção (canção), -dad es -dade (cidade), -ble es -vel (possível) y el plural de los verbos termina en -m (eles falam).',
  ),
  'pt.accent': same(
    (g, e) => `La tilde: ${q(g)} en lugar de ${q(e)}`,
    'En portugués la tilde cambia la palabra: e (y) y é (es), esta (esta) y está (está), nao no existe: es «não». La ~ marca el sonido nasal: mão, irmã, pão.',
  ),
  'pt.false_friend': (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = falseFriendOf(word);
    if (!ff) {
      return {
        title: `Falso amigo: ${q(word)}`,
        explain: `${q(word)} se parece al español, pero significa otra cosa.`,
      };
    }
    return {
      title: `Falso amigo: ${q(ff.word)} significa ${q(ff.means)}`,
      explain: `Se parece a ${q(ff.looksLike)}, pero no es lo mismo. Para decir ${q(ff.looksLike)}: ${q(ff.rightShow)}.`,
    };
  },
};

const SHORT: Record<string, string> = {
  'pt.verb_person': 'Persona del verbo',
  'pt.gostar_de': 'gostar de',
  'pt.contraction': 'no / da / à',
  'pt.gender_es': 'Género distinto',
  'pt.gender': 'Género',
  'pt.spanish_leak': 'Sin español',
  'pt.spelling_es': 'Cómo se escribe',
  'pt.accent': 'Tildes',
  'pt.false_friend': 'Falso amigo',
};

const DRILLS: Record<string, DrillSet> = {
  'pt.verb_person': {
    duels: [
      duel('Você ___ brasileiro?', 'é', ['sou', 'são'], '¿Eres brasileño?'),
      duel('Nós ___ dois filhos.', 'temos', ['tem', 'têm'], 'Tenemos dos hijos.'),
      duel('Meus pais ___ em Recife.', 'moram', ['mora'], 'Mis padres viven en Recife.'),
      duel('Eu ___ português.', 'falo', ['fala'], 'Hablo portugués.'),
      duel('Vocês ___ à praia amanhã?', 'vão', ['vai', 'vamos'], '¿Van a la playa mañana?'),
      duel('Ela não ___ nadar.', 'sabe', ['sei'], 'Ella no sabe nadar.'),
    ],
    builds: [
      { sentence: 'Nós moramos em Salvador.', help: 'Vivimos en Salvador.' },
      { sentence: 'Você tem um gato preto.', help: 'Tienes un gato negro.' },
    ],
  },
  'pt.gostar_de': {
    duels: [
      duel('Eu ___ chocolate.', 'gosto de', ['gosto'], 'Me gusta el chocolate.'),
      duel('Ela ___ futebol.', 'gosta de', ['gosta o'], 'Le gusta el fútbol.'),
      duel('Você ___ dançar?', 'gosta de', ['gosta'], '¿Te gusta bailar?'),
      duel(
        'Nós ___ música brasileira.',
        'gostamos de',
        ['nos gosta'],
        'Nos gusta la música brasileña.',
      ),
      duel('Eu gosto ___ Brasil.', 'do', ['o'], 'Me gusta Brasil.'),
    ],
    builds: [
      { sentence: 'Eu gosto de café.', help: 'Me gusta el café.' },
      { sentence: 'Meu irmão gosta de gatos.', help: 'A mi hermano le gustan los gatos.' },
    ],
  },
  'pt.contraction': {
    duels: [
      duel('Eu moro ___ Brasil.', 'no', ['em o'], 'Vivo en Brasil.'),
      duel('A casa ___ Ana é grande.', 'da', ['de a'], 'La casa de Ana es grande.'),
      duel('Vamos ___ praia?', 'à', ['a a'], '¿Vamos a la playa?'),
      duel('O livro está ___ mesa.', 'na', ['em a'], 'El libro está en la mesa.'),
      duel('Eu vou ___ cinema.', 'ao', ['a o'], 'Voy al cine.'),
      duel('Passamos ___ parque.', 'pelo', ['por o'], 'Pasamos por el parque.'),
    ],
    builds: [
      { sentence: 'A Júlia mora no Rio.', help: 'Júlia vive en Río.' },
      { sentence: 'Eu vou à escola de ônibus.', help: 'Voy a la escuela en autobús.' },
    ],
  },
  'pt.gender_es': {
    duels: [
      duel('___ leite está frio.', 'O', ['A'], 'La leche está fría.'),
      duel('___ viagem foi ótima.', 'A', ['O'], 'El viaje fue excelente.'),
      duel('Gosto muito ___ cor azul.', 'da', ['do'], 'Me gusta mucho el color azul.'),
      duel('Recebi ___ mensagem do Lucas.', 'a', ['o'], 'Recibí el mensaje de Lucas.'),
      duel('Tem ___ árvore grande no jardim.', 'uma', ['um'], 'Hay un árbol grande en el jardín.'),
      duel('Estou com ___ dor de cabeça.', 'uma', ['um'], 'Tengo dolor de cabeza.'),
    ],
    builds: [
      { sentence: 'A viagem foi longa.', help: 'El viaje fue largo.' },
      { sentence: 'O leite está na geladeira.', help: 'La leche está en el refrigerador.' },
    ],
  },
  'pt.gender': {
    duels: [
      duel('___ casa é nova.', 'A', ['O'], 'La casa es nueva.'),
      duel('A Júlia é ___.', 'brasileira', ['brasileiro'], 'Júlia es brasileña.'),
      duel('Esta é ___ irmã.', 'minha', ['meu'], 'Esta es mi hermana.'),
      duel('Tenho ___ amiga em Lisboa.', 'uma', ['um'], 'Tengo una amiga en Lisboa.'),
      duel('O quarto é muito ___.', 'pequeno', ['pequena'], 'El cuarto es muy pequeño.'),
      duel('Ela é ___.', 'espanhola', ['espanhol'], 'Ella es española.'),
    ],
    builds: [
      { sentence: 'Minha mãe é professora.', help: 'Mi madre es profesora.' },
      { sentence: 'O carro novo é vermelho.', help: 'El auto nuevo es rojo.' },
    ],
  },
  'pt.spanish_leak': {
    duels: [
      duel('O Pedro ___ a Ana são amigos.', 'e', ['y'], 'Pedro y Ana son amigos.'),
      duel('A casa é ___ grande.', 'muito', ['muy'], 'La casa es muy grande.'),
      duel('Quero chá, ___ não café.', 'mas', ['pero'], 'Quiero té, pero no café.'),
      duel('Vou ao cinema ___ meus amigos.', 'com', ['con'], 'Voy al cine con mis amigos.'),
      duel('___ um banco aqui perto?', 'Tem', ['Hay'], '¿Hay un banco cerca de aquí?'),
      duel('___ sou de Lima.', 'Eu', ['Yo'], 'Soy de Lima.'),
    ],
    builds: [
      { sentence: 'Eu e minha irmã somos altas.', help: 'Mi hermana y yo somos altas.' },
      { sentence: 'Tem muita gente na rua.', help: 'Hay mucha gente en la calle.' },
    ],
  },
  'pt.spelling_es': {
    duels: [
      duel('Eu gosto desta ___.', 'canção', ['canción'], 'Me gusta esta canción.'),
      duel('São Paulo é uma ___ enorme.', 'cidade', ['ciudad'], 'São Paulo es una ciudad enorme.'),
      duel('Até ___!', 'amanhã', ['mañana'], '¡Hasta mañana!'),
      duel('A ___ do Pedro é médica.', 'mulher', ['mujer'], 'La esposa de Pedro es médica.'),
      duel('Eles ___ português.', 'falam', ['falan'], 'Ellos hablan portugués.'),
      duel('Não é ___.', 'possível', ['posible'], 'No es posible.'),
    ],
    builds: [
      { sentence: 'A cidade tem uma estação nova.', help: 'La ciudad tiene una estación nueva.' },
      { sentence: 'Eles falam espanhol.', help: 'Ellos hablan español.' },
    ],
  },
  'pt.accent': {
    duels: [
      duel('Ela ___ brasileira.', 'é', ['e'], 'Ella es brasileña.'),
      duel('Eu ___ falo alemão.', 'não', ['nao'], 'No hablo alemán.'),
      duel('Onde ___ o banheiro?', 'está', ['esta'], '¿Dónde está el baño?'),
      duel('O Lucas ___ a Ana são irmãos.', 'e', ['é'], 'Lucas y Ana son hermanos.'),
      duel('Minha ___ mora em Belém.', 'irmã', ['irma'], 'Mi hermana vive en Belém.'),
      duel('Quero um ___ com queijo.', 'pão', ['pao'], 'Quiero un pan con queso.'),
    ],
    builds: [
      { sentence: 'A Ana não é médica.', help: 'Ana no es médica.' },
      { sentence: 'Minha irmã está em casa.', help: 'Mi hermana está en casa.' },
    ],
  },
  'pt.false_friend': {
    duels: [
      duel('Qual é o seu ___? Silva.', 'sobrenome', ['apelido'], '¿Cuál es tu apellido? Silva.'),
      duel(
        'Eu trabalho num ___ no centro.',
        'escritório',
        ['oficina'],
        'Trabajo en una oficina en el centro.',
      ),
      duel('Vamos ___ às oito?', 'jantar', ['cena'], '¿Cenamos a las ocho?'),
      duel('Quero um ___ de água.', 'copo', ['vaso'], 'Quiero un vaso de agua.'),
      duel('Este bolo está ___!', 'delicioso', ['esquisito'], '¡Este pastel está exquisito!'),
      duel(
        'Deixei uma ___ para o garçom.',
        'gorjeta',
        ['propina'],
        'Le dejé una propina al mesero.',
      ),
    ],
    builds: [
      { sentence: 'Meu sobrenome é Costa.', help: 'Mi apellido es Costa.' },
      { sentence: 'Ela trabalha num escritório.', help: 'Ella trabaja en una oficina.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'pt.verb_person',
      sentence: 'Nós ___ estudantes.',
      answer: 'somos',
      wrong: ['são'],
      help: 'Somos estudiantes.',
    },
    {
      kind: 'choice',
      pattern: 'pt.gostar_de',
      sentence: 'Eu ___ futebol.',
      answer: 'gosto de',
      wrong: ['gosto'],
      help: 'Me gusta el fútbol.',
    },
    {
      kind: 'choice',
      pattern: 'pt.contraction',
      sentence: 'Eu moro ___ Argentina.',
      answer: 'na',
      wrong: ['em a'],
      help: 'Vivo en Argentina.',
    },
    {
      kind: 'choice',
      pattern: 'pt.spanish_leak',
      sentence: 'Eu falo espanhol ___ português.',
      answer: 'e',
      wrong: ['y'],
      help: 'Hablo español y portugués.',
    },
    {
      kind: 'choice',
      pattern: 'pt.accent',
      sentence: 'O Lucas ___ meu amigo.',
      answer: 'é',
      wrong: ['e'],
      help: 'Lucas es mi amigo.',
    },
    {
      kind: 'write',
      source: 'A mi madre le gusta el té.',
      answer: 'Minha mãe gosta de chá.',
      accepted: ['A minha mãe gosta de chá.'],
    },
  ],
  // A2 en adelante: el género distinto, los falsos amigos y cómo se escribe.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'pt.gender_es',
      sentence: '___ viagem foi muito boa.',
      answer: 'A',
      wrong: ['O'],
      help: 'El viaje fue muy bueno.',
    },
    {
      kind: 'choice',
      pattern: 'pt.false_friend',
      sentence: 'Meu ___ é Oliveira.',
      answer: 'sobrenome',
      wrong: ['apelido'],
      help: 'Mi apellido es Oliveira.',
    },
    {
      kind: 'choice',
      pattern: 'pt.spelling_es',
      sentence: 'Moro numa ___ pequena.',
      answer: 'cidade',
      wrong: ['ciudad'],
      help: 'Vivo en una ciudad pequeña.',
    },
    {
      kind: 'choice',
      pattern: 'pt.contraction',
      sentence: 'Ontem eu fui ___ praia.',
      answer: 'à',
      wrong: ['a a'],
      help: 'Ayer fui a la playa.',
    },
    {
      kind: 'choice',
      pattern: 'pt.gostar_de',
      sentence: 'Meus filhos ___ sorvete.',
      answer: 'gostam de',
      wrong: ['les gosta'],
      help: 'A mis hijos les gusta el helado.',
    },
    {
      kind: 'write',
      source: 'Ayer fui a la playa con mis amigos.',
      answer: 'Ontem eu fui à praia com meus amigos.',
      accepted: [
        'Ontem fui à praia com meus amigos.',
        'Ontem eu fui à praia com os meus amigos.',
        'Ontem fui à praia com os meus amigos.',
        'Eu fui à praia com meus amigos ontem.',
      ],
    },
  ],
};

registerCoachKit('pt', 'es', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
