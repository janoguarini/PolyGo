import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U4 «Projets et objectifs» (docs/FR_B1.md §3): hablar de metas y planes. El futur simple
 * (infinitivo + -ai, -as, -a, -ons, -ez, -ont: je travaillerai, j'habiterai) con los irregulares
 * frecuentes (j'aurai, je pourrai, je saurai, je verrai, je devrai) y el repaso de j'irai, je ferai,
 * je serai, je viendrai; quand + futur para el futuro (quand j'aurai de l'argent, quand je finirai mon
 * stage), donde el español usa el subjuntivo (cuando tenga, cuando termine), frente a quand + presente
 * para la costumbre; dès que + futur; dans + tiempo (dans deux ans = dentro de dos años) frente a il y
 * a (hace) y depuis; un jour (algún día); aller + infinitivo (repaso) para los planes cercanos.
 * Pronunciación: j'aurai / j'aurais y je pourrai / je pourrais sólo se distinguen en una pronunciación
 * cuidada (é cerrada frente a è abierta); la r doble de pourrai y verrai suena como una sola.
 * Cultura: las bonnes résolutions de enero, mudarse de Estrasburgo a un pueblo de Alsacia, el lycée y
 * la orientación en Lyon, abrir un café en Montpellier, el permis de conduire.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RESOLUTIONS = reading(
  'fr.stim.b1-u4-resolutions',
  'post',
  'Amandine comparte en internet sus propósitos de año nuevo.',
  [
    "Chaque année, en décembre, j'écris mes bonnes résolutions. Cette année, j'ai trois objectifs.",
    "D'abord, je ferai du sport trois fois par semaine avec ma sœur.",
    "Ensuite, j'étudierai l'anglais tous les jours, parce que mon but est de travailler à Londres.",
    "En juin, j'aurai un examen d'anglais, donc je devrai beaucoup étudier.",
    'Enfin, je vais apprendre à cuisiner: comme ça, je pourrai faire la tarte de ma grand-mère.',
    'Je ne sais pas si je vais tout réussir, mais je vais essayer. Et toi, quels sont tes objectifs?',
  ],
  { title: 'Mes bonnes résolutions', from: 'Amandine' },
);

const ORIENTATION = dialogue(
  'fr.stim.b1-u4-orientation',
  'Nathalie, orientadora de un liceo de Lyon, habla de sus planes con Yanis, un estudiante del último año.',
  [
    [
      'Nathalie',
      "Bonjour, Yanis. Cette année, tu finis le lycée. Qu'est-ce que tu veux faire après?",
    ],
    ['Yanis', "Je ne sais pas encore. J'aimerais être médecin, mais c'est très long."],
    ['Nathalie', "Et quel est ton but? Qu'est-ce que tu veux faire dans la vie?"],
    ['Yanis', "Mon but, c'est de travailler dans un hôpital, ici, à Lyon."],
    [
      'Nathalie',
      "C'est un très bon objectif. Si tu travailles bien, tu pourras avoir de l'aide de l'université.",
    ],
    ['Yanis', "C'est vrai? Alors, quand je finirai le lycée, je demanderai cette aide."],
    ['Nathalie', 'Très bien. Et en attendant, tu pourrais travailler un peu et économiser?'],
    [
      'Yanis',
      "Oui. Quand j'aurai dix-huit ans, je pourrai travailler le week-end dans le magasin de mes parents.",
    ],
  ],
  FR_B1_RATE,
);

const DEMENAGEMENT = dialogue(
  'fr.stim.b1-u4-demenagement',
  'Élodie y Thomas, una pareja de Estrasburgo, hablan de mudarse al campo.',
  [
    ['Élodie', "Thomas, tu as vu les maisons à la campagne que je t'ai envoyées?"],
    ['Thomas', "Oui, j'adore la maison avec le grand jardin, près de Colmar."],
    [
      'Élodie',
      'Moi aussi. À la campagne, la vie est plus calme et je pourrai travailler à la maison.',
    ],
    ['Thomas', "Mais on n'a pas encore assez d'argent pour déménager."],
    ['Élodie', 'Je sais. Si on économise un peu chaque mois, dans un an, on pourra déménager.'],
    ['Thomas', "Tu as raison. Quand j'aurai mon nouveau travail, j'économiserai plus."],
    ['Élodie', 'Et quand est-ce que tu sauras si tu as ce travail?'],
    ['Thomas', "Lundi. Et si je l'ai, on fera la fête ce soir-là!"],
  ],
  FR_B1_RATE,
);

const PROJET = reading(
  'fr.stim.b1-u4-projet',
  'post',
  'Bastien escribe sobre sus planes el día de su cumpleaños.',
  [
    "Aujourd'hui, c'est mon anniversaire et j'ai beaucoup pensé à mon avenir.",
    'Où est-ce que je serai dans cinq ans?',
    "Je ne sais pas encore, mais j'ai un projet: un jour, j'ouvrirai un petit café à Montpellier.",
    "D'abord, je travaillerai deux ans dans un bistrot à Marseille pour apprendre le métier.",
    "Quand j'aurai assez d'argent, je changerai de vie et je déménagerai à Montpellier.",
    'Dans mon café, il y aura des tables dehors et de la musique le vendredi soir.',
    "Si ça ne marche pas, au moins, je saurai que j'ai essayé.",
  ],
  { title: 'Dans cinq ans…', from: 'Bastien' },
);

export const FR_B1_U04: FrUnitDef = {
  names: [
    'Amandine',
    'Nathalie',
    'Yanis',
    'Élodie',
    'Thomas',
    'Bastien',
    'Londres',
    'Colmar',
    'Montpellier',
    'Montréal',
    'Strasbourg',
    'Québec',
  ],
  support: [
    // Futur simple: formas que no son palabras de la unidad.
    'pourras',
    'pourra',
    'sauras',
    'saura',
    'auras',
    'étudierai',
    'travaillerai',
    'habiterai',
    'économiserai',
    'déménagerai',
    'changerai',
    'chercherai',
    'demanderai',
    'ouvrirai',
    // Otras formas verbales.
    'habiter',
    'finir',
    'économise',
    'apprendre',
    'attendant',
    'essayé',
    'changé',
    // Léxico de los textos.
    'résolution',
    'lycée',
    'argent',
  ],
  unit: {
    position: 4,
    title: 'Planes y metas',
    titleEn: 'Projets et objectifs',
    description:
      "Hablar de tus metas y planes: el futur simple con los irregulares (j'aurai, je pourrai, je saurai, je verrai, je devrai), quand + futur para decir qué harás cuando algo pase (quand j'aurai, quand je finirai), dans + tiempo y un jour.",
    emoji: '🎯',
    objective:
      'Puedes hablar de tus metas y de tus planes para el futuro, decir qué harás cuando algo pase y en cuánto tiempo va a pasar.',
    grammar: {
      title: 'El futur simple · quand + futur · dans + tiempo',
      explanation:
        "El futur simple se forma con el infinitivo + -ai, -as, -a, -ons, -ez, -ont: je travaillerai, tu travailleras, il travaillera, nous travaillerons, vous travaillerez, ils travailleront; los verbos en -re pierden la e: prendre → je prendrai. Algunos verbos frecuentes cambian la raíz pero tienen las mismas terminaciones: avoir → j'aurai, pouvoir → je pourrai, savoir → je saurai, voir → je verrai, devoir → je devrai, y los que ya conoces: aller → j'irai, faire → je ferai, être → je serai, venir → je viendrai (il y a → il y aura). Para un plan cercano y concreto se usa más aller + infinitivo (je vais déménager en juin); el futur sirve para las predicciones, las promesas, los propósitos y los planes más lejanos (un jour, j'aurai une maison à la mer). Diferencia importante con el español: cuando quand habla del futuro, el verbo que sigue va en futur, nunca en presente: quand j'aurai de l'argent, je voyagerai (cuando tenga dinero, viajaré). Lo mismo con dès que: dès que je finirai, je t'appellerai. Para una costumbre, quand va con presente: quand j'ai le temps, je lis (cuando tengo tiempo, leo). Dans + tiempo es dentro de: dans deux ans (dentro de dos años); compara il y a deux ans (hace dos años) y depuis deux ans (desde hace dos años).",
      examples: [
        {
          target: "Un jour, j'aurai une maison à la mer.",
          base: 'Algún día tendré una casa en la playa.',
        },
        {
          target: "Quand j'aurai de l'argent, je ferai un grand voyage.",
          base: 'Cuando tenga dinero, haré un gran viaje.',
        },
        {
          target: "Dans deux ans, j'habiterai à Montréal.",
          base: 'Dentro de dos años, viviré en Montreal.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U4), francés estándar de Francia con apoyo en español neutro (tú). Sin revisión nativa. Revisar: el reparto entre aller + infinitivo (planes cercanos) y el futur simple (propósitos, predicciones, planes lejanos), y si las respuestas con «je vais» después de quand + futur deberían aceptarse (se aceptó en pocas); «quand j'aurai» y «quand je finirai» como bloques, con la regla quand + futur frente al subjuntivo del español; la escucha «J'aurai plus de temps» evita a propósito el par j'aurai / j'aurais como distractor (sólo se distingue en una pronunciación cuidada) y lo explica en la gramática; «le but» (la t se pronuncia a menudo, también «bu») y «le but / l'objectif» como sinónimos casi totales: no se aceptan cruzados en las traducciones porque el validador no permite repetir traducciones dentro de la unidad; «l'avenir» frente a «le futur» (el tiempo verbal); «dans un an» frente a «en un an» (en un año = el tiempo que lleva); «changer de vie» sin artículo; «le permis de conduire» y «passer / avoir le permis»; «Je ne sais pas si je vais tout réussir»; «tu pourras avoir de l'aide de l'université» en vez de «une bourse» (la beca queda para U5); «le lycée» y «la orientadora» (conseillère d'orientation, no se nombra); «ce soir-là». Coordinación: «argent», «sais» y «apprendre» están en el apoyo; si U1–U3 los enseñan cuando se terminen, se sacan del apoyo.",
    },
    words: [
      w(
        'fr-l-objectif',
        "l'objectif",
        'el objetivo',
        "Mon objectif, c'est de parler français à mon travail.",
        'Mi objetivo es hablar francés en mi trabajo.',
        ['b1', 'goals', 'm'],
        { emoji: '🎯' },
      ),
      w(
        'fr-le-but',
        'le but',
        'la meta',
        "Mon but est d'habiter à Montréal.",
        'Mi meta es vivir en Montreal.',
        ['b1', 'goals', 'm'],
        { acceptedTranslations: ['el propósito', 'el fin'], emoji: '🏁' },
      ),
      w(
        'fr-atteindre',
        'atteindre',
        'alcanzar',
        'Avec beaucoup de travail, tu vas atteindre ton objectif.',
        'Con mucho trabajo, vas a alcanzar tu objetivo.',
        ['b1', 'goals', 'verbs'],
        { acceptedTranslations: ['lograr', 'llegar a'] },
      ),
      w(
        'fr-economiser',
        'économiser',
        'ahorrar',
        "Je vais économiser de l'argent pour le voyage.",
        'Voy a ahorrar dinero para el viaje.',
        ['b1', 'money', 'verbs'],
        { emoji: '🐷' },
      ),
      w(
        'fr-demenager',
        'déménager',
        'mudarse',
        'Ma sœur va déménager à Bordeaux.',
        'Mi hermana se va a mudar a Burdeos.',
        ['b1', 'verbs'],
        { acceptedTranslations: ['mudarse de casa', 'hacer la mudanza'], emoji: '📦' },
      ),
      w(
        'fr-j-aurai',
        "j'aurai",
        'tendré',
        "L'année prochaine, j'aurai plus de temps.",
        'El año que viene tendré más tiempo.',
        ['b1', 'future'],
        { acceptedTranslations: ['yo tendré', 'voy a tener'] },
      ),
      w(
        'fr-je-pourrai',
        'je pourrai',
        'podré',
        'Demain, je pourrai venir avec toi.',
        'Mañana podré ir contigo.',
        ['b1', 'future'],
        { acceptedTranslations: ['yo podré', 'voy a poder'] },
      ),
      w(
        'fr-je-saurai',
        'je saurai',
        'sabré',
        "Vendredi, je saurai si j'ai le travail.",
        'El viernes sabré si tengo el trabajo.',
        ['b1', 'future'],
        { acceptedTranslations: ['yo sabré', 'voy a saber'] },
      ),
      w(
        'fr-je-verrai',
        'je verrai',
        'veré',
        'Je ne sais pas encore, je verrai demain.',
        'Todavía no sé, ya veré mañana.',
        ['b1', 'future'],
        { acceptedTranslations: ['yo veré', 'ya veré', 'voy a ver'] },
      ),
      w(
        'fr-je-devrai',
        'je devrai',
        'deberé',
        'Demain, je devrai partir très tôt.',
        'Mañana tendré que irme muy temprano.',
        ['b1', 'future'],
        { acceptedTranslations: ['tendré que', 'yo deberé'] },
      ),
      w(
        'fr-quand-j-aurai',
        "quand j'aurai",
        'cuando tenga',
        "Quand j'aurai de l'argent, je ferai un grand voyage.",
        'Cuando tenga dinero, haré un gran viaje.',
        ['b1', 'future'],
      ),
      w(
        'fr-quand-je-finirai',
        'quand je finirai',
        'cuando termine',
        'Quand je finirai mon stage, je chercherai un emploi.',
        'Cuando termine la pasantía, buscaré un empleo.',
        ['b1', 'future'],
      ),
      w(
        'fr-un-jour',
        'un jour',
        'algún día',
        "Un jour, j'irai au Québec.",
        'Algún día iré a Quebec.',
        ['b1', 'time'],
        { acceptedTranslations: ['un día'] },
      ),
      w(
        'fr-le-projet',
        'le projet',
        'el proyecto',
        "J'ai un nouveau projet au travail.",
        'Tengo un proyecto nuevo en el trabajo.',
        ['b1', 'goals', 'm'],
        { acceptedTranslations: ['el plan'] },
      ),
      w(
        'fr-l-avenir',
        "l'avenir",
        'el futuro',
        'Je pense souvent à mon avenir.',
        'Pienso seguido en mi futuro.',
        ['b1', 'time', 'm'],
        { acceptedTranslations: ['el porvenir'], emoji: '🔮' },
      ),
      w(
        'fr-changer-de-vie',
        'changer de vie',
        'cambiar de vida',
        'Je veux changer de vie et habiter à la campagne.',
        'Quiero cambiar de vida y vivir en el campo.',
        ['b1', 'goals'],
      ),
      w(
        'fr-le-permis-de-conduire',
        'le permis de conduire',
        'la licencia de conducir',
        'Ma fille a eu son permis de conduire hier.',
        'Mi hija sacó la licencia de conducir ayer.',
        ['b1', 'm'],
        {
          acceptedTranslations: ['el registro', 'el carné de conducir', 'la licencia de manejo'],
          emoji: '🚗',
        },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Mis metas',
        objective: 'Puedes hablar de tus metas y de tus planes con aller + infinitivo.',
        intro: {
          explanation:
            "L'objectif y le but significan objetivo o meta, y los dos son masculinos (un objectif, un but). Mon but est de + infinitivo, o mon objectif, c'est de + infinitivo, es una forma natural de decir una meta. Atteindre es alcanzar o lograr: atteindre un objectif. Le projet es el proyecto, y l'avenir, el futuro (le futur es más bien el tiempo verbal): je pense à mon avenir. Para los planes concretos y cercanos, el francés usa mucho aller + infinitivo, como el español ir a: je vais travailler, on va économiser.",
          examples: [
            {
              target: 'Mon but est de parler très bien français.',
              base: 'Mi meta es hablar muy bien francés.',
            },
            {
              target: 'Je vais tout faire pour atteindre mon objectif.',
              base: 'Voy a hacer todo para alcanzar mi objetivo.',
            },
          ],
        },
        takeaways: [
          "Hablas de tus metas con l'objectif, le but, atteindre, le projet y l'avenir.",
          'Cuentas planes concretos con aller + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'le but',
            'la meta',
            ['el mapa', 'el sueño', 'la fecha límite'],
            ['fr-le-but'],
            { id: 'fr.ex.8radgmp4gh5sou' },
          ),
          ex.translationChoice(
            'atteindre',
            'alcanzar',
            ['intentar', 'esperar', 'perder'],
            ['fr-atteindre'],
            { id: 'fr.ex.encnzv72b6bbw2' },
          ),
          ex.matchPairs(
            [
              ["l'objectif", 'el objetivo'],
              ['le projet', 'el proyecto'],
              ["l'avenir", 'el futuro'],
              ['atteindre', 'alcanzar'],
            ],
            ['fr-l-objectif', 'fr-le-projet', 'fr-l-avenir', 'fr-atteindre'],
            { id: 'fr.ex.i7hgktymmoh8qz' },
          ),
          ex.fillBlank(
            "___ but de Sophie est d'habiter à Montréal.",
            'La meta de Sophie es vivir en Montreal.',
            'Le',
            ['La', 'Les', 'Une'],
            ['fr-le-but'],
            {
              id: 'fr.ex.hx052dzki3yiz0',
              explanation:
                'But es masculino en francés: le but, aunque en español se diga la meta. Objectif también es masculino: un objectif.',
            },
          ),
          ex.fillBlank(
            'Demain, je ___ travailler sur mon projet.',
            'Mañana voy a trabajar en mi proyecto.',
            'vais',
            ['vas', 'va', 'allé'],
            ['fr-le-projet'],
            {
              id: 'fr.ex.7pajucftp79sg4',
              explanation:
                'Aller + infinitivo para un plan cercano: je vais travailler. Vas va con tu y va con il / elle.',
            },
          ),
          ex.listenChoice(
            'Je vais atteindre mon objectif.',
            ['Je veux atteindre mon objectif.', 'Je vais atteindre mon but.'],
            ['fr-atteindre', 'fr-l-objectif'],
            { id: 'fr.ex.nzt4pgsahcd6nv' },
          ),
          ex.translationChoice(
            "l'avenir",
            'el futuro',
            ['el pasado', 'la aventura', 'el regreso'],
            ['fr-l-avenir'],
            { id: 'fr.ex.4vjd6tqh0i7ddo' },
          ),
          ex.orderWords(
            'Je vais tout faire pour atteindre mon objectif.',
            'Voy a hacer todo para alcanzar mi objetivo.',
            ['fr-atteindre', 'fr-l-objectif'],
            { id: 'fr.ex.zm0ogecrq6guhz' },
          ),
          ex.translateWrite(
            'Mi meta es hablar muy bien francés.',
            'Mon but est de parler très bien français.',
            ['fr-le-but'],
            {
              id: 'fr.ex.1y3xy9gd6vemle',
              acceptedAnswers: [
                "Mon but, c'est de parler très bien français.",
                'Mon but est de très bien parler français.',
                'Mon objectif est de parler très bien français.',
                "Mon objectif, c'est de parler très bien français.",
                'Mon objectif est de très bien parler français.',
              ],
            },
          ),
          ex.shortAnswer(
            'Quel est ton objectif pour cette année?',
            '¿Cuál es tu objetivo para este año? (Responde que tu objetivo es terminar tu proyecto: usa «mon objectif».)',
            'Mon objectif est de finir mon projet.',
            [
              "Mon objectif, c'est de finir mon projet.",
              "Mon objectif c'est de finir mon projet.",
              'Mon objectif est de finir mon projet cette année.',
              'Cette année, mon objectif est de finir mon projet.',
            ],
            ['fr-l-objectif', 'fr-le-projet'],
            { id: 'fr.ex.cal343xxtz9pty' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: "J'aurai, je pourrai",
        objective: 'Puedes hablar del futuro con los verbos irregulares más frecuentes.',
        intro: {
          explanation:
            "El futur simple se forma con el infinitivo + -ai, -as, -a, -ons, -ez, -ont (je travaillerai, tu travailleras). Cinco verbos muy frecuentes cambian la raíz: avoir → j'aurai, pouvoir → je pourrai, savoir → je saurai, voir → je verrai, devoir → je devrai; ya conoces j'irai, je ferai, je serai y je viendrai. La terminación de je es siempre -ai, que suena como la é de café. Ojo: el condicional (j'aurais, je pourrais) se escribe con -ais y suena con una è más abierta; en una conversación rápida casi no se distinguen, así que fíjate en el contexto (demain, l'année prochaine…). Je verrai también sirve para no decidir todavía: je verrai (ya veré).",
          examples: [
            {
              target: "L'année prochaine, j'aurai plus de temps.",
              base: 'El año que viene tendré más tiempo.',
            },
            {
              target: "Demain, je saurai si j'ai réussi l'examen.",
              base: 'Mañana sabré si aprobé el examen.',
            },
          ],
        },
        takeaways: [
          "Hablas del futuro con j'aurai, je pourrai, je saurai, je verrai y je devrai.",
          'Dices que todavía no decidiste con je verrai (ya veré).',
        ],
        exercises: [
          ex.translationChoice(
            'je pourrai',
            'podré',
            ['podría', 'puedo', 'pude'],
            ['fr-je-pourrai'],
            {
              id: 'fr.ex.6v5m1w4rvv9ltv',
              explanation:
                'Je pourrai (con -ai) es futuro: podré. Podría es je pourrais, con -ais.',
            },
          ),
          ex.matchPairs(
            [
              ["j'aurai", 'tendré'],
              ['je saurai', 'sabré'],
              ['je verrai', 'veré'],
              ['je devrai', 'deberé'],
            ],
            ['fr-j-aurai', 'fr-je-saurai', 'fr-je-verrai', 'fr-je-devrai'],
            { id: 'fr.ex.ddtfamgctnaefx' },
          ),
          ex.fillBlank(
            "L'année prochaine, j'___ plus de temps.",
            'El año que viene tendré más tiempo.',
            'aurai',
            ['aura', 'avais', 'avoir'],
            ['fr-j-aurai'],
            {
              id: 'fr.ex.5fsp4xsrzvzmuv',
              explanation:
                "L'année prochaine pide el futuro: avoir → j'aurai. Aura es la forma de il / elle, y avais es el imparfait.",
            },
          ),
          ex.fillBlank(
            "Vendredi, je ___ si j'ai le travail.",
            'El viernes sabré si tengo el trabajo.',
            'saurai',
            ['savait', 'saura'],
            ['fr-je-saurai'],
            {
              id: 'fr.ex.a90ugdmws0njac',
              explanation:
                'Savoir tiene la raíz saur- en el futuro: je saurai. Saura va con il / elle y savait es el imparfait.',
            },
          ),
          ex.listenChoice(
            "J'aurai plus de temps.",
            ["J'avais plus de temps.", "J'aurai moins de temps."],
            ['fr-j-aurai'],
            { id: 'fr.ex.r9i1nkq9cnhjmb' },
          ),
          ex.fillBlank(
            'Je ne sais pas encore. Je ___ demain.',
            'Todavía no sé. Ya veré mañana.',
            'verrai',
            ['vois', 'vu', 'voit'],
            ['fr-je-verrai'],
            {
              id: 'fr.ex.0dlm52zrvmpeih',
              explanation:
                'Demain pide el futuro: voir → je verrai (con dos r). Je vois es el presente y vu, el participio.',
            },
          ),
          question(
            'fr.ex.lld1jacq0tfzh8',
            RESOLUTIONS,
            '¿Por qué Amandine va a estudiar inglés todos los días?',
            'Porque su meta es trabajar en Londres.',
            [
              'Porque su hermana vive en Londres.',
              'Porque tiene un trabajo nuevo en Londres.',
              'Porque quiere enseñar inglés.',
            ],
            ['fr-le-but', 'fr-l-objectif'],
            "Amandine escribe «j'étudierai l'anglais tous les jours, parce que mon but est de travailler à Londres».",
          ),
          question(
            'fr.ex.efwjjxthtccff7',
            RESOLUTIONS,
            '¿Qué tendrá Amandine en junio?',
            'Un examen de inglés.',
            ['Unas vacaciones en Londres.', 'Una clase de cocina.', 'Una carrera con su hermana.'],
            ['fr-j-aurai', 'fr-je-devrai'],
            "Amandine escribe «En juin, j'aurai un examen d'anglais, donc je devrai beaucoup étudier».",
          ),
          ex.translateWrite(
            'Mañana sabré si tengo el trabajo.',
            "Demain, je saurai si j'ai le travail.",
            ['fr-je-saurai'],
            {
              id: 'fr.ex.3ecspolsw3ion7',
              acceptedAnswers: [
                "Demain je saurai si j'ai le travail.",
                "Je saurai demain si j'ai le travail.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu pourras venir à ma fête samedi?',
            '¿Podrás venir a mi fiesta el sábado? (Responde que sí, que podrás ir: usa «je pourrai».)',
            'Oui, je pourrai venir.',
            [
              'Oui, je pourrai venir à ta fête.',
              'Oui, je pourrai venir samedi.',
              'Oui, je pourrai venir à ta fête samedi.',
              'Oui, je pourrai.',
            ],
            ['fr-je-pourrai'],
            { id: 'fr.ex.d77iy47n198w8j' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: "Quand j'aurai…",
        objective: 'Puedes decir qué harás cuando algo pase.',
        intro: {
          explanation:
            "Cuando hablas del futuro, después de quand va el futur, no el presente ni un subjuntivo: quand j'aurai de l'argent, je ferai un grand voyage (en español: cuando tenga dinero). «Quand j'ai de l'argent, je ferai…» es un error típico de los hispanohablantes. Lo mismo con dès que (en cuanto): dès que je finirai, je t'appellerai. Para una costumbre, en cambio, quand va con el presente, como en español: quand j'ai le temps, je lis (cuando tengo tiempo, leo). Économiser es ahorrar: j'économise, on économise, j'économiserai; économiser de l'argent.",
          examples: [
            {
              target: "Quand j'aurai de l'argent, je ferai un grand voyage.",
              base: 'Cuando tenga dinero, haré un gran viaje.',
            },
            {
              target: 'Quand je finirai mon stage, je chercherai un emploi.',
              base: 'Cuando termine la pasantía, buscaré un empleo.',
            },
          ],
        },
        takeaways: [
          "Dices qué harás cuando algo pase con quand + futur: quand j'aurai…, quand je finirai…",
          "Hablas de ahorrar con économiser (de l'argent).",
        ],
        exercises: [
          ex.translationChoice(
            "quand j'aurai",
            'cuando tenga',
            ['cuando tengo', 'cuando tenía', 'cuando tuve'],
            ['fr-quand-j-aurai'],
            {
              id: 'fr.ex.dvy8dam3xgek7h',
              explanation:
                "Quand j'aurai habla del futuro: en español, cuando tenga. Cuando tengo (costumbre) es quand j'ai.",
            },
          ),
          ex.translationChoice(
            'économiser',
            'ahorrar',
            ['gastar', 'ganar', 'pagar'],
            ['fr-economiser'],
            { id: 'fr.ex.ds9hd26c70681a' },
          ),
          ex.matchPairs(
            [
              ["quand j'aurai", 'cuando tenga'],
              ['quand je finirai', 'cuando termine'],
              ['économiser', 'ahorrar'],
              ['je devrai', 'deberé'],
            ],
            ['fr-quand-j-aurai', 'fr-quand-je-finirai', 'fr-economiser', 'fr-je-devrai'],
            { id: 'fr.ex.fpqgrgcbqhfk3u' },
          ),
          ex.fillBlank(
            "Quand j'___ de l'argent, je ferai un grand voyage.",
            'Cuando tenga dinero, haré un gran viaje.',
            'aurai',
            ['ai', 'avais', 'avoir'],
            ['fr-quand-j-aurai'],
            {
              id: 'fr.ex.po417for0r9pao',
              explanation:
                "Quand habla del futuro, así que va con futur: quand j'aurai. «Quand j'ai» sería una costumbre, y no combina con je ferai.",
            },
          ),
          ex.fillBlank(
            'Quand je ___ mon stage, je chercherai un emploi.',
            'Cuando termine la pasantía, buscaré un empleo.',
            'finirai',
            ['finis', 'fini', 'finir'],
            ['fr-quand-je-finirai'],
            {
              id: 'fr.ex.0vnguusmvdo8xe',
              explanation:
                'Después de quand, para el futuro, va el futur: quand je finirai (el español usa el subjuntivo: cuando termine). Je finis es el presente.',
            },
          ),
          ex.listenChoice(
            "Quand j'aurai le temps, je viendrai.",
            ["Quand j'ai le temps, je viens.", "Quand j'aurai le temps, je verrai."],
            ['fr-quand-j-aurai'],
            { id: 'fr.ex.vr6khs3k0vxls0' },
          ),
          question(
            'fr.ex.nuokm8v4banyvu',
            ORIENTATION,
            '¿Cuál es la meta de Yanis?',
            'Trabajar en un hospital de Lyon.',
            [
              'Estudiar medicina en otro país.',
              'Trabajar en la tienda de sus padres.',
              'Ser profesor en su liceo.',
            ],
            ['fr-le-but', 'fr-l-objectif'],
            "Yanis dice «Mon but, c'est de travailler dans un hôpital, ici, à Lyon».",
          ),
          question(
            'fr.ex.aub9ge4nv4qvdl',
            ORIENTATION,
            '¿Qué va a hacer Yanis cuando termine el liceo?',
            'Pedir ayuda a la universidad.',
            ['Buscar trabajo en Lyon.', 'Hacer un viaje.', 'Mudarse a otra ciudad.'],
            ['fr-quand-je-finirai'],
            'Yanis dice «quand je finirai le lycée, je demanderai cette aide», es decir, la ayuda de la universidad.',
          ),
          ex.translateWrite(
            'Cuando tenga dinero, haré un viaje.',
            "Quand j'aurai de l'argent, je ferai un voyage.",
            ['fr-quand-j-aurai'],
            {
              id: 'fr.ex.xvb8q6r7wjj6ht',
              acceptedAnswers: [
                "Quand j'aurai de l'argent je ferai un voyage.",
                "Je ferai un voyage quand j'aurai de l'argent.",
                "Quand j'aurai de l'argent, je vais faire un voyage.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu feras quand tu auras de l'argent?",
            "¿Qué harás cuando tengas dinero? (Responde que, cuando tengas dinero, irás a Montreal: usa «quand j'aurai» y «j'irai».)",
            "Quand j'aurai de l'argent, j'irai à Montréal.",
            [
              "Quand j'aurai de l'argent j'irai à Montréal.",
              "J'irai à Montréal quand j'aurai de l'argent.",
              "J'irai à Montréal.",
            ],
            ['fr-quand-j-aurai'],
            { id: 'fr.ex.560mk5kxf9p6t3' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Dentro de dos años',
        objective:
          'Puedes decir en cuánto tiempo pasará algo y hablar de los grandes cambios de tu vida.',
        intro: {
          explanation:
            "Dans + tiempo es dentro de: dans deux ans, j'habiterai à Lyon. No lo confundas con il y a deux ans (hace dos años) ni con depuis deux ans (desde hace dos años). Un jour es algún día (también un día). Déménager es mudarse y no es pronominal: je déménage, on va déménager à Lyon. Changer de + sustantivo sin artículo es cambiar de: changer de vie, changer de travail. Le permis de conduire es la licencia de conducir: passer le permis (rendir el examen), avoir son permis (tenerla).",
          examples: [
            {
              target: "Dans deux ans, j'habiterai à Lyon.",
              base: 'Dentro de dos años, viviré en Lyon.',
            },
            { target: 'Un jour, je changerai de vie.', base: 'Algún día cambiaré de vida.' },
          ],
        },
        takeaways: [
          'Dices en cuánto tiempo pasará algo con dans + tiempo y un jour.',
          'Hablas de grandes cambios con déménager, changer de vie y le permis de conduire.',
        ],
        exercises: [
          ex.translationChoice(
            'déménager',
            'mudarse',
            ['ordenar', 'limpiar', 'viajar'],
            ['fr-demenager'],
            { id: 'fr.ex.6mqw7htm2oc61t' },
          ),
          ex.translationChoice(
            'le permis de conduire',
            'la licencia de conducir',
            ['el auto', 'el pasaporte', 'la autopista'],
            ['fr-le-permis-de-conduire'],
            { id: 'fr.ex.xe0vxwgkdzop2p' },
          ),
          ex.matchPairs(
            [
              ['un jour', 'algún día'],
              ['changer de vie', 'cambiar de vida'],
              ['déménager', 'mudarse'],
              ['le permis de conduire', 'la licencia de conducir'],
            ],
            ['fr-un-jour', 'fr-changer-de-vie', 'fr-demenager', 'fr-le-permis-de-conduire'],
            { id: 'fr.ex.2l8yygdmswgj3h' },
          ),
          ex.fillBlank(
            "___ deux ans, j'habiterai à Lyon.",
            'Dentro de dos años, viviré en Lyon.',
            'Dans',
            ['Il y a', 'Depuis', 'Avant'],
            ['fr-un-jour'],
            {
              id: 'fr.ex.qyzzvxnpgxf2b7',
              explanation:
                'Dans + tiempo es dentro de, para el futuro: dans deux ans. Il y a deux ans es hace dos años (pasado) y depuis, desde hace.',
            },
          ),
          ex.fillBlank(
            'Je veux changer ___ vie.',
            'Quiero cambiar de vida.',
            'de',
            ['du', 'des', 'à'],
            ['fr-changer-de-vie'],
            {
              id: 'fr.ex.7mukz3ag4r69j5',
              explanation:
                'Changer de + sustantivo sin artículo: changer de vie, changer de travail, changer de ville.',
            },
          ),
          ex.listenChoice(
            'Un jour, je changerai de vie.',
            ["Un jour, j'ai changé de vie.", 'Un jour, je changerai de ville.'],
            ['fr-un-jour', 'fr-changer-de-vie'],
            { id: 'fr.ex.756b0rw42gmpcl' },
          ),
          question(
            'fr.ex.iohvd9t10kh3yc',
            DEMENAGEMENT,
            '¿Por qué quiere Élodie vivir en el campo?',
            'La vida es más tranquila y podrá trabajar desde casa.',
            [
              'Su familia vive cerca de Colmar.',
              'Las casas son más baratas que en Estrasburgo.',
              'Thomas tiene un trabajo nuevo allá.',
            ],
            ['fr-demenager', 'fr-je-pourrai'],
            'Élodie dice «À la campagne, la vie est plus calme et je pourrai travailler à la maison».',
          ),
          question(
            'fr.ex.ow4cljlbbt7kc3',
            DEMENAGEMENT,
            '¿Cuándo podrán mudarse, según Élodie?',
            'Dentro de un año, si ahorran un poco cada mes.',
            ['El mes que viene.', 'Dentro de cinco años.', 'Cuando Thomas termine sus estudios.'],
            ['fr-economiser', 'fr-demenager'],
            'Élodie dice «Si on économise un peu chaque mois, dans un an, on pourra déménager».',
          ),
          ex.translateWrite(
            'Algún día tendré la licencia de conducir.',
            "Un jour, j'aurai le permis de conduire.",
            ['fr-un-jour', 'fr-le-permis-de-conduire'],
            {
              id: 'fr.ex.coumskrtx628mh',
              acceptedAnswers: [
                "Un jour j'aurai le permis de conduire.",
                "Un jour, j'aurai mon permis de conduire.",
                "Un jour j'aurai mon permis de conduire.",
                "Un jour, j'aurai le permis.",
                "Un jour, j'aurai mon permis.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu vas rester à Strasbourg?',
            '¿Te vas a quedar en Estrasburgo? (Responde que no, que dentro de dos años te mudarás a Montreal: usa «dans» y «je déménagerai».)',
            'Non, dans deux ans, je déménagerai à Montréal.',
            [
              'Non, dans deux ans je déménagerai à Montréal.',
              'Non, je déménagerai à Montréal dans deux ans.',
              'Dans deux ans, je déménagerai à Montréal.',
              'Non, dans deux ans, je vais déménager à Montréal.',
              'Non, je vais déménager à Montréal dans deux ans.',
            ],
            ['fr-demenager'],
            { id: 'fr.ex.xa3hx70z1etfrf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Dentro de cinco años…',
        objective:
          'Puedes contar tus planes y metas a largo plazo y decir qué harás cuando algo pase.',
        intro: {
          explanation:
            "Para hablar de tu futuro combinas todo: aller + infinitivo para lo cercano (je vais économiser), el futur para lo lejano o lo que prometes (un jour, j'aurai mon café), quand / dès que + futur para lo que harás cuando algo pase (quand j'aurai assez d'argent, je déménagerai) y dans + tiempo para decir cuándo (dans cinq ans). Recuerda también si + presente → futuro, del A2: si tout va bien, je changerai de vie. Después de si nunca va el futuro.",
          examples: [
            {
              target: "Dans cinq ans, je serai médecin et j'habiterai à la campagne.",
              base: 'Dentro de cinco años seré médico y viviré en el campo.',
            },
            {
              target: 'Si tout va bien, je changerai de vie un jour.',
              base: 'Si todo va bien, algún día cambiaré de vida.',
            },
          ],
        },
        takeaways: [
          'Cuentas tus planes a largo plazo con el futur, dans + tiempo y un jour.',
          'Dices qué harás cuando algo pase con quand + futur y si + presente.',
        ],
        exercises: [
          question(
            'fr.ex.0pnhov7r1arg0f',
            PROJET,
            '¿Qué proyecto tiene Bastien?',
            'Abrir un pequeño café en Montpellier.',
            [
              'Trabajar toda la vida en un bistró de Marsella.',
              'Estudiar música en Montpellier.',
              'Viajar cinco años por el mundo.',
            ],
            ['fr-le-projet', 'fr-un-jour'],
            "Bastien escribe «j'ai un projet: un jour, j'ouvrirai un petit café à Montpellier».",
          ),
          question(
            'fr.ex.44o3k677ykwchr',
            PROJET,
            '¿Qué hará Bastien cuando tenga suficiente dinero?',
            'Cambiará de vida y se mudará a Montpellier.',
            ['Comprará una casa en Marsella.', 'Hará un gran viaje.', 'Dejará de trabajar.'],
            ['fr-quand-j-aurai', 'fr-changer-de-vie', 'fr-demenager', 'fr-l-avenir'],
            "Bastien escribe «Quand j'aurai assez d'argent, je changerai de vie et je déménagerai à Montpellier».",
          ),
          question(
            'fr.ex.1n14aft0lrcn8d',
            RESOLUTIONS,
            '¿Qué podrá hacer Amandine cuando sepa cocinar?',
            'La tarta de su abuela.',
            ['Un pastel para su hermana.', 'La cena de año nuevo.', 'Comida inglesa.'],
            ['fr-je-pourrai'],
            'Amandine escribe «je vais apprendre à cuisiner: comme ça, je pourrai faire la tarte de ma grand-mère».',
          ),
          question(
            'fr.ex.5fbwsn0grv8unt',
            ORIENTATION,
            '¿Qué podrá hacer Yanis cuando tenga dieciocho años?',
            'Trabajar los fines de semana en la tienda de sus padres.',
            [
              'Trabajar en un hospital de Lyon.',
              'Sacar la licencia de conducir.',
              'Irse a vivir solo.',
            ],
            ['fr-quand-j-aurai', 'fr-je-pourrai'],
            "Yanis dice «Quand j'aurai dix-huit ans, je pourrai travailler le week-end dans le magasin de mes parents».",
          ),
          question(
            'fr.ex.2e2g82zvhlmbj7',
            DEMENAGEMENT,
            '¿Cuándo sabrá Thomas si tiene el trabajo nuevo?',
            'El lunes.',
            ['Esta noche.', 'Dentro de un año.', 'El fin de semana.'],
            ['fr-je-saurai'],
            'Élodie pregunta «quand est-ce que tu sauras si tu as ce travail?» y Thomas responde «Lundi».',
          ),
          ex.listenChoice(
            'Dans cinq ans, je serai médecin.',
            ["Il y a cinq ans, j'étais médecin.", 'Dans cinq ans, je serai professeur.'],
            ['fr-un-jour'],
            { id: 'fr.ex.bpcrgj2gxsuxtg' },
          ),
          ex.fillBlank(
            "Dès que j'___ mon diplôme, je chercherai un emploi.",
            'En cuanto tenga el título, buscaré un empleo.',
            'aurai',
            ['ai', 'avais', 'aura'],
            ['fr-j-aurai'],
            {
              id: 'fr.ex.r6x2lfanqsi171',
              explanation:
                "Como quand, dès que (en cuanto) va con futur cuando habla del futuro: dès que j'aurai. El español usa el subjuntivo: en cuanto tenga.",
            },
          ),
          ex.matchPairs(
            [
              ['je saurai', 'sabré'],
              ['je verrai', 'veré'],
              ["l'objectif", 'el objetivo'],
              ['le projet', 'el proyecto'],
            ],
            ['fr-je-saurai', 'fr-je-verrai', 'fr-l-objectif', 'fr-le-projet'],
            { id: 'fr.ex.v1m294xn3oy5fx' },
          ),
          ex.translateWrite(
            'Cuando termine la universidad, me mudaré a París.',
            "Quand je finirai l'université, je déménagerai à Paris.",
            ['fr-quand-je-finirai', 'fr-demenager'],
            {
              id: 'fr.ex.c3kie2rgynxt8n',
              acceptedAnswers: [
                "Quand je finirai l'université je déménagerai à Paris.",
                "Je déménagerai à Paris quand je finirai l'université.",
                "Quand je finirai l'université, je vais déménager à Paris.",
              ],
            },
          ),
          ex.shortAnswer(
            'Où est-ce que tu seras dans dix ans?',
            "¿Dónde estarás dentro de diez años? (Responde que algún día vivirás en el campo: usa «un jour» y «j'habiterai».)",
            "Un jour, j'habiterai à la campagne.",
            [
              "Un jour j'habiterai à la campagne.",
              "J'habiterai à la campagne un jour.",
              "Dans dix ans, j'habiterai à la campagne.",
              'Un jour, je vais habiter à la campagne.',
            ],
            ['fr-un-jour'],
            { id: 'fr.ex.mbv5r8q4htnxhp' },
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

/** Raíces del futur simple (regulares frecuentes e irregulares de la unidad y del A2). */
const RAICES = [
  'aur',
  'pourr',
  'saur',
  'verr',
  'devr',
  'ir',
  'fer',
  'ser',
  'viendr',
  'prendr',
  'travailler',
  'habiter',
  'étudier',
  'économiser',
  'déménager',
  'changer',
  'chercher',
  'demander',
  'ouvrir',
  'finir',
  'rester',
  'partir',
  'voyager',
  'acheter',
  'apprendr',
  'parler',
  'visiter',
  'manger',
  'jouer',
  'aimer',
  'essayer',
  'commencer',
  'arrêter',
];
const TERMINAISONS = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
/** Formas del futur sin pronombre (je travaillerai) y con la elisión dentro de la ficha (j'aurai). */
const FUTURS = RAICES.flatMap((r) => TERMINAISONS.map((t) => r + t)).join('|');
const FUTURS_ELIDES = RAICES.filter((r) => /^[aeéiou]/.test(r))
  .map((r) => `j'${r}ai`)
  .join('|');

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U04_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.objectifs',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u04-l05',
    title: 'Tus metas',
    instructions:
      'Cuenta tus metas y tus planes para los próximos años: qué quieres lograr, qué harás para conseguirlo y qué harás cuando algo pase. Usa el futur simple y quand + futur.',
    prompts: [
      'Quels sont tes objectifs?',
      "Qu'est-ce que tu feras quand tu auras de l'argent?",
      'Où est-ce que tu seras dans cinq ans?',
    ],
    requirements: [
      {
        id: 'future',
        label: "Usas el futur simple (j'aurai, je pourrai, je travaillerai…)",
        kind: 'pattern',
        patterns: [[FUTURS], [FUTURS_ELIDES]],
      },
      {
        id: 'quand',
        label:
          "Dices qué harás cuando algo pase con quand + futur (quand j'aurai…, quand je finirai…)",
        kind: 'pattern',
        patterns: [
          ['quand|dès', FUTURS_ELIDES],
          ['quand|dès', 'je|tu|il|elle|on|nous|vous|ils|elles', FUTURS],
          ['dès', 'que', 'je|tu|il|elle|on|nous|vous|ils|elles', FUTURS],
          ['dès', 'que', FUTURS_ELIDES],
        ],
      },
      {
        id: 'time',
        label: 'Dices cuándo (dans deux ans, un jour…)',
        kind: 'pattern',
        patterns: [
          ['dans', '<NUMBER>|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques'],
          ['un', 'jour'],
        ],
      },
      ...common(5),
    ],
    model:
      "Cette année, j'ai trois objectifs. D'abord, je finirai mon stage en juin. Quand je finirai mon stage, je chercherai un emploi à Lyon. Ensuite, je vais économiser de l'argent, parce que mon but est de voyager au Québec. Quand j'aurai assez d'argent, j'irai à Montréal pour un mois. Et un jour, j'aurai aussi mon permis de conduire!",
    checklist: [
      "Uso el futur simple para mis metas (je finirai, j'irai, j'aurai).",
      "Después de quand uso el futur, no el presente (quand j'aurai, no quand j'ai).",
      'Digo cuándo con dans + tiempo o un jour.',
    ],
  },
  {
    ...base,
    id: 'fr.b1.wt.libre-dix-ans',
    kind: 'free',
    codes: [],
    lesson: 'fr-b1-u04-final',
    block: 1,
    title: 'Escritura libre: tu vida dentro de diez años',
    instructions:
      'Imagina tu vida dentro de diez años: dónde vivirás, qué harás, con quién estarás y qué será distinto. Di qué harás cuando pasen ciertas cosas. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista de control.',
    prompts: [
      'Où est-ce que tu seras dans dix ans?',
      "Qu'est-ce que tu feras quand tu auras plus de temps?",
      'Quel est ton plus grand but?',
    ],
    requirements: [
      {
        id: 'future',
        label: "Pista: usa el futur (j'aurai, j'habiterai, je pourrai…)",
        kind: 'pattern',
        patterns: [[FUTURS], [FUTURS_ELIDES]],
        optional: true,
      },
      {
        id: 'quand',
        label: "Pista: di qué harás cuando algo pase (quand j'aurai…)",
        kind: 'pattern',
        patterns: [
          ['quand|dès', FUTURS_ELIDES],
          ['quand|dès', 'je|tu|il|elle|on|nous|vous|ils|elles', FUTURS],
        ],
        optional: true,
      },
      {
        id: 'time',
        label: 'Pista: di cuándo (dans dix ans, un jour…)',
        kind: 'pattern',
        patterns: [
          ['dans', '<NUMBER>|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques'],
          ['un', 'jour'],
        ],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 80 palabras', kind: 'min_words', min: 80, optional: true },
    ],
    model:
      "Dans dix ans, j'aurai trente-cinq ans. Je pense que j'habiterai à Montpellier, dans une maison avec un petit jardin, parce que la vie y est plus calme. Je travaillerai dans une grande entreprise et je pourrai parler français tous les jours. Quand j'aurai des enfants, je resterai plus souvent à la maison le soir, mais on fera des voyages à la mer tous les étés. Le dimanche, je ferai un grand déjeuner pour toute la famille. Je ne sais pas si je vais tout réussir, mais j'ai un but: un jour, j'aurai la vie que je veux.",
    checklist: [
      "Uso el futur para hablar de mi vida (j'habiterai, je travaillerai, je ferai).",
      "Después de quand uso el futur: quand j'aurai des enfants.",
      'Digo cuándo con dans dix ans o un jour.',
    ],
  },
];
