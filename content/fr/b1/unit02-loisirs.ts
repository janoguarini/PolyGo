import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U2 «Habitudes et loisirs» (docs/FR_B1.md §3): costumbres y pasatiempos. Avoir l'habitude
 * de + infinitivo (suelo…), frente a d'habitude (normalmente, A2); ça fait + tiempo + que + presente
 * (= depuis, repaso); arrêter de, se mettre à, continuer à + infinitivo (dejé de, empecé a, sigo +
 * gerundio en español); venir de + infinitivo (acabo de); el pronombre en con actividades (Du sport?
 * J'en fais tous les jours). Verbos pronominales del ocio: s'entraîner, s'ennuyer, se détendre,
 * s'inscrire.
 * Diferencia con el español: «sigo nadando» es je continue à nager (infinitivo, no gerundio); «acabo
 * de» es je viens de, no «je finis de»; se mettre à en passé composé lleva être (je me suis mise à).
 * Pronunciación: je cours / il court (la s y la t no suenan); nager / manger; deux ans / douze ans;
 * je m'ennuie con la y que pasa a i.
 * Cultura: el verano de Toulouse, la Maison de la culture de Nantes y el Loira, una corredora de
 * Burdeos que entrena a orillas del Garona y el maratón de París.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MAISON = reading(
  'fr.stim.b1-u2-maison',
  'ad',
  'Un anuncio de la Maison de la culture de Nantes.',
  [
    'Vous vous ennuyez le week-end? Trouvez votre nouveau loisir à la Maison de la culture!',
    'Cours de peinture pour adultes: le mardi et le jeudi, de six heures à huit heures du soir.',
    'Cours de natation pour enfants et adultes dans notre piscine: le lundi, le mercredi et le vendredi.',
    'Le dimanche matin, on court ensemble le long de la Loire.',
    "Vous ne faites plus de sport depuis des années? Il n'est jamais trop tard!",
    "Le premier cours est gratuit. Inscrivez-vous à l'accueil avant le 15 janvier.",
  ],
  { title: 'Maison de la culture de Nantes' },
);

const SALLE = dialogue(
  'fr.stim.b1-u2-salle',
  'Théo se encuentra con su amiga Chloé en un gimnasio de Toulouse.',
  [
    ['Théo', 'Chloé! Tu viens aussi dans cette salle de sport?'],
    [
      'Chloé',
      "Oui, ça fait trois mois que je m'entraîne ici. J'ai l'habitude de venir le lundi et le jeudi, avant le travail.",
    ],
    ['Théo', "Moi, d'habitude, je cours le matin, mais en été, il fait trop chaud!"],
    ['Chloé', 'Moi, je nage à la piscine de la salle. Tu sais nager?'],
    ['Théo', 'Oui, mais ça fait des années que je ne nage plus.'],
    [
      'Chloé',
      "Alors viens avec moi samedi! Il y a aussi une équipe de natation: elle s'entraîne deux fois par semaine.",
    ],
    ['Théo', 'Une équipe? Je ne fais plus de sport depuis longtemps…'],
    ['Chloé', 'Viens! Après le sport, je me sens toujours très bien.'],
  ],
  FR_B1_RATE,
);

const COUREUSE = dialogue(
  'fr.stim.b1-u2-coureuse',
  'Nadia entrevista a Élodie, una corredora de Burdeos, para un pódcast de deportes.',
  [
    ['Nadia', 'Élodie, ça fait combien de temps que tu cours?'],
    ['Élodie', "Ça fait quinze ans. Je me suis mise à courir à l'université."],
    ['Nadia', "Et tu continues à t'entraîner tous les jours?"],
    [
      'Élodie',
      "Six jours par semaine. J'ai l'habitude de partir à cinq heures du matin, quand la ville est calme.",
    ],
    ['Nadia', "Si tôt! Tu ne t'ennuies jamais?"],
    [
      'Élodie',
      "Jamais! Courir, c'est ma façon de me détendre. Le long de la Garonne, je me sens libre.",
    ],
    ['Nadia', 'Et quel est ton prochain rêve?'],
    ['Élodie', "Courir le marathon de Paris. Je viens de m'inscrire!"],
  ],
  FR_B1_RATE,
);

const FORUM = reading(
  'fr.stim.b1-u2-forum',
  'post',
  'Varias personas responden en un foro sobre pasatiempos.',
  [
    'Léna (Lille): Je me suis mise à peindre en janvier. Maintenant, je peins tous les dimanches et je me détends beaucoup.',
    "Karim (Strasbourg): Je continue à jouer de la guitare, mais j'ai arrêté de jouer au foot: j'ai mal au dos!",
    "Julie (Genève): J'ai arrêté de regarder des séries le soir et je me suis inscrite dans une équipe de volley.",
    "Ça fait six mois que je joue et je ne m'ennuie plus le week-end.",
    'Hugo (Montréal): Moi, je viens de commencer la randonnée. Vous avez une idée pour moi?',
  ],
  { title: 'Quel loisir as-tu commencé cette année?' },
);

export const FR_B1_U02: FrUnitDef = {
  names: [
    'Théo',
    'Chloé',
    'Nadia',
    'Élodie',
    'Léna',
    'Karim',
    'Julie',
    'Hugo',
    'Toulouse',
    'Bordeaux',
    'Nantes',
    'Strasbourg',
    'Genève',
    'Garonne',
    'Loire',
  ],
  support: [
    'entraîne',
    'nage',
    'natation',
    'piscine',
    'sais',
    'ennuies',
    'ennuie',
    'ennuyez',
    'culture',
    'peinture',
    'adultes',
    'notre',
    'trouvez',
    'inscrivez',
    'accueil',
    'inscrit',
    'peins',
    'détends',
    'séries',
    'volley',
    'commencé',
    'commencer',
    'marathon',
    'longtemps',
    'façon',
    'mettre',
    'boire',
    'regarder',
  ],
  unit: {
    position: 2,
    title: 'Hábitos y pasatiempos',
    titleEn: 'Habitudes et loisirs',
    description:
      "Habla de tus costumbres y pasatiempos con avoir l'habitude de, di cuánto hace que haces algo con ça fait… que, cuenta qué dejaste o empezaste a hacer (arrêter de, se mettre à, continuer à, venir de) y responde con en: j'en fais tous les jours.",
    emoji: '🎨',
    objective:
      'Puedes hablar de tus costumbres y pasatiempos, decir cuánto tiempo hace que haces algo y contar qué dejaste o empezaste a hacer.',
    grammar: {
      title:
        "Avoir l'habitude de · ça fait… que · arrêter de, se mettre à, continuer à, venir de · en",
      explanation:
        "Para una costumbre: avoir l'habitude de + infinitivo (soler, acostumbrar): j'ai l'habitude de courir le matin. No la confundas con d'habitude (normalmente): d'habitude, je cours le matin. Para decir cuánto hace que haces algo: ça fait + tiempo + que + presente, igual que «hace… que»: ça fait trois mois que je m'entraîne (= je m'entraîne depuis trois mois). Para los cambios, verbo + preposición + infinitivo: arrêter de (dejar de: j'ai arrêté de nager), se mettre à (empezar a, con être en passé composé: je me suis mis à peindre, je me suis mise à peindre), continuer à (seguir: je continue à jouer; en español va gerundio, en francés infinitivo) y venir de (acabar de, pasado reciente: je viens de m'inscrire). Con actividades, en reemplaza a du / de la / des + sustantivo y va delante del verbo: Du sport? J'en fais tous les jours. Je n'en fais plus.",
      examples: [
        { target: "J'ai l'habitude de courir le matin.", base: 'Suelo correr por la mañana.' },
        { target: "Ça fait trois mois que je m'entraîne.", base: 'Hace tres meses que entreno.' },
        {
          target: "Du sport? J'en fais tous les jours, mais j'ai arrêté de nager.",
          base: '¿Deporte? Hago todos los días, pero dejé de nadar.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U2), francés de Francia con apoyo en español neutro con tú; sin revisión nativa. Revisar: (1) «avoir l'habitude de» traducido «acostumbrar» (se aceptan «soler» y «tener la costumbre de»); en los ejercicios se traduce con «suelo». (2) «Je continue à» frente a «je continue de» (los dos correctos): sólo se enseña à y no se usa de como distractor. (3) «Je viens de» traducido «acabo de»; en un ejercicio de opción se evita «vengo de» como distractor porque también es correcto (je viens de Paris). (4) «Ça fait des années que je ne nage plus» y «Je ne fais plus de sport depuis longtemps»: confirmar naturalidad. (5) «Je me suis inscrite dans une équipe» frente a «à une équipe» / «à un cours»: se usan las dos (à un cours, dans une équipe). (6) «La salle de sport» como gimnasio (también «la salle de gym», «le club de sport»; «le gymnase» es el de la escuela). (7) «Le loisir» = pasatiempo; en plural «les loisirs» = el ocio. (8) En el foro, «j'ai arrêté de jouer au foot: j'ai mal au dos» (presente: sigue doliendo). (9) La respuesta «Tu fais du sport? — Oui, j'en fais» se traduce «Sí, hago» (el español no tiene en): revisar si conviene «Sí, hago deporte».",
    },
    words: [
      w(
        'fr-le-loisir',
        'le loisir',
        'el pasatiempo',
        "Mon loisir préféré, c'est la musique.",
        'Mi pasatiempo favorito es la música.',
        ['hobbies', 'm'],
        { acceptedTranslations: ['el hobby'], emoji: '🎨' },
      ),
      w(
        'fr-avoir-l-habitude-de',
        "avoir l'habitude de",
        'acostumbrar',
        "J'ai l'habitude de lire le soir.",
        'Suelo leer por la noche.',
        ['habits'],
        { acceptedTranslations: ['soler', 'tener la costumbre de'] },
      ),
      w(
        'fr-ca-fait-que',
        'ça fait… que',
        'hace… que',
        "Ça fait deux ans que j'habite à Toulouse.",
        'Hace dos años que vivo en Toulouse.',
        ['time'],
        { emoji: '⏳' },
      ),
      w(
        'fr-j-ai-arrete-de',
        "j'ai arrêté de",
        'dejé de',
        "J'ai arrêté de boire du café.",
        'Dejé de tomar café.',
        ['habits', 'changes'],
        { acceptedTranslations: ['he dejado de', 'yo dejé de'], emoji: '🛑' },
      ),
      w(
        'fr-je-me-suis-mis-a',
        'je me suis mis à',
        'empecé a',
        'Je me suis mis à peindre en janvier.',
        'Empecé a pintar en enero.',
        ['habits', 'changes'],
        { acceptedTranslations: ['me puse a', 'he empezado a'] },
      ),
      w(
        'fr-je-continue-a',
        'je continue à',
        'sigo',
        'Je continue à jouer de la guitare.',
        'Sigo tocando la guitarra.',
        ['habits', 'changes'],
        { acceptedTranslations: ['continúo'] },
      ),
      w(
        'fr-je-viens-de',
        'je viens de',
        'acabo de',
        'Je viens de rentrer de la salle de sport.',
        'Acabo de volver del gimnasio.',
        ['time', 'recent-past'],
      ),
      w(
        'fr-s-entrainer',
        "s'entraîner",
        'entrenar',
        "Je m'entraîne trois fois par semaine.",
        'Entreno tres veces por semana.',
        ['sport', 'verbs'],
        { acceptedTranslations: ['entrenarse'], emoji: '🏋️' },
      ),
      w(
        'fr-la-salle-de-sport',
        'la salle de sport',
        'el gimnasio',
        'La salle de sport ouvre à six heures.',
        'El gimnasio abre a las seis.',
        ['sport', 'places', 'f'],
        { emoji: '🏋️‍♀️' },
      ),
      w(
        'fr-courir',
        'courir',
        'correr',
        "J'aime courir le long de la mer.",
        'Me gusta correr a lo largo del mar.',
        ['sport', 'verbs'],
        { emoji: '🏃' },
      ),
      w('fr-nager', 'nager', 'nadar', 'Tu sais nager?', '¿Sabes nadar?', ['sport', 'verbs'], {
        emoji: '🏊',
      }),
      w(
        'fr-peindre',
        'peindre',
        'pintar',
        'Ma grand-mère adore peindre la mer.',
        'A mi abuela le encanta pintar el mar.',
        ['hobbies', 'verbs'],
        { emoji: '🖌️' },
      ),
      w(
        'fr-la-randonnee',
        'la randonnée',
        'el senderismo',
        'On fait de la randonnée à la montagne.',
        'Hacemos senderismo en la montaña.',
        ['sport', 'f'],
        { acceptedTranslations: ['la caminata'], emoji: '🥾' },
      ),
      w(
        'fr-s-ennuyer',
        "s'ennuyer",
        'aburrirse',
        "Je ne m'ennuie jamais le week-end.",
        'Nunca me aburro los fines de semana.',
        ['feelings', 'verbs'],
        { emoji: '🥱' },
      ),
      w(
        'fr-se-detendre',
        'se détendre',
        'relajarse',
        'Le soir, je regarde un film pour me détendre.',
        'Por la noche miro una película para relajarme.',
        ['feelings', 'verbs'],
        { emoji: '😌' },
      ),
      w(
        'fr-l-equipe',
        "l'équipe",
        'el equipo',
        'Mon frère joue dans une équipe de foot.',
        'Mi hermano juega en un equipo de fútbol.',
        ['sport', 'f'],
        { emoji: '⚽' },
      ),
      w(
        'fr-s-inscrire',
        "s'inscrire",
        'inscribirse',
        "Je vais m'inscrire à un cours de danse.",
        'Me voy a inscribir en un curso de baile.',
        ['verbs'],
        { acceptedTranslations: ['anotarse'], emoji: '📝' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: "Avoir l'habitude de",
        objective:
          "Hablar de tus pasatiempos y de lo que sueles hacer con avoir l'habitude de + infinitivo.",
        intro: {
          explanation:
            "Avoir l'habitude de + infinitivo es «soler» o «acostumbrar»: j'ai l'habitude de courir le matin (suelo correr por la mañana). Se conjuga avoir: tu as l'habitude de, elle a l'habitude de. No lo confundas con d'habitude (normalmente), que ya conoces: d'habitude, je nage le samedi. Courir es irregular: je cours, tu cours, il court (la s y la t finales no suenan). Nager es regular, pero nous nageons lleva e para que la g suene suave. Le loisir es el pasatiempo (les loisirs: el ocio) y la salle de sport, el gimnasio.",
          examples: [
            { target: "J'ai l'habitude de courir le matin.", base: 'Suelo correr por la mañana.' },
            {
              target: "D'habitude, je vais à la salle de sport le lundi.",
              base: 'Normalmente voy al gimnasio los lunes.',
            },
          ],
        },
        takeaways: [
          "Cuentas lo que sueles hacer con avoir l'habitude de + infinitivo.",
          'Nombras pasatiempos con le loisir, courir, nager y la salle de sport.',
        ],
        exercises: [
          ex.translationChoice(
            'le loisir',
            'el pasatiempo',
            ['el lujo', 'la ley', 'el trabajo'],
            ['fr-le-loisir'],
            { id: 'fr.ex.maoo5xxpzvpyfo' },
          ),
          ex.matchPairs(
            [
              ['le loisir', 'el pasatiempo'],
              ['courir', 'correr'],
              ['nager', 'nadar'],
              ['la salle de sport', 'el gimnasio'],
            ],
            ['fr-le-loisir', 'fr-courir', 'fr-nager', 'fr-la-salle-de-sport'],
            { id: 'fr.ex.ot6bhut49z9l6w' },
          ),
          ex.fillBlank(
            "J'ai l'___ de courir le matin.",
            'Suelo correr por la mañana.',
            'habitude',
            ['heure', 'avis'],
            ['fr-avoir-l-habitude-de', 'fr-courir'],
            {
              id: 'fr.ex.kly3g2zqog9in0',
              explanation:
                "Soler + infinitivo es avoir l'habitude de + infinitivo. «L'heure» (la hora) y «l'avis» (la opinión) no funcionan con de + infinitivo aquí.",
            },
          ),
          ex.fillBlank(
            'Tous les matins, il ___ une heure.',
            'Todas las mañanas corre una hora.',
            'court',
            ['courir', 'nager'],
            ['fr-courir'],
            {
              id: 'fr.ex.o4klj3bqzmln2v',
              explanation:
                'Courir es irregular: je cours, tu cours, il court. Después de il no va el infinitivo.',
            },
          ),
          ex.listenChoice(
            "J'ai l'habitude de nager le matin.",
            ["J'ai l'habitude de manger le matin.", "D'habitude, je nage le matin."],
            ['fr-avoir-l-habitude-de', 'fr-nager'],
            {
              id: 'fr.ex.b5m1880urhinj1',
              explanation:
                "Nager (nadar) y manger (comer) sólo se distinguen por la m inicial: escucha bien. «D'habitude, je nage» es normalmente nado.",
            },
          ),
          ex.orderWords(
            'Je vais à la salle de sport le lundi.',
            'Voy al gimnasio los lunes.',
            ['fr-la-salle-de-sport'],
            { id: 'fr.ex.59ict0pshzphqb' },
          ),
          question(
            'fr.ex.i0m14ln64lo9v9',
            MAISON,
            '¿Qué ofrece la Maison de la culture?',
            'Clases de pintura y de natación, y salir a correr juntos',
            ['Sólo clases de cocina', 'Viajes a la montaña', 'Partidos de fútbol los sábados'],
            ['fr-le-loisir', 'fr-nager', 'fr-courir'],
            'El anuncio habla de «Cours de peinture», «Cours de natation» y «Le dimanche matin, on court ensemble le long de la Loire».',
          ),
          question(
            'fr.ex.ijfjt19lpcqj0x',
            MAISON,
            '¿Qué días son las clases de natación?',
            'Lunes, miércoles y viernes',
            ['Martes y jueves', 'Domingo por la mañana', 'Todos los días'],
            ['fr-nager'],
            'El anuncio dice «Cours de natation… le lundi, le mercredi et le vendredi». Martes y jueves son los días de pintura.',
          ),
          ex.translateWrite(
            'Suelo correr los domingos.',
            "J'ai l'habitude de courir le dimanche.",
            ['fr-avoir-l-habitude-de', 'fr-courir'],
            {
              id: 'fr.ex.9vb9io89d0zha4',
              acceptedAnswers: [
                "Le dimanche, j'ai l'habitude de courir.",
                "J'ai l'habitude de courir tous les dimanches.",
                "D'habitude, je cours le dimanche.",
                "Le dimanche, d'habitude, je cours.",
              ],
            },
          ),
          ex.shortAnswer(
            'Quel est ton loisir préféré?',
            "¿Cuál es tu pasatiempo favorito? Responde con «Mon loisir préféré, c'est…» + infinitivo.",
            "Mon loisir préféré, c'est nager.",
            [
              "Mon loisir préféré, c'est courir.",
              "Mon loisir préféré, c'est lire.",
              "Mon loisir préféré, c'est danser.",
              "Mon loisir préféré, c'est cuisiner.",
              "Mon loisir préféré, c'est voyager.",
              "Mon loisir préféré, c'est la musique.",
              "Mon loisir préféré, c'est le sport.",
              "C'est nager.",
            ],
            ['fr-le-loisir'],
            { id: 'fr.ex.3dkeqi4vs0efs3' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ça fait… que',
        objective:
          'Decir cuánto tiempo hace que haces algo con ça fait… que y depuis, y hablar de tu entrenamiento.',
        intro: {
          explanation:
            "Ça fait + tiempo + que + presente es «hace + tiempo + que»: ça fait trois mois que je m'entraîne (hace tres meses que entreno). Significa lo mismo que depuis: je m'entraîne depuis trois mois. Como en español, el verbo va en presente porque la acción sigue. Para preguntar: ça fait combien de temps que tu…? S'entraîner es pronominal: je m'entraîne, tu t'entraînes, elle s'entraîne. L'équipe es femenino: une équipe, mon équipe (mon delante de vocal).",
          examples: [
            {
              target: "Ça fait trois mois que je m'entraîne.",
              base: 'Hace tres meses que entreno.',
            },
            {
              target: 'Je joue dans une équipe de foot depuis deux ans.',
              base: 'Juego en un equipo de fútbol desde hace dos años.',
            },
          ],
        },
        takeaways: [
          'Dices cuánto hace que haces algo con ça fait… que + presente o con depuis.',
          "Hablas de tu entrenamiento con s'entraîner, l'équipe y la salle de sport.",
        ],
        exercises: [
          ex.translationChoice(
            "s'entraîner",
            'entrenar',
            ['entrar', 'enseñar', 'entregar'],
            ['fr-s-entrainer'],
            { id: 'fr.ex.7t7znuzmpswlzb' },
          ),
          ex.matchPairs(
            [
              ['ça fait… que', 'hace… que'],
              ["s'entraîner", 'entrenar'],
              ["l'équipe", 'el equipo'],
              ['la salle de sport', 'el gimnasio'],
            ],
            ['fr-ca-fait-que', 'fr-s-entrainer', 'fr-l-equipe', 'fr-la-salle-de-sport'],
            { id: 'fr.ex.hw8stxk5k1fjhx' },
          ),
          ex.fillBlank(
            'Ça fait trois ans ___ je joue au foot.',
            'Hace tres años que juego al fútbol.',
            'que',
            ['depuis', 'il y a'],
            ['fr-ca-fait-que'],
            {
              id: 'fr.ex.nun8b8sgmtsnnh',
              explanation:
                'Ça fait + tiempo + que, igual que «hace… que». Depuis va sin ça fait: je joue au foot depuis trois ans.',
            },
          ),
          ex.fillBlank(
            "Je m'entraîne ___ trois mois.",
            'Entreno desde hace tres meses.',
            'depuis',
            ['que', 'avant'],
            ['fr-s-entrainer'],
            {
              id: 'fr.ex.3nfnnwixefamo8',
              explanation:
                "Desde hace + tiempo es depuis: je m'entraîne depuis trois mois (= ça fait trois mois que je m'entraîne).",
            },
          ),
          ex.fillBlank(
            'Elle joue dans une ___ de foot.',
            'Juega en un equipo de fútbol.',
            'équipe',
            ['fois', 'habitude'],
            ['fr-l-equipe'],
            {
              id: 'fr.ex.hbiejw8ceo0acv',
              skill: 'vocabulary',
              explanation: "Se juega en un equipo: une équipe de foot. L'équipe es femenino.",
            },
          ),
          ex.listenChoice(
            "Ça fait deux ans que je m'entraîne.",
            ["Ça fait douze ans que je m'entraîne.", "Ça fait deux mois que je m'entraîne."],
            ['fr-ca-fait-que', 'fr-s-entrainer'],
            {
              id: 'fr.ex.nr51utwax02he2',
              explanation:
                'Deux ans se pronuncia con liaison («deu-z-an»); douze ans tiene una u larga y una z clara: escucha la vocal.',
            },
          ),
          question(
            'fr.ex.21qe01rt9ih0zv',
            SALLE,
            '¿Hace cuánto que Chloé entrena en ese gimnasio?',
            'Tres meses',
            ['Tres años', 'Una semana', 'Seis meses'],
            ['fr-ca-fait-que', 'fr-s-entrainer', 'fr-la-salle-de-sport', 'fr-l-equipe'],
            "Chloé dice «ça fait trois mois que je m'entraîne ici».",
          ),
          question(
            'fr.ex.25f40fwo5u7ijq',
            SALLE,
            '¿Por qué Théo no corre en verano?',
            'Porque hace demasiado calor',
            ['Porque no tiene tiempo', 'Porque le duele la espalda', 'Porque prefiere nadar'],
            ['fr-courir', 'fr-avoir-l-habitude-de'],
            "Théo dice «d'habitude, je cours le matin, mais en été, il fait trop chaud!».",
          ),
          ex.translateWrite(
            'Hace dos años que juego en un equipo.',
            'Ça fait deux ans que je joue dans une équipe.',
            ['fr-ca-fait-que', 'fr-l-equipe'],
            {
              id: 'fr.ex.g2dp7se94umarz',
              acceptedAnswers: [
                'Je joue dans une équipe depuis deux ans.',
                'Depuis deux ans, je joue dans une équipe.',
              ],
            },
          ),
          ex.shortAnswer(
            'Ça fait combien de temps que tu étudies le français?',
            '¿Hace cuánto que estudias francés? Responde con «Ça fait… que…».',
            "Ça fait un an que j'étudie le français.",
            [
              "Ça fait deux ans que j'étudie le français.",
              "Ça fait trois ans que j'étudie le français.",
              "Ça fait six mois que j'étudie le français.",
              "Ça fait trois mois que j'étudie le français.",
              "J'étudie le français depuis un an.",
              "J'étudie le français depuis deux ans.",
              'Ça fait un an.',
              'Ça fait deux ans.',
              'Depuis un an.',
            ],
            ['fr-ca-fait-que'],
            { id: 'fr.ex.5xilstztafmxod' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Arrêter de, se mettre à',
        objective: 'Contar qué dejaste de hacer, qué empezaste a hacer y qué sigues haciendo.',
        intro: {
          explanation:
            "Para los cambios de costumbre, verbo + preposición + infinitivo: arrêter de (dejar de): j'ai arrêté de boire du café; se mettre à (empezar a, ponerse a): je me suis mis à peindre. Se mettre à es pronominal, así que en passé composé va con être y concuerda: une femme dit «je me suis mise à peindre». Continuer à (seguir) va con infinitivo, no con gerundio como en español: je continue à nager = sigo nadando. Peindre (pintar) es irregular: je peins, il peint.",
          examples: [
            { target: "J'ai arrêté de boire du café.", base: 'Dejé de tomar café.' },
            {
              target: 'Je me suis mise à peindre en janvier.',
              base: 'Empecé a pintar en enero.',
            },
          ],
        },
        takeaways: [
          "Cuentas lo que dejaste o empezaste a hacer con j'ai arrêté de y je me suis mis(e) à.",
          'Dices lo que sigues haciendo con je continue à + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'je me suis mis à',
            'empecé a',
            ['me puse', 'dejé de', 'sigo'],
            ['fr-je-me-suis-mis-a'],
            { id: 'fr.ex.xrszoz7hfbtri8' },
          ),
          ex.matchPairs(
            [
              ["j'ai arrêté de", 'dejé de'],
              ['je me suis mis à', 'empecé a'],
              ['je continue à', 'sigo'],
              ['peindre', 'pintar'],
            ],
            ['fr-j-ai-arrete-de', 'fr-je-me-suis-mis-a', 'fr-je-continue-a', 'fr-peindre'],
            { id: 'fr.ex.zmzi0vgmnq3z1e' },
          ),
          ex.fillBlank(
            "J'ai arrêté ___ boire du café.",
            'Dejé de tomar café.',
            'de',
            ['à', 'pour'],
            ['fr-j-ai-arrete-de'],
            {
              id: 'fr.ex.pnlbwnz4u5p87w',
              explanation: 'Dejar de es arrêter de + infinitivo, como en español.',
            },
          ),
          ex.fillBlank(
            'Je continue ___ nager le samedi.',
            'Sigo nadando los sábados.',
            'à',
            ['pour', 'en'],
            ['fr-je-continue-a', 'fr-nager'],
            {
              id: 'fr.ex.stji1m7ce6a4pn',
              explanation:
                'Seguir + gerundio es continuer à + infinitivo: je continue à nager. (También existe continuer de, menos frecuente.)',
            },
          ),
          ex.fillBlank(
            "L'année dernière, je me suis ___ à peindre.",
            'El año pasado empecé a pintar.',
            'mis',
            ['mettre', 'continue'],
            ['fr-je-me-suis-mis-a', 'fr-peindre'],
            {
              id: 'fr.ex.4bnon8aun15a65',
              explanation:
                'Se mettre à en passé composé: je me suis mis à (una mujer: je me suis mise à). Después de suis va el participio mis.',
            },
          ),
          ex.listenChoice(
            "J'ai arrêté de jouer au foot.",
            ['Je continue à jouer au foot.', 'Je me suis mis à jouer au foot.'],
            ['fr-j-ai-arrete-de'],
            { id: 'fr.ex.0xap9xrn5zfpbd' },
          ),
          ex.orderWords(
            'Je continue à peindre le dimanche.',
            'Sigo pintando los domingos.',
            ['fr-je-continue-a', 'fr-peindre'],
            { id: 'fr.ex.yi65n6lw59nd8a' },
          ),
          question(
            'fr.ex.xjkcqh3qgppvyg',
            SALLE,
            '¿Qué dejó de hacer Théo hace años?',
            'Nadar',
            ['Correr por la mañana', 'Trabajar los lunes', 'Ir a la playa'],
            ['fr-j-ai-arrete-de', 'fr-nager'],
            'Théo dice «ça fait des années que je ne nage plus»: ne… plus es «ya no». Sigue corriendo por la mañana.',
          ),
          ex.translateWrite(
            'Dejé de mirar la tele por la noche.',
            "J'ai arrêté de regarder la télé le soir.",
            ['fr-j-ai-arrete-de'],
            {
              id: 'fr.ex.augrc55ds11h2m',
              acceptedAnswers: [
                "Le soir, j'ai arrêté de regarder la télé.",
                "J'ai arrêté de regarder la télé tous les soirs.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu as un nouveau loisir?',
            '¿Tienes un pasatiempo nuevo? Responde con «Oui, je me suis mis(e) à…» + infinitivo.',
            'Oui, je me suis mis à peindre.',
            [
              'Oui, je me suis mise à peindre.',
              'Oui, je me suis mis à courir.',
              'Oui, je me suis mise à courir.',
              'Oui, je me suis mis à nager.',
              'Oui, je me suis mise à nager.',
              'Oui, je me suis mis à danser.',
              'Oui, je me suis mise à danser.',
              'Oui, je me suis mis à cuisiner.',
              'Oui, je me suis mise à cuisiner.',
            ],
            ['fr-je-me-suis-mis-a'],
            { id: 'fr.ex.xt0gn408yw511r' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Je viens de…',
        objective:
          'Contar lo que acabas de hacer con venir de, y hablar de inscribirte y relajarte.',
        intro: {
          explanation:
            "Venir de + infinitivo es «acabar de»: je viens de manger (acabo de comer), il vient de partir. Ojo: venir de también significa venir de un lugar (je viens de Lyon); con un infinitivo detrás, siempre es el pasado reciente. S'inscrire (inscribirse) es pronominal: je vais m'inscrire, je me suis inscrit(e) à un cours, dans une équipe. Se détendre (relajarse) también: je me détends, pour me détendre. Delante de vocal, me se vuelve m': je viens de m'inscrire.",
          examples: [
            {
              target: "Je viens de m'inscrire à un cours de peinture.",
              base: 'Acabo de inscribirme en un curso de pintura.',
            },
            {
              target: 'Le soir, je regarde un film pour me détendre.',
              base: 'Por la noche miro una película para relajarme.',
            },
          ],
        },
        takeaways: [
          'Cuentas lo que acabas de hacer con je viens de + infinitivo.',
          "Usas s'inscrire y se détendre con el pronombre correcto (m', te, se).",
        ],
        exercises: [
          ex.translationChoice(
            'je viens de',
            'acabo de',
            ['dejé de', 'sigo', 'empiezo a'],
            ['fr-je-viens-de'],
            { id: 'fr.ex.yrstppt8xjyew5' },
          ),
          ex.matchPairs(
            [
              ['je viens de', 'acabo de'],
              ["s'inscrire", 'inscribirse'],
              ['se détendre', 'relajarse'],
              ["s'entraîner", 'entrenar'],
            ],
            ['fr-je-viens-de', 'fr-s-inscrire', 'fr-se-detendre', 'fr-s-entrainer'],
            { id: 'fr.ex.n2qroyitv6g890' },
          ),
          ex.fillBlank(
            "Je viens ___ m'inscrire dans une équipe.",
            'Acabo de inscribirme en un equipo.',
            'de',
            ['à', 'que'],
            ['fr-je-viens-de', 'fr-s-inscrire'],
            {
              id: 'fr.ex.ywcokvfjjir09p',
              explanation: "Acabar de es venir de + infinitivo: je viens de m'inscrire.",
            },
          ),
          ex.fillBlank(
            'Le soir, je regarde un film pour me ___.',
            'Por la noche miro una película para relajarme.',
            'détendre',
            ['inscrire', 'courir'],
            ['fr-se-detendre'],
            {
              id: 'fr.ex.htfaeima5ztgfh',
              skill: 'vocabulary',
              explanation:
                "Relajarse es se détendre: pour me détendre. «Me inscrire» tendría que ser m'inscrire, y courir no es pronominal.",
            },
          ),
          ex.listenChoice(
            "Je viens de m'inscrire.",
            ["Je vais m'inscrire.", "Je veux m'inscrire."],
            ['fr-je-viens-de', 'fr-s-inscrire'],
            {
              id: 'fr.ex.4dl7m69ywymv82',
              explanation:
                'Je viens de (acabo de) es pasado reciente; je vais (voy a) es futuro y je veux (quiero) es un deseo.',
            },
          ),
          question(
            'fr.ex.4ou3pd0ua9xavg',
            COUREUSE,
            '¿Hace cuánto que Élodie corre?',
            'Quince años: empezó en la universidad',
            ['Cinco años', 'Desde el año pasado', 'Seis meses'],
            ['fr-ca-fait-que', 'fr-je-me-suis-mis-a', 'fr-je-continue-a'],
            "Élodie dice «Ça fait quinze ans. Je me suis mise à courir à l'université».",
          ),
          question(
            'fr.ex.jmcr2t194qywa0',
            COUREUSE,
            '¿Para qué corre Élodie?',
            'Para relajarse',
            ['Para ganar dinero', 'Para conocer gente', 'Porque se lo pidió su médico'],
            ['fr-se-detendre'],
            "Élodie dice «Courir, c'est ma façon de me détendre».",
          ),
          question(
            'fr.ex.wpw3yji69jqpqy',
            MAISON,
            '¿Dónde y cuándo te inscribes en la Maison de la culture?',
            'En la recepción, antes del 15 de enero',
            ['En línea, cuando quieras', 'Por teléfono, los domingos', 'En la primera clase'],
            ['fr-s-inscrire'],
            "El anuncio dice «Inscrivez-vous à l'accueil avant le 15 janvier». El primer curso es gratis, pero la inscripción es en la recepción.",
          ),
          ex.translateWrite(
            'Acabo de inscribirme en el gimnasio.',
            "Je viens de m'inscrire à la salle de sport.",
            ['fr-je-viens-de', 'fr-s-inscrire', 'fr-la-salle-de-sport'],
            {
              id: 'fr.ex.1typsjhzn7lohp',
              acceptedAnswers: [
                "Je viens de m'inscrire dans une salle de sport.",
                "Je viens de m'inscrire dans la salle de sport.",
                "Je viens de m'inscrire à une salle de sport.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu fais pour te détendre?",
            '¿Qué haces para relajarte? Responde con «Pour me détendre, je…».',
            'Pour me détendre, je nage.',
            [
              'Pour me détendre, je cours.',
              'Pour me détendre, je peins.',
              'Pour me détendre, je danse.',
              'Pour me détendre, je regarde un film.',
              "Pour me détendre, j'écoute de la musique.",
              'Je nage pour me détendre.',
              'Je cours pour me détendre.',
              "J'écoute de la musique pour me détendre.",
            ],
            ['fr-se-detendre'],
            { id: 'fr.ex.m5tfcoqmmtyri9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: "Du sport? J'en fais",
        objective:
          'Responder sobre tus actividades con el pronombre en, y decir qué haces para no aburrirte.',
        intro: {
          explanation:
            "Con actividades se usa faire du / de la / des: faire du sport, faire de la randonnée (hacer senderismo), faire de la danse. Para no repetir la actividad, en reemplaza a du / de la / des + sustantivo y va delante del verbo: Tu fais du sport? — Oui, j'en fais tous les jours. En la negación, ne… pas rodea a en y al verbo: je n'en fais pas, je n'en fais plus. S'ennuyer (aburrirse) cambia la y por i delante de una e muda: je m'ennuie, tu t'ennuies, pero vous vous ennuyez.",
          examples: [
            {
              target: "Tu fais du sport? — Oui, j'en fais tous les jours.",
              base: '¿Haces deporte? — Sí, hago todos los días.',
            },
            {
              target: "Le dimanche, je ne m'ennuie jamais: je fais de la randonnée.",
              base: 'Los domingos nunca me aburro: hago senderismo.',
            },
          ],
        },
        takeaways: [
          "Respondes sobre tus actividades con en: j'en fais, je n'en fais pas.",
          "Hablas de la randonnée y dices que no te aburres con je ne m'ennuie pas.",
        ],
        exercises: [
          ex.translationChoice(
            "s'ennuyer",
            'aburrirse',
            ['enojarse', 'cansarse', 'relajarse'],
            ['fr-s-ennuyer'],
            { id: 'fr.ex.j148xmaqdnp27d' },
          ),
          ex.matchPairs(
            [
              ['la randonnée', 'el senderismo'],
              ["s'ennuyer", 'aburrirse'],
              ['le loisir', 'el pasatiempo'],
              ['je continue à', 'sigo'],
            ],
            ['fr-la-randonnee', 'fr-s-ennuyer', 'fr-le-loisir', 'fr-je-continue-a'],
            { id: 'fr.ex.7hm4529tyrzxl1' },
          ),
          ex.fillBlank(
            "Tu fais du sport? — Oui, j'___ fais tous les jours.",
            '¿Haces deporte? — Sí, hago todos los días.',
            'en',
            ['y', 'le'],
            ['fr-le-loisir'],
            {
              id: 'fr.ex.bkkyjrjf9ubery',
              explanation:
                "En reemplaza a du sport: j'en fais. Y reemplaza un lugar (j'y vais) y le, un objeto directo con el artículo le.",
            },
          ),
          ex.fillBlank(
            'Le week-end, on fait de la ___ à la montagne.',
            'Los fines de semana hacemos senderismo en la montaña.',
            'randonnée',
            ['salle', 'équipe'],
            ['fr-la-randonnee'],
            {
              id: 'fr.ex.wbbobsfpbg6whu',
              skill: 'vocabulary',
              explanation:
                "En la montaña se hace senderismo: faire de la randonnée. «Faire de la salle» o «de l'équipe» no existen.",
            },
          ),
          ex.fillBlank(
            "Le dimanche, je ne m'___ jamais.",
            'Los domingos nunca me aburro.',
            'ennuie',
            ['ennuyer', 'détendre'],
            ['fr-s-ennuyer'],
            {
              id: 'fr.ex.3dtpgv6jp1qggd',
              explanation:
                "Con je, s'ennuyer se conjuga je m'ennuie (la y pasa a i). Después de je no va el infinitivo.",
            },
          ),
          ex.listenChoice(
            'Tu fais de la randonnée?',
            ['Tu fais de la danse?', 'Tu fais du sport?'],
            ['fr-la-randonnee'],
            { id: 'fr.ex.aj2xlvo0ecs65z' },
          ),
          question(
            'fr.ex.gv4iypv4ezkmcz',
            FORUM,
            '¿Qué empezó a hacer Léna en enero?',
            'A pintar, y ahora pinta todos los domingos',
            ['A correr con su equipo', 'A tocar la guitarra', 'A hacer senderismo'],
            ['fr-je-me-suis-mis-a', 'fr-peindre', 'fr-la-randonnee', 'fr-s-ennuyer'],
            'Léna escribe «Je me suis mise à peindre en janvier. Maintenant, je peins tous les dimanches».',
          ),
          question(
            'fr.ex.3xmhbsbf3ikyws',
            FORUM,
            '¿Por qué Julie ya no se aburre los fines de semana?',
            'Porque juega en un equipo de vóleibol',
            [
              'Porque mira series hasta tarde',
              'Porque trabaja los sábados',
              'Porque hace senderismo',
            ],
            ['fr-s-ennuyer', 'fr-l-equipe', 'fr-s-inscrire', 'fr-j-ai-arrete-de'],
            "Julie escribe «je me suis inscrite dans une équipe de volley. Ça fait six mois que je joue et je ne m'ennuie plus le week-end». Dejó las series.",
          ),
          ex.translateWrite(
            'Hago senderismo todos los fines de semana.',
            'Je fais de la randonnée tous les week-ends.',
            ['fr-la-randonnee'],
            {
              id: 'fr.ex.ladwbz9fiiw89d',
              acceptedAnswers: [
                'Tous les week-ends, je fais de la randonnée.',
                'Je fais de la randonnée chaque week-end.',
                'On fait de la randonnée tous les week-ends.',
              ],
            },
          ),
          ex.shortAnswer(
            'Tu fais du sport?',
            "Responde con el pronombre en: «Oui, j'en fais…» o «Non, je n'en fais pas».",
            "Oui, j'en fais tous les jours.",
            [
              "Oui, j'en fais.",
              "Oui, j'en fais souvent.",
              "Oui, j'en fais parfois.",
              "Oui, j'en fais le week-end.",
              "Oui, j'en fais tous les week-ends.",
              "Oui, j'en fais deux fois par semaine.",
              "Oui, j'en fais trois fois par semaine.",
              "Non, je n'en fais pas.",
              "Non, je n'en fais jamais.",
              "Non, je n'en fais plus.",
            ],
            ['fr-le-loisir'],
            { id: 'fr.ex.6az5p8sx4ew8k6' },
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
export const FR_B1_U02_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.loisir',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u02-l05',
    title: 'Mi pasatiempo',
    instructions:
      "Escribe sobre tu pasatiempo (real o inventado): qué haces, cuánto hace que lo haces y cuándo sueles hacerlo. Usa ça fait… que (o depuis), avoir l'habitude de y al menos un cambio: algo que dejaste, empezaste, sigues o acabas de hacer (arrêter de, se mettre à, continuer à, venir de).",
    prompts: [
      'Quel est ton loisir préféré?',
      "Ça fait combien de temps que tu en fais? Tu as l'habitude d'en faire quand?",
    ],
    glossary: [{ term: 'les Pyrénées', meaning: 'los Pirineos' }],
    requirements: [
      {
        id: 'duration',
        label: 'Dices cuánto hace con ça fait… que o con depuis',
        kind: 'pattern',
        patterns: [['ça', 'fait'], ['depuis']],
      },
      {
        id: 'habit',
        label: "Usas avoir l'habitude de (j'ai l'habitude de…)",
        kind: 'pattern',
        patterns: [["l'habitude"]],
      },
      {
        id: 'change',
        label: 'Usas arrêter de, se mettre à, continuer à o venir de',
        kind: 'pattern',
        patterns: [['arrêté|arrête'], ['mis|mise', 'à'], ['continue', 'à'], ['viens|vient', 'de']],
      },
      ...common(5),
    ],
    model:
      "Mon loisir préféré, c'est la randonnée. Ça fait cinq ans que j'en fais avec mon équipe de Toulouse. J'ai l'habitude de partir le samedi matin, à la montagne. Avant, je jouais au foot, mais j'ai arrêté: j'avais mal au dos. L'année dernière, je me suis mise à peindre aussi: je peins les montagnes que je vois. Je ne m'ennuie jamais le week-end! Je viens de m'inscrire à une randonnée de trois jours dans les Pyrénées.",
    checklist: [
      'Digo cuánto hace que hago mi pasatiempo (ça fait… que, depuis) con el verbo en presente.',
      "Cuento mis costumbres con j'ai l'habitude de + infinitivo.",
      "Cuento un cambio: j'ai arrêté de, je me suis mis(e) à, je continue à o je viens de.",
    ],
  },
];
