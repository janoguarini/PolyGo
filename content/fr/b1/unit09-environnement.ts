import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U9 «Environnement et société» (docs/FR_B1.md §3): hablar del medio ambiente y de la
 * comunidad. Gramática: el on impersonal (on recycle le papier = se recicla el papel), siempre con el
 * verbo en tercera persona del singular; la voz pasiva con être + participio (le verre est recyclé, la
 * forêt a été nettoyée par des bénévoles), con el participio que concuerda como un adjetivo (créé,
 * créée, créés); la opinión negada o dudosa con subjonctif (je ne pense pas que ce soit, je doute que
 * la mairie fasse) frente a je pense que + indicativo (je pense que c'est). Con los verbos en -er, el
 * subjonctif singular suena igual que el presente (qu'il recycle): la diferencia se oye en être, faire.
 * Variante: francés estándar de Francia. Lugares: Grenoble, Lille, los Vosgos (Gérardmer), Marsella y
 * Montpellier.
 * Pronunciación: la ill de gaspiller (gas-pi-YÉ); la ch de déchets (como sh); la tilde de forêt (la ê
 * es una e abierta); environnement con la nasal de en (an-vi-ron-MAN).
 * Cultura: en Francia los envases van en la poubelle jaune y el vidrio en contenedores de la calle; se
 * menciona en las explicaciones, sin datos ni cifras reales.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

/** L1 · Margot escribe sobre la naturaleza de Grenoble. */
const GRENOBLE = reading(
  'fr.stim.b1-u9-grenoble',
  'post',
  'Margot escribe una publicación sobre la naturaleza de su ciudad.',
  [
    "J'habite à Grenoble, près de la montagne et de la forêt.",
    "Le week-end, j'adore marcher dans la forêt avec mon chien.",
    'Mais chaque année, il fait plus chaud et il pleut moins.',
    "Je pense que c'est le changement climatique.",
    "En ville, les voitures polluent aussi l'air.",
    'Donc, depuis un an, je vais au travail à vélo.',
    "C'est peu, mais on peut tous faire quelque chose pour protéger l'environnement.",
  ],
  { from: 'Margot' },
);

/** L2 · Programa de radio sobre el reciclaje en Lille. */
const RADIO = dialogue(
  'fr.stim.b1-u9-radio',
  'En una radio de Lille, Hélène habla con Karim, que organiza el reciclaje en su barrio.',
  [
    [
      'Hélène',
      "Bonjour, Lille! Aujourd'hui, on parle du recyclage. Karim organise le recyclage dans son quartier.",
    ],
    ['Karim', "Merci, Hélène. Dans mon quartier, on recycle beaucoup plus qu'il y a deux ans."],
    ['Hélène', "Et comment ça marche? Qu'est-ce qu'on recycle?"],
    [
      'Karim',
      'On trie les déchets à la maison: le papier, le verre et le plastique vont dans des sacs différents.',
    ],
    ['Hélène', 'Et après, où vont les sacs?'],
    ['Karim', 'Le samedi, chaque voisin laisse ses sacs dans la rue et un camion passe.'],
    ['Hélène', "Qu'est-ce qui est le plus difficile?"],
    [
      'Karim',
      'Les fêtes. On utilise beaucoup de plastique et les gens ne trient rien. Il faut recycler aussi pendant les fêtes.',
    ],
  ],
  FR_B1_RATE,
);

/** L3 · Cartel de una jornada de voluntarios en un bosque de los Vosgos. */
const FORET = reading(
  'fr.stim.b1-u9-foret',
  'sign',
  'Un cartel en la oficina de turismo de Gérardmer, en los Vosgos.',
  [
    'La forêt a besoin de bénévoles!',
    'Le samedi 14 mars, de 8 heures à 13 heures, on nettoie la forêt de Gérardmer.',
    "L'année dernière, la forêt a été nettoyée par 200 bénévoles et 300 arbres ont été plantés.",
    'Cette année, on va planter encore 500 arbres.',
    'Toute la famille peut venir!',
    "Prenez votre bouteille d'eau: dans la forêt, on n'utilise pas de plastique.",
    'Organisé par les voisins du quartier de la gare. À samedi!',
  ],
  { title: 'Une journée pour la forêt' },
);

/** L4 · Dos vecinos de Marsella hablan de la contaminación del río. */
const VOISINS = dialogue(
  'fr.stim.b1-u9-voisins',
  'Dos vecinos de Marsella hablan del río que pasa cerca de su calle.',
  [
    ['Sophie', 'Julien, tu as vu la rivière? Il y a encore beaucoup de déchets.'],
    ['Julien', "Oui, c'est grave! Je pense que l'usine pollue l'eau."],
    [
      'Sophie',
      "Je ne suis pas sûre. Je ne pense pas que ce soit l'usine. Je pense que ce sont les déchets de la rue: quand il pleut, ils vont dans la rivière.",
    ],
    ['Julien', "D'accord. Mais je doute que la mairie fasse quelque chose bientôt."],
    ['Sophie', 'Alors, pourquoi on ne nettoie pas la rivière dimanche, avec les voisins?'],
    ['Julien', 'Bonne idée! Et il faut plus de poubelles dans la rue.'],
    ['Sophie', 'Parfait. Je vais parler aux voisins.'],
  ],
  FR_B1_RATE,
);

/** L4–L5 · Artículo sobre un mercado sin plástico en Montpellier. */
const MARCHE = reading(
  'fr.stim.b1-u9-marche',
  'description',
  'Un artículo en un diario local de Montpellier.',
  [
    "Dans un quartier de Montpellier, il y a un marché différent: ici, on n'utilise pas de plastique.",
    'Le marché a été créé il y a trois ans par les habitants du quartier.',
    'On ne vend pas de sacs: chaque client apporte ses sacs et ses bouteilles.',
    'Le café, le pain et le fromage sont vendus sans plastique.',
    'Les habitants sont contents: maintenant, il y a beaucoup moins de déchets dans le quartier.',
    'Pourtant, pour quelques clients, les prix sont trop chers.',
    '«Je ne pense pas que ce soit plus cher», dit Nadia, une habitante du quartier.',
    "L'année prochaine, il y aura deux autres marchés dans la ville.",
  ],
  { title: 'Un marché sans plastique' },
);

export const FR_B1_U09: FrUnitDef = {
  names: [
    'Margot',
    'Grenoble',
    'Hélène',
    'Karim',
    'Lille',
    'Gérardmer',
    'Vosges',
    'Sophie',
    'Julien',
    'Marseille',
    'Montpellier',
    'Nadia',
  ],
  support: [
    'air',
    'polluent',
    'pollue',
    'organise',
    'organisé',
    'recycle',
    'recyclent',
    'recyclé',
    'trie',
    'trient',
    'papier',
    'verre',
    'différent',
    'camion',
    'difficile',
    'besoin',
    'nettoie',
    'nettoyé',
    'arbre',
    'planté',
    'planter',
    'soient',
    'usine',
    'mairie',
    'rivière',
    'poubelle',
    'créé',
    'habitant',
    'vend',
    'vendu',
    'apporte',
    'autres',
    'protège',
    'gaspillons',
    'gaspille',
  ],
  unit: {
    position: 9,
    title: 'Medio ambiente y sociedad',
    titleEn: 'Environnement et société',
    description:
      'Hablar del medio ambiente y de tu comunidad: decir qué se hace con on (on recycle, on trie), usar la voz pasiva con être + participio (a été créé par…) y dar una opinión matizada con je ne pense pas que y je doute que + subjonctif.',
    emoji: '♻️',
    objective:
      'Puedes hablar de problemas del medio ambiente y de tu barrio, explicar qué se hace para resolverlos y dar una opinión matizada: lo que crees, lo que no crees y lo que dudas.',
    grammar: {
      title: 'On recycle · a été créé par… · je ne pense pas que + subjonctif',
      explanation:
        "Para decir qué se hace sin decir quién lo hace, el francés usa on + el verbo en tercera persona del singular: on recycle le papier (se recicla el papel), on trie les déchets (se separan los residuos). On no cambia aunque el sustantivo esté en plural: on vend des sacs (se venden bolsas). Es la manera más natural de traducir el «se» impersonal y el «se» pasivo del español. También existe la voz pasiva, como en español: être + participio + par (por). En presente, le verre est recyclé (el vidrio es reciclado, se recicla); en pasado, con el passé composé de être: le marché a été créé par les habitants (el mercado fue creado por los vecinos). El participio concuerda como un adjetivo: le marché a été créé, la forêt a été nettoyée, les arbres ont été plantés. La pasiva es más típica de las noticias y de los textos escritos; en la conversación se prefiere on o una oración activa (les habitants ont créé le marché). Para opinar: je pense que va con el indicativo (je pense que c'est l'usine), como «creo que». Pero cuando niegas o dudas, el francés pasa al subjonctif, igual que el español: je ne pense pas que ce soit l'usine (no creo que sea la fábrica), je doute que la mairie fasse quelque chose (dudo que el municipio haga algo). Ya conoces la formación del subjonctif (U5): être → soit, soient; faire → fasse. Con los verbos en -er, el singular suena igual que el presente: je doute qu'on recycle tout.",
      examples: [
        {
          target: 'Dans mon quartier, on recycle le papier et le verre.',
          base: 'En mi barrio se reciclan el papel y el vidrio.',
        },
        {
          target: 'Le marché a été créé par les habitants du quartier.',
          base: 'El mercado fue creado por los vecinos del barrio.',
        },
        {
          target:
            "Je pense que l'usine pollue, mais je ne pense pas que ce soit le plus grand problème.",
          base: 'Creo que la fábrica contamina, pero no creo que sea el problema más grande.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U9), apoyo en español neutro con tú. Sin revisión nativa. Revisar: (1) on impersonal traducido por «se» (on recycle le papier = se recicla el papel); no se aceptan respuestas con nous + verbo nuevo (nous recyclons no está en el apoyo); (2) la pasiva presentada como formal y escrita: ¿suena natural «la forêt a été nettoyée par 200 bénévoles» en un cartel? (3) «le bénévole» traducido como «el voluntario»: también existe «le volontaire», pero en asociaciones se dice bénévole; (4) «la mairie» traducida como «el municipio» (también alcaldía, municipalidad, ayuntamiento según el país): ¿basta con la explicación? (5) «les déchets» (siempre plural en este sentido) traducido como «los residuos», con «la basura» aceptada; (6) no se enseña «je ne doute pas que» ni el indicativo que a veces se oye en lo oral tras «je ne pense pas que»; (7) con verbos en -er el subjonctif singular coincide con el presente (qu'on recycle), por eso las prácticas de subjonctif usan soit / fasse; (8) «gaspiller» se practica con energía y agua: ¿natural «desperdiciar» en todos los países? (también «malgastar»); (9) «un camion passe» para la recolección: ¿mejor «le camion des poubelles»? (10) cartel con «Prenez votre bouteille d'eau» (vous al público); (11) «on va planter encore 500 arbres» en lugar de «500 arbres de plus»; (12) «à vélo» (y no «en vélo», más coloquial).",
    },
    words: [
      w(
        'fr-l-environnement',
        "l'environnement",
        'el medio ambiente',
        "On peut tous faire quelque chose pour protéger l'environnement.",
        'Todos podemos hacer algo para proteger el medio ambiente.',
        ['b1', 'environment', 'm'],
        { acceptedTranslations: ['medio ambiente', 'el ambiente'], emoji: '🌎' },
      ),
      w(
        'fr-la-nature',
        'la nature',
        'la naturaleza',
        "J'adore marcher dans la nature le dimanche.",
        'Me encanta caminar en la naturaleza los domingos.',
        ['b1', 'environment', 'f'],
        { emoji: '🌿' },
      ),
      w(
        'fr-recycler',
        'recycler',
        'reciclar',
        'À la maison, on veut recycler tout le papier.',
        'En casa queremos reciclar todo el papel.',
        ['b1', 'environment', 'verbs'],
      ),
      w(
        'fr-les-dechets',
        'les déchets',
        'los residuos',
        'Il y a encore beaucoup de déchets dans la rivière.',
        'Todavía hay muchos residuos en el río.',
        ['b1', 'environment', 'm'],
        { acceptedTranslations: ['la basura', 'los desechos', 'los desperdicios'], emoji: '🗑️' },
      ),
      w(
        'fr-la-pollution',
        'la pollution',
        'la contaminación',
        "La pollution de l'air est un problème dans les grandes villes.",
        'La contaminación del aire es un problema en las ciudades grandes.',
        ['b1', 'environment', 'f'],
        { acceptedTranslations: ['la polución'], emoji: '🏭' },
      ),
      w(
        'fr-polluer',
        'polluer',
        'contaminar',
        "En ville, les voitures polluent l'air.",
        'En la ciudad, los autos contaminan el aire.',
        ['b1', 'environment', 'verbs'],
      ),
      w(
        'fr-proteger',
        'protéger',
        'proteger',
        'Il faut protéger la nature.',
        'Hay que proteger la naturaleza.',
        ['b1', 'environment', 'verbs'],
        { emoji: '🛡️' },
      ),
      w(
        'fr-l-energie',
        "l'énergie",
        'la energía',
        "À la maison, nous gaspillons moins d'énergie qu'avant.",
        'En casa desperdiciamos menos energía que antes.',
        ['b1', 'environment', 'f'],
        { acceptedTranslations: ['energía'], emoji: '⚡' },
      ),
      w(
        'fr-le-plastique',
        'le plastique',
        'el plástico',
        "Dans ce marché, on n'utilise pas de plastique.",
        'En este mercado no se usa plástico.',
        ['b1', 'environment', 'm'],
        { acceptedTranslations: ['plástico'] },
      ),
      w(
        'fr-la-foret',
        'la forêt',
        'el bosque',
        "J'habite près de la forêt.",
        'Vivo cerca del bosque.',
        ['b1', 'environment', 'f'],
        { acceptedTranslations: ['la selva'], emoji: '🌲' },
      ),
      w(
        'fr-le-changement-climatique',
        'le changement climatique',
        'el cambio climático',
        'Je pense que le changement climatique est un problème pour tous.',
        'Creo que el cambio climático es un problema para todos.',
        ['b1', 'environment', 'm'],
        { emoji: '🌡️' },
      ),
      w(
        'fr-gaspiller',
        'gaspiller',
        'desperdiciar',
        "Il ne faut pas gaspiller l'eau.",
        'No hay que desperdiciar el agua.',
        ['b1', 'environment', 'verbs'],
        { acceptedTranslations: ['malgastar', 'derrochar'] },
      ),
      w(
        'fr-le-benevole',
        'le bénévole',
        'el voluntario',
        'La forêt a été nettoyée par 200 bénévoles.',
        'El bosque fue limpiado por 200 voluntarios.',
        ['b1', 'society', 'm'],
        { acceptedTranslations: ['la voluntaria', 'voluntario'], emoji: '🙋' },
      ),
      w(
        'fr-le-quartier',
        'le quartier',
        'el barrio',
        'Dans mon quartier, on recycle beaucoup.',
        'En mi barrio se recicla mucho.',
        ['b1', 'society', 'm'],
        { acceptedTranslations: ['barrio', 'el vecindario'], emoji: '🏘️' },
      ),
      w(
        'fr-je-ne-pense-pas-que',
        'je ne pense pas que',
        'no creo que',
        "Je ne pense pas que ce soit l'usine.",
        'No creo que sea la fábrica.',
        ['b1', 'opinion', 'subjunctive'],
        { acceptedTranslations: ['no pienso que'] },
      ),
      w(
        'fr-je-doute-que',
        'je doute que',
        'dudo que',
        'Je doute que la mairie fasse quelque chose.',
        'Dudo que el municipio haga algo.',
        ['b1', 'opinion', 'subjunctive'],
      ),
      w(
        'fr-le-recyclage',
        'le recyclage',
        'el reciclaje',
        'Le recyclage commence à la maison, quand on trie les déchets.',
        'El reciclaje empieza en casa, cuando se separan los residuos.',
        ['b1', 'environment', 'm'],
        { emoji: '♻️' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: "L'environnement",
        objective: 'Hablar de la naturaleza y de los grandes problemas del medio ambiente.',
        intro: {
          explanation:
            "L'environnement (el medio ambiente) es masculino y se escribe con dos n: protéger l'environnement. La nature es la naturaleza en general y la forêt, el bosque (la ê suena como una e abierta). La pollution (la contaminación) viene de polluer (contaminar), un verbo regular en -er: les voitures polluent l'air. El cambio climático es le changement climatique: como en español, el adjetivo va después. Protéger cambia la é por è delante de una terminación muda, como préférer: je protège, tu protèges, pero nous protégeons. Ojo: environnement se pronuncia con la nasal de en al principio y al final (an-vi-ron-MAN).",
          examples: [
            {
              target: "En ville, les voitures polluent l'air.",
              base: 'En la ciudad, los autos contaminan el aire.',
            },
            {
              target: 'Il faut protéger la nature.',
              base: 'Hay que proteger la naturaleza.',
            },
          ],
        },
        takeaways: [
          "Nombras la naturaleza y el medio ambiente: l'environnement, la nature, la forêt.",
          'Hablas de problemas como la pollution y le changement climatique.',
        ],
        exercises: [
          ex.translationChoice(
            "l'environnement",
            'el medio ambiente',
            ['la naturaleza', 'el cambio climático', 'la contaminación'],
            ['fr-l-environnement'],
            { id: 'fr.ex.4x5csypnamid7j' },
          ),
          ex.matchPairs(
            [
              ['la nature', 'la naturaleza'],
              ['la forêt', 'el bosque'],
              ['la pollution', 'la contaminación'],
              ['le changement climatique', 'el cambio climático'],
            ],
            ['fr-la-nature', 'fr-la-foret', 'fr-la-pollution', 'fr-le-changement-climatique'],
            { id: 'fr.ex.jhqd85lv5iw3x0' },
          ),
          ex.fillBlank(
            "En ville, les voitures ___ l'air.",
            'En la ciudad, los autos contaminan el aire.',
            'polluent',
            ['pollution', 'polluer'],
            ['fr-polluer', 'fr-la-pollution'],
            {
              id: 'fr.ex.p99mfvv7smprcj',
              explanation:
                'El sujeto es les voitures (plural), así que el verbo va en plural: polluent (la -ent no se pronuncia). Polluer es el infinitivo y la pollution, el sustantivo (la contaminación).',
            },
          ),
          ex.fillBlank(
            "Le dimanche, j'adore marcher dans la ___.",
            'Los domingos me encanta caminar en el bosque.',
            'forêt',
            ['pollution', 'voiture'],
            ['fr-la-foret'],
            {
              id: 'fr.ex.fj4n8lmn5mn00j',
              skill: 'vocabulary',
              explanation:
                'Se camina en un bosque (la forêt), no en la contaminación ni en un auto. Marcher es caminar y también funcionar (ça marche).',
            },
          ),
          ex.listenChoice(
            'Il faut protéger la nature.',
            [
              'Il faut protéger la forêt.',
              'Je veux protéger la nature.',
              'Il faut marcher dans la nature.',
            ],
            ['fr-proteger', 'fr-la-nature'],
            { id: 'fr.ex.db29cyzfhewjji' },
          ),
          question(
            'fr.ex.h9sk951nctecg5',
            GRENOBLE,
            '¿Por qué cree Margot que cada año hace más calor?',
            'Por el cambio climático.',
            ['Por los autos de la ciudad.', 'Porque ya no hay bosque.', 'Porque llueve mucho.'],
            ['fr-le-changement-climatique'],
            "Margot escribe «chaque année, il fait plus chaud et il pleut moins. Je pense que c'est le changement climatique».",
          ),
          question(
            'fr.ex.h3manmux7mtj2p',
            GRENOBLE,
            '¿Qué hace Margot para proteger el medio ambiente?',
            'Va al trabajo en bici.',
            [
              'Camina en el bosque todos los días.',
              'Vendió su auto el año pasado.',
              'Trabaja en una fábrica.',
            ],
            ['fr-l-environnement', 'fr-proteger', 'fr-polluer'],
            'Escribe «depuis un an, je vais au travail à vélo», porque los autos contaminan el aire de la ciudad.',
          ),
          ex.orderWords(
            'Le changement climatique est un grand problème.',
            'El cambio climático es un gran problema.',
            ['fr-le-changement-climatique'],
            { id: 'fr.ex.ru58frt36lvy43' },
          ),
          ex.translateWrite(
            'La contaminación es un gran problema en mi ciudad.',
            'La pollution est un grand problème dans ma ville.',
            ['fr-la-pollution'],
            {
              id: 'fr.ex.wclj07iaiz6vod',
              acceptedAnswers: [
                "La pollution, c'est un grand problème dans ma ville.",
                'Dans ma ville, la pollution est un grand problème.',
                'La pollution est un grand problème dans ma ville',
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu fais pour protéger l'environnement?",
            '¿Qué haces para proteger el medio ambiente? (Di una cosa, por ejemplo: vas al trabajo en bici.)',
            'Je vais au travail à vélo.',
            [
              "Je vais au travail à vélo pour protéger l'environnement.",
              "Pour protéger l'environnement, je vais au travail à vélo.",
              'Je vais au travail à pied.',
              'Je vais au travail en bus.',
              'Je vais au travail en métro.',
              'Je prends le vélo.',
              'Je prends le bus.',
            ],
            ['fr-proteger', 'fr-l-environnement'],
            { id: 'fr.ex.guy2cvw9l8o7so' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'On recycle',
        objective: 'Decir qué se hace en general con on + verbo: on recycle, on trie.',
        intro: {
          explanation:
            'Para decir qué se hace sin decir quién lo hace, el francés usa on + el verbo en tercera persona del singular: on recycle le papier (se recicla el papel), on trie les déchets (se separan los residuos). A diferencia del «se» del español, el verbo no cambia con el sustantivo: on recycle le papier et le verre (se reciclan el papel y el vidrio). Les déchets (los residuos, la basura) se usa casi siempre en plural. Le recyclage es el sustantivo y recycler, el verbo. En Francia, los envases suelen ir en la poubelle jaune (el bote amarillo) y el vidrio, en contenedores de la calle. Pronunciación: en déchets, la ch suena como sh y la t final no se pronuncia.',
          examples: [
            {
              target: "Dans mon quartier, on recycle beaucoup plus qu'avant.",
              base: 'En mi barrio se recicla mucho más que antes.',
            },
            {
              target: 'Ici, on recycle le papier et le plastique.',
              base: 'Aquí se reciclan el papel y el plástico.',
            },
          ],
        },
        takeaways: [
          'Dices qué se hace con on + verbo: on recycle le papier, on trie les déchets.',
          'Hablas de los residuos y del reciclaje: les déchets, le plastique, le recyclage.',
        ],
        exercises: [
          ex.translationChoice(
            'le recyclage',
            'el reciclaje',
            ['los residuos', 'el plástico', 'la energía'],
            ['fr-le-recyclage'],
            { id: 'fr.ex.kbexlj9gaocaz1' },
          ),
          ex.matchPairs(
            [
              ['recycler', 'reciclar'],
              ['les déchets', 'los residuos'],
              ['le plastique', 'el plástico'],
              ['le quartier', 'el barrio'],
            ],
            ['fr-recycler', 'fr-les-dechets', 'fr-le-plastique', 'fr-le-quartier'],
            { id: 'fr.ex.x2nfap0am5y863' },
          ),
          ex.fillBlank(
            'Dans mon quartier, on ___ le papier et le verre.',
            'En mi barrio se reciclan el papel y el vidrio.',
            'recycle',
            ['recyclage', 'recycler'],
            ['fr-recycler', 'fr-le-quartier'],
            {
              id: 'fr.ex.9r3sk6ynoi5ufa',
              explanation:
                'Después de on, el verbo va en tercera persona del singular: on recycle, aunque se reciclen varias cosas. Le recyclage es el sustantivo y recycler, el infinitivo.',
            },
          ),
          ex.fillBlank(
            'À la maison, ___ trie les déchets.',
            'En casa se separan los residuos.',
            'on',
            ['nous', 'ils'],
            ['fr-les-dechets'],
            {
              id: 'fr.ex.mh131e3h4gxx0h',
              explanation:
                'Trie es tercera persona del singular: va con on (on trie = se separan, separamos). Con nous sería «nous trions» y con ils, «ils trient».',
            },
          ),
          ex.listenChoice(
            'On recycle le papier et le verre.',
            [
              'On recycle le papier et le plastique.',
              'On recycle le plastique.',
              'On ne recycle pas le papier.',
            ],
            ['fr-recycler'],
            { id: 'fr.ex.tffisc1ed0zas0' },
          ),
          question(
            'fr.ex.al5exovdne3j1n',
            RADIO,
            '¿Cómo se separan los residuos en el barrio de Karim?',
            'En casa, en bolsas distintas para el papel, el vidrio y el plástico.',
            [
              'En la calle, los vecinos con el camión.',
              'En la plaza, sólo los domingos.',
              'No se separan.',
            ],
            ['fr-les-dechets', 'fr-le-plastique', 'fr-recycler', 'fr-le-quartier'],
            'Karim dice «On trie les déchets à la maison: le papier, le verre et le plastique vont dans des sacs différents».',
          ),
          question(
            'fr.ex.t0qbrslkgfmu48',
            RADIO,
            'Según Karim, ¿cuál es el momento más difícil para el reciclaje?',
            'Las fiestas, porque se usa mucho plástico y nadie separa nada.',
            [
              'Los sábados, porque el camión no pasa.',
              'El invierno, porque llueve.',
              'Los lunes, porque hay demasiado papel.',
            ],
            ['fr-le-plastique', 'fr-le-recyclage'],
            'Karim responde «Les fêtes. On utilise beaucoup de plastique et les gens ne trient rien».',
          ),
          ex.orderWords(
            "On recycle beaucoup plus qu'avant dans mon quartier.",
            'En mi barrio se recicla mucho más que antes.',
            ['fr-recycler', 'fr-le-quartier'],
            { id: 'fr.ex.dxdglinyimuycz' },
          ),
          ex.translateWrite(
            'Aquí se recicla el plástico.',
            'Ici, on recycle le plastique.',
            ['fr-recycler', 'fr-le-plastique'],
            {
              id: 'fr.ex.ip64sr77q9k147',
              acceptedAnswers: [
                'Ici on recycle le plastique.',
                'On recycle le plastique ici.',
                'Ici, le plastique est recyclé.',
                'Le plastique est recyclé ici.',
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce qu'on recycle chez toi?",
            '¿Qué se recicla en tu casa? (Responde con on + verbo, por ejemplo: el papel y el plástico.)',
            'Chez moi, on recycle le papier et le plastique.',
            [
              'On recycle le papier et le plastique.',
              'Chez moi, on recycle le plastique.',
              'On recycle le plastique.',
              'On recycle le papier.',
              'On recycle le verre.',
              'Chez moi, on recycle le papier, le verre et le plastique.',
              'Chez moi, on ne recycle rien.',
              'On ne recycle rien.',
            ],
            ['fr-recycler', 'fr-le-plastique'],
            { id: 'fr.ex.3h53bdebh3jbui' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'A été créé par…',
        objective: 'Usar la voz pasiva con être + participio y hablar del voluntariado.',
        intro: {
          explanation:
            "El francés tiene una voz pasiva como la del español: être + participio + par (por). En presente: le verre est recyclé (el vidrio es reciclado). En pasado se usa el passé composé de être, a été (fue, ha sido): la forêt a été nettoyée par 200 bénévoles (el bosque fue limpiado por 200 voluntarios). El participio concuerda como un adjetivo: le marché a été créé, la forêt a été nettoyée, les arbres ont été plantés (en lo oral, créé y créée suenan igual). Esta pasiva es típica de las noticias y los carteles; en la conversación se dice on a planté 300 arbres o les bénévoles ont planté 300 arbres. Le bénévole (o la bénévole) es el voluntario que trabaja sin cobrar. Gaspiller es desperdiciar: gaspiller l'eau, gaspiller l'énergie; la ill suena como una y (gas-pi-YÉ).",
          examples: [
            {
              target: 'La forêt a été nettoyée par 200 bénévoles.',
              base: 'El bosque fue limpiado por 200 voluntarios.',
            },
            {
              target: 'Dans mon quartier, le verre est recyclé.',
              base: 'En mi barrio, el vidrio se recicla.',
            },
          ],
        },
        takeaways: [
          'Usas la pasiva con a été / ont été + participio + par.',
          'Hablas de los voluntarios, del barrio y de desperdiciar menos energía.',
        ],
        exercises: [
          ex.translationChoice(
            'le bénévole',
            'el voluntario',
            ['el vecino', 'el jefe', 'el cliente'],
            ['fr-le-benevole'],
            { id: 'fr.ex.9tcmmv9vta2hol' },
          ),
          ex.matchPairs(
            [
              ['le bénévole', 'el voluntario'],
              ['le quartier', 'el barrio'],
              ["l'énergie", 'la energía'],
              ['gaspiller', 'desperdiciar'],
            ],
            ['fr-le-benevole', 'fr-le-quartier', 'fr-l-energie', 'fr-gaspiller'],
            { id: 'fr.ex.g0g5mpoije60re' },
          ),
          ex.fillBlank(
            'Le marché a été ___ par les habitants du quartier.',
            'El mercado fue creado por los vecinos del barrio.',
            'créé',
            ['créée', 'créés', 'créées'],
            ['fr-le-quartier'],
            {
              id: 'fr.ex.somo7haraan6oi',
              explanation:
                'En la pasiva, el participio concuerda con el sujeto: le marché es masculino singular, así que a été créé. La forêt a été créée; les marchés ont été créés.',
            },
          ),
          ex.fillBlank(
            'Les arbres ont ___ plantés par les bénévoles.',
            'Los árboles fueron plantados por los voluntarios.',
            'été',
            ['eu', 'fait'],
            ['fr-le-benevole'],
            {
              id: 'fr.ex.yo1ck0n4ckxski',
              explanation:
                'La pasiva se forma con être: el passé composé de être es a été / ont été (ont été plantés = fueron plantados). Ont eu viene de avoir (tuvieron) y ont fait, de faire.',
            },
          ),
          ex.fillBlank(
            "À la maison, nous ___ moins d'énergie qu'avant.",
            'En casa desperdiciamos menos energía que antes.',
            'gaspillons',
            ['gaspiller', 'gaspille'],
            ['fr-gaspiller', 'fr-l-energie'],
            {
              id: 'fr.ex.hhm3bvsdmfdmuf',
              explanation:
                'Con nous, el verbo termina en -ons: nous gaspillons. Gaspille va con je, il, elle u on; gaspiller es el infinitivo.',
            },
          ),
          ex.listenChoice(
            'La forêt a été nettoyée par les bénévoles.',
            [
              'La forêt a été nettoyée par les voisins.',
              'La forêt a été nettoyée par les enfants.',
              'La rue a été nettoyée par les bénévoles.',
            ],
            ['fr-la-foret', 'fr-le-benevole'],
            { id: 'fr.ex.6sfh7v9cua84e5' },
          ),
          question(
            'fr.ex.i2ytzos5ocdq9q',
            FORET,
            '¿Qué pasó en el bosque el año pasado?',
            'Unos voluntarios lo limpiaron y plantaron árboles.',
            ['Hubo un gran incendio.', 'Se abrió un mercado nuevo.', 'Nadie vino a ayudar.'],
            ['fr-la-foret', 'fr-le-benevole'],
            "El cartel dice «L'année dernière, la forêt a été nettoyée par 200 bénévoles et 300 arbres ont été plantés».",
          ),
          question(
            'fr.ex.iu33ulpjhx2buy',
            FORET,
            '¿Qué se le pide a la gente que lleve, y por qué?',
            'Su botella de agua, porque en el bosque no se usa plástico.',
            [
              'Bolsas de plástico, para juntar los residuos.',
              'Comida para los voluntarios.',
              'Un árbol para plantar.',
            ],
            ['fr-le-plastique', 'fr-le-quartier'],
            "El cartel dice «Prenez votre bouteille d'eau: dans la forêt, on n'utilise pas de plastique».",
          ),
          ex.translateWrite(
            'La calle fue limpiada por los vecinos del barrio.',
            'La rue a été nettoyée par les voisins du quartier.',
            ['fr-le-quartier'],
            {
              id: 'fr.ex.6pa61igwnzb4jy',
              acceptedAnswers: [
                'Les voisins du quartier ont nettoyé la rue.',
                'La rue a été nettoyée par les voisins du quartier',
              ],
            },
          ),
          ex.translateWrite(
            'No hay que desperdiciar el agua.',
            "Il ne faut pas gaspiller l'eau.",
            ['fr-gaspiller'],
            {
              id: 'fr.ex.q359iylr3ty02k',
              acceptedAnswers: ["Il ne faut pas gaspiller d'eau.", "On ne gaspille pas l'eau."],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Je ne pense pas que…',
        objective:
          'Dar una opinión matizada: je pense que + indicativo, je ne pense pas que y je doute que + subjonctif.',
        intro: {
          explanation:
            "Je pense que (creo que) va con el indicativo: je pense que c'est l'usine. Cuando niegas o dudas, el francés usa el subjonctif, igual que el español: je ne pense pas que ce soit l'usine (no creo que sea la fábrica), je doute que la mairie fasse quelque chose (dudo que el municipio haga algo). Recuerda la formación (U5): être → que ce soit, qu'ils soient; faire → qu'il fasse. Con los verbos en -er, el subjonctif singular suena igual que el presente (je doute qu'on recycle tout), por eso la diferencia se nota sobre todo con être y faire. La mairie es el municipio (la alcaldía, el ayuntamiento). Para sonar cortés en una discusión, empieza suave: Je ne suis pas sûr… Je ne pense pas que…",
          examples: [
            { target: "Je pense que c'est l'usine.", base: 'Creo que es la fábrica.' },
            {
              target: "Je ne pense pas que ce soit l'usine.",
              base: 'No creo que sea la fábrica.',
            },
          ],
        },
        takeaways: [
          "Dices lo que crees con je pense que + indicativo (je pense que c'est).",
          'Dices lo que no crees o dudas con je ne pense pas que / je doute que + subjonctif (ce soit, fasse).',
        ],
        exercises: [
          ex.translationChoice(
            'je doute que',
            'dudo que',
            ['no creo que', 'creo que', 'deseo que'],
            ['fr-je-doute-que'],
            { id: 'fr.ex.lqwv7miwiyh51s' },
          ),
          ex.fillBlank(
            "Je ne pense pas que ce ___ l'usine.",
            'No creo que sea la fábrica.',
            'soit',
            ['est', 'était'],
            ['fr-je-ne-pense-pas-que'],
            {
              id: 'fr.ex.cetaco30kpdrie',
              explanation:
                "Je ne pense pas que va con el subjonctif: ce soit (de être). Con je pense que se usa el indicativo: je pense que c'est l'usine.",
            },
          ),
          ex.fillBlank(
            'Je pense que ce ___ les déchets de la rue.',
            'Creo que son los residuos de la calle.',
            'sont',
            ['soient', 'soit'],
            ['fr-les-dechets'],
            {
              id: 'fr.ex.rwk0o80bzrlhbh',
              explanation:
                'Je pense que presenta algo como verdad, así que va con el indicativo: ce sont. Soient y soit son subjonctif: irían después de je ne pense pas que o je doute que.',
            },
          ),
          ex.fillBlank(
            'Je doute que la mairie ___ quelque chose.',
            'Dudo que el municipio haga algo.',
            'fasse',
            ['fait', 'faire'],
            ['fr-je-doute-que'],
            {
              id: 'fr.ex.13u3o21lvz2lb6',
              explanation:
                'Je doute que + subjonctif: fasse (de faire). Fait es el presente (indicativo) y faire, el infinitivo.',
            },
          ),
          ex.listenChoice(
            "Je ne pense pas que ce soit l'usine.",
            [
              "Je pense que c'est l'usine.",
              "Je ne pense pas que ce soit l'eau.",
              "Je doute que ce soit l'usine.",
            ],
            ['fr-je-ne-pense-pas-que', 'fr-je-doute-que'],
            { id: 'fr.ex.bcz0h90ydpggon' },
          ),
          question(
            'fr.ex.c2hsrv75l8jii1',
            VOISINS,
            '¿Qué cree Sophie que contamina el río?',
            'Los residuos de la calle, que llegan al río cuando llueve.',
            ['La fábrica.', 'Los vecinos de la esquina.', 'Un camión del municipio.'],
            ['fr-je-ne-pense-pas-que', 'fr-les-dechets'],
            "Sophie dice «Je ne pense pas que ce soit l'usine. Je pense que ce sont les déchets de la rue: quand il pleut, ils vont dans la rivière».",
          ),
          question(
            'fr.ex.7dx52abxsqjhss',
            VOISINS,
            '¿Qué duda Julien?',
            'Que el municipio haga algo pronto.',
            [
              'Que la fábrica contamine el agua.',
              'Que los vecinos quieran ayudar.',
              'Que el río esté sucio.',
            ],
            ['fr-je-doute-que', 'fr-polluer'],
            'Julien dice «je doute que la mairie fasse quelque chose bientôt»: je doute que + subjonctif (fasse).',
          ),
          question(
            'fr.ex.o39rudhleh4xmt',
            MARCHE,
            '¿Qué opina Nadia de los precios del mercado?',
            'No cree que sea más caro.',
            [
              'Cree que los precios son demasiado altos.',
              'No conoce los precios.',
              'Cree que es más barato que otros mercados.',
            ],
            ['fr-je-ne-pense-pas-que'],
            'Nadia dice «Je ne pense pas que ce soit plus cher». Son algunos clientes los que creen que los precios son altos.',
          ),
          ex.translateWrite(
            'No creo que sea un gran problema.',
            'Je ne pense pas que ce soit un grand problème.',
            ['fr-je-ne-pense-pas-que'],
            {
              id: 'fr.ex.jggy2exj1qz6ge',
              acceptedAnswers: [
                'Je ne pense pas que ce soit un grand problème',
                'Je ne pense pas que ça soit un grand problème.',
              ],
            },
          ),
          ex.shortAnswer(
            'Tu penses que les gens recyclent assez?',
            '¿Crees que la gente recicla lo suficiente? (Responde con «je ne pense pas que» o «je doute que».)',
            "Je ne pense pas qu'ils recyclent assez.",
            [
              "Non, je ne pense pas qu'ils recyclent assez.",
              "Je doute qu'ils recyclent assez.",
              "Non, je doute qu'ils recyclent assez.",
              'Je ne pense pas que les gens recyclent assez.',
              'Je doute que les gens recyclent assez.',
              "Oui, je pense qu'ils recyclent assez.",
              'Je pense que les gens recyclent assez.',
            ],
            ['fr-je-ne-pense-pas-que', 'fr-je-doute-que', 'fr-recycler'],
            { id: 'fr.ex.wgfitw45ymjs0q' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: "Mon quartier et l'environnement",
        objective: 'Describir qué se hace en tu barrio y dar una opinión matizada sobre eso.',
        intro: {
          explanation:
            "Para describir tu barrio, combina todo: lo que se hace (on recycle, on trie, on n'utilise pas de plastique), lo que se hizo (le marché a été créé par…, des arbres ont été plantés) y tu opinión (je pense que…, je ne pense pas que…, je doute que…). Los conectores ayudan a armar un argumento corto: aussi (también), pourtant (sin embargo), donc (así que). Una opinión equilibrada suele tener dos partes: je pense que c'est bien, mais je doute que ce soit assez.",
          examples: [
            {
              target: 'Dans mon quartier, on recycle, mais je ne pense pas que ce soit assez.',
              base: 'En mi barrio se recicla, pero no creo que sea suficiente.',
            },
            {
              target: 'La rue a aussi été nettoyée par les bénévoles.',
              base: 'La calle también fue limpiada por los voluntarios.',
            },
          ],
        },
        takeaways: [
          'Describes qué se hace en tu barrio con on y con la voz pasiva.',
          'Das una opinión equilibrada con je pense que, je ne pense pas que y je doute que.',
        ],
        exercises: [
          question(
            'fr.ex.apqjq7hmpmt5yx',
            MARCHE,
            '¿Qué tiene de especial el mercado de Montpellier?',
            'No se usa plástico y cada cliente lleva sus bolsas.',
            [
              'Todo es más barato que en otros mercados.',
              'Sólo vende café.',
              'Lo creó el municipio.',
            ],
            ['fr-le-plastique'],
            "El artículo dice «ici, on n'utilise pas de plastique» y «On ne vend pas de sacs: chaque client apporte ses sacs et ses bouteilles».",
          ),
          question(
            'fr.ex.f8dd59d06dvf88',
            MARCHE,
            '¿Por qué están contentos los vecinos?',
            'Hay muchos menos residuos en el barrio.',
            [
              'Los precios son más bajos.',
              'Ya hay tres mercados nuevos.',
              'El municipio creó el mercado.',
            ],
            ['fr-les-dechets', 'fr-le-quartier'],
            'El artículo dice «Les habitants sont contents: maintenant, il y a beaucoup moins de déchets dans le quartier». Los otros dos mercados se abrirán el año que viene.',
          ),
          question(
            'fr.ex.xdqyywhj2zv7yt',
            RADIO,
            '¿Qué pasa los sábados en el barrio de Karim?',
            'Cada vecino deja sus bolsas en la calle y pasa un camión.',
            [
              'Hay una fiesta en la calle.',
              'Los vecinos separan los residuos en casa.',
              'Karim habla del reciclaje en la radio.',
            ],
            ['fr-le-recyclage'],
            'Karim dice «Le samedi, chaque voisin laisse ses sacs dans la rue et un camion passe». Los residuos se separan en casa; el sábado se sacan las bolsas.',
          ),
          question(
            'fr.ex.ps59cv8e5e1izh',
            FORET,
            '¿Quién organiza la jornada en el bosque?',
            'Los vecinos del barrio de la estación.',
            ['El municipio.', 'Una escuela.', 'Un grupo de niños.'],
            ['fr-le-quartier', 'fr-le-benevole'],
            'El cartel termina con «Organisé par les voisins du quartier de la gare».',
          ),
          ex.listenChoice(
            "Je doute qu'on recycle tout le plastique.",
            [
              "Je pense qu'on recycle tout le plastique.",
              "Je doute qu'on recycle tout le papier.",
              "Je doute qu'on recycle tous les déchets.",
            ],
            ['fr-je-doute-que', 'fr-le-plastique'],
            { id: 'fr.ex.vvyt3b59mjm7tp' },
          ),
          ex.matchPairs(
            [
              ['je ne pense pas que', 'no creo que'],
              ['je doute que', 'dudo que'],
              ['protéger', 'proteger'],
              ['polluer', 'contaminar'],
            ],
            ['fr-je-ne-pense-pas-que', 'fr-je-doute-que', 'fr-proteger', 'fr-polluer'],
            { id: 'fr.ex.jm4a50ra8qumk4' },
          ),
          ex.fillBlank(
            'Dans ce marché, on ne ___ pas de sacs en plastique.',
            'En este mercado no se venden bolsas de plástico.',
            'vend',
            ['vendre', 'vendu'],
            ['fr-le-plastique'],
            {
              id: 'fr.ex.9tf4dff4rg5a25',
              explanation:
                'Después de on, el verbo va en tercera persona del singular: on ne vend pas (no se venden), aunque sacs esté en plural. Vendre es el infinitivo y vendu, el participio.',
            },
          ),
          ex.orderWords(
            "Je pense que c'est bien mais je doute que ce soit assez.",
            'Creo que está bien, pero dudo que sea suficiente.',
            ['fr-je-doute-que'],
            { id: 'fr.ex.703vdds2x1pc8u' },
          ),
          ex.translateWrite(
            'No creo que el municipio proteja el bosque.',
            'Je ne pense pas que la mairie protège la forêt.',
            ['fr-je-ne-pense-pas-que', 'fr-proteger', 'fr-la-foret'],
            {
              id: 'fr.ex.bbd5lolxn8tb4y',
              acceptedAnswers: [
                'Je doute que la mairie protège la forêt.',
                'Je ne pense pas que la mairie protège la forêt',
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce qu'on fait dans ton quartier pour protéger l'environnement?",
            '¿Qué se hace en tu barrio para proteger el medio ambiente? (Responde con on + verbo, por ejemplo: se reciclan los residuos.)',
            'Dans mon quartier, on recycle les déchets.',
            [
              'On recycle les déchets.',
              'Dans mon quartier, on trie les déchets.',
              'On trie les déchets.',
              'Dans mon quartier, on recycle le plastique.',
              'On recycle le plastique.',
              'Dans mon quartier, on recycle le papier et le plastique.',
              'Dans mon quartier, on nettoie la rue.',
              'Dans mon quartier, on ne fait rien.',
              'On ne fait rien.',
            ],
            ['fr-recycler', 'fr-les-dechets', 'fr-l-environnement'],
            { id: 'fr.ex.eveo6316z0y27f' },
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

const base = { language: 'fr', allowInvented: true as const, maxChars: 1500 };

const ON_VERBES =
  'recycle|trie|utilise|nettoie|protège|gaspille|vend|fait|organise|plante|parle|mange|prend|va';
const SUBJONCTIF =
  'soit|soient|fasse|fassent|puisse|ait|aient|recycle|recyclent|protège|change|pollue';

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U09_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.quartier-environnement',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u09-l05',
    title: 'Tu barrio y el medio ambiente',
    instructions:
      'Escribe sobre tu barrio (real o inventado) y el medio ambiente: qué problemas hay, qué se hace para resolverlos (on recycle, on trie…), algo que se hizo (a été créé / nettoyé par…) y qué opinas. Incluye algo que no crees o que dudas (je ne pense pas que / je doute que + subjonctif).',
    prompts: [
      "Qu'est-ce qu'on fait dans ton quartier pour protéger l'environnement?",
      "Tu penses que c'est assez?",
    ],
    glossary: [{ term: 'agir', meaning: 'actuar' }],
    requirements: [
      {
        id: 'on',
        label: 'Dices qué se hace con on + verbo (on recycle, on trie, on utilise…)',
        kind: 'pattern',
        patterns: [
          ['on', ON_VERBES],
          ['on', 'ne', ON_VERBES],
          ['on', "n'utilise|n'a|n'organise"],
        ],
      },
      {
        id: 'passive',
        label: 'Usas la voz pasiva (a été créé, ont été plantés, est recyclé…)',
        kind: 'pattern',
        patterns: [
          ['a|ont|est|sont', 'été', '<WORD>'],
          ['a|ont', 'aussi', 'été', '<WORD>'],
          [
            'est|sont',
            'recyclé|recyclée|recyclés|recyclées|vendu|vendus|vendue|vendues|trié|triés',
          ],
        ],
      },
      {
        id: 'doubt',
        label: 'Dices lo que no crees o lo que dudas (je ne pense pas que… / je doute que…)',
        kind: 'pattern',
        patterns: [
          ['ne', 'pense', 'pas'],
          ['doute', 'que'],
          ['doute', "qu'on|qu'il|qu'elle|qu'ils|qu'elles"],
        ],
      },
      {
        id: 'subjunctive',
        label: 'Usas un subjonctif después (soit, fasse, recycle, protège…)',
        kind: 'pattern',
        patterns: [
          ['que', 'ce|ça', SUBJONCTIF],
          ['que', '<WORD>', SUBJONCTIF],
          ['que', 'la|le|les', '<WORD>', SUBJONCTIF],
          ["qu'on|qu'il|qu'elle|qu'ils|qu'elles", SUBJONCTIF],
        ],
      },
      {
        id: 'environment',
        label:
          'Usas palabras del medio ambiente (les déchets, le recyclage, la pollution, le plastique…)',
        kind: 'pattern',
        patterns: [
          [
            'déchets|recyclage|pollution|plastique|énergie|forêt|nature|recycler|environnement|polluer|gaspiller',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      "J'habite dans un quartier de Lille. Le plus grand problème, ce sont les déchets: il y en a beaucoup dans les rues. Chez moi, on trie les déchets et le samedi, on recycle le papier et le plastique. L'année dernière, la forêt près du quartier a été nettoyée par des bénévoles. Je pense que c'est une bonne idée. Pourtant, je ne pense pas que ce soit assez, parce qu'on utilise encore trop de plastique. Je doute que la mairie fasse quelque chose bientôt, donc il faut agir ensemble.",
    checklist: [
      'Uso on + verbo en tercera persona del singular: on recycle, on trie (aunque se reciclen varias cosas).',
      'En la pasiva, el participio concuerda: le marché a été créé, la forêt a été nettoyée.',
      "Después de je pense que uso el indicativo (c'est); después de je ne pense pas que / je doute que, el subjonctif (soit, fasse).",
    ],
  },
];
