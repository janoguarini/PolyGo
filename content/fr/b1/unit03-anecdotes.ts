import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U3 «Anecdotes» (docs/FR_B1.md §3): contar una anécdota en orden. El plus-que-parfait
 * (imparfait de avoir / être + participio: j'avais oublié, il était déjà parti) dice lo que ya había
 * pasado antes de otro momento del pasado; el imparfait describe la escena (j'étais fatiguée, il y
 * avait beaucoup de gens) y el passé composé cuenta los hechos (je me suis endormie, j'ai appelé).
 * Conectores de relato: à ce moment-là, dès que, finalement (al final) frente a enfin (por fin), y
 * soudain / alors (repaso del A2). Verbos del relato: se rendre compte (je me suis rendu compte que…,
 * rendu invariable), se tromper de (je me suis trompé de train), rire (on a ri). Il m'est arrivé…
 * (me pasó), impersonal. Reacciones: Quelle frayeur!, Quelle surprise!, Quelle honte!, Ce n'est pas
 * vrai!
 * Diferencia con el español: avoir honte (tener vergüenza, nunca «être honte»); el participio con être
 * concuerda (elle était partie) y, con avoir, concuerda con el complemento que va delante (la fenêtre…
 * je l'avais laissée ouverte).
 * Cultura: el metro de París (dormirse hasta la última estación), faire la bise para saludar, una boda
 * en Bretaña y las alianzas olvidadas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const METRO = dialogue(
  'fr.stim.b1-u3-metro',
  'Manon llega tarde a una cita con su amigo Julien en París y le cuenta qué le pasó en el metro.',
  [
    ['Julien', "Enfin, Manon! Qu'est-ce qui s'est passé?"],
    [
      'Manon',
      "Je te raconte. Ce matin, il y avait beaucoup de gens dans le métro et j'étais très fatiguée.",
    ],
    ['Julien', 'Et alors?'],
    [
      'Manon',
      "Dès que je me suis assise, je me suis endormie. Quand je me suis réveillée, j'étais à la dernière station de la ligne!",
    ],
    ['Julien', "Quelle frayeur! Et qu'est-ce que tu as fait?"],
    [
      'Manon',
      "J'ai pris un autre métro pour rentrer. À ce moment-là, je me suis rendu compte que j'avais oublié mon portable sur le siège.",
    ],
    ['Julien', "Non! Et tu l'as perdu?"],
    [
      'Manon',
      "Non. Finalement, une dame l'a trouvé et elle me l'a rendu à la station. Quelle surprise!",
    ],
  ],
  FR_B1_RATE,
);

const FRAYEUR = dialogue(
  'fr.stim.b1-u3-frayeur',
  'Dos compañeros de trabajo en Lille, Sandrine y Mehdi, conversan durante la pausa del café.',
  [
    ['Sandrine', "Mehdi, je te raconte ce qui m'est arrivé hier soir?"],
    ['Mehdi', 'Oui, raconte!'],
    [
      'Sandrine',
      "J'étais à la maison sans mon mari: il était parti au cinéma avec des amis. Je regardais un film dans le salon.",
    ],
    ['Mehdi', "Et qu'est-ce qui s'est passé?"],
    ['Sandrine', "Soudain, j'ai entendu un bruit très fort dans la cuisine. J'ai eu très peur."],
    ['Mehdi', 'Quelle frayeur! Et alors?'],
    [
      'Sandrine',
      "D'abord, j'ai appelé mon mari. Ensuite, je suis allée dans la cuisine et je me suis rendu compte que c'était le chat du voisin.",
    ],
    ['Mehdi', 'Le chat? Et comment il est entré?'],
    ['Sandrine', "Par la fenêtre. Je l'avais laissée ouverte!"],
  ],
  FR_B1_RATE,
);

const MESSAGE = reading(
  'fr.stim.b1-u3-message',
  'message',
  'Pauline le escribe a su amiga Lucie al día siguiente de un momento incómodo.',
  [
    "Salut, Lucie! Tu ne vas pas croire ce qui m'est arrivé hier.",
    "J'étais dans un café à Bordeaux et j'ai vu un grand garçon avec une chemise bleue.",
    "J'ai pensé que c'était mon voisin Antoine, alors je lui ai fait la bise et je lui ai dit: «Salut! Qu'est-ce que tu fais ici?»",
    "Le garçon m'a regardée, très sérieux: ce n'était pas Antoine!",
    "À ce moment-là, je me suis rendu compte que je m'étais trompée et j'étais très gênée.",
    'Heureusement, il était très sympa et finalement, on a ri ensemble.',
    'Quelle histoire! Je te raconte tout samedi. Bises, Pauline',
  ],
  { title: "Tu ne vas pas croire ce qui m'est arrivé", from: 'Pauline', to: 'Lucie' },
);

const MARIAGE = reading(
  'fr.stim.b1-u3-mariage',
  'post',
  'Gaëlle cuenta una historia de familia en las redes sociales.',
  [
    "Samedi dernier, c'était le mariage de ma sœur en Bretagne.",
    'Il faisait beau et tout était parfait.',
    "Quand nous sommes arrivés à l'église, mon frère s'est rendu compte qu'il avait oublié les alliances à l'hôtel.",
    'À ce moment-là, ma sœur a presque pleuré et personne ne savait quoi faire.',
    'Mon frère a pris un taxi et il est enfin revenu avec les alliances une heure après.',
    "Finalement, le mariage a commencé en retard, mais c'était une fête inoubliable.",
    "Maintenant, à chaque fête de famille, on raconte l'histoire des alliances et on rit beaucoup.",
  ],
  { title: 'Le mariage de ma sœur', from: 'Gaëlle' },
);

export const FR_B1_U03: FrUnitDef = {
  names: [
    'Manon',
    'Julien',
    'Sandrine',
    'Mehdi',
    'Pauline',
    'Lucie',
    'Antoine',
    'Gaëlle',
    'Bordeaux',
  ],
  support: [
    // Formas nuevas de los verbos del relato (raconter, rire, se rendre compte, se tromper…).
    'raconte',
    'rit',
    'ri',
    'rendu',
    'trompé',
    'croire',
    'pensé',
    'assis',
    'endormi',
    'réveillé',
    'trouvé',
    'entendu',
    'entré',
    'laissé',
    'pleuré',
    'savait',
    'avaient',
    'revenu',
    // Léxico de los relatos.
    'autre',
    'station',
    'siège',
    'dame',
    'bruit',
    'fort',
    'bise',
    'mariage',
    'alliance',
    'presque',
    'quoi',
    'taxi',
    'vrai',
  ],
  unit: {
    position: 3,
    title: 'Anécdotas',
    titleEn: 'Anecdotes',
    description:
      "Contar una anécdota en orden: la escena con el imparfait, los hechos con el passé composé, lo que ya había pasado con el plus-que-parfait (j'avais oublié, il était parti), conectores como à ce moment-là, dès que y finalement, y reacciones a la historia de otra persona.",
    emoji: '😅',
    objective:
      "Puedes contar una anécdota breve en orden, decir qué ya había pasado antes de otra cosa y reaccionar a la historia de otra persona (Quelle frayeur!, Ce n'est pas vrai!).",
    grammar: {
      title: 'El plus-que-parfait · contar una historia · conectores del relato',
      explanation:
        "El plus-que-parfait dice lo que ya había pasado antes de otro momento del pasado. Se forma con el imparfait de avoir o de être + participio: j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient + oublié; j'étais, il était… + parti. El auxiliar es el mismo que en el passé composé: j'ai oublié → j'avais oublié; il est parti → il était parti (con être, el participio concuerda: elle était partie). Déjà suele ir entre el auxiliar y el participio: quand je suis arrivé, le train était déjà parti (se fue antes de que yo llegara). En un relato, el imparfait pinta la escena (j'étais fatiguée, il y avait beaucoup de gens), el passé composé hace avanzar la historia (je me suis endormie, j'ai appelé) y el plus-que-parfait vuelve atrás. Para ordenar: d'abord, ensuite, soudain (de repente), alors (entonces), à ce moment-là (en ese momento), dès que (en cuanto) + passé composé, enfin (por fin, con alivio) y finalement (al final, cómo terminó). Los verbos pronominales usan être: je me suis rendu compte que (me di cuenta de que; rendu no cambia), je me suis trompé(e) de… (me equivoqué de…). Rire (reírse) no es pronominal: on rit, on a ri.",
      examples: [
        {
          target: 'Quand je suis arrivé à la gare, le train était déjà parti.',
          base: 'Cuando llegué a la estación, el tren ya se había ido.',
        },
        {
          target:
            "J'étais dans le métro et, soudain, je me suis rendu compte que j'avais oublié mon portable.",
          base: 'Estaba en el metro y, de repente, me di cuenta de que había olvidado el celular.',
        },
        { target: 'Finalement, on a beaucoup ri.', base: 'Al final, nos reímos mucho.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U3), francés estándar de Francia con apoyo en español neutro (tú). Sin revisión nativa. Revisar: «je me suis rendu compte» con rendu invariable también en boca de una mujer (Manon, Sandrine, Pauline), aunque en lo oral se oye a menudo «rendue»; «je l'avais laissée ouverte» (concordancia con el complemento antepuesto) y «m'a regardée»; «la frayeur» como palabra objetivo: es correcta pero algo escrita, en lo oral es más común «Quelle peur!» o «J'ai eu une de ces peurs!» (se mantiene por el plan); «Quelle frayeur!» como reacción a dormirse en el metro (¿mejor «Oh non!»?); «il m'est arrivé» impersonal y «ce qui m'est arrivé»; «finalement» (al final) frente a «enfin» (por fin): en los huecos se eligieron frases con un solo conector posible, pero «enfin» también puede significar «bueno» o «en fin» en lo oral; «dès que» + passé composé en el relato, sin presentar todavía dès que + futuro (U4); «se tromper de train / de bus» sin artículo; «faire la bise» a un desconocido por error (normal entre conocidos en Francia); «gêné» (incómodo) frente a «avoir honte» (tener vergüenza) y la traducción «avergonzado» aceptada para gêné; «les alliances» (también «les bagues»); «la dernière station de la ligne» (también «le terminus»); «Ce n'est pas vrai!» frente al oral «C'est pas vrai!»; la pregunta «Et comment il est entré?» sin inversión (registro oral). Coordinación: el texto usa «ouverte» (de j'ai ouvert, U1), «une fois» (U1) e «inoubliable» (U1); hasta que se escriba la U1 el validador puede marcarlas. Si U1–U2 enseñan alguna forma del apoyo (pensé, trouvé, autre…), se saca del apoyo.",
    },
    words: [
      w(
        'fr-l-anecdote',
        "l'anecdote",
        'la anécdota',
        'Mon grand-père raconte toujours des anecdotes sur son village.',
        'Mi abuelo siempre cuenta anécdotas de su pueblo.',
        ['b1', 'stories', 'f'],
        { emoji: '💬' },
      ),
      w(
        'fr-raconter',
        'raconter',
        'contar',
        "Tu me racontes ce qui s'est passé?",
        '¿Me cuentas qué pasó?',
        ['b1', 'stories', 'verbs'],
        { acceptedTranslations: ['relatar', 'narrar'] },
      ),
      w(
        'fr-l-histoire',
        "l'histoire",
        'la historia',
        "C'est une histoire très drôle.",
        'Es una historia muy graciosa.',
        ['b1', 'stories', 'f'],
        { acceptedTranslations: ['el cuento', 'la historia (relato)'], emoji: '📖' },
      ),
      w(
        'fr-oublier',
        'oublier',
        'olvidar',
        'Je ne veux pas oublier ce jour.',
        'No quiero olvidar este día.',
        ['b1', 'verbs'],
        { acceptedTranslations: ['olvidarse'] },
      ),
      w(
        'fr-j-avais-oublie',
        "j'avais oublié",
        'había olvidado',
        "J'avais oublié mes clés à la maison.",
        'Había olvidado las llaves en casa.',
        ['b1', 'pluperfect'],
        { acceptedTranslations: ['yo había olvidado', 'me había olvidado'] },
      ),
      w(
        'fr-il-etait-parti',
        'il était parti',
        'se había ido',
        'Quand je suis arrivée chez Paul, il était déjà parti.',
        'Cuando llegué a lo de Paul, ya se había ido.',
        ['b1', 'pluperfect'],
        {
          acceptedTranslations: ['él se había ido', 'había salido', 'se había marchado'],
          acceptedTexts: ['elle était partie'],
        },
      ),
      w(
        'fr-se-rendre-compte',
        'se rendre compte',
        'darse cuenta',
        "Je me suis rendu compte qu'il était très tard.",
        'Me di cuenta de que era muy tarde.',
        ['b1', 'verbs'],
        { acceptedTranslations: ['notar'] },
      ),
      w(
        'fr-a-ce-moment-la',
        'à ce moment-là',
        'en ese momento',
        'À ce moment-là, la police est arrivée.',
        'En ese momento, llegó la policía.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['en aquel momento', 'entonces'] },
      ),
      w(
        'fr-finalement',
        'finalement',
        'al final',
        "Finalement, tout s'est bien passé.",
        'Al final, todo salió bien.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['finalmente', 'por último'] },
      ),
      w(
        'fr-des-que',
        'dès que',
        'en cuanto',
        "Dès que je suis rentré à la maison, j'ai appelé ma mère.",
        'En cuanto volví a casa, llamé a mi mamá.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['apenas', 'tan pronto como'] },
      ),
      w(
        'fr-se-tromper',
        'se tromper',
        'equivocarse',
        'Pardon, je me suis trompé de train.',
        'Perdón, me equivoqué de tren.',
        ['b1', 'verbs'],
        { acceptedTranslations: ['confundirse'] },
      ),
      w(
        'fr-la-frayeur',
        'la frayeur',
        'el susto',
        "Quelle frayeur! J'ai pensé qu'il y avait quelqu'un dans la maison.",
        '¡Qué susto! Pensé que había alguien en la casa.',
        ['b1', 'feelings', 'f'],
        { acceptedTranslations: ['el miedo', 'el sobresalto'], emoji: '😱' },
      ),
      w(
        'fr-rire',
        'rire',
        'reírse',
        "J'adore rire avec mes amis.",
        'Me encanta reírme con mis amigos.',
        ['b1', 'verbs'],
        { acceptedTranslations: ['reír'], emoji: '😂' },
      ),
      w(
        'fr-la-surprise',
        'la surprise',
        'la sorpresa',
        'La fête était une surprise pour mon père.',
        'La fiesta fue una sorpresa para mi papá.',
        ['b1', 'feelings', 'f'],
        { emoji: '🎁' },
      ),
      w(
        'fr-il-m-est-arrive',
        "il m'est arrivé",
        'me pasó',
        "Il m'est arrivé quelque chose de drôle hier.",
        'Ayer me pasó algo gracioso.',
        ['b1', 'stories'],
        { acceptedTranslations: ['me sucedió', 'me ocurrió'] },
      ),
      w(
        'fr-avoir-honte',
        'avoir honte',
        'tener vergüenza',
        "J'avais honte parce que j'étais en retard.",
        'Tenía vergüenza porque llegaba tarde.',
        ['b1', 'feelings'],
        { acceptedTranslations: ['darle vergüenza', 'avergonzarse'], emoji: '🙈' },
      ),
      w(
        'fr-gene',
        'gêné',
        'incómodo',
        "J'étais un peu gêné: j'avais oublié son nom.",
        'Estaba un poco incómodo: había olvidado su nombre.',
        ['b1', 'feelings'],
        { acceptedTranslations: ['avergonzado', 'apenado'], acceptedTexts: ['gênée'], emoji: '😳' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '¿Qué te pasó?',
        objective:
          'Puedes preguntarle a alguien qué le pasó, empezar a contar una historia y reaccionar.',
        intro: {
          explanation:
            "Une anecdote es una historia corta y real, casi siempre graciosa o sorprendente; l'histoire es cualquier historia (y también la Historia). Raconter (contar) es regular: je raconte, tu racontes, on raconte, j'ai raconté. Para invitar a alguien a contar: Raconte! (¡cuenta!) o Tu me racontes? Para empezar: Je te raconte… (te cuento…). Arriver con un pronombre significa pasarle algo a alguien y es impersonal: Qu'est-ce qui t'est arrivé? (¿Qué te pasó?), il m'est arrivé quelque chose de drôle (me pasó algo gracioso). Recuerda los dos pasados del relato: el imparfait para la escena (il faisait nuit, il pleuvait) y el passé composé para los hechos (je suis rentré). Para reaccionar: Quelle + sustantivo: Quelle frayeur! (¡Qué susto!), Quelle surprise! (¡Qué sorpresa!), Quelle histoire!",
          examples: [
            {
              target:
                "Qu'est-ce qui t'est arrivé? — Je te raconte: il m'est arrivé quelque chose de drôle.",
              base: '¿Qué te pasó? — Te cuento: me pasó algo gracioso.',
            },
            {
              target: "Quelle frayeur! Et qu'est-ce que tu as fait?",
              base: '¡Qué susto! ¿Y qué hiciste?',
            },
          ],
        },
        takeaways: [
          "Preguntas Qu'est-ce qui t'est arrivé? y empiezas una historia con je te raconte… o il m'est arrivé…",
          'Reaccionas a una historia con Quelle frayeur!, Quelle surprise! o Quelle histoire!',
        ],
        exercises: [
          ex.translationChoice(
            "l'anecdote",
            'la anécdota',
            ['el chiste', 'la noticia', 'el consejo'],
            ['fr-l-anecdote'],
            { id: 'fr.ex.otjjwxp9hu2hq7' },
          ),
          ex.translationChoice(
            "il m'est arrivé",
            'me pasó',
            ['llegué', 'me fui', 'me dolió'],
            ['fr-il-m-est-arrive'],
            {
              id: 'fr.ex.ca5pw0y8ehhczx',
              explanation:
                "Arriver à quelqu'un es pasarle algo a alguien: il m'est arrivé = me pasó. Llegué es je suis arrivé.",
            },
          ),
          ex.matchPairs(
            [
              ['raconter', 'contar'],
              ["l'histoire", 'la historia'],
              ['la frayeur', 'el susto'],
              ['la surprise', 'la sorpresa'],
            ],
            ['fr-raconter', 'fr-l-histoire', 'fr-la-frayeur', 'fr-la-surprise'],
            { id: 'fr.ex.kcue26yajzr9fe' },
          ),
          ex.fillBlank(
            "Tu me ___ ce qui s'est passé hier?",
            '¿Me cuentas qué pasó ayer?',
            'racontes',
            ['raconter', 'raconte'],
            ['fr-raconter'],
            {
              id: 'fr.ex.7hd9q21ffi4ch2',
              explanation:
                'Con tu, el presente de los verbos en -er termina en -es: tu racontes. Se pronuncia igual que raconte, pero se escribe con s.',
            },
          ),
          ex.listenChoice(
            'Quelle frayeur!',
            ['Quelle surprise!', 'Quelle histoire!'],
            ['fr-la-frayeur'],
            { id: 'fr.ex.9gnleeatk4r7zy' },
          ),
          ex.fillBlank(
            "Hier, il m'est ___ quelque chose de très drôle au travail.",
            'Ayer me pasó algo muy gracioso en el trabajo.',
            'arrivé',
            ['arriver', 'arrivés'],
            ['fr-il-m-est-arrive'],
            {
              id: 'fr.ex.l2tscys6j1lfym',
              explanation:
                "Hier marca un hecho terminado: passé composé con être, il m'est arrivé. El sujeto il es impersonal (como «me pasó algo»), así que el participio va en singular.",
            },
          ),
          ex.fillBlank(
            'Il ___ nuit et il pleuvait quand je suis rentré chez moi.',
            'Era de noche y llovía cuando volví a casa.',
            'faisait',
            ['faire', 'fera', 'ferai'],
            ['fr-l-histoire'],
            {
              id: 'fr.ex.54oongu5oyhza4',
              explanation:
                'La hora y el clima son la escena de la historia: van en imparfait (il faisait nuit, il pleuvait). El hecho que pasa después va en passé composé: je suis rentré.',
            },
          ),
          ex.orderWords(
            'Mon grand-père raconte toujours des histoires drôles.',
            'Mi abuelo siempre cuenta historias graciosas.',
            ['fr-raconter', 'fr-l-histoire'],
            { id: 'fr.ex.1kp0k5ozwfrhmf' },
          ),
          ex.translateWrite(
            'Era una historia muy graciosa.',
            "C'était une histoire très drôle.",
            ['fr-l-histoire'],
            {
              id: 'fr.ex.jai87l91q10utk',
              acceptedAnswers: [
                "C'était une histoire très drôle!",
                "C'était une anecdote très drôle.",
                "C'est une histoire très drôle.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce qui t'est arrivé? Tu es très content!",
            "¿Qué te pasó? ¡Estás muy contento! (Responde que te pasó algo muy gracioso: usa «il m'est arrivé».)",
            "Il m'est arrivé quelque chose de très drôle.",
            [
              "Il m'est arrivé quelque chose de drôle.",
              "Je te raconte: il m'est arrivé quelque chose de très drôle.",
              "Aujourd'hui, il m'est arrivé quelque chose de très drôle.",
              "Il m'est arrivé quelque chose de très drôle aujourd'hui.",
              "Il m'est arrivé quelque chose de très drôle au travail.",
            ],
            ['fr-il-m-est-arrive'],
            { id: 'fr.ex.pjdh2t26qeicr0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: "J'avais oublié",
        objective: 'Puedes decir qué ya había pasado antes de otro momento del pasado.',
        intro: {
          explanation:
            "Para volver a algo que pasó antes de otro momento del pasado se usa el plus-que-parfait: el imparfait de avoir o de être + participio. Con avoir: j'avais oublié, il avait oublié; con être (los verbos de movimiento como partir, arriver, rentrer): j'étais parti, il était parti, elle était partie. Déjà va entre el auxiliar y el participio: le train était déjà parti. Ojo: el español dice «se había ido», pero partir no es pronominal en francés: il était parti, sin se. Se rendre compte que es darse cuenta de que; en pasado, je me suis rendu compte que… (con être, como todos los pronominales), y rendu no cambia aunque hable una mujer.",
          examples: [
            {
              target: 'Quand je suis arrivé à la gare, le train était déjà parti.',
              base: 'Cuando llegué a la estación, el tren ya se había ido.',
            },
            {
              target: "Je me suis rendu compte que j'avais oublié mes clés.",
              base: 'Me di cuenta de que había olvidado las llaves.',
            },
          ],
        },
        takeaways: [
          "Dices qué ya había pasado con el plus-que-parfait (j'avais oublié, il était parti).",
          'Dices de qué te diste cuenta con je me suis rendu compte que…',
        ],
        exercises: [
          ex.translationChoice(
            'il était parti',
            'se había ido',
            ['se fue', 'se va a ir', 'se iba'],
            ['fr-il-etait-parti'],
            { id: 'fr.ex.xkumz8anpptjmf' },
          ),
          ex.matchPairs(
            [
              ['oublier', 'olvidar'],
              ["j'avais oublié", 'había olvidado'],
              ['il était parti', 'se había ido'],
              ['se rendre compte', 'darse cuenta'],
            ],
            ['fr-oublier', 'fr-j-avais-oublie', 'fr-il-etait-parti', 'fr-se-rendre-compte'],
            { id: 'fr.ex.pdn6dprw46q2t7' },
          ),
          ex.fillBlank(
            'Quand je suis arrivé, le train ___ déjà parti.',
            'Cuando llegué, el tren ya se había ido.',
            'était',
            ['avait', 'a', 'sera'],
            ['fr-il-etait-parti'],
            {
              id: 'fr.ex.it6cqf99ol95og',
              explanation:
                'Partir forma los tiempos compuestos con être: il est parti → il était parti (plus-que-parfait, porque se fue antes de que yo llegara). «Avait parti» y «a parti» no existen; sera es futuro.',
            },
          ),
          ex.fillBlank(
            "Je me suis ___ compte que j'étais en retard.",
            'Me di cuenta de que llegaba tarde.',
            'rendu',
            ['fait', 'pris', 'dit'],
            ['fr-se-rendre-compte'],
            {
              id: 'fr.ex.j70hiwdbi7esxv',
              explanation:
                'Darse cuenta es se rendre compte: je me suis rendu compte. Rendu es el participio de rendre y no cambia, porque compte es el complemento.',
            },
          ),
          ex.listenChoice(
            "J'avais oublié mes clés.",
            ["J'ai oublié mes clés.", "J'avais oublié ma clé.", 'Il avait oublié mes clés.'],
            ['fr-j-avais-oublie'],
            {
              id: 'fr.ex.gt2r58juor8kkr',
              explanation:
                "Escucha el auxiliar: j'avais (plus-que-parfait) tiene una sílaba más que j'ai (passé composé). Mes clés (plural) suena «me», y ma clé, «ma».",
            },
          ),
          ex.orderWords(
            "Je me suis rendu compte que j'avais oublié mes clés.",
            'Me di cuenta de que había olvidado las llaves.',
            ['fr-se-rendre-compte', 'fr-j-avais-oublie'],
            { id: 'fr.ex.owshezqvujdk4f' },
          ),
          question(
            'fr.ex.ygp45ja4genadr',
            FRAYEUR,
            '¿Por qué Sandrine estaba sin su marido en casa?',
            'Su marido había ido al cine con unos amigos.',
            [
              'Su marido trabajaba hasta tarde.',
              'Su marido estaba de viaje.',
              'Su marido estaba en la cocina.',
            ],
            ['fr-il-etait-parti'],
            'Sandrine dice «il était parti au cinéma avec des amis»: était parti cuenta lo que había pasado antes de la historia.',
          ),
          question(
            'fr.ex.ytfb5arw1uynll',
            FRAYEUR,
            '¿Qué hacía el ruido en la cocina?',
            'El gato del vecino.',
            ['Su marido.', 'Un ladrón.', 'La tele.'],
            ['fr-se-rendre-compte', 'fr-la-frayeur'],
            "Sandrine dice «je me suis rendu compte que c'était le chat du voisin».",
          ),
          ex.translateWrite(
            'Había olvidado el pasaporte.',
            "J'avais oublié mon passeport.",
            ['fr-j-avais-oublie'],
            {
              id: 'fr.ex.ysy6ypdlkj5z3k',
              acceptedAnswers: ["J'avais oublié le passeport.", "J'avais oublié mon passeport!"],
            },
          ),
          ex.shortAnswer(
            "Pourquoi tu n'as pas pris le train de huit heures?",
            '¿Por qué no tomaste el tren de las ocho? (Responde que, cuando llegaste, el tren ya se había ido: usa «était déjà parti».)',
            'Quand je suis arrivé, le train était déjà parti.',
            [
              'Quand je suis arrivée, le train était déjà parti.',
              'Quand je suis arrivé à la gare, le train était déjà parti.',
              'Quand je suis arrivée à la gare, le train était déjà parti.',
              'Parce que le train était déjà parti.',
              'Parce que quand je suis arrivé, le train était déjà parti.',
              'Parce que quand je suis arrivée, le train était déjà parti.',
              'Le train était déjà parti quand je suis arrivé.',
              'Le train était déjà parti quand je suis arrivée.',
              'Le train était déjà parti.',
              'Quand je suis arrivé, il était déjà parti.',
              'Quand je suis arrivée, il était déjà parti.',
            ],
            ['fr-il-etait-parti'],
            { id: 'fr.ex.6auuywyst2neee' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'À ce moment-là',
        objective: 'Puedes ordenar los hechos de una historia con conectores.',
        intro: {
          explanation:
            "Los conectores hacen que una historia se siga fácil. D'abord, ensuite y après ordenan los hechos; soudain (de repente) y à ce moment-là (en ese momento) presentan el hecho clave; dès que (en cuanto) + passé composé dice que algo pasó justo después de otra cosa: dès que je suis rentré, j'ai appelé ma mère. Enfin (por fin) muestra alivio después de esperar: Enfin, le bus est arrivé! Finalement (al final) dice cómo terminó todo: finalement, tout s'est bien passé. En à ce moment-là, là se escribe con tilde y va unido con guion.",
          examples: [
            {
              target: "Dès que je suis rentré à la maison, j'ai appelé ma mère.",
              base: 'En cuanto volví a casa, llamé a mi mamá.',
            },
            { target: 'Enfin, le bus est arrivé!', base: '¡Por fin llegó el autobús!' },
          ],
        },
        takeaways: [
          "Ordenas una historia con d'abord, ensuite, soudain, à ce moment-là y dès que.",
          'Dices cómo terminó con enfin (por fin) y finalement (al final).',
        ],
        exercises: [
          ex.translationChoice(
            'finalement',
            'al final',
            ['en ese momento', 'de repente', 'en cuanto'],
            ['fr-finalement'],
            { id: 'fr.ex.ww35pwjdowa7e3' },
          ),
          ex.matchPairs(
            [
              ['à ce moment-là', 'en ese momento'],
              ['finalement', 'al final'],
              ['dès que', 'en cuanto'],
              ['enfin', 'por fin'],
            ],
            ['fr-a-ce-moment-la', 'fr-finalement', 'fr-des-que'],
            { id: 'fr.ex.x2bx7xqduzgqg7' },
          ),
          ex.fillBlank(
            "___ je suis rentré à la maison, j'ai appelé ma mère.",
            'En cuanto volví a casa, llamé a mi mamá.',
            'Dès que',
            ['Enfin', 'Finalement', 'Soudain'],
            ['fr-des-que'],
            {
              id: 'fr.ex.acwjy5956ey3v6',
              explanation:
                "La oración tiene dos verbos (je suis rentré, j'ai appelé), así que necesita una palabra que los una: dès que (en cuanto). Enfin, finalement y soudain van con un solo hecho.",
            },
          ),
          ex.fillBlank(
            "J'ai pris le mauvais train et je suis arrivé en retard, mais ___, tout s'est bien passé.",
            'Tomé el tren equivocado y llegué tarde, pero al final todo salió bien.',
            'finalement',
            ['dès que', 'pendant que', 'parce que'],
            ['fr-finalement'],
            {
              id: 'fr.ex.uthim8mrogtd45',
              explanation:
                'Finalement (al final) dice cómo terminó la historia. Dès que, pendant que y parce que necesitan otro verbo después.',
            },
          ),
          ex.listenChoice(
            "Finalement, tout s'est bien passé.",
            ["Finalement, tout s'est mal passé.", "Enfin, tout s'est bien passé."],
            ['fr-finalement'],
            { id: 'fr.ex.rodi6sn945mmm9' },
          ),
          question(
            'fr.ex.sws1o5ok0ao73k',
            METRO,
            '¿Por qué Manon no se bajó en su estación?',
            'Se durmió en cuanto se sentó.',
            [
              'El metro no paraba en su estación.',
              'Estaba leyendo en el celular.',
              'Tomó la línea equivocada.',
            ],
            ['fr-des-que'],
            'Manon dice «Dès que je me suis assise, je me suis endormie»: se despertó en la última estación de la línea.',
          ),
          question(
            'fr.ex.orvu8ijc8sagoc',
            METRO,
            '¿De qué se dio cuenta Manon en el metro de vuelta?',
            'Había olvidado el celular en el asiento.',
            [
              'Había perdido la billetera.',
              'Estaba otra vez en el metro equivocado.',
              'No tenía boleto.',
            ],
            ['fr-a-ce-moment-la', 'fr-se-rendre-compte', 'fr-j-avais-oublie'],
            "Manon dice «À ce moment-là, je me suis rendu compte que j'avais oublié mon portable sur le siège».",
          ),
          ex.orderWords(
            'Mon frère est arrivé à ce moment-là avec la police.',
            'Mi hermano llegó en ese momento con la policía.',
            ['fr-a-ce-moment-la'],
            { id: 'fr.ex.yqti3rak0zpyxd' },
          ),
          ex.translateWrite(
            'Al final, todo salió bien.',
            "Finalement, tout s'est bien passé.",
            ['fr-finalement'],
            {
              id: 'fr.ex.inp3tnxyqw2xwa',
              acceptedAnswers: [
                "Finalement tout s'est bien passé.",
                "Finalement, tout s'est très bien passé.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu as fait dès que tu es rentré?",
            '¿Qué hiciste en cuanto volviste? (Responde que, en cuanto volviste a casa, llamaste a tu mamá: usa «dès que».)',
            "Dès que je suis rentré, j'ai appelé ma mère.",
            [
              "Dès que je suis rentrée, j'ai appelé ma mère.",
              "Dès que je suis rentré à la maison, j'ai appelé ma mère.",
              "Dès que je suis rentrée à la maison, j'ai appelé ma mère.",
              "Dès que je suis rentré chez moi, j'ai appelé ma mère.",
              "Dès que je suis rentrée chez moi, j'ai appelé ma mère.",
              "J'ai appelé ma mère dès que je suis rentré.",
              "J'ai appelé ma mère dès que je suis rentrée.",
              "Dès que je suis rentré, j'ai appelé maman.",
              "Dès que je suis rentrée, j'ai appelé maman.",
            ],
            ['fr-des-que'],
            { id: 'fr.ex.j9qqzhz6wduzxg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Me equivoqué',
        objective: 'Puedes hablar de errores y de momentos incómodos, y decir quién se rio.',
        intro: {
          explanation:
            "Se tromper (equivocarse) es pronominal: en pasado, je me suis trompé (una mujer escribe trompée, con être el participio concuerda). Se tromper de + sustantivo sin artículo es equivocarse de: je me suis trompé de train, de jour, de bus. Rire (reírse) no es pronominal en francés: je ris, on rit, on a ri (el participio es ri, sin t); rire de quelque chose es reírse de algo. Para la vergüenza: avoir honte (tener vergüenza: j'avais honte, nunca «j'étais honte») y gêné / gênée (incómodo, cohibido), que es más suave. Quelle honte! es ¡Qué vergüenza!",
          examples: [
            {
              target: 'Pardon, je me suis trompé de train.',
              base: 'Perdón, me equivoqué de tren.',
            },
            {
              target: "J'étais très gênée, mais finalement, on a beaucoup ri.",
              base: 'Estaba muy incómoda, pero al final nos reímos mucho.',
            },
          ],
        },
        takeaways: [
          'Dices que te equivocaste con je me suis trompé(e) (de…).',
          "Dices cómo te sentiste con gêné / gênée o j'avais honte, y quién se rio con rire (on a ri).",
        ],
        exercises: [
          ex.translationChoice(
            'gêné',
            'incómodo',
            ['enojado', 'aburrido', 'cansado'],
            ['fr-gene'],
            { id: 'fr.ex.wpxhphoetmx6wu' },
          ),
          ex.translationChoice(
            'se tromper',
            'equivocarse',
            ['perderse', 'dormirse', 'quejarse'],
            ['fr-se-tromper'],
            { id: 'fr.ex.1ybn40spk2ikej' },
          ),
          ex.fillBlank(
            'Pardon, je me suis ___ de train.',
            'Perdón, me equivoqué de tren.',
            'trompé',
            ['tromper', 'rendu', 'fait'],
            ['fr-se-tromper'],
            {
              id: 'fr.ex.i1xwmpqkkosfq1',
              explanation:
                'El passé composé de se tromper es je me suis trompé (con être, como los pronominales). Tromper es el infinitivo, y «je me suis rendu» o «fait de train» no tienen sentido aquí.',
            },
          ),
          ex.fillBlank(
            'Hier soir, on a beaucoup ___ avec ce film.',
            'Anoche nos reímos mucho con esa película.',
            'ri',
            ['rire', 'rit'],
            ['fr-rire'],
            {
              id: 'fr.ex.l5lnjvo6ld52cc',
              explanation:
                'Después de on a va el participio: on a ri. Rire es el infinitivo y rit, el presente (il rit).',
            },
          ),
          ex.listenChoice(
            "J'étais très gênée.",
            ["J'étais très fatiguée.", 'Je suis très gênée.'],
            ['fr-gene'],
            { id: 'fr.ex.t6zmf9sbsdcl43' },
          ),
          question(
            'fr.ex.u7jk8wlsbiteai',
            MESSAGE,
            '¿Quién creyó Pauline que era el chico?',
            'Su vecino Antoine.',
            ['Su hermano.', 'Un compañero de trabajo.', 'Un actor famoso.'],
            ['fr-se-tromper'],
            "Pauline escribe «J'ai pensé que c'était mon voisin Antoine» y después «je me suis rendu compte que je m'étais trompée».",
          ),
          question(
            'fr.ex.z2yt08m72c9tlv',
            MESSAGE,
            '¿Cómo terminó la historia?',
            'Se rieron juntos.',
            ['Pauline se fue rápido del café.', 'El chico se enojó.', 'Antoine llegó al café.'],
            ['fr-rire', 'fr-finalement', 'fr-gene'],
            'Pauline escribe «il était très sympa et finalement, on a ri ensemble».',
          ),
          ex.fillBlank(
            "J'___ très honte parce que j'étais en retard.",
            'Tenía mucha vergüenza porque llegaba tarde.',
            'avais',
            ['étais', 'faisais', 'allais'],
            ['fr-avoir-honte'],
            {
              id: 'fr.ex.99gz1ij4y38qth',
              explanation:
                "Tener vergüenza es avoir honte: j'avais honte. «J'étais honte» es un error frecuente de los hispanohablantes.",
            },
          ),
          ex.translateWrite('Tenía mucha vergüenza.', "J'avais très honte.", ['fr-avoir-honte'], {
            id: 'fr.ex.y1m0hy9fu2vge9',
            acceptedAnswers: ["J'ai eu très honte.", "J'avais honte."],
          }),
          ex.shortAnswer(
            'Pourquoi tu es arrivé en retard à la fête?',
            '¿Por qué llegaste tarde a la fiesta? (Responde que te equivocaste de autobús: usa «je me suis trompé de bus».)',
            'Je me suis trompé de bus.',
            [
              'Je me suis trompée de bus.',
              'Parce que je me suis trompé de bus.',
              'Parce que je me suis trompée de bus.',
              'Je suis arrivé en retard parce que je me suis trompé de bus.',
              'Je suis arrivée en retard parce que je me suis trompée de bus.',
            ],
            ['fr-se-tromper'],
            { id: 'fr.ex.tieos4njejmryg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '¡Qué historia!',
        objective:
          'Puedes contar una anécdota completa y reaccionar a la historia de otra persona.',
        intro: {
          explanation:
            "Una buena anécdota tiene una escena (imparfait: il faisait beau, j'étais fatiguée), una serie de hechos (passé composé: je suis arrivée, je me suis rendu compte), algo que había pasado antes (plus-que-parfait: j'avais oublié…) y un final (finalement…). Cuando escuchas una historia, muestra interés: Et alors? (¿Y entonces?), Et après? (¿Y después?), Ah bon? (¿En serio?), Ce n'est pas vrai! (¡No puede ser!; en lo oral, c'est pas vrai), Quelle frayeur!, Quelle surprise!, Quelle honte! (¡Qué vergüenza!). La entonación sube al final de las preguntas.",
          examples: [
            {
              target: "Ce n'est pas vrai! Et après, qu'est-ce qui s'est passé?",
              base: '¡No puede ser! ¿Y después qué pasó?',
            },
            {
              target: 'Oh là là, quelle honte! Moi aussi, je me suis trompé une fois.',
              base: '¡Ay, qué vergüenza! Yo también me equivoqué una vez.',
            },
          ],
        },
        takeaways: [
          'Cuentas una anécdota completa: escena, hechos, lo que había pasado antes y el final.',
          "Reaccionas a una historia con Ce n'est pas vrai!, Quelle honte! y Et après?",
        ],
        exercises: [
          question(
            'fr.ex.4yrzrbqpf7n86p',
            METRO,
            '¿Cómo terminó la historia de Manon?',
            'Una señora encontró el celular y se lo devolvió.',
            [
              'Manon compró un celular nuevo.',
              'La policía encontró el celular.',
              'Julien fue a buscar el celular.',
            ],
            ['fr-finalement', 'fr-la-surprise'],
            "Manon dice «Finalement, une dame l'a trouvé et elle me l'a rendu à la station».",
          ),
          question(
            'fr.ex.zrgulcfarlv10i',
            FRAYEUR,
            '¿Qué dice Sandrine al final de su historia?',
            'Ella misma había dejado la ventana abierta.',
            [
              'Su marido había dejado la ventana abierta.',
              'El gato era de ella.',
              'Había llamado a la policía.',
            ],
            ['fr-la-frayeur', 'fr-il-m-est-arrive'],
            "Sandrine explica que el gato entró por la ventana: «Je l'avais laissée ouverte!».",
          ),
          question(
            'fr.ex.ynoewuzt1d4xyi',
            MARIAGE,
            '¿Qué había olvidado el hermano de Gaëlle?',
            'Los anillos, en el hotel.',
            ['Su traje, en casa.', 'Las llaves del auto.', 'Las flores, en la iglesia.'],
            ['fr-j-avais-oublie', 'fr-se-rendre-compte'],
            "Gaëlle escribe «mon frère s'est rendu compte qu'il avait oublié les alliances à l'hôtel».",
          ),
          question(
            'fr.ex.zaomvk4npyen54',
            MARIAGE,
            '¿Cuándo volvió el hermano con los anillos?',
            'Una hora después.',
            ['Diez minutos después.', 'Al día siguiente.', 'Nunca volvió.'],
            ['fr-l-histoire'],
            'Gaëlle escribe «il est enfin revenu avec les alliances une heure après».',
          ),
          question(
            'fr.ex.o5d3r5kl7ro38h',
            MARIAGE,
            '¿Qué hace ahora la familia con esta historia?',
            'La cuenta en cada fiesta familiar y se ríe.',
            [
              'Nunca habla de eso.',
              'El hermano no quiere escucharla.',
              'Piensa que fue un día terrible.',
            ],
            ['fr-raconter', 'fr-rire', 'fr-l-histoire'],
            "Gaëlle escribe «à chaque fête de famille, on raconte l'histoire des alliances et on rit beaucoup».",
          ),
          ex.listenChoice(
            "Ce n'est pas vrai! Et après, qu'est-ce qui s'est passé?",
            [
              "Ce n'est pas vrai! Et avant, qu'est-ce qui s'est passé?",
              "Ce n'est pas vrai! Et après, qu'est-ce que tu as fait?",
            ],
            ['fr-l-histoire'],
            { id: 'fr.ex.xf6ww9279yuy28' },
          ),
          ex.fillBlank(
            "Quand nous sommes arrivés à l'église, mon frère s'est rendu compte qu'il ___ oublié les alliances.",
            'Cuando llegamos a la iglesia, mi hermano se dio cuenta de que había olvidado los anillos.',
            'avait',
            ['avaient', 'était', 'avais'],
            ['fr-j-avais-oublie', 'fr-se-rendre-compte'],
            {
              id: 'fr.ex.w5vgqsxgpvg4un',
              explanation:
                'El sujeto es il (mi hermano): il avait (avais va con je y avaient con ils). Oublier forma sus tiempos con avoir, no con être. El olvido pasó antes de darse cuenta, por eso va en plus-que-parfait.',
            },
          ),
          ex.matchPairs(
            [
              ['Quelle frayeur!', '¡Qué susto!'],
              ['Quelle surprise!', '¡Qué sorpresa!'],
              ['Quelle honte!', '¡Qué vergüenza!'],
              ["Ce n'est pas vrai!", '¡No puede ser!'],
            ],
            ['fr-la-frayeur', 'fr-la-surprise', 'fr-avoir-honte'],
            { id: 'fr.ex.oi1eo4u607cef0' },
          ),
          ex.translateWrite(
            'Cuando llegué a la estación, el tren ya se había ido.',
            'Quand je suis arrivé à la gare, le train était déjà parti.',
            ['fr-il-etait-parti'],
            {
              id: 'fr.ex.xrr8cqu5sckpgz',
              acceptedAnswers: [
                'Quand je suis arrivée à la gare, le train était déjà parti.',
                'Quand je suis arrivé à la gare le train était déjà parti.',
                'Quand je suis arrivée à la gare le train était déjà parti.',
                'Le train était déjà parti quand je suis arrivé à la gare.',
                'Le train était déjà parti quand je suis arrivée à la gare.',
              ],
            },
          ),
          ex.shortAnswer(
            "Et finalement, qu'est-ce qui s'est passé?",
            '¿Y al final qué pasó? (Responde que al final se rieron mucho: usa «finalement» y el pasado de rire.)',
            'Finalement, on a beaucoup ri.',
            [
              'Finalement on a beaucoup ri.',
              'Finalement, nous avons beaucoup ri.',
              'Finalement nous avons beaucoup ri.',
              'Finalement, on a beaucoup ri ensemble.',
              'Finalement, on a tous beaucoup ri.',
            ],
            ['fr-finalement', 'fr-rire'],
            { id: 'fr.ex.b546bjadz8ao2p' },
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

/** Auxiliar en imparfait para el plus-que-parfait (con la elisión dentro de la ficha). */
const AUXILIAIRES =
  "j'avais|avais|avait|avions|aviez|avaient|l'avais|l'avait|j'étais|étais|était|étions|étiez|étaient|m'étais|t'étais|s'était|s'étaient";

/** Participios frecuentes (con su concordancia cuando se usan con être). */
const PARTICIPES = [
  'oublié',
  'laissé',
  'perdu',
  'fait',
  'vu',
  'pris',
  'dit',
  'mis',
  'écrit',
  'ouvert',
  'fini',
  'mangé',
  'acheté',
  'appelé',
  'reçu',
  'envoyé',
  'réservé',
  'commencé',
  'fermé',
  'vécu',
  'connu',
  'appris',
  'lu',
  'bu',
  'dormi',
  'trouvé',
  'pensé',
  'raconté',
  'parti',
  'arrivé',
  'allé',
  'rentré',
  'venu',
  'revenu',
  'resté',
  'tombé',
  'entré',
  'trompé',
  'endormi',
  'réveillé',
  'levé',
  'couché',
  'rendu',
]
  .flatMap((p) => ['', 'e', 's', 'es'].map((end) => p + end))
  .join('|');

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U03_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.anecdote',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u03-l05',
    title: 'Una anécdota graciosa',
    instructions:
      'Cuenta una anécdota graciosa o sorprendente (real o inventada): pinta la escena con el imparfait, cuenta los hechos con el passé composé, di qué ya había pasado con el plus-que-parfait y une la historia con conectores. Termina contando cómo acabó.',
    prompts: [
      "Qu'est-ce qui t'est arrivé?",
      "Qu'est-ce qui s'était passé avant?",
      "Qu'est-ce qui s'est passé finalement?",
    ],
    requirements: [
      {
        id: 'pluperfect',
        label:
          "Usas el plus-que-parfait: avais / étais + participio (j'avais oublié, il était parti…)",
        kind: 'pattern',
        patterns: [
          [AUXILIAIRES, PARTICIPES],
          [AUXILIAIRES, 'déjà', PARTICIPES],
          [AUXILIAIRES, 'pas', PARTICIPES],
        ],
      },
      {
        id: 'connector',
        label: 'Usas un conector del relato (à ce moment-là, dès que, finalement, enfin, soudain…)',
        kind: 'pattern',
        patterns: [
          ['ce', 'moment-là'],
          ['dès', "que|qu'il|qu'elle|qu'on|qu'ils|qu'elles"],
          ['finalement'],
          ['enfin'],
          ['soudain'],
        ],
      },
      {
        id: 'story',
        label:
          "Usas una expresión del relato (je me suis rendu compte, je me suis trompé, on a ri, j'avais honte, gêné…)",
        kind: 'pattern',
        patterns: [
          ['rendu', 'compte'],
          ['trompé|trompée|trompés|trompées'],
          ['ri|rit|ris|rire'],
          ['honte'],
          ['gêné|gênée|gênés|gênées'],
        ],
      },
      ...common(5),
    ],
    model:
      "L'année dernière, je suis allée à Lyon pour un entretien. Il faisait froid et j'étais très fatiguée. Dès que je suis arrivée au bureau, je me suis rendu compte que j'avais oublié mon CV à l'hôtel. Quelle frayeur! Alors, j'ai tout dit à la dame de l'entretien. Heureusement, elle était très sympa et on a beaucoup ri. Finalement, l'entretien s'est très bien passé.",
    checklist: [
      "La escena va en imparfait (il faisait, j'étais) y los hechos en passé composé (je suis arrivée, j'ai dit).",
      "Uso el plus-que-parfait para algo que había pasado antes (j'avais oublié).",
      'Uno la historia con conectores (dès que, alors, finalement).',
    ],
  },
];
