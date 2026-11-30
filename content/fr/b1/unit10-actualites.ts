import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U10 «Actualités et médias» (docs/FR_B1.md §3): contar una noticia y transmitir lo que
 * dijo, preguntó o pidió otra persona. Gramática: el discurso indirecto en pasado con il a dit / il a
 * expliqué / il a raconté / il a annoncé que y la concordancia de tiempos (présent → imparfait, futur →
 * conditionnel, passé composé → plus-que-parfait), igual que en español (dijo que era, que serían, que
 * había llamado); las preguntas indirectas (il m'a demandé si / s'il / où…, sin inversión ni
 * est-ce que); il m'a demandé de + infinitivo (en español: me pidió que + subjuntivo); demander =
 * preguntar y también pedir; selon + sustantivo o pronombre tónico (selon le journal, selon elle).
 * Variante: francés estándar de Francia; vous con una testigo mayor. Noticias ficticias y neutras: una
 * tormenta sin heridos en Bretaña, un incendio sin heridos en una panadería.
 * Pronunciación: la ê abierta de tempête; incendie con la nasal de in (an-san-DÍ); la t de témoin y la
 * nasal final (te-MUAN); s'il con elisión (si il → s'il), pero si elle.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

/** L1 · Titulares de una aplicación de noticias. */
const TITRES = reading(
  'fr.stim.b1-u10-titres',
  'notice',
  'Los titulares de la mañana en una app de noticias.',
  [
    'Bretagne: une tempête arrive sur la côte cette nuit',
    "Lyon: incendie dans une usine, personne n'est blessé",
    'Le gouvernement annonce des trains moins chers',
    'Foot: Marseille gagne à Paris',
    'Météo: il fera très chaud demain à Nice',
  ],
  { title: 'Les informations du jour' },
);

/** L2 · Noticia de radio: la presentadora habla con un periodista en Brest. */
const RADIO = dialogue(
  'fr.stim.b1-u10-radio',
  'Un informativo de radio: la presentadora habla con un periodista que está en Brest.',
  [
    [
      'Claire',
      'Bonsoir. Voici les informations. Une tempête très forte est arrivée cette nuit en Bretagne. Notre journaliste Antoine est à Brest.',
    ],
    [
      'Antoine',
      "Merci, Claire. Oui, il y a eu beaucoup de vent et de pluie, et des arbres sont tombés dans les rues. Heureusement, personne n'est blessé.",
    ],
    ['Claire', "Et qu'est-ce que dit le gouvernement?"],
    [
      'Antoine',
      "Le gouvernement a annoncé que les écoles seraient fermées demain. Selon la météo, il va pleuvoir jusqu'à jeudi.",
    ],
    ['Claire', 'Et les trains?'],
    [
      'Antoine',
      "Il n'y a pas de train aujourd'hui. Le premier train partira demain matin, s'il ne pleut pas trop.",
    ],
    ['Claire', 'Merci, Antoine. Nous allons vous informer encore ce soir.'],
  ],
  FR_B1_RATE,
);

/** L3 · Una testigo habla con un periodista después de un incendio. */
const TEMOIN = dialogue(
  'fr.stim.b1-u10-temoin',
  'Un periodista habla con la señora Morel, que vio un incendio en una panadería de su calle.',
  [
    ['Lucas', "Bonjour, madame. Je suis journaliste. Vous avez vu l'incendie?"],
    ['Madame Morel', "Oui, j'habite à côté. À dix heures, j'ai vu du feu dans la boulangerie."],
    ['Lucas', "Qu'est-ce que vous avez fait?"],
    ['Madame Morel', "J'ai appelé les pompiers et ils sont arrivés très vite."],
    ['Lucas', "Il y avait quelqu'un dans la boulangerie?"],
    [
      'Madame Morel',
      'Oui, le boulanger. Mais quand je suis arrivée, il était déjà sorti. Heureusement!',
    ],
    ['Lucas', "Selon vous, comment l'incendie s'est produit?"],
    [
      'Madame Morel',
      "Je ne suis pas sûre. Le boulanger m'a raconté qu'il avait eu un problème avec le four la semaine dernière.",
    ],
  ],
  FR_B1_RATE,
);

/** L4–L5 · Inès le resume a Hugo una reunión de trabajo. */
const MESSAGE = reading(
  'fr.stim.b1-u10-message',
  'message',
  'Inès le escribe a Hugo, que no fue a la reunión de la mañana.',
  [
    "Salut, Hugo! Tu n'étais pas à la réunion ce matin, donc voici les informations.",
    "La patronne a expliqué que l'entreprise allait déménager à Nantes en septembre.",
    "Elle a dit qu'on pourrait travailler à la maison deux jours par semaine.",
    'Thomas lui a demandé si le salaire allait changer.',
    "Selon elle, il n'y aura pas de problème.",
    'Elle nous a demandé de lire le mail avant vendredi.',
    "Et elle m'a demandé de t'informer, alors c'est fait! Bises, Inès",
  ],
  { from: 'Inès', to: 'Hugo' },
);

export const FR_B1_U10: FrUnitDef = {
  names: [
    'Bretagne',
    'Brest',
    'Claire',
    'Antoine',
    'Lucas',
    'Morel',
    'Inès',
    'Hugo',
    'Thomas',
    'Nantes',
  ],
  support: [
    'arrive',
    'côte',
    'annonce',
    'annoncé',
    'gagne',
    'météo',
    'seraient',
    'seront',
    'pleuvoir',
    'partira',
    'feu',
    'pompier',
    'vite',
    'sorti',
    'produit',
    'four',
    'lis',
    'viendrait',
  ],
  unit: {
    position: 10,
    title: 'Noticias y medios',
    titleEn: 'Actualités et médias',
    description:
      "Hablar de las noticias y de los medios que consultas, contar una noticia y transmitir lo que otra persona dijo, preguntó o pidió: il a expliqué que c'était, il m'a demandé si, il m'a demandé de + infinitivo, selon.",
    emoji: '📰',
    objective:
      'Puedes contar una noticia, transmitir lo que dijo, preguntó o te pidió otra persona y decir dónde te informas y según quién pasó algo.',
    grammar: {
      title:
        "Discurso indirecto: il a expliqué que c'était · il m'a demandé si · il m'a demandé de · selon",
      explanation:
        "Para contar lo que alguien dijo en el pasado, usa il a dit que, il a expliqué que, il a raconté que o il a annoncé que + una oración. Como en español, el verbo da un paso atrás en el tiempo: «La gare est fermée» → il a expliqué que la gare était fermée (presente → imparfait); «Les écoles seront fermées» → il a annoncé que les écoles seraient fermées (futur → conditionnel: seraient, viendrait, pourrait); «J'ai appelé les pompiers» → elle a raconté qu'elle avait appelé les pompiers (passé composé → plus-que-parfait). Las preguntas de sí o no se transmiten con si: «Tu as le temps?» → il m'a demandé si j'avais le temps; delante de il / ils, si se elide: s'il, pero si elle. Las preguntas con où, quand, comment o pourquoi conservan la palabra, sin inversión ni est-ce que: il m'a demandé où j'habitais. Ojo: demander es preguntar y también pedir. Para un pedido, demander à quelqu'un de + infinitivo: elle m'a demandé de l'appeler (me pidió que la llamara). El francés usa el infinitivo donde el español usa el subjuntivo. Selon (según) va delante de un sustantivo o de un pronombre tónico: selon le journal, selon elle, selon moi.",
      examples: [
        {
          target: 'Le journaliste a expliqué que la gare était fermée.',
          base: 'El periodista explicó que la estación estaba cerrada.',
        },
        {
          target: "Elle m'a demandé si j'avais le temps demain.",
          base: 'Me preguntó si tenía tiempo mañana.',
        },
        {
          target: 'Le gouvernement a annoncé que les écoles seraient fermées.',
          base: 'El gobierno anunció que las escuelas estarían cerradas.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U10), apoyo en español neutro con tú. Sin revisión nativa. Revisar: (1) la concordancia de tiempos presentada como regla; en el habla se conserva a veces el presente o el futuro si lo dicho sigue siendo verdad (il a dit qu'il viendra demain): no se enseña y los fill_blank evitan ese distractor (usan subjonctif o infinitivo como opciones incorrectas); (2) «le titre» traducido como «el titular» (de prensa), con «el título» aceptado; (3) «les informations» como «las noticias», con «les infos» aceptado como texto (coloquial); también se dice «le journal» para el noticiero de la tele (le journal télévisé), sólo mencionado en la explicación; (4) «le témoin» es masculino aunque sea una mujer (elle est témoin): ¿conviene decirlo así? (5) «il m'a demandé de» traducido «me pidió que» (+ subjuntivo en español) y la nota de que demander es preguntar y pedir; (6) «Selon vous, comment l'incendie s'est produit?» con la pregunta sin inversión, registro oral: ¿mejor «comment l'incendie s'est-il produit?» (7) los titulares sin punto final ni artículo (estilo de prensa); (8) «la patronne» para la jefa, en un mensaje entre colegas (también «la directrice», «la cheffe»); (9) «Nous allons vous informer encore ce soir» en la radio: ¿más natural «Nous vous tiendrons informés»? (no enseñado); (10) «Marseille gagne à Paris» como titular deportivo.",
    },
    words: [
      w(
        'fr-les-informations',
        'les informations',
        'las noticias',
        'Je regarde les informations à la télé tous les soirs.',
        'Miro las noticias en la tele todas las noches.',
        ['b1', 'media', 'f'],
        {
          acceptedTranslations: ['el noticiero', 'el informativo'],
          acceptedTexts: ['les infos'],
          emoji: '📺',
        },
      ),
      w(
        'fr-le-journal',
        'le journal',
        'el diario',
        'Mon père aime lire le journal le matin.',
        'A mi papá le gusta leer el diario a la mañana.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['el periódico'], emoji: '📰' },
      ),
      w(
        'fr-l-article',
        "l'article",
        'el artículo',
        "J'ai lu un article sur l'environnement.",
        'Leí un artículo sobre el medio ambiente.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['artículo'] },
      ),
      w(
        'fr-le-journaliste',
        'le journaliste',
        'el periodista',
        'Elle est journaliste: elle écrit des articles pour un journal.',
        'Es periodista: escribe artículos para un diario.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['la periodista', 'periodista'], emoji: '🎤' },
      ),
      w(
        'fr-le-titre',
        'le titre',
        'el titular',
        "Le titre de l'article est très long.",
        'El titular del artículo es muy largo.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['el título'] },
      ),
      w(
        'fr-il-a-explique-que',
        'il a expliqué que',
        'explicó que',
        'Il a expliqué que la gare était fermée.',
        'Explicó que la estación estaba cerrada.',
        ['b1', 'reported'],
        { acceptedTranslations: ['él explicó que'], acceptedTexts: ['elle a expliqué que'] },
      ),
      w(
        'fr-il-a-raconte-que',
        'il a raconté que',
        'contó que',
        "Elle a raconté qu'elle avait vu le feu.",
        'Contó que había visto el fuego.',
        ['b1', 'reported'],
        { acceptedTranslations: ['él contó que'], acceptedTexts: ['elle a raconté que'] },
      ),
      w(
        'fr-il-m-a-demande-si',
        "il m'a demandé si",
        'me preguntó si',
        "Il m'a demandé si j'avais le temps.",
        'Me preguntó si tenía tiempo.',
        ['b1', 'reported'],
        { acceptedTranslations: ['él me preguntó si'], acceptedTexts: ["elle m'a demandé si"] },
      ),
      w(
        'fr-il-m-a-demande-de',
        "il m'a demandé de",
        'me pidió que',
        "Elle m'a demandé de lire le mail avant vendredi.",
        'Me pidió que leyera el mail antes del viernes.',
        ['b1', 'reported'],
        { acceptedTranslations: ['él me pidió que'], acceptedTexts: ["elle m'a demandé de"] },
      ),
      w(
        'fr-selon',
        'selon',
        'según',
        'Selon la météo, il va pleuvoir demain.',
        'Según el pronóstico, mañana va a llover.',
        ['b1', 'media', 'connectors'],
      ),
      w(
        'fr-se-produire',
        'se produire',
        'ocurrir',
        "L'accident s'est produit hier soir.",
        'El accidente ocurrió anoche.',
        ['b1', 'media', 'verbs'],
        { acceptedTranslations: ['suceder', 'producirse'] },
      ),
      w(
        'fr-annoncer',
        'annoncer',
        'anunciar',
        'Le gouvernement a annoncé que les écoles seraient fermées.',
        'El gobierno anunció que las escuelas estarían cerradas.',
        ['b1', 'media', 'verbs'],
        { emoji: '📢' },
      ),
      w(
        'fr-l-incendie',
        "l'incendie",
        'el incendio',
        "Il y a eu un incendie dans une usine, mais personne n'est blessé.",
        'Hubo un incendio en una fábrica, pero no hay heridos.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['incendio'], emoji: '🔥' },
      ),
      w(
        'fr-la-tempete',
        'la tempête',
        'la tormenta',
        'Une tempête très forte est arrivée en Bretagne.',
        'Una tormenta muy fuerte llegó a Bretaña.',
        ['b1', 'media', 'f'],
        { acceptedTranslations: ['el temporal'], emoji: '🌪️' },
      ),
      w(
        'fr-le-gouvernement',
        'le gouvernement',
        'el gobierno',
        'Le gouvernement annonce des trains moins chers.',
        'El gobierno anuncia trenes más baratos.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['gobierno'] },
      ),
      w(
        'fr-le-temoin',
        'le témoin',
        'el testigo',
        "Le témoin a raconté qu'il avait appelé les pompiers.",
        'El testigo contó que había llamado a los bomberos.',
        ['b1', 'media', 'm'],
        { acceptedTranslations: ['la testigo', 'testigo'], emoji: '👀' },
      ),
      w(
        'fr-informer',
        'informer',
        'informar',
        'Nous allons vous informer encore ce soir.',
        'Vamos a informarles otra vez esta noche.',
        ['b1', 'media', 'verbs'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Les informations',
        objective: 'Entender titulares y hablar de las noticias y de los medios que usas.',
        intro: {
          explanation:
            "Las noticias son les informations (en lo oral, les infos): regarder les informations à la télé, écouter les informations à la radio. Una sola noticia es une nouvelle o une information. Le journal es el diario, y también el noticiero de la tele (le journal télévisé). L'article (el artículo) es masculino, como en español. Le titre es el título y, en la prensa, el titular. Le journaliste / la journaliste: la misma palabra para hombre y mujer. Los titulares franceses suelen ir sin artículo ni verbo, con dos puntos: «Bretagne: une tempête arrive sur la côte».",
          examples: [
            {
              target: 'Je regarde les informations à la télé tous les soirs.',
              base: 'Miro las noticias en la tele todas las noches.',
            },
            {
              target: "J'ai lu un article sur l'environnement.",
              base: 'Leí un artículo sobre el medio ambiente.',
            },
          ],
        },
        takeaways: [
          "Nombras los medios y las noticias: les informations, le journal, l'article, le titre.",
          'Entiendes titulares cortos y dices dónde te informas.',
        ],
        exercises: [
          ex.translationChoice(
            'les informations',
            'las noticias',
            ['el diario', 'el artículo', 'el titular'],
            ['fr-les-informations'],
            { id: 'fr.ex.9ly07b9xsjuhjx' },
          ),
          ex.matchPairs(
            [
              ['le journal', 'el diario'],
              ["l'article", 'el artículo'],
              ['le journaliste', 'el periodista'],
              ['le titre', 'el titular'],
            ],
            ['fr-le-journal', 'fr-l-article', 'fr-le-journaliste', 'fr-le-titre'],
            { id: 'fr.ex.iwl23m73yq792k' },
          ),
          ex.fillBlank(
            'Mon père aime lire le ___ le matin.',
            'A mi papá le gusta leer el diario a la mañana.',
            'journal',
            ['journaliste', 'informer'],
            ['fr-le-journal', 'fr-informer'],
            {
              id: 'fr.ex.0z5uln3vvclj0s',
              skill: 'vocabulary',
              explanation:
                'Se lee un diario (le journal). Le journaliste es la persona que escribe e informer es un verbo (informar).',
            },
          ),
          ex.fillBlank(
            'Elle est ___: elle écrit des articles pour un journal.',
            'Es periodista: escribe artículos para un diario.',
            'journaliste',
            ['journal', 'titre'],
            ['fr-le-journaliste', 'fr-l-article'],
            {
              id: 'fr.ex.akopceaniz3pun',
              skill: 'vocabulary',
              explanation:
                'Quien escribe artículos es journaliste (sin artículo después de être, como las profesiones: elle est journaliste).',
            },
          ),
          ex.listenChoice(
            'Je regarde les informations à la télé.',
            [
              'Je regarde les informations sur mon portable.',
              "J'écoute les informations à la radio.",
              'Je regarde le journal à la télé.',
            ],
            ['fr-les-informations'],
            { id: 'fr.ex.fhgc9mncb9pgsr' },
          ),
          question(
            'fr.ex.qveaxt4m1jq3ms',
            TITRES,
            '¿Qué pasó en Lyon, según los titulares?',
            'Hubo un incendio en una fábrica, sin heridos.',
            [
              'Hubo una tormenta en la costa.',
              'El gobierno cerró una fábrica.',
              'Hace mucho calor.',
            ],
            ['fr-l-incendie', 'fr-le-titre'],
            "El titular dice «Lyon: incendie dans une usine, personne n'est blessé».",
          ),
          question(
            'fr.ex.7lu4j3rlqe600u',
            TITRES,
            '¿Qué titular habla de Bretaña?',
            'Una tormenta llega a la costa esta noche.',
            [
              'El gobierno anuncia trenes más baratos.',
              'Hay un incendio en una fábrica.',
              'Mañana va a hacer mucho calor.',
            ],
            ['fr-la-tempete', 'fr-le-titre', 'fr-le-gouvernement'],
            'El titular dice «Bretagne: une tempête arrive sur la côte cette nuit». Los trenes baratos son del gobierno; el calor, de Niza.',
          ),
          ex.orderWords(
            'Je lis le journal en ligne tous les matins.',
            'Leo el diario en línea todas las mañanas.',
            ['fr-le-journal'],
            { id: 'fr.ex.x7q85cpog2ymrr' },
          ),
          ex.translateWrite(
            'Leí un artículo sobre el medio ambiente.',
            "J'ai lu un article sur l'environnement.",
            ['fr-l-article'],
            {
              id: 'fr.ex.bb31acxwci1fzn',
              acceptedAnswers: [
                "J'ai lu un article sur l'environnement",
                "J'ai lu un article sur la nature.",
              ],
            },
          ),
          ex.shortAnswer(
            'Où est-ce que tu regardes les informations?',
            '¿Dónde ves o escuchas las noticias? (Responde con una oración: en la tele, en la radio, en el celular…)',
            'Je regarde les informations à la télé.',
            [
              'Je regarde les informations sur mon portable.',
              "J'écoute les informations à la radio.",
              'Je lis le journal en ligne.',
              'Je lis les informations en ligne.',
              'À la télé.',
              'Sur mon portable.',
              'En ligne.',
              'Je regarde les infos à la télé.',
            ],
            ['fr-les-informations', 'fr-le-journal'],
            { id: 'fr.ex.uhvl38lfeitc6w' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Selon le gouvernement…',
        objective: 'Decir qué pasó y quién lo anunció o lo informó, con selon.',
        intro: {
          explanation:
            "Selon (según) va delante de un sustantivo o de un pronombre tónico: selon le journal, selon la météo, selon elle, selon moi. Annoncer es anunciar (la c lleva cedilla delante de a y o: nous annonçons) e informer, informar. Se produire (ocurrir) es pronominal, así que el passé composé va con être: l'accident s'est produit hier, la tempête s'est produite la nuit (el participio concuerda). La tempête es la tormenta fuerte (con viento); le gouvernement, el gobierno. Pronunciación: en tempête la ê es abierta, y en gouvernement la n final no se oye (gu-ver-ne-MAN).",
          examples: [
            {
              target: "Selon la météo, il va pleuvoir jusqu'à jeudi.",
              base: 'Según el pronóstico, va a llover hasta el jueves.',
            },
            {
              target: "L'accident s'est produit hier soir.",
              base: 'El accidente ocurrió anoche.',
            },
          ],
        },
        takeaways: [
          'Dices según quién pasó algo: selon le journal, selon elle.',
          'Cuentas una noticia con annoncer, informer y se produire.',
        ],
        exercises: [
          ex.translationChoice('selon', 'según', ['durante', 'desde hace', 'sin'], ['fr-selon'], {
            id: 'fr.ex.3u7l7zzd3d3tsb',
          }),
          ex.matchPairs(
            [
              ['la tempête', 'la tormenta'],
              ['le gouvernement', 'el gobierno'],
              ['annoncer', 'anunciar'],
              ['informer', 'informar'],
            ],
            ['fr-la-tempete', 'fr-le-gouvernement', 'fr-annoncer', 'fr-informer'],
            { id: 'fr.ex.r9jqbbl6pmuaow' },
          ),
          ex.fillBlank(
            "___ la météo, il va pleuvoir jusqu'à jeudi.",
            'Según el pronóstico, va a llover hasta el jueves.',
            'Selon',
            ['Pendant', 'Depuis'],
            ['fr-selon'],
            {
              id: 'fr.ex.09hbf6aun7ztme',
              explanation:
                'Selon = según: presenta la fuente de la información. Pendant es durante y depuis, desde hace.',
            },
          ),
          ex.fillBlank(
            'Le gouvernement a ___ que les écoles seraient fermées.',
            'El gobierno anunció que las escuelas estarían cerradas.',
            'annoncé',
            ['annoncer', 'annonces'],
            ['fr-annoncer', 'fr-le-gouvernement'],
            {
              id: 'fr.ex.qsqugm9e5qpp47',
              explanation:
                'Passé composé: a + participio, annoncé (con é). Annoncer es el infinitivo y annonce, el presente (il annonce).',
            },
          ),
          ex.fillBlank(
            "L'accident s'est ___ hier soir.",
            'El accidente ocurrió anoche.',
            'produit',
            ['produire', 'produite'],
            ['fr-se-produire'],
            {
              id: 'fr.ex.yktz5k3vv550bk',
              explanation:
                "Se produire va con être en el passé composé y el participio concuerda con el sujeto: l'accident (masculino) s'est produit; la tempête s'est produite.",
            },
          ),
          ex.listenChoice(
            'Selon la météo, il va pleuvoir demain.',
            [
              'Selon la météo, il va pleuvoir ce soir.',
              'Selon la météo, il va pleuvoir jeudi.',
              'Selon le journal, il va pleuvoir demain.',
            ],
            ['fr-selon'],
            { id: 'fr.ex.kg2fwaz94mv2ub' },
          ),
          question(
            'fr.ex.hsp4fnk4grzllj',
            RADIO,
            '¿Qué anunció el gobierno?',
            'Que las escuelas estarían cerradas al día siguiente.',
            [
              'Que no habría trenes hasta el jueves.',
              'Que había muchos heridos.',
              'Que la tormenta terminaba esa noche.',
            ],
            ['fr-annoncer', 'fr-le-gouvernement'],
            'Antoine dice «Le gouvernement a annoncé que les écoles seraient fermées demain».',
          ),
          question(
            'fr.ex.ov7q8kz8mo6n4r',
            RADIO,
            '¿Qué pasó en Bretaña con la tormenta?',
            'Hubo mucho viento y lluvia y se cayeron árboles, pero no hay heridos.',
            [
              'Hubo un incendio en una escuela.',
              'Muchas personas resultaron heridas.',
              'Nevó toda la noche.',
            ],
            ['fr-la-tempete', 'fr-informer', 'fr-le-journaliste'],
            "Antoine dice «il y a eu beaucoup de vent et de pluie, et des arbres sont tombés dans les rues. Heureusement, personne n'est blessé».",
          ),
          ex.translateWrite(
            'Según el diario, la tormenta ocurrió de noche.',
            "Selon le journal, la tempête s'est produite la nuit.",
            ['fr-selon', 'fr-la-tempete', 'fr-se-produire'],
            {
              id: 'fr.ex.rbskyklp8ul1yh',
              acceptedAnswers: [
                "Selon le journal, la tempête s'est produite pendant la nuit.",
                "Selon le journal la tempête s'est produite la nuit.",
                "La tempête s'est produite la nuit, selon le journal.",
              ],
            },
          ),
          ex.shortAnswer(
            'Selon toi, quel est le plus grand problème de ta ville?',
            'Según tú, ¿cuál es el problema más grande de tu ciudad? (Responde con selon moi.)',
            "Selon moi, c'est la pollution.",
            [
              "Selon moi, le plus grand problème, c'est la pollution.",
              'Selon moi, ce sont les déchets.',
              "Selon moi, c'est le transport.",
              "À mon avis, c'est la pollution.",
              "C'est la pollution.",
            ],
            ['fr-selon'],
            { id: 'fr.ex.hs5y8dm5b4eamu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Il a expliqué que…',
        objective:
          'Transmitir lo que alguien dijo en el pasado, con el verbo un paso atrás en el tiempo.',
        intro: {
          explanation:
            "Para transmitir lo que alguien dijo: il a dit que, il a expliqué que, il a raconté que (contó que) + una oración. Como en español, el verbo da un paso atrás: presente → imparfait («Le four est vieux» → il a expliqué que le four était vieux); futuro → conditionnel («Les écoles seront fermées» → il a annoncé que les écoles seraient fermées); passé composé → plus-que-parfait («J'ai appelé les pompiers» → elle a raconté qu'elle avait appelé les pompiers). Que se elide delante de vocal: qu'il, qu'elle. Le témoin (el testigo) es masculino aunque se hable de una mujer: elle est témoin. L'incendie (el incendio) también es masculino, aunque termine en -e.",
          examples: [
            {
              target: 'Il a expliqué que le four était vieux.',
              base: 'Explicó que el horno era viejo.',
            },
            {
              target: "Elle a raconté qu'elle avait appelé les pompiers.",
              base: 'Contó que había llamado a los bomberos.',
            },
          ],
        },
        takeaways: [
          'Transmites lo que dijo otro con il a expliqué que / il a raconté que.',
          'Pasas el verbo atrás: est → était, sera → serait, a appelé → avait appelé.',
        ],
        exercises: [
          ex.translationChoice(
            'le témoin',
            'el testigo',
            ['el periodista', 'el bombero', 'el vecino'],
            ['fr-le-temoin'],
            { id: 'fr.ex.720v8eb2m8cmsa' },
          ),
          ex.matchPairs(
            [
              ['il a expliqué que', 'explicó que'],
              ['il a raconté que', 'contó que'],
              ["l'incendie", 'el incendio'],
              ['le témoin', 'el testigo'],
            ],
            ['fr-il-a-explique-que', 'fr-il-a-raconte-que', 'fr-l-incendie', 'fr-le-temoin'],
            { id: 'fr.ex.vej7b7mynd212b' },
          ),
          ex.fillBlank(
            '«Le four est vieux.» Le boulanger a expliqué que le four ___ vieux.',
            '«El horno es viejo.» El panadero explicó que el horno era viejo.',
            'était',
            ['sera', 'soit'],
            ['fr-il-a-explique-que'],
            {
              id: 'fr.ex.kyyoxjsnguigm6',
              explanation:
                'En el discurso indirecto en pasado, el presente pasa a imparfait: est → était. Sera es futuro y soit, subjonctif: no van aquí.',
            },
          ),
          ex.fillBlank(
            '«Les écoles seront fermées.» Le gouvernement a annoncé que les écoles ___ fermées.',
            '«Las escuelas estarán cerradas.» El gobierno anunció que las escuelas estarían cerradas.',
            'seraient',
            ['soient', 'être'],
            ['fr-annoncer'],
            {
              id: 'fr.ex.wx33g9sybrzv2m',
              explanation:
                'El futuro pasa a conditionnel: seront → seraient (estarían). Soient es subjonctif y être, el infinitivo.',
            },
          ),
          ex.fillBlank(
            "«J'ai appelé les pompiers.» Elle a raconté qu'elle ___ appelé les pompiers.",
            '«Llamé a los bomberos.» Contó que había llamado a los bomberos.',
            'avait',
            ['était', 'aura'],
            ['fr-il-a-raconte-que'],
            {
              id: 'fr.ex.k4s8litx9b823p',
              explanation:
                'El passé composé pasa a plus-que-parfait: a appelé → avait appelé (había llamado). Appeler va con avoir, no con être; aura es futuro.',
            },
          ),
          ex.listenChoice(
            "Elle a raconté qu'elle avait vu le feu.",
            [
              "Elle a raconté qu'elle avait vu le four.",
              "Il a raconté qu'il avait vu le feu.",
              "Elle a expliqué qu'elle avait vu le feu.",
            ],
            ['fr-il-a-raconte-que', 'fr-il-a-explique-que'],
            { id: 'fr.ex.b0jn3ayyt01ngz' },
          ),
          question(
            'fr.ex.o22zipxkqgy2ld',
            TEMOIN,
            '¿Qué hizo la señora Morel cuando vio el fuego?',
            'Llamó a los bomberos.',
            ['Entró a la panadería.', 'Llamó al panadero.', 'Escribió un artículo.'],
            ['fr-le-temoin', 'fr-l-incendie'],
            "La señora Morel dice «J'ai appelé les pompiers et ils sont arrivés très vite».",
          ),
          question(
            'fr.ex.ay0gc7avz7lbz5',
            TEMOIN,
            '¿Dónde estaba el panadero cuando llegó la señora Morel?',
            'Ya había salido de la panadería.',
            [
              'Todavía estaba adentro.',
              'Estaba en la casa de la señora Morel.',
              'Estaba llamando a los bomberos.',
            ],
            ['fr-le-temoin', 'fr-se-produire', 'fr-selon', 'fr-il-a-raconte-que'],
            'Ella dice «quand je suis arrivée, il était déjà sorti»: plus-que-parfait (había salido).',
          ),
          ex.translateWrite(
            'El periodista explicó que el incendio era grave.',
            "Le journaliste a expliqué que l'incendie était grave.",
            ['fr-il-a-explique-que', 'fr-l-incendie', 'fr-le-journaliste'],
            {
              id: 'fr.ex.64ejnpdp0jugvc',
              acceptedAnswers: [
                "La journaliste a expliqué que l'incendie était grave.",
                "Le journaliste a expliqué que l'incendie était grave",
              ],
            },
          ),
          ex.translateWrite(
            'Ella contó que había visto el fuego.',
            "Elle a raconté qu'elle avait vu le feu.",
            ['fr-il-a-raconte-que'],
            {
              id: 'fr.ex.zajdjrdjkwdnx7',
              acceptedAnswers: [
                "Elle a raconté qu'elle avait vu l'incendie.",
                "Elle a raconté qu'elle avait vu le feu",
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: "Il m'a demandé si…",
        objective:
          "Transmitir preguntas con il m'a demandé si / où y pedidos con il m'a demandé de.",
        intro: {
          explanation:
            "Demander es preguntar y también pedir. Para transmitir una pregunta de sí o no, usa si: «Tu as le temps?» → il m'a demandé si j'avais le temps (me preguntó si tenía tiempo). Delante de il / ils, si se elide (s'il), pero no delante de elle: il m'a demandé s'il pouvait venir / si elle pouvait venir. Con où, quand, comment o pourquoi, se conserva la palabra, sin est-ce que y sin inversión: il m'a demandé où j'habitais. Para transmitir un pedido o una orden: demander à quelqu'un de + infinitivo: «Appelle-moi!» → elle m'a demandé de l'appeler (me pidió que la llamara). Donde el español usa que + subjuntivo, el francés usa de + infinitivo.",
          examples: [
            {
              target: "Il m'a demandé si j'avais le temps.",
              base: 'Me preguntó si tenía tiempo.',
            },
            {
              target: "Elle m'a demandé de lire le mail avant vendredi.",
              base: 'Me pidió que leyera el mail antes del viernes.',
            },
          ],
        },
        takeaways: [
          "Transmites preguntas con il m'a demandé si / où…",
          "Transmites pedidos con il m'a demandé de + infinitivo.",
        ],
        exercises: [
          ex.translationChoice(
            "il m'a demandé de",
            'me pidió que',
            ['me preguntó si', 'me dijo que', 'me contó que'],
            ['fr-il-m-a-demande-de'],
            { id: 'fr.ex.7j6gs6bg6uxcvu' },
          ),
          ex.fillBlank(
            "«Tu as le temps?» Il m'a demandé ___ j'avais le temps.",
            '«¿Tienes tiempo?» Me preguntó si tenía tiempo.',
            'si',
            ['que', 'de'],
            ['fr-il-m-a-demande-si'],
            {
              id: 'fr.ex.srrpnfailrlcdi',
              explanation:
                "Una pregunta de sí o no se transmite con si (sin tilde, como el si condicional del español): il m'a demandé si j'avais le temps.",
            },
          ),
          ex.fillBlank(
            "«Appelle-moi!» Elle m'a demandé ___ l'appeler.",
            '«¡Llámame!» Me pidió que la llamara.',
            'de',
            ['si', 'que'],
            ['fr-il-m-a-demande-de'],
            {
              id: 'fr.ex.6lvoqytmzf6kwb',
              explanation:
                "Un pedido se transmite con demander de + infinitivo: elle m'a demandé de l'appeler. En español se dice «me pidió que la llamara», pero en francés no va que.",
            },
          ),
          ex.fillBlank(
            "«Tu habites où?» Il m'a demandé où j'___.",
            '«¿Dónde vives?» Me preguntó dónde vivía.',
            'habitais',
            ['habitez', 'habitons'],
            ['fr-il-m-a-demande-si'],
            {
              id: 'fr.ex.3r7w1sy4bb258l',
              explanation:
                "En la pregunta indirecta en pasado, el presente pasa a imparfait: tu habites → j'habitais (yo vivía). Habitez va con vous y habitons, con nous.",
            },
          ),
          ex.listenChoice(
            "Il m'a demandé si j'avais le temps.",
            [
              "Il m'a demandé si j'étais libre.",
              "Elle m'a demandé si j'avais le temps.",
              "Il m'a demandé de prendre le temps.",
            ],
            ['fr-il-m-a-demande-si'],
            { id: 'fr.ex.8m9ekioxf3oyi9' },
          ),
          question(
            'fr.ex.o45oai1nnfbpoi',
            MESSAGE,
            '¿Qué le preguntó Thomas a la jefa?',
            'Si el sueldo iba a cambiar.',
            [
              'Si podía trabajar en casa.',
              'Dónde iba a estar la empresa.',
              'Cuándo era la próxima reunión.',
            ],
            ['fr-il-m-a-demande-si'],
            'Inès escribe «Thomas lui a demandé si le salaire allait changer».',
          ),
          question(
            'fr.ex.1qbyckyl2wgy87',
            MESSAGE,
            '¿Qué les pidió la jefa a los empleados?',
            'Que leyeran el mail antes del viernes.',
            [
              'Que fueran a Nantes en septiembre.',
              'Que trabajaran en casa todos los días.',
              'Que escribieran un mail a Hugo.',
            ],
            ['fr-il-m-a-demande-de', 'fr-informer'],
            'Inès escribe «Elle nous a demandé de lire le mail avant vendredi»: demander de + infinitivo.',
          ),
          ex.orderWords(
            "Elle m'a demandé de lire le mail avant vendredi.",
            'Me pidió que leyera el mail antes del viernes.',
            ['fr-il-m-a-demande-de'],
            { id: 'fr.ex.1219xprhcwqxay' },
          ),
          ex.translateWrite(
            'Me preguntó si tenía tiempo.',
            "Il m'a demandé si j'avais le temps.",
            ['fr-il-m-a-demande-si'],
            {
              id: 'fr.ex.hqoqxut8k28due',
              acceptedAnswers: [
                "Elle m'a demandé si j'avais le temps.",
                "Il m'a demandé si j'avais du temps.",
                "Elle m'a demandé si j'avais du temps.",
              ],
            },
          ),
          ex.shortAnswer(
            "Ta mère t'a dit: «Fais le ménage!» Qu'est-ce qu'elle t'a demandé?",
            "Tu mamá te dijo «¡Limpia la casa!». ¿Qué te pidió? (Responde con elle m'a demandé de + infinitivo.)",
            "Elle m'a demandé de faire le ménage.",
            [
              "Ma mère m'a demandé de faire le ménage.",
              "Elle m'a demandé de faire le ménage",
              'De faire le ménage.',
            ],
            ['fr-il-m-a-demande-de'],
            { id: 'fr.ex.1bstwh1qx9djbb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Je te raconte la nouvelle',
        objective:
          'Contar una noticia completa y transmitir lo que dijeron, preguntaron o pidieron.',
        intro: {
          explanation:
            "Para contar una noticia, combina todo: qué pasó (une tempête est arrivée, l'incendie s'est produit), quién lo dijo (selon le journal, le gouvernement a annoncé que…) y lo que dijeron o preguntaron los demás (il a expliqué que c'était…, elle m'a demandé si…, il m'a demandé de…). Recuerda el paso atrás en el tiempo: viendra → viendrait, est → était, a vu → avait vu. Para empezar a contar algo de manera informal: Tu sais quoi? o Je te raconte.",
          examples: [
            {
              target: "Selon le journaliste, l'incendie s'est produit la nuit.",
              base: 'Según el periodista, el incendio ocurrió de noche.',
            },
            {
              target: "Elle a dit qu'elle viendrait demain.",
              base: 'Dijo que vendría mañana.',
            },
          ],
        },
        takeaways: [
          'Cuentas una noticia diciendo qué pasó y según quién.',
          'Transmites lo que dijeron, preguntaron o pidieron otras personas.',
        ],
        exercises: [
          question(
            'fr.ex.t8prcjnuv8hb46',
            TITRES,
            '¿Qué tiempo hará mañana en Niza?',
            'Va a hacer mucho calor.',
            ['Va a llover.', 'Va a haber una tormenta.', 'Va a hacer frío.'],
            ['fr-le-titre'],
            'El último titular dice «Météo: il fera très chaud demain à Nice».',
          ),
          question(
            'fr.ex.ivwc2znfnmjo6u',
            RADIO,
            '¿Cuándo sale el primer tren?',
            'Mañana a la mañana, si no llueve demasiado.',
            ['Hoy a la noche.', 'El jueves.', 'Cuando abran las escuelas.'],
            ['fr-la-tempete', 'fr-informer'],
            "Antoine dice «Le premier train partira demain matin, s'il ne pleut pas trop».",
          ),
          question(
            'fr.ex.j01nwrfh92ddze',
            TEMOIN,
            '¿Qué le contó el panadero a la señora Morel?',
            'Que había tenido un problema con el horno.',
            [
              'Que había llamado a los bomberos.',
              'Que la panadería iba a cerrar.',
              'Que no había nadie en la panadería.',
            ],
            ['fr-il-a-raconte-que', 'fr-se-produire'],
            "Ella dice «Le boulanger m'a raconté qu'il avait eu un problème avec le four la semaine dernière».",
          ),
          question(
            'fr.ex.2qr9vcxjie28u6',
            MESSAGE,
            '¿Qué explicó la jefa en la reunión?',
            'Que la empresa se iba a mudar a Nantes en septiembre.',
            [
              'Que el sueldo iba a cambiar.',
              'Que Hugo tenía que ir a Nantes.',
              'Que no habría más reuniones.',
            ],
            ['fr-il-a-explique-que'],
            "Inès escribe «La patronne a expliqué que l'entreprise allait déménager à Nantes en septembre»: va déménager → allait déménager.",
          ),
          ex.listenChoice(
            "Selon le journaliste, l'incendie s'est produit la nuit.",
            [
              "Selon le journaliste, l'incendie s'est produit le matin.",
              "Selon le témoin, l'incendie s'est produit la nuit.",
              "Selon le journaliste, la tempête s'est produite la nuit.",
            ],
            ['fr-selon', 'fr-se-produire', 'fr-l-incendie'],
            { id: 'fr.ex.42acclsgsx6tr5' },
          ),
          ex.matchPairs(
            [
              ["il m'a demandé si", 'me preguntó si'],
              ["il m'a demandé de", 'me pidió que'],
              ['selon', 'según'],
              ['se produire', 'ocurrir'],
            ],
            ['fr-il-m-a-demande-si', 'fr-il-m-a-demande-de', 'fr-selon', 'fr-se-produire'],
            { id: 'fr.ex.0uze563o17q4l7' },
          ),
          ex.fillBlank(
            "«Je viendrai demain.» Elle a dit qu'elle ___ demain.",
            '«Vendré mañana.» Dijo que vendría mañana.',
            'viendrait',
            ['viendrai', 'venir'],
            ['fr-il-a-explique-que'],
            {
              id: 'fr.ex.9jeqgwxjvev8lu',
              explanation:
                'El futuro pasa a conditionnel: je viendrai → elle viendrait (vendría). Viendrai va con je y venir es el infinitivo.',
            },
          ),
          ex.orderWords(
            'Le gouvernement a annoncé que les écoles seraient fermées.',
            'El gobierno anunció que las escuelas estarían cerradas.',
            ['fr-annoncer', 'fr-le-gouvernement'],
            { id: 'fr.ex.gbd0a9f7i26iyw' },
          ),
          ex.translateWrite(
            'Me pidió que lo llamara mañana.',
            "Il m'a demandé de l'appeler demain.",
            ['fr-il-m-a-demande-de'],
            {
              id: 'fr.ex.g5t56el5ukaanw',
              acceptedAnswers: [
                "Elle m'a demandé de l'appeler demain.",
                "Il m'a demandé de l'appeler demain",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que ton ami t'a dit hier?",
            "¿Qué te dijo tu amigo ayer? (Transmítelo con il m'a dit que o il m'a expliqué que + imparfait; por ejemplo: que estaba cansado.)",
            "Il m'a dit qu'il était fatigué.",
            [
              "Il m'a dit qu'il était malade.",
              "Il m'a expliqué qu'il était fatigué.",
              "Il m'a raconté qu'il était fatigué.",
              "Il m'a dit qu'il avait beaucoup de travail.",
              "Il m'a dit qu'il viendrait demain.",
              "Il m'a dit qu'il était content.",
              "Elle m'a dit qu'elle était fatiguée.",
            ],
            ['fr-il-a-explique-que', 'fr-il-a-raconte-que'],
            { id: 'fr.ex.jdtt3zzq5i5q3a' },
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

const QUE = "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles|qu'ils";
/** Formas del paso atrás en el tiempo: imparfait, conditionnel y auxiliar del plus-que-parfait. */
const RECUL =
  'était|étaient|avait|avaient|allait|allaient|pouvait|faisait|habitait|aimait|voulait|serait|seraient|aurait|pourrait|viendrait|ferait|irait|devait|étais|avais';

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U10_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.ce-qu-on-t-a-dit',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u10-l05',
    title: 'Lo que te dijeron',
    instructions:
      'Cuenta una conversación o una noticia reciente (real o inventada): qué te dijo o explicó alguien, qué te preguntó y qué te pidió. Usa el discurso indirecto con el verbo un paso atrás en el tiempo (était, avait, serait…).',
    prompts: ["Qu'est-ce qu'on t'a raconté cette semaine?", "Qu'est-ce qu'on t'a demandé?"],
    requirements: [
      {
        id: 'reported',
        label:
          'Transmites lo que alguien dijo (il a dit que, elle a expliqué que, il a raconté que…)',
        kind: 'pattern',
        patterns: [['dit|expliqué|raconté|annoncé', QUE]],
      },
      {
        id: 'tense',
        label: 'Pasas el verbo atrás en el tiempo (était, avait, allait, serait…)',
        kind: 'pattern',
        patterns: [
          [QUE, RECUL],
          [QUE, '<WORD>', RECUL],
          [QUE, '<WORD>', '<WORD>', RECUL],
        ],
      },
      {
        id: 'question',
        label: "Transmites una pregunta (il m'a demandé si… / où…)",
        kind: 'pattern',
        patterns: [['demandé', "si|s'il|s'ils|où|quand|comment|pourquoi"]],
      },
      {
        id: 'request',
        label: "Transmites un pedido (il m'a demandé de + infinitivo)",
        kind: 'pattern',
        patterns: [
          ['demandé', 'de'],
          ['demandé', "d'aller|d'appeler|d'écrire|d'acheter|d'aider|d'envoyer|d'informer"],
        ],
      },
      ...common(5),
    ],
    model:
      "Hier, j'ai parlé avec ma voisine, Léa. Elle m'a raconté qu'il y avait eu un incendie dans une boulangerie du quartier. Elle m'a expliqué que le boulanger était déjà sorti, donc personne n'était blessé. Selon elle, les pompiers sont arrivés très vite. Elle m'a demandé si j'avais lu l'article dans le journal. Ensuite, elle m'a demandé de l'aider avec ses courses samedi. Je lui ai dit que j'étais libre.",
    checklist: [
      'Después de il a dit que / il a expliqué que paso el verbo atrás: est → était, sera → serait, a vu → avait vu.',
      "Transmito las preguntas con si (s'il delante de il) o con où, quand…, sin est-ce que.",
      "Transmito los pedidos con demander de + infinitivo (elle m'a demandé de l'aider), no con que.",
    ],
  },
];
