import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U11 «Opiniones y relaciones» (docs/FR_B1.md §3): dar una opinión con argumentos
 * (donner son avis, je trouve que, d'un côté… de l'autre côté, en revanche, être contre), conversar y
 * convencer, y la hipótesis irreal: si + imparfait → conditionnel con las formas más frecuentes (si
 * j'avais, si je pouvais, si j'étais + j'irais, je ferais; también je serais, j'aurais, je parlerais).
 * Diferencia central con el español: después de si va el imparfait (si j'avais), nunca el subjuntivo
 * ni el condicional (si tuviera → si j'avais, nunca «si j'aurais»). El condicional se arma con la raíz
 * del futuro y las terminaciones del imparfait (ir- → j'irais, fer- → je ferais). Consejo con «si
 * j'étais toi» (se acepta «à ta place», de U7). Relaciones: l'amitié, faire confiance à, le respect.
 * Reutiliza el A2 U12 (à mon avis, je pense que, je suis d'accord, tu devrais, on pourrait, s'il
 * pleut, l'avantage, l'inconvénient) sin volver a enseñarlo.
 * Variante: francés estándar de Francia, tú en las explicaciones en español. Escenarios: Lyon (debate
 * en clase), una columna de consejos (carta y respuesta), Marsella (el premio imaginario), París,
 * Bretaña y Ginebra (foro).
 * Pronunciación: j'irai (futur, termina en [e]) frente a j'irais (conditionnel, termina en [ɛ]); en el
 * habla rápida casi no se distinguen y el contexto (si + imparfait) decide.
 * Cultura: el desacuerdo suavizado (tu as raison, mais…; avec tout mon respect…) y el gusto francés por
 * el debate: discrepar con argumentos no se considera descortés.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DEBAT = dialogue(
  'fr.stim.b1-u11-debat',
  'En una clase en Lyon, la profesora y tres estudiantes debaten sobre el teletrabajo.',
  [
    ['Professeure', "Aujourd'hui, le débat est sur le télétravail. Qui veut donner son avis?"],
    [
      'Inès',
      "Moi! D'un côté, le télétravail a beaucoup d'avantages: on ne prend pas le bus et c'est moins cher.",
    ],
    [
      'Hugo',
      "Tu as raison, mais de l'autre côté, on est seul à la maison. Moi, je suis contre le télétravail tous les jours.",
    ],
    [
      'Camille',
      "Je trouve que le plus grand inconvénient, c'est qu'on ne parle pas avec ses collègues.",
    ],
    ['Inès', "En revanche, à la maison, j'ai plus de temps pour ma famille et pour le sport."],
    ['Professeure', "Très bien. Hugo, Inès t'a convaincu?"],
    [
      'Hugo',
      "Un peu. À mon avis, le mieux, c'est deux jours à la maison et trois jours au bureau.",
    ],
    ['Camille', "Je suis d'accord! C'est la meilleure solution."],
  ],
  FR_B1_RATE,
);

const LETTRE = reading(
  'fr.stim.b1-u11-lettre',
  'email',
  'Théo le escribe a Claire, que responde cartas de lectores en una columna de consejos.',
  [
    'Chère Claire,',
    'Mon meilleur ami, Lucas, annule toujours nos rendez-vous au dernier moment.',
    "D'un côté, il travaille beaucoup; de l'autre côté, je ne peux plus lui faire confiance.",
    'Ma sœur pense que je devrais lui parler, mais je ne veux pas me disputer avec lui.',
    'Notre amitié est très importante pour moi.',
    "Si vous étiez à ma place, qu'est-ce que vous feriez?",
  ],
  { from: 'Théo', to: 'Claire' },
);

const REPONSE = reading(
  'fr.stim.b1-u11-reponse',
  'email',
  'Claire responde la carta de Théo en su columna de consejos.',
  [
    'Cher Théo,',
    'Merci de me faire confiance.',
    "À mon avis, une amitié sans respect n'est pas une vraie amitié.",
    "Si j'étais toi, je parlerais à Lucas et je lui dirais que tu es triste.",
    "D'un côté, il a beaucoup de travail; de l'autre côté, ton temps est important aussi.",
    "Si c'est un vrai ami, il va comprendre.",
    'Bon courage!',
  ],
  { from: 'Claire', to: 'Théo' },
);

const PRIX = dialogue(
  'fr.stim.b1-u11-prix',
  'Tres amigos en Marsella imaginan qué harían con mucho dinero.',
  [
    ['Malik', "Dis, Sarah, si tu gagnais un million d'euros, qu'est-ce que tu ferais?"],
    ['Sarah', "Si j'avais un million d'euros, j'irais au Canada avec toute ma famille."],
    ['Malik', 'Et ton travail? Tu arrêterais?'],
    ['Sarah', "Non, j'aime mon travail. Mais si je pouvais, je travaillerais moins."],
    ['Léo', "Moi, j'achèterais une grande maison à la campagne, près de la mer."],
    ['Malik', 'Moi, je ne ferais rien. Je dormirais toute la journée!'],
    ['Léo', "Si j'étais toi, j'irais au Canada avec Sarah. C'est beaucoup mieux!"],
  ],
  FR_B1_RATE,
);

const FORUM = reading(
  'fr.stim.b1-u11-forum',
  'post',
  'Tres personas responden una pregunta en un foro de internet.',
  [
    "Inès, de Paris: Je trouve que la ville a plus d'avantages: il y a du travail, des cinémas et des musées.",
    "En revanche, à la campagne, il n'y a rien à faire.",
    "Hugo, de Bretagne: Je ne suis pas d'accord. J'habite dans un village et je suis contre la vie en ville: il y a trop de bruit et trop de stress.",
    'Dans mon village, on peut faire confiance à ses voisins.',
    "Camille, de Genève: D'un côté, j'adore la ville; de l'autre côté, si je pouvais, j'habiterais à la campagne avec mes chiens.",
    "Si j'avais un travail à la maison, je partirais demain.",
  ],
  { title: 'Vivre en ville ou à la campagne?' },
);

export const FR_B1_U11: FrUnitDef = {
  names: [
    'Inès',
    'Hugo',
    'Camille',
    'Théo',
    'Lucas',
    'Claire',
    'Malik',
    'Sarah',
    'Léo',
    'Lyon',
    'Marseille',
    'Paris',
    'Bretagne',
    'Genève',
    'Canada',
    'Montréal',
    'Italie',
    'Espagne',
  ],
  support: [
    'télétravail',
    'seul',
    'convaincu',
    'annule',
    'nos',
    'étiez',
    'dirais',
    'triste',
    'comprendre',
    'courage',
    'gagnais',
    'million',
    'arrêterais',
    'travaillerais',
    'achèterais',
    'habiterais',
    'partirais',
    'aurais',
  ],
  unit: {
    position: 11,
    title: 'Opiniones y relaciones',
    titleEn: 'Opinions et relations',
    description:
      "Dar tu opinión con argumentos a favor y en contra (d'un côté, de l'autre côté, en revanche, être contre), conversar y convencer, hablar de la amistad y la confianza e imaginar situaciones irreales con si j'avais, si je pouvais y si j'étais + condicional.",
    emoji: '💬',
    objective:
      "Puedes dar una opinión con argumentos, aceptar o rechazar la de otra persona con cortesía, aconsejar con si j'étais toi e imaginar qué harías en una situación hipotética.",
    grammar: {
      title: "Si + imparfait → conditionnel · d'un côté / de l'autre côté · en revanche",
      explanation:
        "Para imaginar algo irreal o poco probable, el francés usa si + imparfait en una mitad y el conditionnel en la otra: si j'avais le temps, j'irais (si tuviera tiempo, iría). Ojo, la gran diferencia con el español: después de si nunca va el subjuntivo ni el condicional, sino el imparfait que ya conoces del A2: si j'avais, si j'étais, si je pouvais (nunca «si j'aurais»). El conditionnel se arma con la raíz del futuro y las terminaciones del imparfait (-ais, -ais, -ait, -ions, -iez, -aient): j'irai → j'irais, je ferai → je ferais, je serai → je serais, j'aurai → j'aurais, je pourrai → je pourrais; con los verbos regulares, el infinitivo + -ais: je parlerais, j'habiterais. Las dos mitades pueden cambiar de lugar: j'irais si je pouvais. Compara con el A2: s'il pleut, on restera à la maison es una condición real (si + presente → futuro); si j'avais de l'argent, j'irais es imaginada. Para ordenar argumentos: d'un côté… (por un lado) y de l'autre côté… (por otro lado); en revanche (en cambio) compara a dos personas o cosas; être contre (estar en contra) va sin de: je suis contre le projet.",
      examples: [
        {
          target: "Si j'avais le temps, j'irais au cinéma.",
          base: 'Si tuviera tiempo, iría al cine.',
        },
        {
          target: "Si j'étais toi, je parlerais avec elle.",
          base: 'Si yo fuera tú, hablaría con ella.',
        },
        {
          target:
            "D'un côté, la ville a beaucoup d'avantages; de l'autre côté, il y a trop de bruit.",
          base: 'Por un lado, la ciudad tiene muchas ventajas; por otro lado, hay demasiado ruido.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U11), borrador del 2026-11-30. Sin revisión nativa: revisar (1) «de l'autre côté» como par de «d'un côté»: en el uso real alterna con «d'un autre côté» (más frecuente cuando va solo, sin «d'un côté» antes); se acepta «d'un autre côté» como variante (acceptedTexts) y en las respuestas; (2) «discuter» traducido como «conversar» (acepta «discutir»): en francés es hablar de un tema, sin pelea; pelear es «se disputer» (A2): ¿conviene reforzar el falso amigo?; (3) «en revanche» como «en cambio» (contraste entre dos personas o cosas), distinto de «de l'autre côté» (segundo argumento); (4) «si j'étais» glosado como «si fuera» (también «si estuviera»); (5) «si j'étais toi» frente a «à ta place» (U7): se aceptan los dos en las respuestas; (6) «avec tout mon respect» como fórmula de desacuerdo cortés (la fórmula plena es «avec tout le respect que je vous dois»); (7) «Chère Claire,» y «Cher Théo,» con coma en la carta a la columna de consejos (convención francesa); (8) en el foro, «je suis contre la vie en ville» quizá suene fuerte; (9) la oposición j'irai / j'irais en el listen_choice: sólo se distingue en el habla cuidada, el ejercicio lo aclara; (10) «faire confiance à» (en español confiar en). Apoyo: las formas del conditionnel que no son palabras de la unidad ni de unidades anteriores (dirais, travaillerais, achèterais, habiterais, partirais, arrêterais, aurais), étiez y gagnais, y vocabulario general (télétravail, triste, comprendre, courage…).",
    },
    words: [
      w(
        'fr-donner-son-avis',
        'donner son avis',
        'dar su opinión',
        'Tu peux donner ton avis?',
        '¿Puedes dar tu opinión?',
        ['b1', 'opinions'],
        {
          acceptedTranslations: ['opinar', 'dar tu opinión', 'dar la opinión', 'dar mi opinión'],
          acceptedTexts: ['donner mon avis', 'donner ton avis'],
          emoji: '🗣️',
        },
      ),
      w(
        'fr-discuter',
        'discuter',
        'conversar',
        'On va discuter du télétravail.',
        'Vamos a conversar sobre el teletrabajo.',
        ['b1', 'opinions', 'verbs'],
        { acceptedTranslations: ['discutir', 'charlar', 'hablar de un tema'] },
      ),
      w(
        'fr-convaincre',
        'convaincre',
        'convencer',
        'Je ne peux pas convaincre mon père.',
        'No puedo convencer a mi papá.',
        ['b1', 'opinions', 'verbs'],
        { acceptedTranslations: ['persuadir'] },
      ),
      w(
        'fr-etre-contre',
        'être contre',
        'estar en contra',
        'Ma grand-mère est contre les portables à table.',
        'Mi abuela está en contra de los celulares en la mesa.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['oponerse'], acceptedTexts: ['je suis contre'], emoji: '🙅' },
      ),
      w(
        'fr-d-un-cote',
        "d'un côté",
        'por un lado',
        "D'un côté, j'aime mon travail; de l'autre côté, le salaire est petit.",
        'Por un lado, me gusta mi trabajo; por otro lado, el sueldo es bajo.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por una parte'] },
      ),
      w(
        'fr-de-l-autre-cote',
        "de l'autre côté",
        'por otro lado',
        "La ville est chère. De l'autre côté, il y a beaucoup de travail.",
        'La ciudad es cara. Por otro lado, hay mucho trabajo.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por otra parte'], acceptedTexts: ["d'un autre côté"] },
      ),
      w(
        'fr-en-revanche',
        'en revanche',
        'en cambio',
        'Je préfère la campagne; ma sœur, en revanche, préfère la ville.',
        'Yo prefiero el campo; mi hermana, en cambio, prefiere la ciudad.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por el contrario', 'en contraste'] },
      ),
      w(
        'fr-je-trouve-que',
        'je trouve que',
        'me parece que',
        'Je trouve que ce film est trop long.',
        'Me parece que esta película es demasiado larga.',
        ['b1', 'opinions'],
        {
          acceptedTranslations: ['encuentro que', 'opino que'],
          acceptedTexts: ['tu trouves que'],
        },
      ),
      w(
        'fr-si-j-avais',
        "si j'avais",
        'si tuviera',
        "Si j'avais de l'argent, j'irais à Montréal.",
        'Si tuviera dinero, iría a Montreal.',
        ['b1', 'hypothesis'],
        { acceptedTranslations: ['si yo tuviera', 'si tuviese'] },
      ),
      w(
        'fr-si-je-pouvais',
        'si je pouvais',
        'si pudiera',
        "Si je pouvais, j'habiterais près de la mer.",
        'Si pudiera, viviría cerca del mar.',
        ['b1', 'hypothesis'],
        { acceptedTranslations: ['si yo pudiera', 'si pudiese'], acceptedTexts: ['si tu pouvais'] },
      ),
      w(
        'fr-si-j-etais',
        "si j'étais",
        'si fuera',
        "Si j'étais toi, je ne partirais pas.",
        'Si yo fuera tú, no me iría.',
        ['b1', 'hypothesis'],
        { acceptedTranslations: ['si yo fuera', 'si estuviera', 'si yo estuviera'] },
      ),
      w(
        'fr-j-irais',
        "j'irais",
        'iría',
        "J'irais avec toi, mais je dois travailler.",
        'Iría contigo, pero tengo que trabajar.',
        ['b1', 'conditional'],
        { acceptedTranslations: ['yo iría'], acceptedTexts: ['tu irais'] },
      ),
      w(
        'fr-je-ferais',
        'je ferais',
        'haría',
        'Moi, je ne ferais pas ça.',
        'Yo no haría eso.',
        ['b1', 'conditional'],
        { acceptedTranslations: ['yo haría'] },
      ),
      w(
        'fr-l-amitie',
        "l'amitié",
        'la amistad',
        "L'amitié est très importante pour moi.",
        'La amistad es muy importante para mí.',
        ['b1', 'relationships', 'f'],
        { emoji: '🤝' },
      ),
      w(
        'fr-faire-confiance',
        'faire confiance',
        'confiar',
        'Tu peux me faire confiance.',
        'Puedes confiar en mí.',
        ['b1', 'relationships'],
        { acceptedTranslations: ['tener confianza'] },
      ),
      w(
        'fr-le-respect',
        'le respect',
        'el respeto',
        "Avec tout mon respect, je ne suis pas d'accord.",
        'Con todo respeto, no estoy de acuerdo.',
        ['b1', 'relationships', 'm'],
      ),
      w(
        'fr-le-debat',
        'le débat',
        'el debate',
        'Le débat de ce soir est sur le télétravail.',
        'El debate de esta noche es sobre el teletrabajo.',
        ['b1', 'opinions', 'm'],
        { acceptedTranslations: ['la discusión'], emoji: '🎙️' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: "D'un côté… de l'autre côté",
        objective: 'Puedes dar tu opinión y ordenar los argumentos a favor y en contra de algo.',
        intro: {
          explanation:
            "Donner son avis es dar su opinión: tu peux donner ton avis? (el posesivo cambia: mon avis, ton avis, son avis). Además de à mon avis y je pense que (A2), je trouve que también presenta una opinión, más personal, como «me parece que»: je trouve que ce film est trop long. Para ordenar dos argumentos: d'un côté… (por un lado) abre el primero y de l'autre côté… (por otro lado) el segundo; también oirás d'un autre côté. Le débat (el debate) es masculino, con tilde aguda en la é. Pronunciación: en côté, la ô es cerrada, como una o bien redonda.",
          examples: [
            {
              target: "D'un côté, la ville est chère; de l'autre côté, il y a du travail.",
              base: 'Por un lado, la ciudad es cara; por otro lado, hay trabajo.',
            },
            {
              target: 'Je trouve que le débat était très bien.',
              base: 'Me parece que el debate estuvo muy bien.',
            },
          ],
        },
        takeaways: [
          'Das tu opinión con je trouve que y pides la de otra persona con donner son avis.',
          "Ordenas dos argumentos con d'un côté… de l'autre côté.",
        ],
        exercises: [
          ex.translationChoice(
            'donner son avis',
            'dar su opinión',
            ['estar de acuerdo', 'tener razón', 'dar un consejo'],
            ['fr-donner-son-avis'],
            { id: 'fr.ex.59aecjyfpkqbc0' },
          ),
          ex.translationChoice(
            'je trouve que',
            'me parece que',
            ['busco que', 'estoy en contra', 'me dijo que'],
            ['fr-je-trouve-que'],
            {
              id: 'fr.ex.qn4bo670bt9akd',
              explanation:
                'Trouver es encontrar, pero je trouve que + frase presenta una opinión: me parece que.',
            },
          ),
          ex.matchPairs(
            [
              ['donner son avis', 'dar su opinión'],
              ["d'un côté", 'por un lado'],
              ["de l'autre côté", 'por otro lado'],
              ['le débat', 'el debate'],
            ],
            ['fr-donner-son-avis', 'fr-d-un-cote', 'fr-de-l-autre-cote', 'fr-le-debat'],
            { id: 'fr.ex.p5rwpuvd4xpioy' },
          ),
          ex.fillBlank(
            "D'un côté, l'appartement est bon marché; de l'___ côté, il est très loin.",
            'Por un lado, el apartamento es barato; por otro lado, está muy lejos.',
            'autre',
            ['un', 'mon', 'ce'],
            ['fr-de-l-autre-cote', 'fr-d-un-cote'],
            {
              id: 'fr.ex.ij3mzqajf4i6zm',
              explanation:
                "El segundo argumento va con de l'autre côté (por otro lado). D'un côté sólo abre el primero y no se repite.",
            },
          ),
          ex.fillBlank(
            'Je ___ que tu as raison.',
            'Me parece que tienes razón.',
            'trouve',
            ['trouver', 'trouves'],
            ['fr-je-trouve-que'],
            {
              id: 'fr.ex.pma139wu02tgsn',
              explanation:
                'Con je, el verbo termina en -e: je trouve. Trouves va con tu y trouver es el infinitivo.',
            },
          ),
          ex.listenChoice(
            "Je trouve que c'est une bonne idée.",
            ["Je trouve que c'est une mauvaise idée.", "Je pense que c'est une bonne idée."],
            ['fr-je-trouve-que'],
            {
              id: 'fr.ex.7ot8gy1ey9s612',
              explanation:
                'Escucha el verbo del principio (trouve, no pense) y el adjetivo: bonne idée, no mauvaise idée.',
            },
          ),
          ex.fillBlank(
            'Tu peux donner ton ___ sur le télétravail?',
            '¿Puedes dar tu opinión sobre el teletrabajo?',
            'avis',
            ['avantage', 'problème'],
            ['fr-donner-son-avis'],
            {
              id: 'fr.ex.5s4ht9678tqkki',
              explanation:
                'Dar tu opinión es donner ton avis (avis, como en à mon avis). Un avantage es una ventaja y un problème, un problema.',
            },
          ),
          ex.orderWords(
            'Le débat de ce soir est sur le télétravail.',
            'El debate de esta noche es sobre el teletrabajo.',
            ['fr-le-debat'],
            { id: 'fr.ex.p7hqorwxh7ll97' },
          ),
          ex.translateWrite(
            'Por un lado, es barato; por otro lado, está lejos.',
            "D'un côté, c'est bon marché; de l'autre côté, c'est loin.",
            ['fr-d-un-cote', 'fr-de-l-autre-cote'],
            {
              id: 'fr.ex.zu7ic04bthq8zt',
              acceptedAnswers: [
                "D'un côté c'est bon marché; de l'autre côté c'est loin.",
                "D'un côté, c'est bon marché, de l'autre côté, c'est loin.",
                "D'un côté c'est bon marché, de l'autre côté c'est loin.",
                "D'un côté, c'est bon marché. De l'autre côté, c'est loin.",
                "D'un côté, c'est bon marché; d'un autre côté, c'est loin.",
                "D'un côté, c'est bon marché, d'un autre côté, c'est loin.",
                "D'un côté, ce n'est pas cher; de l'autre côté, c'est loin.",
                "D'un côté, c'est bon marché; de l'autre côté, c'est très loin.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu trouves que la ville est chère?',
            '¿Te parece que la ciudad es cara? (Responde que sí, con «je trouve que».)',
            'Oui, je trouve que la ville est chère.',
            [
              'Oui, je trouve que la ville est chère',
              'Je trouve que la ville est chère.',
              "Oui, je trouve que c'est cher.",
              'Oui, je trouve que la ville est très chère.',
              'Oui, je trouve que la ville est trop chère.',
              'Oui, je trouve que oui.',
            ],
            ['fr-je-trouve-que'],
            { id: 'fr.ex.0vgy8jsfm9hzf4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Je suis contre · en revanche',
        objective:
          'Puedes decir que estás en contra de algo, contrastar dos puntos de vista y hablar de conversar y convencer.',
        intro: {
          explanation:
            "Être contre es estar en contra, y en francés va sin de: je suis contre le projet, il est contre les portables à table. Para preguntar la posición de alguien: tu es pour ou contre? En revanche contrasta a dos personas o cosas (en cambio): mon frère préfère la campagne; moi, en revanche, je préfère la ville. No lo confundas con de l'autre côté, que suma un segundo argumento a la misma opinión. Ojo con discuter: es conversar o hablar de un tema (on va discuter du télétravail), sin pelea; pelearse es se disputer (A2). Convaincre es convencer y su participio es convaincu: tu m'as convaincu (me convenciste). En Francia el debate es casi un deporte nacional: discrepar con argumentos no es descortés, pero se suaviza con tu as raison, mais…",
          examples: [
            {
              target: 'Je suis contre le télétravail tous les jours.',
              base: 'Estoy en contra del teletrabajo todos los días.',
            },
            {
              target: 'Inès préfère la ville; Hugo, en revanche, préfère la campagne.',
              base: 'Inès prefiere la ciudad; Hugo, en cambio, prefiere el campo.',
            },
          ],
        },
        takeaways: [
          'Dices que estás en contra de algo con être contre, sin de.',
          'Contrastas dos puntos de vista con en revanche y hablas de discuter y convaincre.',
        ],
        exercises: [
          ex.translationChoice(
            'être contre',
            'estar en contra',
            ['estar de acuerdo', 'tener razón', 'dar su opinión'],
            ['fr-etre-contre'],
            { id: 'fr.ex.3wtgxv4ajgsllb' },
          ),
          ex.fillBlank(
            'Je suis ___ le télétravail tous les jours.',
            'Estoy en contra del teletrabajo todos los días.',
            'contre',
            ['dans', 'sous'],
            ['fr-etre-contre'],
            {
              id: 'fr.ex.nc6vpo9wj693i2',
              explanation:
                'Estar en contra es être contre, seguido directamente del sustantivo: je suis contre le télétravail (sin «de»).',
            },
          ),
          ex.fillBlank(
            'Mon frère préfère la campagne; moi, en ___, je préfère la ville.',
            'Mi hermano prefiere el campo; yo, en cambio, prefiero la ciudad.',
            'revanche',
            ['côté', 'avis', 'contre'],
            ['fr-en-revanche'],
            {
              id: 'fr.ex.g0rxexozeqlyop',
              explanation:
                'En revanche contrasta a dos personas: mon frère… moi, en revanche… «En côté» y «en avis» no existen, y contre significa en contra.',
            },
          ),
          ex.listenChoice(
            "Je n'aime pas discuter avec lui.",
            ["J'aime discuter avec lui.", "Je n'aime pas discuter avec elle."],
            ['fr-discuter'],
            {
              id: 'fr.ex.xzkex3f7d9oxs6',
              explanation:
                "Escucha la negación (je n'aime pas) y el final: lui (él) suena muy distinto de elle (ella).",
            },
          ),
          ex.matchPairs(
            [
              ['être contre', 'estar en contra'],
              ['en revanche', 'en cambio'],
              ['discuter', 'conversar'],
              ['convaincre', 'convencer'],
            ],
            ['fr-etre-contre', 'fr-en-revanche', 'fr-discuter', 'fr-convaincre'],
            { id: 'fr.ex.ui3sz1masj9825' },
          ),
          question(
            'fr.ex.4y7bzig1l7j9zy',
            DEBAT,
            '¿Qué opina Hugo del teletrabajo?',
            'Está en contra del teletrabajo todos los días.',
            [
              'Quiere trabajar en su casa todos los días.',
              'No tiene opinión.',
              'Prefiere tomar el autobús.',
            ],
            ['fr-etre-contre', 'fr-de-l-autre-cote'],
            "Hugo dice «de l'autre côté, on est seul à la maison. Moi, je suis contre le télétravail tous les jours».",
          ),
          question(
            'fr.ex.fxyu3qo55uetca',
            DEBAT,
            '¿Cuál es la desventaja más grande, según Camille?',
            'Que no se habla con los compañeros de trabajo.',
            [
              'Que es más caro.',
              'Que hay que tomar el autobús.',
              'Que hay menos tiempo para la familia.',
            ],
            ['fr-je-trouve-que', 'fr-discuter'],
            "Camille dice «Je trouve que le plus grand inconvénient, c'est qu'on ne parle pas avec ses collègues».",
          ),
          ex.fillBlank(
            'Je ne peux pas ___ mon père: il est contre le voyage.',
            'No puedo convencer a mi papá: está en contra del viaje.',
            'convaincre',
            ['discuter', 'contre'],
            ['fr-convaincre', 'fr-etre-contre'],
            {
              id: 'fr.ex.he6mmi9mu677ie',
              explanation:
                "Convencer a alguien es convaincre quelqu'un, sin preposición: convaincre mon père. Discuter necesita avec (discuter avec mon père) y contre no es un verbo.",
            },
          ),
          ex.translateWrite(
            'Mi hermana, en cambio, prefiere la ciudad.',
            'Ma sœur, en revanche, préfère la ville.',
            ['fr-en-revanche'],
            {
              id: 'fr.ex.smhvrm6uiyfzrh',
              acceptedAnswers: [
                'Ma sœur en revanche préfère la ville.',
                'En revanche, ma sœur préfère la ville.',
                'En revanche ma sœur préfère la ville.',
                'Ma sœur, elle, en revanche, préfère la ville.',
              ],
            },
          ),
          ex.shortAnswer(
            'Tu es pour ou contre le télétravail?',
            '¿Estás a favor o en contra del teletrabajo? (Responde que estás en contra, con «je suis contre».)',
            'Je suis contre le télétravail.',
            [
              'Je suis contre.',
              'Je suis contre le télétravail',
              'Moi, je suis contre.',
              'Moi, je suis contre le télétravail.',
              'Je suis contre le télétravail tous les jours.',
              'Contre.',
            ],
            ['fr-etre-contre'],
            { id: 'fr.ex.roxloal9astwr9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: "Si j'avais…, j'irais",
        objective: 'Puedes imaginar situaciones irreales con si + imparfait y el conditionnel.',
        intro: {
          explanation:
            "Para hablar de algo irreal o poco probable: si + imparfait y después el conditionnel: si j'avais de l'argent, j'irais au Canada (si tuviera dinero, iría a Canadá). Aquí está la gran diferencia con el español: donde tú dices si tuviera o si pudiera (subjuntivo), el francés usa el imparfait que ya conoces: si j'avais, si je pouvais, si j'étais. Y después de si nunca va el condicional: si j'avais, nunca «si j'aurais». El conditionnel se forma con la raíz del futuro + las terminaciones del imparfait: j'irai → j'irais, je ferai → je ferais, j'aurai → j'aurais; con tu, la misma terminación -ais: tu irais, tu ferais; con il / elle / on, -ait. Pronunciación: j'irai (futuro) termina en una e cerrada y j'irais (condicional) en una è abierta; en el habla rápida casi suenan igual, y el si + imparfait te dice cuál es.",
          examples: [
            {
              target: "Si j'avais de l'argent, j'irais au Canada.",
              base: 'Si tuviera dinero, iría a Canadá.',
            },
            {
              target: 'Si je pouvais, je travaillerais moins.',
              base: 'Si pudiera, trabajaría menos.',
            },
          ],
        },
        takeaways: [
          "Imaginas situaciones irreales con si j'avais, si je pouvais o si j'étais + conditionnel.",
          "Después de si usas el imparfait, nunca el condicional: si j'avais, j'irais.",
        ],
        exercises: [
          ex.matchPairs(
            [
              ["si j'avais", 'si tuviera'],
              ['si je pouvais', 'si pudiera'],
              ["j'irais", 'iría'],
              ['je ferais', 'haría'],
            ],
            ['fr-si-j-avais', 'fr-si-je-pouvais', 'fr-j-irais', 'fr-je-ferais'],
            { id: 'fr.ex.lw4i0t9vjruksy' },
          ),
          ex.fillBlank(
            "Si j'___ le temps, j'irais au cinéma ce soir.",
            'Si tuviera tiempo, iría al cine esta noche.',
            'avais',
            ['ai', 'aurai', 'aurais'],
            ['fr-si-j-avais', 'fr-j-irais'],
            {
              id: 'fr.ex.usn0n55dl5igiu',
              explanation:
                "Una condición irreal lleva el imparfait después de si: si j'avais. El condicional (j'aurais) y el futuro (j'aurai) nunca van después de si, y si j'ai es una condición real.",
            },
          ),
          ex.fillBlank(
            "Si je pouvais, j'___ au Canada.",
            'Si pudiera, iría a Canadá.',
            'irais',
            ['irai', 'allais', 'ai'],
            ['fr-j-irais', 'fr-si-je-pouvais'],
            {
              id: 'fr.ex.1wvo90624pezm9',
              explanation:
                "Con si + imparfait (si je pouvais), la otra mitad va en conditionnel: j'irais. J'irai (futuro) va con si + presente, j'allais es imparfait y j'ai no tiene sentido aquí.",
            },
          ),
          ex.listenChoice(
            "Si j'avais de l'argent, j'irais à Montréal.",
            ["Si j'ai de l'argent, j'irai à Montréal.", "Si j'avais de l'argent, j'irais à Paris."],
            ['fr-si-j-avais', 'fr-j-irais'],
            {
              id: 'fr.ex.lhhg60m5ozds5e',
              explanation:
                "Fíjate en el verbo después de si: avais (dos sílabas) frente a ai (una). J'irais y j'irai sólo se distinguen en el habla cuidada; el si + imparfait te confirma que es j'irais. Y el final: Montréal, no Paris.",
            },
          ),
          ex.fillBlank(
            "Qu'est-ce que tu ___ si tu avais un mois de vacances?",
            '¿Qué harías si tuvieras un mes de vacaciones?',
            'ferais',
            ['fais', 'feras'],
            ['fr-je-ferais', 'fr-si-j-avais'],
            {
              id: 'fr.ex.9b67di4kro0inj',
              explanation:
                'Con tu, el conditionnel también termina en -ais: tu ferais (harías). Tu fais es presente y tu feras, futuro: no van con si + imparfait.',
            },
          ),
          question(
            'fr.ex.8g4hsfqmu0s33j',
            PRIX,
            '¿Qué haría Sarah con un millón de euros?',
            'Iría a Canadá con toda su familia.',
            ['Compraría una casa en el campo.', 'Dejaría su trabajo.', 'Dormiría todo el día.'],
            ['fr-si-j-avais', 'fr-j-irais'],
            "Sarah dice «Si j'avais un million d'euros, j'irais au Canada avec toute ma famille».",
          ),
          question(
            'fr.ex.3bkqw02tnnk40a',
            PRIX,
            '¿Qué cambiaría Sarah en su trabajo?',
            'Trabajaría menos.',
            ['Lo dejaría.', 'Trabajaría desde su casa.', 'Pediría más dinero.'],
            ['fr-si-je-pouvais'],
            "No quiere dejarlo («Non, j'aime mon travail»), pero dice «si je pouvais, je travaillerais moins».",
          ),
          ex.orderWords(
            "J'irais avec toi si j'avais le temps.",
            'Iría contigo si tuviera tiempo.',
            ['fr-j-irais', 'fr-si-j-avais'],
            { id: 'fr.ex.i4yx9zzxjopb2s' },
          ),
          ex.translateWrite(
            'Si tuviera tiempo, iría al cine.',
            "Si j'avais le temps, j'irais au cinéma.",
            ['fr-si-j-avais', 'fr-j-irais'],
            {
              id: 'fr.ex.xw7uvklwlrfdmn',
              acceptedAnswers: [
                "Si j'avais le temps j'irais au cinéma.",
                "J'irais au cinéma si j'avais le temps.",
                "Si j'avais du temps, j'irais au cinéma.",
                "J'irais au cinéma si j'avais du temps.",
              ],
            },
          ),
          ex.shortAnswer(
            'Si tu pouvais partir demain, où est-ce que tu irais?',
            "Si pudieras irte mañana, ¿adónde irías? (Di adónde irías, por ejemplo a Canadá, con «j'irais».)",
            "J'irais au Canada.",
            [
              "J'irais au Canada",
              "Si je pouvais, j'irais au Canada.",
              "Moi, j'irais au Canada.",
              "J'irais à Montréal.",
              "J'irais à Paris.",
              "J'irais à Marseille.",
              "J'irais en Bretagne.",
              "J'irais en France.",
              "J'irais en Italie.",
              "J'irais en Espagne.",
              "J'irais à la mer.",
              "J'irais à la montagne.",
              "J'irais à la plage.",
            ],
            ['fr-j-irais', 'fr-si-je-pouvais'],
            { id: 'fr.ex.vim477su9rvh21' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: "Si j'étais toi…",
        objective:
          "Puedes aconsejar con si j'étais toi y hablar de la amistad, la confianza y el respeto.",
        intro: {
          explanation:
            "Si j'étais toi (si yo fuera tú) + conditionnel es una forma suave y muy común de aconsejar: si j'étais toi, je parlerais avec lui. Ya conoces otra de U7: à ta place, je… (en tu lugar). Étais es el imparfait de être, igual que en j'étais petit (A2); el conditionnel de être es je serais. Confiar se dice faire confiance à: on peut faire confiance à ses voisins; con pronombre, delante del infinitivo: tu peux me faire confiance (puedes confiar en mí). En español se confía en alguien; en francés se «hace confianza a» alguien. L'amitié (la amistad) es femenino, como casi todos los sustantivos en -té, y le respect (el respeto), masculino; la c y la t finales de respect no se pronuncian. Para discrepar con cortesía: avec tout mon respect, je ne suis pas d'accord.",
          examples: [
            {
              target: "Si j'étais toi, je parlerais avec Lucas.",
              base: 'Si yo fuera tú, hablaría con Lucas.',
            },
            { target: 'Tu peux me faire confiance.', base: 'Puedes confiar en mí.' },
          ],
        },
        takeaways: [
          "Aconsejas con si j'étais toi + conditionnel.",
          "Hablas de l'amitié, le respect y faire confiance à quelqu'un.",
        ],
        exercises: [
          ex.translationChoice(
            "l'amitié",
            'la amistad',
            ['el respeto', 'el amor', 'la confianza'],
            ['fr-l-amitie'],
            { id: 'fr.ex.thdcxz3z8pell1' },
          ),
          ex.fillBlank(
            "Si j'___ toi, je parlerais avec Lucas.",
            'Si yo fuera tú, hablaría con Lucas.',
            'étais',
            ['ai', 'aurais'],
            ['fr-si-j-etais'],
            {
              id: 'fr.ex.9otqhgc3nx0ouv',
              explanation:
                "Si j'étais toi es la forma fija de «si yo fuera tú»: después de si va el imparfait de être (étais). «Si j'ai toi» no tiene sentido y el condicional (j'aurais) nunca va después de si.",
            },
          ),
          ex.fillBlank(
            'Tu peux me faire ___.',
            'Puedes confiar en mí.',
            'confiance',
            ['avis', 'débat'],
            ['fr-faire-confiance'],
            {
              id: 'fr.ex.jhmblarhvhqe9c',
              explanation:
                "Confiar es faire confiance (à quelqu'un); el pronombre va delante del infinitivo: me faire confiance. «Faire avis» y «faire débat» no significan nada aquí.",
            },
          ),
          ex.listenChoice(
            "Avec tout mon respect, je ne suis pas d'accord.",
            [
              "Avec tout mon respect, je suis d'accord.",
              'Avec tout mon respect, je ne suis pas content.',
            ],
            ['fr-le-respect'],
            {
              id: 'fr.ex.oo9hpdlh5itp7h',
              explanation:
                "Escucha la negación (je ne suis pas) y el final: d'accord, no content. En respect no se pronuncian la c ni la t finales.",
            },
          ),
          ex.matchPairs(
            [
              ["l'amitié", 'la amistad'],
              ['le respect', 'el respeto'],
              ['faire confiance', 'confiar'],
              ["si j'étais", 'si fuera'],
            ],
            ['fr-l-amitie', 'fr-le-respect', 'fr-faire-confiance', 'fr-si-j-etais'],
            { id: 'fr.ex.e0z1pazzytmm8h' },
          ),
          question(
            'fr.ex.c0dqfwp8yq6vso',
            LETTRE,
            '¿Qué problema tiene Théo con Lucas?',
            'Lucas siempre cancela sus citas a último momento.',
            [
              'Lucas le debe dinero.',
              'Lucas nunca contesta sus mensajes.',
              'Lucas se mudó a otra ciudad.',
            ],
            ['fr-l-amitie'],
            'Théo escribe «Mon meilleur ami, Lucas, annule toujours nos rendez-vous au dernier moment».',
          ),
          question(
            'fr.ex.c5wyzg4rbabent',
            LETTRE,
            '¿Por qué Théo todavía no habló con Lucas?',
            'No quiere pelearse con él.',
            [
              'Tiene demasiado trabajo.',
              'Su hermana le dijo que no lo haga.',
              'Lucas está enojado con él.',
            ],
            ['fr-faire-confiance'],
            'Théo escribe «Ma sœur pense que je devrais lui parler, mais je ne veux pas me disputer avec lui»: se disputer es pelearse.',
          ),
          question(
            'fr.ex.jj8n2nsbut4v7f',
            REPONSE,
            '¿Qué haría Claire en el lugar de Théo?',
            'Hablaría con Lucas y le diría que está triste.',
            [
              'Dejaría de ver a Lucas.',
              'Esperaría sin decir nada.',
              'Le pediría ayuda a la hermana de Théo.',
            ],
            ['fr-si-j-etais'],
            "Claire escribe «Si j'étais toi, je parlerais à Lucas et je lui dirais que tu es triste»: dirais es el conditionnel de dire.",
          ),
          ex.translateWrite(
            'Si yo fuera tú, no iría.',
            "Si j'étais toi, je n'irais pas.",
            ['fr-si-j-etais', 'fr-j-irais'],
            {
              id: 'fr.ex.6swzajwjw9vkbw',
              acceptedAnswers: [
                "Si j'étais toi je n'irais pas.",
                "À ta place, je n'irais pas.",
                "À ta place je n'irais pas.",
                "Moi, à ta place, je n'irais pas.",
                "Si j'étais vous, je n'irais pas.",
                "Si j'étais toi, je n'y irais pas.",
                "À ta place, je n'y irais pas.",
              ],
            },
          ),
          ex.shortAnswer(
            'Je peux te faire confiance?',
            '¿Puedo confiar en ti? (Responde que sí, con «tu peux me faire confiance».)',
            'Oui, tu peux me faire confiance.',
            [
              'Oui, tu peux me faire confiance',
              'Tu peux me faire confiance.',
              'Bien sûr, tu peux me faire confiance.',
              'Oui, bien sûr, tu peux me faire confiance.',
            ],
            ['fr-faire-confiance'],
            { id: 'fr.ex.h9uimd68oe34zd' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: "Qu'est-ce que tu ferais?",
        objective:
          'Puedes defender una opinión con argumentos, reaccionar con cortesía a la de otros e imaginar alternativas.',
        intro: {
          explanation:
            "Ahora junta todo: presenta el tema, da argumentos con d'un côté… de l'autre côté…, compara con en revanche, toma posición (je suis d'accord, je suis contre) e imagina alternativas con si + imparfait. En una discusión, reconoce lo que dice el otro antes de discrepar: tu as raison, mais… o, más formal, avec tout mon respect… La mitad con si también puede ir al final, sin coma: j'irais si je pouvais. En la hipótesis, la voz sube al final de la parte con si y baja al final de la frase: si j'avais le temps (↗), j'irais (↘).",
          examples: [
            {
              target: "Tu as raison, mais si j'étais le patron, je ne ferais pas ça.",
              base: 'Tienes razón, pero si yo fuera el jefe, no haría eso.',
            },
            {
              target:
                "D'un côté, j'adore la ville; de l'autre côté, si je pouvais, j'habiterais à la campagne.",
              base: 'Por un lado, me encanta la ciudad; por otro lado, si pudiera, viviría en el campo.',
            },
          ],
        },
        takeaways: [
          'Defiendes una opinión con argumentos y conectores.',
          'Discrepas con cortesía e imaginas qué harías en otra situación.',
        ],
        exercises: [
          question(
            'fr.ex.8tudpvc7svgkqq',
            FORUM,
            '¿Por qué prefiere Inès la ciudad?',
            'Porque hay trabajo, cines y museos.',
            [
              'Porque es tranquila.',
              'Porque se puede confiar en los vecinos.',
              'Porque es más barata.',
            ],
            ['fr-je-trouve-que', 'fr-en-revanche'],
            "Inès escribe «Je trouve que la ville a plus d'avantages: il y a du travail, des cinémas et des musées».",
          ),
          question(
            'fr.ex.ug4xd3t53xsrtk',
            FORUM,
            '¿Qué le gusta a Hugo de su pueblo?',
            'Que se puede confiar en los vecinos.',
            ['Que hay mucho trabajo.', 'Que hay muchos cines.', 'Que está cerca del mar.'],
            ['fr-faire-confiance', 'fr-etre-contre'],
            'Hugo está en contra de la vida en la ciudad por el ruido y el estrés, y escribe «Dans mon village, on peut faire confiance à ses voisins».',
          ),
          question(
            'fr.ex.y4bhsmxlhci9zd',
            FORUM,
            '¿Qué necesitaría Camille para irse al campo?',
            'Un trabajo que pudiera hacer desde su casa.',
            ['Más perros.', 'Una casa más grande en la ciudad.', 'El permiso de su familia.'],
            ['fr-si-j-avais', 'fr-si-je-pouvais'],
            "Camille escribe «Si j'avais un travail à la maison, je partirais demain».",
          ),
          question(
            'fr.ex.9qjpwnqhwm9exm',
            REPONSE,
            'Según Claire, ¿qué es una amistad sin respeto?',
            'No es una verdadera amistad.',
            ['La mejor amistad.', 'Una amistad normal.', 'Un problema fácil de resolver.'],
            ['fr-le-respect', 'fr-l-amitie'],
            "Claire escribe «À mon avis, une amitié sans respect n'est pas une vraie amitié».",
          ),
          question(
            'fr.ex.at0otnase8v67n',
            PRIX,
            '¿Qué haría Malik con un millón de euros?',
            'Nada: dormiría todo el día.',
            ['Viajaría a Canadá.', 'Viviría en el campo.', 'Trabajaría menos.'],
            ['fr-je-ferais'],
            'Malik dice «Moi, je ne ferais rien. Je dormirais toute la journée!».',
          ),
          question(
            'fr.ex.qbpax900tbyvky',
            DEBAT,
            '¿Qué propone Hugo al final del debate?',
            'Trabajar dos días en casa y tres en la oficina.',
            [
              'Trabajar en casa todos los días.',
              'Trabajar sólo en la oficina.',
              'Trabajar los sábados.',
            ],
            ['fr-convaincre', 'fr-donner-son-avis', 'fr-le-debat'],
            "Cuando la profesora pregunta «Inès t'a convaincu?», Hugo dice «Un peu. À mon avis, le mieux, c'est deux jours à la maison et trois jours au bureau».",
          ),
          ex.fillBlank(
            "Tu m'as ___: maintenant, je suis d'accord avec toi.",
            'Me convenciste: ahora estoy de acuerdo contigo.',
            'convaincu',
            ['convaincre', 'discuter'],
            ['fr-convaincre'],
            {
              id: 'fr.ex.kmpw888c43f9o9',
              explanation:
                "Después de tu m'as va el participio: convaincu (passé composé de convaincre). Convaincre y discuter son infinitivos.",
            },
          ),
          ex.listenChoice(
            'Tu as raison, mais je suis contre.',
            ["Tu n'as pas raison, je suis contre.", "Tu as raison, et je suis d'accord."],
            ['fr-etre-contre'],
            {
              id: 'fr.ex.zf8n294wwrrwqk',
              explanation:
                "Escucha el principio (tu as raison, sin negación) y el final: je suis contre, no je suis d'accord.",
            },
          ),
          ex.translateWrite(
            'Si pudiera, viviría en el campo.',
            "Si je pouvais, j'habiterais à la campagne.",
            ['fr-si-je-pouvais'],
            {
              id: 'fr.ex.izd3eforbgbgoa',
              acceptedAnswers: [
                "Si je pouvais j'habiterais à la campagne.",
                "J'habiterais à la campagne si je pouvais.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu ferais si tu avais un mois de vacances?",
            "¿Qué harías si tuvieras un mes de vacaciones? (Di qué harías, por ejemplo ir a Bretaña, con «j'irais» o «je ferais».)",
            "J'irais en Bretagne.",
            [
              "J'irais en Bretagne",
              "Si j'avais un mois de vacances, j'irais en Bretagne.",
              "Moi, j'irais en Bretagne.",
              "J'irais à la plage.",
              "J'irais à la mer.",
              "J'irais à la montagne.",
              "J'irais au Canada.",
              "J'irais à Paris.",
              "J'irais en Italie.",
              'Je ferais un voyage.',
              'Je ferais un voyage en Bretagne.',
              'Je ferais du sport.',
              "J'irais à la plage avec ma famille.",
            ],
            ['fr-j-irais', 'fr-je-ferais', 'fr-si-j-avais'],
            { id: 'fr.ex.jm58qsqgazq04v' },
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

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U11_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.opinion',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u11-l05',
    title: 'Tu opinión',
    instructions:
      "Da tu opinión sobre un tema (el teletrabajo, vivir en la ciudad o en el campo, los celulares en la mesa…). Da un argumento de cada lado con d'un côté / de l'autre côté, toma posición y di qué harías si las cosas fueran distintas (si j'avais…, si je pouvais…).",
    prompts: ['Le télétravail: tu es pour ou contre?', "Qu'est-ce que tu ferais si tu pouvais?"],
    requirements: [
      {
        id: 'one-hand',
        label: "Das un primer argumento con d'un côté",
        kind: 'pattern',
        patterns: [["d'un", 'côté']],
      },
      {
        id: 'other-hand',
        label: "Das un segundo argumento con de l'autre côté o en revanche",
        kind: 'pattern',
        patterns: [
          ['de', "l'autre", 'côté'],
          ["d'un", 'autre', 'côté'],
          ['en', 'revanche'],
        ],
      },
      {
        id: 'hypothesis',
        label:
          "Imaginas una situación irreal con si + imparfait (si j'avais, si je pouvais, si j'étais…)",
        kind: 'pattern',
        patterns: [
          ['si', "j'avais|j'étais|j'habitais"],
          ['si', 'je|tu|on', 'pouvais|pouvait|avais|avait|étais|était|habitais|travaillais'],
          ["s'il|s'ils", 'avait|était|pouvait|avaient|étaient'],
        ],
      },
      {
        id: 'conditional',
        label:
          "Dices qué harías con el conditionnel (j'irais, je ferais, je serais, je travaillerais…)",
        kind: 'pattern',
        patterns: [
          ["j'irais|j'aurais|j'habiterais|j'achèterais|j'aimerais|j'arrêterais"],
          [
            'je|tu|on|il|elle',
            'ferais|serais|pourrais|devrais|voudrais|parlerais|dirais|travaillerais|dormirais|partirais|irais|ferait|serait|pourrait|irait|travaillerait',
          ],
          ['je|tu|on|il|elle', "n'irais|n'aurais|n'irait|n'habiterais"],
          ['ne', 'ferais|serais|pourrais|travaillerais|partirais|ferait|serait'],
        ],
      },
      ...common(5),
    ],
    model:
      "À mon avis, le télétravail est une bonne solution. D'un côté, on ne prend pas le bus et on a plus de temps pour sa famille. De l'autre côté, on ne parle pas avec ses collègues et on est seul à la maison. Ma sœur, en revanche, préfère le bureau. Je ne suis pas contre le bureau, mais si je pouvais, je travaillerais trois jours à la maison. Si j'avais plus de temps, je ferais du sport tous les matins.",
    checklist: [
      "Abro el primer argumento con d'un côté y el segundo con de l'autre côté.",
      "Después de si uso el imparfait (si j'avais, si je pouvais), nunca el condicional.",
      "Digo qué haría con el conditionnel: j'irais, je ferais, je travaillerais.",
    ],
  },
];
