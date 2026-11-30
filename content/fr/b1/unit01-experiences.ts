import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U1 «Expériences de vie» (docs/FR_B1.md §3): hablar de experiencias de vida con el passé
 * composé ampliado: participios irregulares frecuentes (vécu, connu, écrit, appris, mis, ouvert, été,
 * eu), déjà / ne… jamais / pas encore con el passé composé (Tu es déjà allé au Québec? — Non, je n'y
 * suis jamais allé), une fois, plusieurs fois, pour la première fois, de ma vie.
 * Diferencia con el español: el francés usa el passé composé tanto para «¿alguna vez has…?» como para
 * «fui en 2023»; no hay que cambiar de tiempo cuando aparece la fecha. Ça m'a surpris funciona como
 * «me sorprendió» (ça es el sujeto).
 * Pronunciación: j'ai eu suena «yé u»; vécu, connu y eu con la u cerrada; plusieurs sin la s final
 * delante de consonante (plusieurs fois) y con liaison delante de vocal.
 * Cultura: la poutine y el invierno de Montreal, la bouillabaisse y las Calanques de Marsella, Dakar.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'fr.stim.b1-u1-radio',
  'En una radio de Lyon, Antoine entrevista a Camille, una viajera de la ciudad.',
  [
    [
      'Antoine',
      "Bonjour à tous! Aujourd'hui, nous sommes avec Camille, une voyageuse de Lyon. Camille, vous avez visité combien de pays?",
    ],
    ['Camille', "Vingt-cinq, je pense. J'ai vécu deux ans au Canada et un an au Sénégal."],
    ['Antoine', 'Quelle a été la plus belle expérience de votre vie?'],
    [
      'Camille',
      "Au Sénégal, j'ai vécu avec une famille de Dakar. C'était la plus belle expérience de ma vie!",
    ],
    ['Antoine', 'Et la cuisine? Vous avez déjà goûté quelque chose de très bizarre?'],
    ['Camille', "Oui! Au Canada, j'ai goûté la poutine: des frites avec du fromage. J'ai adoré!"],
    ['Antoine', "Il y a un pays où vous n'êtes jamais allée?"],
    ['Camille', "Je ne suis pas encore allée au Japon, mais j'irai l'année prochaine!"],
  ],
  FR_B1_RATE,
);

const LISTE = reading(
  'fr.stim.b1-u1-liste',
  'post',
  'Manon cumple treinta años y publica una lista de lo que hizo hasta ahora.',
  [
    "Samedi, c'est mon anniversaire: 30 ans! Voici ce que j'ai fait avant 30 ans.",
    "J'ai vécu dans trois villes: Nantes, Lille et Montréal.",
    "J'ai écrit un livre de cuisine, mais personne ne l'a acheté!",
    "J'ai appris trois langues: l'anglais, l'espagnol et l'italien.",
    "J'ai ouvert un petit café à Lille avec ma sœur.",
    "Je n'ai jamais eu peur de partir.",
    "Mais je n'ai pas encore appris à danser! Et vous? Qu'est-ce que vous avez fait avant 30 ans?",
  ],
  { title: "Ce que j'ai fait avant 30 ans", from: 'Manon' },
);

const FETE = dialogue(
  'fr.stim.b1-u1-fete',
  'En una fiesta en Montreal, Félix conoce a Lucie, una estudiante de Burdeos.',
  [
    ['Félix', "Salut, moi c'est Félix. C'est la première fois que tu viens à Montréal?"],
    [
      'Lucie',
      "Non, je suis venue plusieurs fois. La première fois, c'était en 2019, avec mon université.",
    ],
    ['Félix', 'Et tu as déjà goûté la poutine?'],
    ['Lucie', "Oui, une fois, mais je n'ai pas aimé. Et je n'ai jamais vu de match de hockey!"],
    ['Félix', "Moi, j'en ai vu plusieurs! Si tu veux, on y va ensemble samedi."],
    ['Lucie', "Avec plaisir! Ici, j'ai connu des gens très sympas."],
    ['Félix', "Et tu as connu l'hiver de Montréal?"],
    ['Lucie', "Oui, en janvier 2019: il faisait moins trente. Ça m'a surpris!"],
  ],
  FR_B1_RATE,
);

const COURRIEL = reading(
  'fr.stim.b1-u1-courriel',
  'email',
  'Jade le escribe a su amiga Inès durante un viaje a Marsella.',
  [
    'Chère Inès,',
    "Je t'écris depuis Marseille. Ce voyage est inoubliable!",
    'Je suis arrivée lundi. Mardi, je suis allée aux Calanques: la mer est très belle.',
    "Hier, j'ai goûté la bouillabaisse pour la première fois. Ça m'a surpris: c'est une soupe de poisson, mais elle est très chère!",
    "J'ai mis beaucoup de photos en ligne, tu les as vues?",
    "Tu es venue ici en 2022, non? Qu'est-ce que tu as préféré?",
    'Je vais rentrer à Paris dimanche. Bises!',
  ],
  { from: 'Jade', to: 'Inès' },
);

export const FR_B1_U01: FrUnitDef = {
  names: [
    'Antoine',
    'Camille',
    'Manon',
    'Félix',
    'Lucie',
    'Jade',
    'Inès',
    'Lucas',
    'Canada',
    'Sénégal',
    'Dakar',
    'Japon',
    'Québec',
    'Montréal',
    'Nantes',
    'Lille',
    'Calanques',
  ],
  support: [
    'voyageuse',
    'bizarre',
    'poutine',
    'adoré',
    'aimé',
    'match',
    'hockey',
    'bouillabaisse',
    'vivre',
    'voir',
    'vues',
    'réalisé',
    'ouvrir',
    'ouvre',
  ],
  unit: {
    position: 1,
    title: 'Experiencias de vida',
    titleEn: 'Expériences de vie',
    description:
      "Habla de tus experiencias de vida con el passé composé y sus participios irregulares (j'ai vécu, j'ai connu, j'ai appris, j'ai mis…), pregunta con déjà, responde con ne… jamais o pas encore y di cuántas veces y cuándo pasó.",
    emoji: '🌍',
    objective:
      'Puedes hablar de tus experiencias de vida, preguntarle a alguien si alguna vez hizo algo y contar cuándo y cómo pasó.',
    grammar: {
      title: 'Passé composé ampliado · déjà, jamais, pas encore · une fois, plusieurs fois',
      explanation:
        "El passé composé se forma con avoir (o être) en presente + participio. Muchos verbos frecuentes tienen participio irregular: vivre → vécu, connaître → connu, écrire → écrit, apprendre → appris (como prendre → pris), mettre → mis, ouvrir → ouvert, être → été, avoir → eu. Para hablar de experiencias: déjà (ya, alguna vez) va entre el auxiliar y el participio: Tu as déjà goûté la poutine? Para negar: ne… jamais (nunca) y ne… pas encore (todavía no) rodean al auxiliar: je n'ai jamais goûté, je ne suis pas encore allé. El pronombre y (allá) va delante del auxiliar: je n'y suis jamais allé. Para contar las veces: une fois, deux fois, plusieurs fois, pour la première fois. Diferencia importante con el español: en español cambias de tiempo («¿alguna vez has ido?» / «fui en 2023»), pero el francés usa el passé composé en los dos casos: Je suis allé à Montréal plusieurs fois; la première fois, c'était en 2019. Para describir cómo era (la escena), sigue el imparfait: c'était, il faisait.",
      examples: [
        {
          target: "Tu es déjà allé au Québec? — Non, je n'y suis jamais allé.",
          base: '¿Alguna vez fuiste a Quebec? — No, nunca fui.',
        },
        {
          target: "J'ai vécu deux ans à Dakar et j'ai appris beaucoup de choses.",
          base: 'Viví dos años en Dakar y aprendí muchas cosas.',
        },
        {
          target: "Je suis allée à Montréal plusieurs fois; la première fois, c'était en 2019.",
          base: 'Fui a Montreal varias veces; la primera vez fue en 2019.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U1), francés de Francia con apoyo en español neutro con tú; sin revisión nativa. Revisar: (1) traducciones de los participios en indefinido (viví, conocí, aprendí…) con «he vivido» aceptado: confirmar que el reparto queda claro para hispanohablantes de América. (2) «J'ai connu ma femme à l'université» = conocí a mi esposa (primera vez): ¿natural o preferir «j'ai rencontré»? Se explica que connaître en passé composé es «conocer por primera vez». (3) «Ça m'a surpris»: ça es el sujeto y me el objeto directo, así que una hablante escribiría «ça m'a surprise». Se aceptan las dos en producción y la palabra queda en masculino: confirmar. (4) «Je les ai mises sur la table» (concordancia con el objeto antepuesto) sólo se acepta en una respuesta corta, junto con la forma sin concordancia que se oye igual; no se enseña aún. (5) Quebequismos: la poutine, «moins trente» sin «degrés», «le hockey»: ¿naturales en boca de un montrealés? (6) «Je t'écris depuis Marseille» frente a «de Marseille». (7) «Tu as déjà…?» en registro neutro frente a «As-tu déjà…?» (formal) y «T'as déjà…?» (oral): sólo se usa la forma neutra. (8) «La langue» también es la lengua del cuerpo: se menciona en L2. (9) «Le rêve» = sueño (deseo); «avoir sommeil» (tener sueño) se nombra sólo en la explicación de L5. (10) «Je n'ai jamais goûté à la poutine» (goûter à) aceptado como variante.",
    },
    words: [
      w(
        'fr-l-experience',
        "l'expérience",
        'la experiencia',
        "Vivre à l'étranger, c'est une belle expérience.",
        'Vivir en el exterior es una linda experiencia.',
        ['experiences', 'f'],
        { emoji: '🌟' },
      ),
      w(
        'fr-pour-la-premiere-fois',
        'pour la première fois',
        'por primera vez',
        "Hier, j'ai goûté la poutine pour la première fois.",
        'Ayer probé la poutine por primera vez.',
        ['experiences', 'frequency'],
      ),
      w(
        'fr-une-fois',
        'une fois',
        'una vez',
        'Je suis allé à Paris une fois, en 2018.',
        'Fui a París una vez, en 2018.',
        ['experiences', 'frequency'],
        { emoji: '1️⃣' },
      ),
      w(
        'fr-plusieurs-fois',
        'plusieurs fois',
        'varias veces',
        'Je suis allée à Lyon plusieurs fois.',
        'Fui a Lyon varias veces.',
        ['experiences', 'frequency'],
      ),
      w(
        'fr-de-ma-vie',
        'de ma vie',
        'en mi vida',
        "C'est le plus beau jour de ma vie!",
        '¡Es el día más lindo de mi vida!',
        ['experiences'],
        { acceptedTranslations: ['de mi vida'] },
      ),
      w(
        'fr-j-ai-vecu',
        "j'ai vécu",
        'viví',
        "J'ai vécu deux ans au Canada.",
        'Viví dos años en Canadá.',
        ['passe-compose', 'experiences'],
        { acceptedTranslations: ['he vivido', 'yo viví'], emoji: '🏡' },
      ),
      w(
        'fr-j-ai-connu',
        "j'ai connu",
        'conocí',
        "J'ai connu ma femme à l'université.",
        'Conocí a mi esposa en la universidad.',
        ['passe-compose', 'people'],
        { acceptedTranslations: ['he conocido', 'yo conocí'] },
      ),
      w(
        'fr-j-ai-ecrit',
        "j'ai écrit",
        'escribí',
        "J'ai écrit un long message à ma sœur.",
        'Le escribí un mensaje largo a mi hermana.',
        ['passe-compose'],
        { acceptedTranslations: ['he escrito', 'yo escribí'], emoji: '✍️' },
      ),
      w(
        'fr-j-ai-appris',
        "j'ai appris",
        'aprendí',
        "J'ai appris le français à Lyon.",
        'Aprendí francés en Lyon.',
        ['passe-compose', 'languages'],
        { acceptedTranslations: ['he aprendido', 'yo aprendí'], emoji: '📚' },
      ),
      w(
        'fr-j-ai-goute',
        "j'ai goûté",
        'probé',
        "Au Canada, j'ai goûté la poutine.",
        'En Canadá probé la poutine.',
        ['passe-compose', 'food'],
        { acceptedTranslations: ['he probado', 'yo probé'], emoji: '😋' },
      ),
      w(
        'fr-j-ai-ouvert',
        "j'ai ouvert",
        'abrí',
        "J'ai ouvert la fenêtre: il fait chaud!",
        'Abrí la ventana: ¡hace calor!',
        ['passe-compose'],
        { acceptedTranslations: ['he abierto', 'yo abrí'], emoji: '🚪' },
      ),
      w(
        'fr-j-ai-mis',
        "j'ai mis",
        'puse',
        "J'ai mis mon passeport dans la valise.",
        'Puse mi pasaporte en la maleta.',
        ['passe-compose'],
        { acceptedTranslations: ['he puesto', 'yo puse'] },
      ),
      w(
        'fr-inoubliable',
        'inoubliable',
        'inolvidable',
        "C'était un voyage inoubliable.",
        'Fue un viaje inolvidable.',
        ['experiences', 'adjectives'],
        { emoji: '✨' },
      ),
      w(
        'fr-la-langue',
        'la langue',
        'el idioma',
        'Tu parles combien de langues?',
        '¿Cuántos idiomas hablas?',
        ['languages', 'f'],
        { acceptedTranslations: ['la lengua'], emoji: '🗣️' },
      ),
      w(
        'fr-le-reve',
        'le rêve',
        'el sueño',
        "Mon rêve, c'est de vivre à Paris.",
        'Mi sueño es vivir en París.',
        ['dreams', 'm'],
        { emoji: '💭' },
      ),
      w(
        'fr-realiser-un-reve',
        'réaliser un rêve',
        'cumplir un sueño',
        'Je veux réaliser mon rêve: vivre à Montréal.',
        'Quiero cumplir mi sueño: vivir en Montreal.',
        ['dreams'],
        { acceptedTranslations: ['realizar un sueño'] },
      ),
      w(
        'fr-ca-m-a-surpris',
        "ça m'a surpris",
        'me sorprendió',
        "Le prix m'a surpris: c'était très cher!",
        'El precio me sorprendió: ¡era muy caro!',
        ['feelings'],
        { acceptedTranslations: ['eso me sorprendió'], emoji: '😮' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Tu as déjà…?',
        objective:
          'Preguntarle a alguien si alguna vez hizo algo y responder con déjà, ne… jamais y pas encore.',
        intro: {
          explanation:
            "Para preguntar por una experiencia, el francés usa el passé composé con déjà (ya, alguna vez) entre el auxiliar y el participio: Tu as déjà goûté la poutine? (¿alguna vez probaste la poutine?). Para responder que no: ne… jamais (nunca) o ne… pas encore (todavía no), que rodean al auxiliar: je n'ai jamais goûté, je ne suis pas encore allée. Con être, el participio concuerda: elle est allée. Vivre (vivir) tiene participio irregular: j'ai vécu. De ma vie (en mi vida) refuerza una experiencia: c'est la plus belle expérience de ma vie. L'expérience es femenino: une belle expérience.",
          examples: [
            {
              target: 'Tu as déjà goûté la poutine? — Non, jamais.',
              base: '¿Alguna vez probaste la poutine? — No, nunca.',
            },
            {
              target: 'Je ne suis pas encore allée au Japon.',
              base: 'Todavía no fui a Japón.',
            },
          ],
        },
        takeaways: [
          'Preguntas por una experiencia con Tu as déjà… + participio.',
          "Respondes con je n'ai jamais… o je n'ai pas encore…, y usas j'ai vécu y de ma vie.",
        ],
        exercises: [
          ex.translationChoice(
            "j'ai goûté",
            'probé',
            ['me gustó', 'cociné', 'pregunté'],
            ['fr-j-ai-goute'],
            { id: 'fr.ex.nsxzdoezd0wlos' },
          ),
          ex.matchPairs(
            [
              ["j'ai goûté", 'probé'],
              ["j'ai vécu", 'viví'],
              ["l'expérience", 'la experiencia'],
              ['de ma vie', 'en mi vida'],
            ],
            ['fr-j-ai-goute', 'fr-j-ai-vecu', 'fr-l-experience', 'fr-de-ma-vie'],
            { id: 'fr.ex.7phb0iyu1n68vr' },
          ),
          ex.fillBlank(
            "Je n'ai ___ goûté la poutine.",
            'Nunca probé la poutine.',
            'jamais',
            ['déjà', 'souvent'],
            ['fr-j-ai-goute'],
            {
              id: 'fr.ex.z58d89uzlfrgsv',
              explanation:
                "Ne… jamais (nunca) rodea al auxiliar: je n'ai jamais goûté. Déjà y souvent no van con ne: «je n'ai déjà goûté» no existe.",
            },
          ),
          ex.fillBlank(
            "J'ai ___ deux ans à Dakar.",
            'Viví dos años en Dakar.',
            'vécu',
            ['vivre', 'habite'],
            ['fr-j-ai-vecu'],
            {
              id: 'fr.ex.1qizmztap9rz28',
              explanation:
                "El participio de vivre es irregular: vécu. Después de j'ai va el participio, no el infinitivo (vivre) ni el presente (habite).",
            },
          ),
          ex.listenChoice(
            "Je n'ai jamais goûté la poutine.",
            ["J'ai déjà goûté la poutine.", "Je n'ai pas encore goûté la poutine."],
            ['fr-j-ai-goute'],
            {
              id: 'fr.ex.91v3avqtb3d7r4',
              explanation:
                'Jamais (nunca) y pas encore (todavía no) se oyen bien distintos; en la frase afirmativa no hay ne.',
            },
          ),
          ex.orderWords(
            "C'est la plus belle expérience de ma vie.",
            'Es la experiencia más linda de mi vida.',
            ['fr-l-experience', 'fr-de-ma-vie'],
            { id: 'fr.ex.17hcgp25kdqf09' },
          ),
          question(
            'fr.ex.c1hdslqx17qfi9',
            RADIO,
            '¿Qué probó Camille en Canadá?',
            'La poutine: papas fritas con queso',
            ['Un plato de pescado de Dakar', 'Nada: no le gusta la comida rara', 'Comida japonesa'],
            ['fr-j-ai-goute', 'fr-j-ai-vecu', 'fr-l-experience', 'fr-de-ma-vie'],
            "Camille dice «Au Canada, j'ai goûté la poutine: des frites avec du fromage. J'ai adoré!».",
          ),
          question(
            'fr.ex.aluyjwix9akih9',
            RADIO,
            '¿A qué país todavía no fue Camille?',
            'A Japón, pero va a ir el año que viene',
            [
              'A Canadá, porque hace mucho frío',
              'A Senegal, porque le da miedo',
              'A Francia, aunque vive en Lyon',
            ],
            ['fr-l-experience'],
            "A la pregunta «Il y a un pays où vous n'êtes jamais allée?», Camille responde «Je ne suis pas encore allée au Japon, mais j'irai l'année prochaine!».",
          ),
          ex.translateWrite(
            'Nunca probé la poutine.',
            "Je n'ai jamais goûté la poutine.",
            ['fr-j-ai-goute'],
            {
              id: 'fr.ex.ltt1uemchh3ygm',
              acceptedAnswers: [
                "Je n'ai jamais goûté de poutine.",
                "Je n'ai jamais goûté à la poutine.",
                "Je n'ai jamais mangé la poutine.",
                "Je n'ai jamais mangé de poutine.",
              ],
            },
          ),
          ex.shortAnswer(
            "Tu as déjà vécu à l'étranger?",
            "Responde sobre ti con «Oui, j'ai vécu…» o «Non, je n'ai jamais vécu…».",
            "Non, je n'ai jamais vécu à l'étranger.",
            [
              "Oui, j'ai vécu à l'étranger.",
              "Oui, j'ai déjà vécu à l'étranger.",
              "Oui, j'ai vécu deux ans à l'étranger.",
              "Oui, j'ai vécu deux ans en France.",
              "Non, je n'ai pas encore vécu à l'étranger.",
              "Je n'ai jamais vécu à l'étranger.",
              'Non, jamais.',
              'Non, pas encore.',
            ],
            ['fr-j-ai-vecu'],
            { id: 'fr.ex.9f3d0k7jrdqja7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Connu, appris, écrit',
        objective:
          'Usar los participios irregulares connu, appris y écrit para contar lo que conociste, aprendiste y escribiste.',
        intro: {
          explanation:
            "Muchos verbos frecuentes tienen participio irregular y conviene aprenderlos con j'ai: connaître → j'ai connu, apprendre → j'ai appris (como prendre → pris), écrire → j'ai écrit, vivre → j'ai vécu. Connaître en passé composé es «conocer por primera vez»: j'ai connu ma femme à Lyon (conocí a mi esposa en Lyon). Ojo: en francés no hay «a» delante de la persona. Apprendre à + infinitivo es «aprender a»: j'ai appris à danser. La langue es el idioma (y también la lengua del cuerpo); es femenino: une langue, trois langues.",
          examples: [
            {
              target: "J'ai connu Lucas à l'université.",
              base: 'Conocí a Lucas en la universidad.',
            },
            { target: "J'ai appris le français à Lyon.", base: 'Aprendí francés en Lyon.' },
          ],
        },
        takeaways: [
          'Usas los participios irregulares connu, appris, écrit y vécu.',
          "Dices qué idiomas aprendiste con j'ai appris y la langue, y usas apprendre à + infinitivo.",
        ],
        exercises: [
          ex.translationChoice(
            "j'ai appris",
            'aprendí',
            ['tomé', 'enseñé', 'escribí'],
            ['fr-j-ai-appris'],
            { id: 'fr.ex.o5867pweum5vnm' },
          ),
          ex.matchPairs(
            [
              ["j'ai connu", 'conocí'],
              ["j'ai appris", 'aprendí'],
              ["j'ai écrit", 'escribí'],
              ['la langue', 'el idioma'],
            ],
            ['fr-j-ai-connu', 'fr-j-ai-appris', 'fr-j-ai-ecrit', 'fr-la-langue'],
            { id: 'fr.ex.q0lx6yeu3hd8uc' },
          ),
          ex.fillBlank(
            "J'ai ___ ma femme à l'université.",
            'Conocí a mi esposa en la universidad.',
            'connu',
            ['écrit', 'appris'],
            ['fr-j-ai-connu'],
            {
              id: 'fr.ex.5z5rbqaqb5z953',
              explanation:
                "Conocer a alguien por primera vez es connaître en passé composé: j'ai connu. «J'ai écrit ma femme» o «j'ai appris ma femme» no tienen sentido.",
            },
          ),
          ex.fillBlank(
            "J'ai appris ___ danser à Paris.",
            'Aprendí a bailar en París.',
            'à',
            ['de', 'pour'],
            ['fr-j-ai-appris'],
            {
              id: 'fr.ex.mzy6q4v86agvhl',
              explanation: 'Como en español, se aprende «a» hacer algo: apprendre à + infinitivo.',
            },
          ),
          ex.fillBlank(
            'Tu parles combien de ___?',
            '¿Cuántos idiomas hablas?',
            'langues',
            ['pays', 'villes'],
            ['fr-la-langue'],
            {
              id: 'fr.ex.9npd72g8dhua2d',
              skill: 'vocabulary',
              explanation:
                'Se hablan idiomas: des langues. Pays (países) y villes (ciudades) no se hablan.',
            },
          ),
          ex.fillBlank(
            "Hier, j'ai ___ un long message à ma mère.",
            'Ayer le escribí un mensaje largo a mi mamá.',
            'écrit',
            ['écrire', 'écris'],
            ['fr-j-ai-ecrit'],
            {
              id: 'fr.ex.zl6bij0imaydk0',
              explanation:
                "El participio de écrire es écrit (la t final no se pronuncia). Después de j'ai no van el infinitivo écrire ni el presente écris.",
            },
          ),
          ex.listenChoice(
            "J'ai appris trois langues.",
            ["J'ai appris deux langues.", "J'ai parlé trois langues."],
            ['fr-j-ai-appris', 'fr-la-langue'],
            { id: 'fr.ex.706jc1f76zyp5f' },
          ),
          question(
            'fr.ex.k01j3tphfput3g',
            RADIO,
            '¿Cuánto tiempo vivió Camille en Canadá?',
            'Dos años',
            ['Un año', 'Veinticinco años', 'Nunca vivió allá'],
            ['fr-j-ai-vecu'],
            "Camille dice «J'ai vécu deux ans au Canada et un an au Sénégal». Veinticinco es el número de países que visitó.",
          ),
          ex.translateWrite(
            'Aprendí francés en la escuela.',
            "J'ai appris le français à l'école.",
            ['fr-j-ai-appris'],
            {
              id: 'fr.ex.890ovfd7tx5rw2',
              acceptedAnswers: [
                "À l'école, j'ai appris le français.",
                "J'ai appris le français à l'école primaire.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu as appris combien de langues?',
            "Responde con «J'ai appris…» y un número de idiomas.",
            "J'ai appris deux langues.",
            [
              "J'ai appris une langue.",
              "J'ai appris trois langues.",
              "J'ai appris quatre langues.",
              "J'ai appris deux langues: l'espagnol et le français.",
              "J'ai appris trois langues: l'espagnol, l'anglais et le français.",
              'Deux langues.',
              'Trois langues.',
              'Deux.',
              'Trois.',
            ],
            ['fr-j-ai-appris', 'fr-la-langue'],
            { id: 'fr.ex.5spcl9pc2nopyl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ouvert, mis, été, eu',
        objective:
          "Contar lo que abriste o pusiste, usar j'ai été y j'ai eu, y decir qué te sorprendió.",
        intro: {
          explanation:
            "Más participios irregulares: ouvrir → j'ai ouvert, mettre → j'ai mis. Los auxiliares también tienen participio: être → j'ai été (fui, estuve) y avoir → j'ai eu (tuve): j'ai été malade, j'ai eu peur. Ojo: el passé composé de être se forma con avoir (j'ai été, nunca «je suis été»). Ça m'a surpris es «me sorprendió»: lo que sorprende es el sujeto, como en español. En plural: les prix m'ont surpris (los precios me sorprendieron). La pronunciación de eu es como la u francesa: j'ai eu suena «yé u».",
          examples: [
            {
              target: "J'ai mis mon passeport dans la valise.",
              base: 'Puse mi pasaporte en la maleta.',
            },
            {
              target: "Le prix m'a surpris: c'était très cher!",
              base: 'El precio me sorprendió: ¡era muy caro!',
            },
          ],
        },
        takeaways: [
          "Usas j'ai ouvert, j'ai mis, j'ai été y j'ai eu.",
          "Dices lo que te sorprendió con ça m'a surpris (y m'ont surpris en plural).",
        ],
        exercises: [
          ex.translationChoice(
            "ça m'a surpris",
            'me sorprendió',
            ['me gustó', 'me asustó', 'me olvidé'],
            ['fr-ca-m-a-surpris'],
            { id: 'fr.ex.w62f8pdu5877sw' },
          ),
          ex.matchPairs(
            [
              ["j'ai ouvert", 'abrí'],
              ["j'ai mis", 'puse'],
              ["ça m'a surpris", 'me sorprendió'],
              ["j'ai écrit", 'escribí'],
            ],
            ['fr-j-ai-ouvert', 'fr-j-ai-mis', 'fr-ca-m-a-surpris', 'fr-j-ai-ecrit'],
            { id: 'fr.ex.z1g3ggs1l2imkk' },
          ),
          ex.fillBlank(
            'Ma sœur a ___ un petit café à Lille.',
            'Mi hermana abrió un pequeño café en Lille.',
            'ouvert',
            ['ouvrir', 'appris'],
            ['fr-j-ai-ouvert'],
            {
              id: 'fr.ex.enyu1b90f88h8y',
              explanation:
                'El participio de ouvrir es ouvert. Después de a va el participio, no el infinitivo; y un café no se aprende.',
            },
          ),
          ex.fillBlank(
            'Ça a ___ une belle expérience.',
            'Fue una linda experiencia.',
            'été',
            ['eu', 'fait'],
            ['fr-l-experience'],
            {
              id: 'fr.ex.a30dpzt2p71h12',
              explanation:
                'El participio de être es été y su auxiliar es avoir: ça a été (fue). Eu es el participio de avoir (tener).',
            },
          ),
          ex.fillBlank(
            "Les prix m'___ surpris.",
            'Los precios me sorprendieron.',
            'ont',
            ['a', 'sont'],
            ['fr-ca-m-a-surpris'],
            {
              id: 'fr.ex.04im9zg8isacw3',
              explanation:
                "Lo que sorprende es el sujeto: les prix es plural, así que el auxiliar es ont (m'ont surpris), como «me sorprendieron». Surprendre lleva avoir, no être.",
            },
          ),
          ex.listenChoice(
            "J'ai ouvert la fenêtre.",
            ["J'ouvre la fenêtre.", "J'ai fermé la fenêtre."],
            ['fr-j-ai-ouvert'],
            {
              id: 'fr.ex.rkp6zezg6634fx',
              explanation:
                "J'ai ouvert (abrí) tiene una sílaba más que j'ouvre (abro); fermé es lo contrario: cerré.",
            },
          ),
          question(
            'fr.ex.xmqpfufjr5daos',
            LISTE,
            '¿Qué escribió Manon?',
            'Un libro de cocina que nadie compró',
            ['Una guía de viaje de Montreal', 'Un mensaje a su hermana', 'Una novela sobre Lille'],
            ['fr-j-ai-ecrit'],
            "Manon escribe «J'ai écrit un livre de cuisine, mais personne ne l'a acheté!».",
          ),
          question(
            'fr.ex.rbufw3y5phpsrl',
            LISTE,
            '¿Qué abrió Manon con su hermana?',
            'Un pequeño café en Lille',
            ['Una librería en Nantes', 'Un restaurante en Montreal', 'Una escuela de idiomas'],
            ['fr-j-ai-ouvert'],
            "Manon escribe «J'ai ouvert un petit café à Lille avec ma sœur».",
          ),
          ex.translateWrite(
            'Me sorprendió: ¡era muy caro!',
            "Ça m'a surpris: c'était très cher!",
            ['fr-ca-m-a-surpris'],
            {
              id: 'fr.ex.raculhh2srroqs',
              acceptedAnswers: [
                "Ça m'a surprise: c'était très cher!",
                "Ça m'a surpris, c'était très cher!",
                "Ça m'a surprise, c'était très cher!",
              ],
            },
          ),
          ex.shortAnswer(
            'Où est-ce que tu as mis les clés?',
            '¿Dónde pusiste las llaves? Responde que las pusiste sobre la mesa.',
            "J'ai mis les clés sur la table.",
            ['Je les ai mises sur la table.', 'Sur la table.', 'Je les ai mis sur la table.'],
            ['fr-j-ai-mis'],
            { id: 'fr.ex.vj59cpg7vtyiiz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Une fois, plusieurs fois',
        objective: 'Decir cuántas veces hiciste algo y cuándo pasó, siempre con el passé composé.',
        intro: {
          explanation:
            "Para contar las veces: une fois (una vez), deux fois, plusieurs fois (varias veces), pour la première fois (por primera vez); fois es femenino: la première fois. Plusieurs no cambia y su s suena como z delante de vocal. Diferencia con el español: en español dices «he ido varias veces» pero «fui en 2019»; el francés usa el passé composé en los dos casos: je suis allé à Lyon plusieurs fois; j'y suis allé en 2019. Para describir cómo era, el imparfait: la première fois, c'était en 2019; il faisait froid. Inoubliable (inolvidable) es igual en masculino y femenino: un voyage inoubliable, une expérience inoubliable.",
          examples: [
            {
              target: "Je suis venue plusieurs fois. La première fois, c'était en 2019.",
              base: 'Vine varias veces. La primera vez fue en 2019.',
            },
            { target: "C'était un voyage inoubliable.", base: 'Fue un viaje inolvidable.' },
          ],
        },
        takeaways: [
          'Dices cuántas veces con une fois, plusieurs fois y pour la première fois.',
          'Cuentas cuándo pasó con el passé composé, y describes con inoubliable.',
        ],
        exercises: [
          ex.translationChoice(
            'plusieurs fois',
            'varias veces',
            ['a veces', 'una vez', 'muchas cosas'],
            ['fr-plusieurs-fois'],
            { id: 'fr.ex.zzc92ft7m70idn' },
          ),
          ex.matchPairs(
            [
              ['une fois', 'una vez'],
              ['plusieurs fois', 'varias veces'],
              ['pour la première fois', 'por primera vez'],
              ['inoubliable', 'inolvidable'],
            ],
            ['fr-une-fois', 'fr-plusieurs-fois', 'fr-pour-la-premiere-fois', 'fr-inoubliable'],
            { id: 'fr.ex.iuj5aifkkdnnny' },
          ),
          ex.fillBlank(
            'Je suis allée à Montréal ___ fois: en 2019, en 2021 et en 2023.',
            'Fui a Montreal varias veces: en 2019, en 2021 y en 2023.',
            'plusieurs',
            ['une', 'première'],
            ['fr-plusieurs-fois'],
            {
              id: 'fr.ex.bm0bztnbzweda1',
              explanation:
                'Fue tres veces, así que son plusieurs fois (varias veces). Une fois es una sola vez.',
            },
          ),
          ex.fillBlank(
            "J'ai goûté la bouillabaisse pour la ___ fois.",
            'Probé la bouillabaisse por primera vez.',
            'première',
            ['premier', 'une'],
            ['fr-pour-la-premiere-fois'],
            {
              id: 'fr.ex.prjf6ry1090vgk',
              explanation: 'Fois es femenino, así que es la première fois (premier es masculino).',
            },
          ),
          ex.fillBlank(
            "C'était un voyage ___.",
            'Fue un viaje inolvidable.',
            'inoubliable',
            ['jamais', 'déjà'],
            ['fr-inoubliable'],
            {
              id: 'fr.ex.8rgmvolihjkzt7',
              skill: 'vocabulary',
              explanation:
                'Hace falta un adjetivo: inoubliable (inolvidable). Jamais y déjà son adverbios y no describen el viaje.',
            },
          ),
          ex.listenChoice(
            'Je suis allé à Paris une fois.',
            ['Je suis allé à Paris plusieurs fois.', 'Je suis allé à Paris trois fois.'],
            ['fr-une-fois'],
            { id: 'fr.ex.sae35291qlonqs' },
          ),
          question(
            'fr.ex.zni1hzaiwwyqjs',
            FETE,
            '¿Es la primera vez que Lucie va a Montreal?',
            'No, fue varias veces; la primera fue en 2019',
            [
              'Sí, llegó esta semana',
              'Sí, vino con su universidad',
              'No, vive en Montreal desde 2019',
            ],
            ['fr-plusieurs-fois', 'fr-pour-la-premiere-fois', 'fr-une-fois'],
            "Lucie responde «Non, je suis venue plusieurs fois. La première fois, c'était en 2019, avec mon université».",
          ),
          question(
            'fr.ex.lea5rrndyuq5wm',
            FETE,
            '¿Qué le sorprendió a Lucie en Montreal?',
            'El frío del invierno',
            ['La poutine', 'Un partido de hockey', 'La gente de la fiesta'],
            ['fr-ca-m-a-surpris', 'fr-j-ai-connu', 'fr-j-ai-goute'],
            "Félix le pregunta «Et tu as connu l'hiver de Montréal?» y Lucie dice «il faisait moins trente. Ça m'a surpris!». La poutine no le gustó y todavía no vio hockey.",
          ),
          ex.translateWrite(
            'Fui a Lyon varias veces. La primera vez fue en 2020.',
            "Je suis allé à Lyon plusieurs fois. La première fois, c'était en 2020.",
            ['fr-plusieurs-fois', 'fr-pour-la-premiere-fois'],
            {
              id: 'fr.ex.m2et84vrqi4khq',
              acceptedAnswers: [
                "Je suis allée à Lyon plusieurs fois. La première fois, c'était en 2020.",
                "Je suis allé plusieurs fois à Lyon. La première fois, c'était en 2020.",
                "Je suis allée plusieurs fois à Lyon. La première fois, c'était en 2020.",
                "Je suis allé à Lyon plusieurs fois. La première fois, j'y suis allé en 2020.",
                "Je suis allée à Lyon plusieurs fois. La première fois, j'y suis allée en 2020.",
              ],
            },
          ),
          ex.shortAnswer(
            "Tu as déjà pris l'avion?",
            '¿Alguna vez tomaste el avión? Responde con «une fois», «plusieurs fois» o «jamais».',
            'Oui, plusieurs fois.',
            [
              'Oui, une fois.',
              'Non, jamais.',
              'Plusieurs fois.',
              'Une fois.',
              "Oui, j'ai pris l'avion plusieurs fois.",
              "Oui, j'ai pris l'avion une fois.",
              "Oui, j'ai déjà pris l'avion plusieurs fois.",
              "Non, je n'ai jamais pris l'avion.",
            ],
            ['fr-une-fois', 'fr-plusieurs-fois'],
            { id: 'fr.ex.nfejw1v0v2nc5d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Réaliser un rêve',
        objective:
          'Hablar de tus sueños y de las experiencias que te marcaron, combinando todo lo de la unidad.',
        intro: {
          explanation:
            "Le rêve es el sueño que deseas (tener sueño, en cambio, es avoir sommeil). Para decir cuál es: mon rêve, c'est de + infinitivo (mi sueño es…). Réaliser un rêve es «cumplir un sueño»: j'ai réalisé mon rêve. Ahora combina todo: el passé composé para tus experiencias y para decir cuándo pasaron (j'ai vécu, j'ai appris, je suis allé en 2022), déjà / jamais / pas encore, las veces (une fois, plusieurs fois) y lo que sentiste (ça m'a surpris, c'était inoubliable).",
          examples: [
            { target: "Mon rêve, c'est de vivre à Paris.", base: 'Mi sueño es vivir en París.' },
            {
              target: "L'année dernière, j'ai réalisé mon rêve: j'ai vu la mer.",
              base: 'El año pasado cumplí mi sueño: vi el mar.',
            },
          ],
        },
        takeaways: [
          "Hablas de tus sueños con le rêve, mon rêve, c'est de… y réaliser un rêve.",
          'Cuentas tus experiencias con el passé composé, las veces y lo que sentiste.',
        ],
        exercises: [
          ex.translationChoice(
            'réaliser un rêve',
            'cumplir un sueño',
            ['tener un sueño', 'dormir bien', 'olvidar un sueño'],
            ['fr-realiser-un-reve'],
            { id: 'fr.ex.m88r812778aiib' },
          ),
          ex.matchPairs(
            [
              ['le rêve', 'el sueño'],
              ['la langue', 'el idioma'],
              ['inoubliable', 'inolvidable'],
              ['de ma vie', 'en mi vida'],
            ],
            ['fr-le-reve', 'fr-la-langue', 'fr-inoubliable', 'fr-de-ma-vie'],
            { id: 'fr.ex.6x557hyf19kji1' },
          ),
          ex.fillBlank(
            "Mon ___, c'est de vivre à Paris.",
            'Mi sueño es vivir en París.',
            'rêve',
            ['langue', 'fois'],
            ['fr-le-reve'],
            {
              id: 'fr.ex.yfmexejj4iclxl',
              skill: 'vocabulary',
              explanation:
                "Mon rêve, c'est de + infinitivo: mi sueño es… Langue y fois son femeninos (ma langue, une fois) y no tienen sentido aquí.",
            },
          ),
          ex.fillBlank(
            "L'année dernière, j'ai ___ mon rêve: j'ai vu la mer.",
            'El año pasado cumplí mi sueño: vi el mar.',
            'réalisé',
            ['réaliser', 'mis'],
            ['fr-realiser-un-reve'],
            {
              id: 'fr.ex.c4qve52onk9bd1',
              explanation:
                "Cumplir un sueño es réaliser un rêve; en passé composé: j'ai réalisé. Después de j'ai no va el infinitivo, y un sueño no se «pone» (mis).",
            },
          ),
          ex.listenChoice(
            "Mon rêve, c'est de vivre à Montréal.",
            ["Mon rêve, c'est de venir à Montréal.", "Mon rêve, c'était de vivre à Montréal."],
            ['fr-le-reve'],
            {
              id: 'fr.ex.j5xvkwakpu301i',
              explanation:
                "Vivre (vivir) y venir (venir) suenan distinto; c'était es el pasado de c'est.",
            },
          ),
          question(
            'fr.ex.rj4bb47637oqgb',
            LISTE,
            '¿Qué todavía no aprendió Manon?',
            'A bailar',
            ['A cocinar', 'A hablar inglés', 'A viajar sola'],
            ['fr-j-ai-appris', 'fr-le-reve'],
            "Manon escribe «Mais je n'ai pas encore appris à danser!». Pas encore es «todavía no».",
          ),
          question(
            'fr.ex.6oxrpzza2lvabo',
            COURRIEL,
            '¿Qué le sorprendió a Jade de la bouillabaisse?',
            'Que es una sopa de pescado muy cara',
            [
              'Que es muy barata en Marsella',
              'Que no tiene pescado',
              'Que ya la probó varias veces',
            ],
            ['fr-j-ai-goute', 'fr-pour-la-premiere-fois', 'fr-ca-m-a-surpris', 'fr-inoubliable'],
            "Jade escribe «j'ai goûté la bouillabaisse pour la première fois. Ça m'a surpris: c'est une soupe de poisson, mais elle est très chère!».",
          ),
          question(
            'fr.ex.sqokw7m6qvtdqg',
            COURRIEL,
            '¿Qué hizo Jade con sus fotos?',
            'Las puso en línea',
            ['Se las mandó a su mamá', 'Las borró', 'Todavía no sacó ninguna'],
            ['fr-j-ai-mis'],
            "Jade escribe «J'ai mis beaucoup de photos en ligne, tu les as vues?».",
          ),
          ex.translateWrite(
            'El año pasado cumplí un sueño: aprendí a bailar.',
            "L'année dernière, j'ai réalisé un rêve: j'ai appris à danser.",
            ['fr-realiser-un-reve', 'fr-j-ai-appris'],
            {
              id: 'fr.ex.5vcavmswsmk7s7',
              acceptedAnswers: [
                "L'an dernier, j'ai réalisé un rêve: j'ai appris à danser.",
                "L'année dernière, j'ai réalisé mon rêve: j'ai appris à danser.",
                "L'an dernier, j'ai réalisé mon rêve: j'ai appris à danser.",
              ],
            },
          ),
          ex.shortAnswer(
            'Quel est ton rêve?',
            "¿Cuál es tu sueño? Responde con «Mon rêve, c'est de…» + infinitivo.",
            "Mon rêve, c'est de voir la mer.",
            [
              "Mon rêve, c'est de vivre à Paris.",
              "Mon rêve, c'est de voyager.",
              "Mon rêve, c'est de vivre à l'étranger.",
              "Mon rêve, c'est de parler français.",
              "Mon rêve, c'est d'aller au Japon.",
              'Mon rêve est de vivre à Paris.',
              'Mon rêve est de voyager.',
            ],
            ['fr-le-reve'],
            { id: 'fr.ex.q2wsysteff5wto' },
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

/** Participios del passé composé que la unidad enseña o repasa (con la concordancia de être). */
const PARTICIPES = [
  'vécu|connu|écrit|appris|goûté|ouvert|mis|été|eu|vu|fait|pris|lu|bu|mangé|visité|réalisé|perdu',
  ...['allé', 'venu', 'arrivé', 'parti', 'resté', 'rentré'].flatMap((p) =>
    ['', 'e', 's', 'es'].map((end) => p + end),
  ),
].join('|');

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U01_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.experience',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u01-l05',
    title: 'Una experiencia inolvidable',
    instructions:
      "Cuenta una experiencia inolvidable (real o inventada): dónde y cuándo pasó, qué hiciste por primera vez y qué te sorprendió. Usa el passé composé con participios como vécu, appris o goûté, una marca de experiencia (déjà, jamais, une fois, plusieurs fois…) y una marca de tiempo (en 2022, il y a deux ans, l'année dernière…).",
    prompts: ['Tu as déjà réalisé un rêve?', "C'était quand? Qu'est-ce qui t'a surpris?"],
    glossary: [
      { term: 'le désert', meaning: 'el desierto' },
      { term: 'le mafé', meaning: 'guiso senegalés con salsa de maní' },
      { term: 'le wolof', meaning: 'idioma de Senegal' },
    ],
    requirements: [
      {
        id: 'passe-compose',
        label: "Usas el passé composé (j'ai vécu, j'ai appris, je suis allé…)",
        kind: 'pattern',
        patterns: [["j'ai|ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont", PARTICIPES]],
      },
      {
        id: 'experience',
        label: 'Usas déjà, jamais, pas encore, une fois, plusieurs fois o pour la première fois',
        kind: 'pattern',
        patterns: [
          ['déjà'],
          ['jamais'],
          ['pas', 'encore'],
          ['une|plusieurs|première|deux|trois', 'fois'],
        ],
      },
      {
        id: 'when',
        label: "Dices cuándo pasó (en 2022, il y a deux ans, l'année dernière, en juillet…)",
        kind: 'pattern',
        patterns: [
          ['en', '<NUMBER>'],
          ['il', 'y', 'a'],
          ['dernier|dernière'],
          [
            'en',
            'janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      "Mon rêve, c'était de voir le désert. En 2022, je suis allée au Sénégal avec ma sœur et j'ai réalisé mon rêve. Nous avons dormi une nuit dans le désert: c'était inoubliable! J'ai goûté le mafé pour la première fois et j'ai appris quelques mots de wolof. Ça m'a surpris: les gens ont été très gentils avec nous. J'ai déjà fait plusieurs voyages, mais c'est la plus belle expérience de ma vie.",
    checklist: [
      "Uso el passé composé con participios irregulares (j'ai vécu, j'ai appris, j'ai été…).",
      'Digo cuándo pasó (en 2022, il y a deux ans) sin cambiar de tiempo, como hace el francés.',
      "Digo cuántas veces y cómo me sentí: pour la première fois, ça m'a surpris, c'était inoubliable.",
    ],
  },
];
