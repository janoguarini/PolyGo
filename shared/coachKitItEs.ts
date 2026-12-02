/**
 * Kit del Coach para italiano de hispanohablantes (it<es): textos de sus patrones en español neutro
 * con «tú», banco de ejercicios A1–A2 escrito a mano (cada frase practica UN patrón de
 * errorPatternsItEs.ts) y diagnóstico exprés. Se registra solo al importarse.
 */
import { duel, registerCoachKit, type CoachKit, type DrillSet } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { conjugationOf, IT_FALSE_FRIENDS } from './errorPatternsItEs';

const { q } = coachText('es');

/** «ho letto», «sono andata»: el passato prossimo en una palabra de la opción. */
const PASSATO = /^(ho|hai|ha|abbiamo|avete|hanno|sono|sei|è|siamo|siete)\s+\S+$/i;

/** Lo que significa cada expresión del curso (para «Confundes «prego» con «a presto»»). */
const EXPRESSION_MEANING: Record<string, string> = {
  ciao: 'hola o adiós, entre amigos',
  buongiorno: 'buenos días',
  buonasera: 'buenas tardes o buenas noches, al saludar',
  buonanotte: 'buenas noches, al irse a dormir',
  arrivederci: 'adiós',
  'a presto': 'hasta pronto',
  'a dopo': 'hasta luego',
  'a domani': 'hasta mañana',
  prego: 'de nada (o «adelante», al ofrecer algo)',
  grazie: 'gracias',
  piacere: 'mucho gusto',
  scusa: 'perdón (a un amigo)',
  scusi: 'perdón (de usted)',
  'per favore': 'por favor',
  salve: 'hola, más formal',
};

const same = (title: (g: string, e: string) => string, explain: string): Copy => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};

const CATALOG: Record<string, Copy> = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING[a];
    const mb = EXPRESSION_MEANING[b];
    if (ma && mb) {
      return {
        title: `Confundes ${q(a)} con ${q(b)}`,
        explain: `${q(a)} es ${ma}; ${q(b)} es ${mb}.`,
      };
    }
    return coachText('es').generic.confusion!(s, target);
  },
  'it.aux_choice': same(
    (g, e) => `Usas ${q(g)} en lugar de ${q(e)} en el pasado`,
    'La mayoría de los verbos forman el passato prossimo con «avere»: ho dormito, ho mangiato. Con «essere» van los de movimiento o cambio (sono andato, è nata) y los reflexivos (mi sono alzato).',
  ),
  'it.aux_missing': same(
    (_, e) => `Te falta ${q(e)} antes del participio`,
    'En español el pasado es una sola palabra (hablé). En italiano el passato prossimo lleva dos: ho parlato, sono andato.',
  ),
  'it.participle': (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Con ho/ha no usas el participio'
        : `Con ho/ha usas ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Después de ho, hai, ha… va el participio: ho fatto, ho preso, ho parlato. No el presente (faccio, prendo, parlo).',
    };
  },
  'it.passato': (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? '';
    const explain =
      '«Ho + participio» es el pasado que más se usa en italiano: «ho letto» es «leí» y «ho visto» es «vi». Con ieri, sabato o la settimana scorsa va este pasado.';
    // Elegir el significado de «ho letto»: lo leyó como presente.
    if (PASSATO.test(word)) return { title: `${q(word)} es pasado: ${q(e)}`, explain };
    return { title: `Te quedas en presente: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'it.verb_person': (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? '';
    const table = conjugationOf(g, e, word);
    const explain = table
      ? `Cada persona tiene su forma: ${table}.`
      : 'Cada persona tiene su forma: io parlo, tu parli, lui/lei parla, noi parliamo, voi parlate, loro parlano.';
    // Varios verbos o personas distintas: la regla, no un solo caso.
    if (new Set(s.examples.map((x) => x.expected)).size > 1) {
      return { title: 'Mezclas las personas del verbo', explain };
    }
    // Elegir el significado de «hanno»: la palabra italiana es el par, lo elegido está en español.
    if (conjugationOf(word) && !conjugationOf(g)) {
      return { title: `${q(word)} es ${q(e)}, no ${q(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'it.lui_lei': () => ({
    title: 'Confundes «lui» y «lei»',
    explain:
      'Parece al revés, pero «lui» es él y «lei» es ella. «Lei» con mayúscula también es «usted».',
  }),
  'it.spanish_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español: «y» es «e», «que» es «che», «bueno» es «buono». Lee la frase en voz baja antes de enviarla.',
    };
  },
  'it.spelling_c': same(
    (g, e) => `Escribes ${q(g)} en lugar de ${q(e)}`,
    'En italiano «ci» y «ce» suenan como «chi» y «che» del español: arrivederci, cena. Con h, «chi» y «che» suenan como «qui» y «que»: chiave, perché.',
  ),
  'it.spelling_bv': same(
    (g, e) => `Escribes ${q(g)} en lugar de ${q(e)}`,
    'En español la b y la v suenan igual; en italiano no, y cada palabra lleva la suya: arrivederci, bevuto, vino, bambino.',
  ),
  'it.double_consonant': same(
    (g, e) => `Te falta la doble: ${q(g)} en lugar de ${q(e)}`,
    'En italiano las consonantes dobles se escriben y se pronuncian más largas: mamma, tutto, bella, notte. Cambian el significado: «nono» es noveno y «nonno», abuelo.',
  ),
  'it.spelling_gn_gli': same(
    (g, e) => `Escribes ${q(g)} en lugar de ${q(e)}`,
    'La ñ del español se escribe «gn» en italiano (spagnolo, montagna). Y donde el español tiene «li» o «j» suele ir «gli»: familia → famiglia, hijo → figlio.',
  ),
  'it.gender': same(
    (g, e) => `Cambias el género: ${q(g)} en lugar de ${q(e)}`,
    'La palabra tiene que coincidir con la persona o la cosa: un ragazzo simpatico, una ragazza simpatica. Fíjate en el artículo (il/la, un/una).',
  ),
  'it.article_form': same(
    (g, e) => `Usas ${q(g)} en lugar de ${q(e)}`,
    'Antes de s + consonante, z, ps y gn va «lo» (lo studente, lo zaino) y en plural «gli». Antes de vocal va «l’» (l’amico), y en plural también «gli» (gli amici).',
  ),
  'it.possessive_article': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Te falta ${q(e)} antes del posesivo` : `Sobra ${q(g)} con un familiar`,
      explain:
        'En italiano el posesivo lleva artículo: la mia casa, il tuo libro, i miei amici. Sin artículo sólo con un familiar en singular: mia sorella, tuo padre.',
    };
  },
  'it.false_friend': (s) => {
    const [word, looks] = s.pair ?? pairOf(s);
    const ff = IT_FALSE_FRIENDS[word];
    if (!ff) {
      return {
        title: `Falso amigo: ${q(word)}`,
        explain: `${q(word)} se parece al español, pero significa otra cosa.`,
      };
    }
    const right = ff.right?.[0];
    return {
      title: `Falso amigo: ${q(word)} significa ${q(ff.means)}`,
      explain: `Se parece a ${q(looks || ff.looksLike)}, pero no es lo mismo.${
        right ? ` Para decir ${q(ff.looksLike)}: ${q(right)}.` : ''
      }`,
    };
  },
};

const SHORT: Record<string, string> = {
  'it.aux_choice': 'avere / essere',
  'it.aux_missing': 'ho + participio',
  'it.participle': 'Participio',
  'it.passato': 'Passato prossimo',
  'it.verb_person': 'Persona del verbo',
  'it.lui_lei': 'lui / lei',
  'it.spanish_leak': 'Sin español',
  'it.spelling_c': 'ci / chi',
  'it.spelling_bv': 'b / v',
  'it.double_consonant': 'Dobles',
  'it.spelling_gn_gli': 'gn / gli',
  'it.gender': 'Género',
  'it.article_form': 'il / lo / gli',
  'it.possessive_article': 'la mia / mia',
  'it.false_friend': 'Falso amigo',
};

const DRILLS: Record<string, DrillSet> = {
  'it.aux_choice': {
    duels: [
      duel('Ieri ___ andata al mare.', 'sono', ['ho'], 'Ayer fui a la playa.'),
      duel('Sabato ___ dormito fino a tardi.', 'ho', ['sono'], 'El sábado dormí hasta tarde.'),
      duel('Marco ___ arrivato alle nove.', 'è', ['ha'], 'Marco llegó a las nueve.'),
      duel('Noi ___ mangiato una pizza.', 'abbiamo', ['siamo'], 'Comimos una pizza.'),
      duel('Le amiche ___ uscite insieme.', 'sono', ['hanno'], 'Las amigas salieron juntas.'),
      duel('Mi ___ alzato presto.', 'sono', ['ho'], 'Me levanté temprano.'),
    ],
    builds: [
      { sentence: 'Sono andata al cinema.', help: 'Fui al cine.' },
      { sentence: 'Ho dormito molto bene.', help: 'Dormí muy bien.' },
      { sentence: 'Marco è tornato a casa.', help: 'Marco volvió a casa.' },
    ],
  },
  'it.aux_missing': {
    duels: [
      duel('Ieri ___ con mia sorella.', 'ho parlato', ['parlato'], 'Ayer hablé con mi hermana.'),
      duel(
        'La settimana scorsa ___ a Roma.',
        'sono andato',
        ['andato'],
        'La semana pasada fui a Roma.',
      ),
      duel('Stamattina ___ un caffè.', 'ho bevuto', ['bevuto'], 'Esta mañana tomé un café.'),
      duel(
        'Ieri sera ___ un bel film.',
        'abbiamo visto',
        ['visto'],
        'Anoche vimos una buena película.',
      ),
      duel('Domenica ___ la spesa.', 'ho fatto', ['fatto'], 'El domingo hice las compras.'),
    ],
    builds: [
      { sentence: 'Ho parlato con Luca.', help: 'Hablé con Luca.' },
      { sentence: 'Abbiamo mangiato molto.', help: 'Comimos mucho.' },
    ],
  },
  'it.participle': {
    duels: [
      duel(
        'Ho ___ la spesa al supermercato.',
        'fatto',
        ['faccio', 'fare'],
        'Hice las compras en el supermercado.',
      ),
      duel('Hai ___ il libro?', 'letto', ['leggi', 'leggere'], '¿Leíste el libro?'),
      duel(
        'Abbiamo ___ il treno delle otto.',
        'preso',
        ['prendiamo', 'prendere'],
        'Tomamos el tren de las ocho.',
      ),
      duel(
        'Ho ___ una lettera a mia nonna.',
        'scritto',
        ['scrivo', 'scrivere'],
        'Le escribí una carta a mi abuela.',
      ),
      duel('Che cosa hai ___?', 'detto', ['dici', 'dire'], '¿Qué dijiste?'),
      duel('Ho ___ la porta.', 'aperto', ['apro', 'aprire'], 'Abrí la puerta.'),
    ],
    builds: [
      { sentence: 'Ho fatto colazione.', help: 'Desayuné.' },
      { sentence: 'Hai visto Marco?', help: '¿Viste a Marco?' },
    ],
  },
  'it.passato': {
    duels: [
      duel('Ieri ___ un libro.', 'ho letto', ['leggo'], 'Ayer leí un libro.'),
      duel('Sabato ___ un bel film.', 'ho visto', ['vedo'], 'El sábado vi una buena película.'),
      duel(
        'La settimana scorsa ___ a Milano.',
        'siamo andati',
        ['andiamo'],
        'La semana pasada fuimos a Milán.',
      ),
      duel('Ieri sera ___ la pizza.', 'abbiamo mangiato', ['mangiamo'], 'Anoche comimos pizza.'),
      duel(
        'L’anno scorso ___ in Italia.',
        'ho lavorato',
        ['lavoro'],
        'El año pasado trabajé en Italia.',
      ),
    ],
    builds: [
      { sentence: 'Ho visto un bel film.', help: 'Vi una buena película.' },
      { sentence: 'Abbiamo mangiato la pizza.', help: 'Comimos la pizza.' },
    ],
  },
  'it.verb_person': {
    duels: [
      duel('Tu ___ di Roma?', 'sei', ['sono', 'è'], '¿Eres de Roma?'),
      duel(
        'I miei amici ___ una casa al mare.',
        'hanno',
        ['ha', 'abbiamo'],
        'Mis amigos tienen una casa en la playa.',
      ),
      duel('Noi ___ italiano.', 'parliamo', ['parlano', 'parla'], 'Hablamos italiano.'),
      duel('Voi ___ stanchi?', 'siete', ['siamo', 'sono'], '¿Están cansados?'),
      duel('Lei ___ al cinema stasera.', 'va', ['vado', 'vai'], 'Ella va al cine esta noche.'),
      duel('Io ___ un caffè, grazie.', 'prendo', ['prende', 'prendi'], 'Yo tomo un café, gracias.'),
    ],
    builds: [
      { sentence: 'Loro sono di Milano.', help: 'Ellos son de Milán.' },
      { sentence: 'Tu hai un fratello?', help: '¿Tienes un hermano?' },
    ],
  },
  'it.lui_lei': {
    duels: [
      duel('Questa è Giulia. ___ è italiana.', 'Lei', ['Lui'], 'Esta es Giulia. Ella es italiana.'),
      duel(
        'Questo è Marco. ___ è mio fratello.',
        'Lui',
        ['Lei'],
        'Este es Marco. Él es mi hermano.',
      ),
      duel(
        'Conosci Anna? ___ lavora in banca.',
        'Lei',
        ['Lui'],
        '¿Conoces a Anna? Ella trabaja en un banco.',
      ),
      duel(
        'Paolo non c’è. ___ è al lavoro.',
        'Lui',
        ['Lei'],
        'Paolo no está. Él está en el trabajo.',
      ),
      duel(
        'Mia madre si chiama Rosa. ___ è molto simpatica.',
        'Lei',
        ['Lui'],
        'Mi madre se llama Rosa. Ella es muy simpática.',
      ),
    ],
    builds: [
      { sentence: 'Lei è mia sorella.', help: 'Ella es mi hermana.' },
      { sentence: 'Lui è il mio amico.', help: 'Él es mi amigo.' },
    ],
  },
  'it.spanish_leak': {
    duels: [
      duel('Molto bene, ___ tu?', 'e', ['y'], 'Muy bien, ¿y tú?'),
      duel('Penso ___ hai ragione.', 'che', ['que'], 'Creo que tienes razón.'),
      duel('Il caffè è molto ___.', 'buono', ['bueno'], 'El café es muy bueno.'),
      duel('Ho una bicicletta ___.', 'nuova', ['nueva'], 'Tengo una bicicleta nueva.'),
      duel('___ notte!', 'Buona', ['Buena'], '¡Buenas noches!'),
      duel('Grazie ___!', 'mille', ['mil'], '¡Mil gracias!'),
    ],
    builds: [
      { sentence: 'Marco e Anna sono qui.', help: 'Marco y Anna están aquí.' },
      { sentence: 'Il gelato è buono.', help: 'El helado es bueno.' },
    ],
  },
  'it.spelling_c': {
    duels: [
      duel('___, a domani!', 'Arrivederci', ['Arrivederchi'], '¡Adiós, hasta mañana!'),
      duel('La ___ è alle otto.', 'cena', ['chena'], 'La cena es a las ocho.'),
      duel('___ non vieni?', 'Perché', ['Perqué'], '¿Por qué no vienes?'),
      duel('Ho perso le ___.', 'chiavi', ['ciavi'], 'Perdí las llaves.'),
      duel('Mi piace la ___ italiana.', 'cucina', ['cuchina'], 'Me gusta la cocina italiana.'),
      duel('___ è quel ragazzo?', 'Chi', ['Ci'], '¿Quién es ese chico?'),
    ],
    builds: [
      { sentence: 'Ciao, ci vediamo domani.', help: 'Hola, nos vemos mañana.' },
      { sentence: 'Chi viene a cena?', help: '¿Quién viene a cenar?' },
    ],
  },
  'it.spelling_bv': {
    duels: [
      duel('___, a presto!', 'Arrivederci', ['Arribederci'], '¡Adiós, hasta pronto!'),
      duel('Ho ___ un caffè.', 'bevuto', ['bebuto'], 'Tomé un café.'),
      duel('Un bicchiere di ___ rosso.', 'vino', ['bino'], 'Una copa de vino tinto.'),
      duel('Il ___ dorme.', 'bambino', ['vambino'], 'El niño duerme.'),
      duel('Vado in ___ ad agosto.', 'vacanza', ['bacanza'], 'Me voy de vacaciones en agosto.'),
      duel('Che ___ giornata!', 'bella', ['vella'], '¡Qué día tan bonito!'),
    ],
    builds: [
      { sentence: 'Il vino è buono.', help: 'El vino es bueno.' },
      { sentence: 'Vado in vacanza.', help: 'Me voy de vacaciones.' },
    ],
  },
  'it.double_consonant': {
    duels: [
      duel('Mia ___ si chiama Rosa.', 'mamma', ['mama'], 'Mi mamá se llama Rosa.'),
      duel('Ho capito ___.', 'tutto', ['tuto'], 'Entendí todo.'),
      duel('Mio ___ ha ottanta anni.', 'nonno', ['nono'], 'Mi abuelo tiene ochenta años.'),
      duel('Roma è una città ___.', 'bella', ['bela'], 'Roma es una ciudad hermosa.'),
      duel('Buona ___!', 'notte', ['note'], '¡Buenas noches!'),
      duel('Un ___, per favore.', 'cappuccino', ['capuccino'], 'Un capuchino, por favor.'),
    ],
    builds: [
      { sentence: 'La mamma è bella.', help: 'La mamá es hermosa.' },
      { sentence: 'Mio nonno è simpatico.', help: 'Mi abuelo es simpático.' },
    ],
  },
  'it.spelling_gn_gli': {
    duels: [
      duel('La mia ___ è grande.', 'famiglia', ['familia'], 'Mi familia es grande.'),
      duel('Parlo ___ e italiano.', 'spagnolo', ['spañolo'], 'Hablo español e italiano.'),
      duel('Il ___ è a destra.', 'bagno', ['baño'], 'El baño está a la derecha.'),
      duel('Mio ___ ha dieci anni.', 'figlio', ['filio'], 'Mi hijo tiene diez años.'),
      duel('A ___ andiamo al mare.', 'luglio', ['lulio'], 'En julio vamos a la playa.'),
      duel('Andiamo in ___.', 'montagna', ['montaña'], 'Vamos a la montaña.'),
    ],
    builds: [
      { sentence: 'Mia figlia parla spagnolo.', help: 'Mi hija habla español.' },
      { sentence: 'La famiglia è in montagna.', help: 'La familia está en la montaña.' },
    ],
  },
  'it.gender': {
    duels: [
      duel('Maria è ___.', 'simpatica', ['simpatico'], 'María es simpática.'),
      duel('Ho una ___ italiana.', 'amica', ['amico'], 'Tengo una amiga italiana.'),
      duel('___ casa è grande.', 'La', ['Il'], 'La casa es grande.'),
      duel('Il ragazzo è ___.', 'alto', ['alta'], 'El chico es alto.'),
      duel('Le ragazze sono ___.', 'stanche', ['stanchi'], 'Las chicas están cansadas.'),
      duel('Ho comprato ___ macchina.', 'una', ['un'], 'Compré un auto.'),
    ],
    builds: [
      { sentence: 'Anna è una ragazza simpatica.', help: 'Anna es una chica simpática.' },
      { sentence: 'Il libro è nuovo.', help: 'El libro es nuevo.' },
    ],
  },
  'it.article_form': {
    duels: [
      duel('___ studente è in classe.', 'Lo', ['Il'], 'El estudiante está en clase.'),
      duel('Ho visto ___ amici di Marco.', 'gli', ['i'], 'Vi a los amigos de Marco.'),
      duel('Dov’è ___ zaino?', 'lo', ['il'], '¿Dónde está la mochila?'),
      duel('___ zii arrivano domani.', 'Gli', ['I'], 'Los tíos llegan mañana.'),
      duel('Ho ___ zio a Napoli.', 'uno', ['un'], 'Tengo un tío en Nápoles.'),
      duel('Dove sono ___ spaghetti?', 'gli', ['i'], '¿Dónde están los espaguetis?'),
    ],
    builds: [
      { sentence: 'Lo studente è bravo.', help: 'El estudiante es bueno.' },
      { sentence: 'Gli amici sono qui.', help: 'Los amigos están aquí.' },
    ],
  },
  'it.possessive_article': {
    duels: [
      duel(
        '___ casa è vicino alla stazione.',
        'La mia',
        ['Mia'],
        'Mi casa está cerca de la estación.',
      ),
      duel('___ sorella si chiama Laura.', 'Mia', ['La mia'], 'Mi hermana se llama Laura.'),
      duel('___ amici sono simpatici.', 'I miei', ['Miei'], 'Mis amigos son simpáticos.'),
      duel('Questo è ___ libro.', 'il mio', ['mio'], 'Este es mi libro.'),
      duel('___ padre lavora a Milano.', 'Mio', ['Il mio'], 'Mi padre trabaja en Milán.'),
      duel('Dov’è ___ telefono?', 'il tuo', ['tuo'], '¿Dónde está tu teléfono?'),
    ],
    builds: [
      { sentence: 'La mia casa è piccola.', help: 'Mi casa es pequeña.' },
      { sentence: 'Mio fratello è alto.', help: 'Mi hermano es alto.' },
    ],
  },
  'it.false_friend': {
    duels: [
      duel('___ di casa alle otto.', 'Esco', ['Salgo'], 'Salgo de casa a las ocho.'),
      duel('L’___ mangia l’erba.', 'asino', ['burro'], 'El burro come hierba.'),
      duel('Questa strada è molto ___.', 'lunga', ['larga'], 'Esta calle es muy larga.'),
      duel(
        'Prendiamo l’ascensore e ___ al quinto piano.',
        'saliamo',
        ['usciamo'],
        'Tomamos el ascensor y subimos al quinto piso.',
      ),
      duel('Metti l’___ nell’insalata?', 'olio', ['aceto'], '¿Le pones aceite a la ensalada?'),
    ],
    builds: [
      { sentence: 'Esco con gli amici.', help: 'Salgo con los amigos.' },
      { sentence: 'Saliamo al secondo piano.', help: 'Subimos al segundo piso.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'it.verb_person',
      sentence: 'Tu ___ di Napoli?',
      answer: 'sei',
      wrong: ['sono'],
      help: '¿Eres de Nápoles?',
    },
    {
      kind: 'choice',
      pattern: 'it.lui_lei',
      sentence: 'Questa è Chiara. ___ è di Firenze.',
      answer: 'Lei',
      wrong: ['Lui'],
      help: 'Esta es Chiara. Ella es de Florencia.',
    },
    {
      kind: 'choice',
      pattern: 'it.gender',
      sentence: 'Sofia è molto ___.',
      answer: 'alta',
      wrong: ['alto'],
      help: 'Sofía es muy alta.',
    },
    {
      kind: 'choice',
      pattern: 'it.article_form',
      sentence: '___ zaino è sulla sedia.',
      answer: 'Lo',
      wrong: ['Il'],
      help: 'La mochila está en la silla.',
    },
    {
      kind: 'choice',
      pattern: 'it.spanish_leak',
      sentence: 'Io ___ Luca siamo amici.',
      answer: 'e',
      wrong: ['y'],
      help: 'Luca y yo somos amigos.',
    },
    {
      kind: 'write',
      source: 'Mi familia es grande.',
      answer: 'La mia famiglia è grande.',
      accepted: [],
    },
  ],
  // A2 en adelante: el passato prossimo, los artículos y los falsos amigos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'it.aux_choice',
      sentence: 'Ieri Giulia ___ partita per Roma.',
      answer: 'è',
      wrong: ['ha'],
      help: 'Ayer Giulia se fue a Roma.',
    },
    {
      kind: 'choice',
      pattern: 'it.passato',
      sentence: 'La settimana scorsa ___ una mostra.',
      answer: 'ho visitato',
      wrong: ['visito'],
      help: 'La semana pasada visité una exposición.',
    },
    {
      kind: 'choice',
      pattern: 'it.article_form',
      sentence: 'Ho invitato ___ studenti a cena.',
      answer: 'gli',
      wrong: ['i'],
      help: 'Invité a los estudiantes a cenar.',
    },
    {
      kind: 'choice',
      pattern: 'it.possessive_article',
      sentence: '___ macchina è nel garage.',
      answer: 'La mia',
      wrong: ['Mia'],
      help: 'Mi auto está en el garaje.',
    },
    {
      kind: 'choice',
      pattern: 'it.false_friend',
      sentence: 'Ogni mattina ___ di casa alle sette.',
      answer: 'esco',
      wrong: ['salgo'],
      help: 'Todas las mañanas salgo de casa a las siete.',
    },
    {
      kind: 'write',
      source: 'Ayer comí con mis amigos.',
      answer: 'Ieri ho mangiato con i miei amici.',
      accepted: ['Ho mangiato con i miei amici ieri.'],
    },
  ],
};

registerCoachKit('it', 'es', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
