/**
 * Kit del Coach para francés de hispanohablantes (fr<es): textos de sus patrones en español neutro
 * con «tú», banco de ejercicios A1–A2 escrito a mano (cada frase practica UN patrón de
 * errorPatternsFrEs.ts) y diagnóstico exprés. Se registra solo al importarse.
 *
 * Las frases en francés siguen el estilo del curso (content/fr: «Tu es étudiant?», apóstrofo recto).
 */
import { duel, registerCoachKit, type CoachKit, type DrillSet } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { FR_FALSE_FRIENDS, frConjugationOf } from './errorPatternsFrEs';

const { q } = coachText('es');

/** Lo que significa cada expresión del curso (para «Confundes «bonjour» con «au revoir»»). */
const EXPRESSION_MEANING: Record<string, string> = {
  bonjour: 'buenos días o hola',
  bonsoir: 'buenas tardes o buenas noches, al saludar',
  'bonne nuit': 'buenas noches, al irse a dormir',
  salut: 'un hola o un adiós entre amigos',
  'au revoir': 'adiós',
  'à bientôt': 'hasta pronto',
  'à demain': 'hasta mañana',
  'à plus tard': 'hasta luego',
  merci: 'gracias',
  'de rien': 'de nada',
  "s'il vous plaît": 'por favor (de usted)',
  "s'il te plaît": 'por favor (de tú)',
  pardon: 'perdón',
  'excusez-moi': 'disculpe',
  enchanté: 'mucho gusto',
  enchantée: 'mucho gusto',
  bienvenue: 'bienvenido',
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
  'fr.aux_choice': same(
    (g, e) => `Usas ${q(g)} en lugar de ${q(e)} en el pasado`,
    'La mayoría de los verbos forman el passé composé con «avoir»: j’ai mangé, j’ai dormi. Con «être» van los de movimiento o cambio (je suis allé, elle est née) y los pronominales (je me suis levé).',
  ),
  'fr.aux_missing': same(
    (_, e) => `Te falta ${q(e)} antes del participio`,
    'En español el pasado es una sola palabra (hablé). En francés el passé composé lleva dos: j’ai parlé, je suis allé.',
  ),
  'fr.participle': (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied
        ? 'Con avoir no usas el participio'
        : `Con avoir usas ${q(g)} en lugar de ${q(e)}`,
      explain:
        'Después de ai, as, a… va el participio: j’ai fait, j’ai pris, j’ai parlé. No el presente (je fais, je prends).',
    };
  },
  'fr.e_er': same(
    (g, e) => `Confundes ${q(g)} con ${q(e)}`,
    'Suenan igual, pero no son lo mismo: después de avoir o être va el participio (j’ai mangé); después de otro verbo o de una preposición, el infinitivo (je vais manger, pour manger). Truco: si ahí cabe «vendre», va -er; si cabe «vendu», va -é.',
  ),
  'fr.verb_person': (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? '';
    const table = frConjugationOf(g, e, word);
    const explain = table
      ? `Cada persona tiene su forma: ${table}.`
      : 'Cada persona tiene su forma: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent. Muchas terminaciones no se pronuncian, pero se escriben.';
    if (new Set(s.examples.map((x) => x.expected)).size > 1) {
      return { title: 'Mezclas las personas del verbo', explain };
    }
    // Elegir el significado de «ont»: la palabra francesa es el par, lo elegido está en español.
    if (frConjugationOf(word) && !frConjugationOf(g)) {
      return { title: `${q(word)} es ${q(e)}, no ${q(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'fr.gender': same(
    (g, e) => `Cambias el género: ${q(g)} en lugar de ${q(e)}`,
    'La palabra tiene que coincidir con la persona o la cosa: un ami français, une amie française. Fíjate en el artículo (le/la, un/une) y en la -e del femenino.',
  ),
  'fr.elision': same(
    (g, e) => `Falta el apóstrofo: ${q(g)} en lugar de ${q(e)}`,
    'Antes de vocal o de h muda, le, la, je, de, ne y que pierden la vocal: l’ami, j’aime, d’accord, je n’ai pas.',
  ),
  'fr.contraction': same(
    (g, e) => `${q(g)} se dice ${q(e)}`,
    'à + le = au, à + les = aux, de + le = du, de + les = des: je vais au cinéma, le livre du professeur. Con la y con l’ no cambia: à la plage, de l’école.',
  ),
  'fr.negation': () => ({
    title: 'Te falta el «pas» de la negación',
    explain:
      'En francés la negación tiene dos partes alrededor del verbo: je ne parle pas, il n’est pas là.',
  }),
  'fr.spanish_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español: «y» es «et», «muy» es «très», «pero» es «mais» y «no» es «ne… pas». Lee la frase en voz baja antes de enviarla.',
    };
  },
  'fr.spelling_sounds': same(
    (g, e) => `Escribes ${q(g)} en lugar de ${q(e)}`,
    'Escribes el sonido como en español. En francés el sonido «u» se escribe «ou» (vous, pour), «ua» se escribe «oi» (moi, bonsoir) y la ñ, «gn» (Espagne, montagne).',
  ),
  'fr.accent': same(
    (g, e) => `El acento: ${q(g)} en lugar de ${q(e)}`,
    'En francés el acento cambia el sonido o el significado: a (tiene) y à (a), ou (o) y où (dónde), é (como la e del español) y è (más abierta).',
  ),
  'fr.false_friend': (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = FR_FALSE_FRIENDS[word];
    if (!ff) {
      return {
        title: `Falso amigo: ${q(word)}`,
        explain: `${q(word)} se parece al español, pero significa otra cosa.`,
      };
    }
    const right = ff.right?.[0];
    return {
      title: `Falso amigo: ${q(word)} significa ${q(ff.means)}`,
      explain: `Se parece a ${q(ff.looksLike)}, pero no es lo mismo.${
        right ? ` Para decir ${q(ff.looksLike)}: ${q(right)}.` : ''
      }`,
    };
  },
};

const SHORT: Record<string, string> = {
  'fr.aux_choice': 'avoir / être',
  'fr.aux_missing': 'j’ai + participio',
  'fr.participle': 'Participio',
  'fr.e_er': '-é / -er',
  'fr.verb_person': 'Persona del verbo',
  'fr.gender': 'Género',
  'fr.elision': 'l’ / j’',
  'fr.contraction': 'au / du',
  'fr.negation': 'ne… pas',
  'fr.spanish_leak': 'Sin español',
  'fr.spelling_sounds': 'Cómo se escribe',
  'fr.accent': 'Acentos',
  'fr.false_friend': 'Falso amigo',
};

const DRILLS: Record<string, DrillSet> = {
  'fr.aux_choice': {
    duels: [
      duel('Hier, je ___ allé au cinéma.', 'suis', ['ai'], 'Ayer fui al cine.'),
      duel('Nous ___ mangé une pizza.', 'avons', ['sommes'], 'Comimos una pizza.'),
      duel('Elle ___ née à Lyon.', 'est', ['a'], 'Nació en Lyon.'),
      duel('Ils ___ arrivés en retard.', 'sont', ['ont'], 'Llegaron tarde.'),
      duel('Tu ___ dormi huit heures?', 'as', ['es'], '¿Dormiste ocho horas?'),
      duel('Ce matin, je me ___ levé tôt.', 'suis', ['ai'], 'Esta mañana me levanté temprano.'),
    ],
    builds: [
      { sentence: 'Je suis allé au marché.', help: 'Fui al mercado.' },
      { sentence: "Nous avons dormi à l'hôtel.", help: 'Dormimos en el hotel.' },
    ],
  },
  'fr.aux_missing': {
    duels: [
      duel('Hier, ___ avec ma sœur.', "j'ai parlé", ['parlé'], 'Ayer hablé con mi hermana.'),
      duel('Samedi, ___ à Paris.', 'je suis allé', ['allé'], 'El sábado fui a París.'),
      duel('Ce matin, ___ un café.', "j'ai bu", ['bu'], 'Esta mañana tomé un café.'),
      duel('Hier soir, ___ un film.', 'nous avons vu', ['vu'], 'Anoche vimos una película.'),
      duel('Dimanche, ___ les courses.', "j'ai fait", ['fait'], 'El domingo hice las compras.'),
    ],
    builds: [
      { sentence: "J'ai parlé avec Léa.", help: 'Hablé con Léa.' },
      { sentence: 'Nous avons mangé ensemble.', help: 'Comimos juntos.' },
    ],
  },
  'fr.participle': {
    duels: [
      duel("J'ai ___ mes devoirs.", 'fait', ['fais', 'faire'], 'Hice mis tareas.'),
      duel('Tu as ___ le livre?', 'lu', ['lis', 'lire'], '¿Leíste el libro?'),
      duel(
        'Nous avons ___ le train de huit heures.',
        'pris',
        ['prenons', 'prendre'],
        'Tomamos el tren de las ocho.',
      ),
      duel(
        'Il a ___ une lettre à sa mère.',
        'écrit',
        ['écrire', 'écris'],
        'Le escribió una carta a su madre.',
      ),
      duel("Qu'est-ce que tu as ___?", 'dit', ['dis', 'dire'], '¿Qué dijiste?'),
      duel("J'ai ___ la fenêtre.", 'ouvert', ['ouvre', 'ouvrir'], 'Abrí la ventana.'),
    ],
    builds: [
      { sentence: "J'ai fait un gâteau.", help: 'Hice un pastel.' },
      { sentence: 'Tu as vu Marc?', help: '¿Viste a Marc?' },
    ],
  },
  'fr.e_er': {
    duels: [
      duel("J'ai ___ une pomme.", 'mangé', ['manger'], 'Comí una manzana.'),
      duel('Je vais ___ avec Paul.', 'parler', ['parlé'], 'Voy a hablar con Paul.'),
      duel('Elle a ___ la porte.', 'fermé', ['fermer'], 'Cerró la puerta.'),
      duel('Tu veux ___ au cinéma?', 'aller', ['allé'], '¿Quieres ir al cine?'),
      duel(
        'Nous avons ___ toute la journée.',
        'travaillé',
        ['travailler'],
        'Trabajamos todo el día.',
      ),
      duel('Il faut ___ le dîner.', 'préparer', ['préparé'], 'Hay que preparar la cena.'),
    ],
    builds: [
      { sentence: "J'ai mangé une pomme.", help: 'Comí una manzana.' },
      { sentence: 'Je vais parler français.', help: 'Voy a hablar francés.' },
    ],
  },
  'fr.verb_person': {
    duels: [
      duel('Tu ___ de Paris?', 'es', ['suis', 'est'], '¿Eres de París?'),
      duel(
        'Mes amis ___ une maison à la mer.',
        'ont',
        ['a', 'avons'],
        'Mis amigos tienen una casa en la playa.',
      ),
      duel('Nous ___ français.', 'parlons', ['parlent', 'parlez'], 'Hablamos francés.'),
      duel('Vous ___ fatigués?', 'êtes', ['sommes', 'sont'], '¿Están cansados?'),
      duel('Elle ___ au cinéma ce soir.', 'va', ['vais', 'vont'], 'Ella va al cine esta noche.'),
      duel('Ils ___ du café.', 'prennent', ['prend', 'prenons'], 'Ellos toman café.'),
    ],
    builds: [
      { sentence: 'Ils sont de Lyon.', help: 'Ellos son de Lyon.' },
      { sentence: 'Tu as un frère?', help: '¿Tienes un hermano?' },
    ],
  },
  'fr.gender': {
    duels: [
      duel('Marie est très ___.', 'grande', ['grand'], 'Marie es muy alta.'),
      duel("J'ai une amie ___.", 'française', ['français'], 'Tengo una amiga francesa.'),
      duel('___ maison est grande.', 'La', ['Le'], 'La casa es grande.'),
      duel("C'est ___ bonne idée.", 'une', ['un'], 'Es una buena idea.'),
      duel('Le garçon est ___.', 'petit', ['petite'], 'El chico es bajo.'),
      duel('Voici ___ sœur.', 'ma', ['mon'], 'Esta es mi hermana.'),
    ],
    builds: [
      { sentence: 'Léa est une fille sympa.', help: 'Léa es una chica simpática.' },
      { sentence: 'Le livre est nouveau.', help: 'El libro es nuevo.' },
    ],
  },
  'fr.elision': {
    duels: [
      duel("___ s'appelle Hugo.", "L'ami", ['Le ami'], 'El amigo se llama Hugo.'),
      duel('___ le chocolat.', "J'aime", ['Je aime'], 'Me gusta el chocolate.'),
      duel('Je ___ pas faim.', "n'ai", ['ne ai'], 'No tengo hambre.'),
      duel('Elle va à ___.', "l'école", ['la école'], 'Ella va a la escuela.'),
      duel('Un verre ___.', "d'eau", ['de eau'], 'Un vaso de agua.'),
      duel('Il dit ___ est malade.', "qu'il", ['que il'], 'Dice que está enfermo.'),
    ],
    builds: [
      { sentence: "J'habite à Paris.", help: 'Vivo en París.' },
      { sentence: "L'hôtel est petit.", help: 'El hotel es pequeño.' },
    ],
  },
  'fr.contraction': {
    duels: [
      duel('Je vais ___ cinéma.', 'au', ['à le'], 'Voy al cine.'),
      duel("C'est le livre ___ professeur.", 'du', ['de le'], 'Es el libro del profesor.'),
      duel('Il parle ___ enfants.', 'aux', ['à les'], 'Les habla a los niños.'),
      duel('Je reviens ___ marché.', 'du', ['de le'], 'Vuelvo del mercado.'),
      duel('On va ___ restaurant ce soir.', 'au', ['à le'], 'Esta noche vamos al restaurante.'),
      duel('Elle va ___ plage.', 'à la', ['au'], 'Ella va a la playa.'),
    ],
    builds: [
      { sentence: 'Je vais au parc.', help: 'Voy al parque.' },
      { sentence: 'Le chat du voisin dort.', help: 'El gato del vecino duerme.' },
    ],
  },
  'fr.negation': {
    duels: [
      duel('Je ne parle ___ anglais.', 'pas', ['no'], 'No hablo inglés.'),
      duel('Il ___ là.', "n'est pas", ['no est'], 'No está.'),
      duel('Nous ___ ce film.', "n'aimons pas", ['no aimons'], 'No nos gusta esta película.'),
      duel('Tu ne manges ___?', 'pas', ['no'], '¿No comes?'),
      duel('Elle ___ de voiture.', "n'a pas", ['no a'], 'Ella no tiene auto.'),
    ],
    builds: [
      { sentence: 'Je ne parle pas chinois.', help: 'No hablo chino.' },
      { sentence: 'Il ne travaille pas.', help: 'No trabaja.' },
    ],
  },
  'fr.spanish_leak': {
    duels: [
      duel('Paul ___ Marie sont amis.', 'et', ['y'], 'Paul y Marie son amigos.'),
      duel("C'est ___ bon!", 'très', ['muy'], '¡Es muy bueno!'),
      duel("J'aime le café, ___ pas le thé.", 'mais', ['pero'], 'Me gusta el café, pero no el té.'),
      duel('Je vais au parc ___ mon chien.', 'avec', ['con'], 'Voy al parque con mi perro.'),
      duel('___ suis étudiant.', 'Je', ['Yo'], 'Soy estudiante.'),
      duel('Elle ___ médecin.', 'est', ['es'], 'Ella es médica.'),
    ],
    builds: [
      { sentence: 'Paul et Léa sont là.', help: 'Paul y Léa están aquí.' },
      { sentence: "C'est très beau.", help: 'Es muy bonito.' },
    ],
  },
  'fr.spelling_sounds': {
    duels: [
      duel('___ êtes français?', 'Vous', ['Vus'], '¿Es usted francés?'),
      duel("C'est ___ toi.", 'pour', ['pur'], 'Es para ti.'),
      duel('Ça va? Oui, et ___?', 'toi', ['tua'], '¿Cómo estás? Bien, ¿y tú?'),
      duel('Je parle ___.', 'espagnol', ['español'], 'Hablo español.'),
      duel('Nous allons à la ___.', 'montagne', ['montaña'], 'Vamos a la montaña.'),
      duel('Où est la ___?', 'douche', ['duche'], '¿Dónde está la ducha?'),
    ],
    builds: [
      { sentence: 'Nous parlons espagnol.', help: 'Hablamos español.' },
      { sentence: "Bonsoir, c'est pour vous.", help: 'Buenas noches, es para usted.' },
    ],
  },
  'fr.accent': {
    duels: [
      duel('___ est la gare?', 'Où', ['Ou'], '¿Dónde está la estación?'),
      duel('Je vais ___ Paris.', 'à', ['a'], 'Voy a París.'),
      duel('Il ___ faim.', 'a', ['à'], 'Tiene hambre.'),
      duel("Mon ___ s'appelle Luc.", 'frère', ['frére'], 'Mi hermano se llama Luc.'),
      duel("C'est un ___ bon film.", 'très', ['tres'], 'Es una película muy buena.'),
    ],
    builds: [
      { sentence: 'Où est mon frère?', help: '¿Dónde está mi hermano?' },
      { sentence: 'Je vais à la gare.', help: 'Voy a la estación.' },
    ],
  },
  'fr.false_friend': {
    duels: [
      duel('Cette rue est très ___.', 'longue', ['large'], 'Esta calle es muy larga.'),
      duel('Le serveur va vous ___.', 'servir', ['attendre'], 'El mesero va a atenderlos.'),
      duel('Je ne ___ pas la question.', 'comprends', ['entends'], 'No entiendo la pregunta.'),
      duel('Tu ___ tes chaussures?', 'enlèves', ['quittes'], '¿Te quitas los zapatos?'),
      duel(
        'Elle est ___ de huit mois.',
        'enceinte',
        ['embarrassée'],
        'Está embarazada de ocho meses.',
      ),
      duel('Je ___ de la maison à huit heures.', 'sors', ['salis'], 'Salgo de casa a las ocho.'),
    ],
    builds: [
      { sentence: 'Je sors avec mes amis.', help: 'Salgo con mis amigos.' },
      { sentence: 'Je ne comprends pas.', help: 'No entiendo.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'fr.verb_person',
      sentence: 'Vous ___ de Madrid?',
      answer: 'êtes',
      wrong: ['sont'],
      help: '¿Es usted de Madrid?',
    },
    {
      kind: 'choice',
      pattern: 'fr.gender',
      sentence: 'Ma sœur est ___.',
      answer: 'petite',
      wrong: ['petit'],
      help: 'Mi hermana es baja.',
    },
    {
      kind: 'choice',
      pattern: 'fr.elision',
      sentence: '___ à Lyon.',
      answer: "J'habite",
      wrong: ['Je habite'],
      help: 'Vivo en Lyon.',
    },
    {
      kind: 'choice',
      pattern: 'fr.contraction',
      sentence: 'On va ___ parc?',
      answer: 'au',
      wrong: ['à le'],
      help: '¿Vamos al parque?',
    },
    {
      kind: 'choice',
      pattern: 'fr.negation',
      sentence: 'Je ne mange ___ de viande.',
      answer: 'pas',
      wrong: ['no'],
      help: 'No como carne.',
    },
    {
      kind: 'write',
      source: 'Mi hermano no habla inglés.',
      answer: 'Mon frère ne parle pas anglais.',
      accepted: [],
    },
  ],
  // A2 en adelante: el passé composé, las contracciones y los falsos amigos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'fr.aux_choice',
      sentence: 'Samedi, elle ___ partie à Rome.',
      answer: 'est',
      wrong: ['a'],
      help: 'El sábado se fue a Roma.',
    },
    {
      kind: 'choice',
      pattern: 'fr.e_er',
      sentence: "Hier, j'ai ___ un bon livre.",
      answer: 'acheté',
      wrong: ['acheter'],
      help: 'Ayer compré un buen libro.',
    },
    {
      kind: 'choice',
      pattern: 'fr.participle',
      sentence: 'Nous avons ___ un taxi.',
      answer: 'pris',
      wrong: ['prenons'],
      help: 'Tomamos un taxi.',
    },
    {
      kind: 'choice',
      pattern: 'fr.contraction',
      sentence: "C'est la voiture ___ voisin.",
      answer: 'du',
      wrong: ['de le'],
      help: 'Es el auto del vecino.',
    },
    {
      kind: 'choice',
      pattern: 'fr.false_friend',
      sentence: 'Pardon, je ne ___ pas cette phrase.',
      answer: 'comprends',
      wrong: ['entends'],
      help: 'Perdón, no entiendo esta frase.',
    },
    {
      kind: 'write',
      source: 'Ayer fui al cine con mis amigos.',
      answer: 'Hier, je suis allé au cinéma avec mes amis.',
      accepted: [
        'Hier, je suis allée au cinéma avec mes amis.',
        'Je suis allé au cinéma avec mes amis hier.',
        'Je suis allée au cinéma avec mes amis hier.',
      ],
    },
  ],
};

registerCoachKit('fr', 'es', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
