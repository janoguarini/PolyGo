import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U8 «Tecnología y comunicación» (docs/FR_B1.md §3): los pronombres relativos qui / que
 * (repaso), où para el lugar y el tiempo (le jour où: nunca «le jour que»), dont (l'appli dont je te
 * parle: de + algo), ce qui / ce que (lo que) y celui qui / celle que (el que, la que); repaso de los
 * pronombres de objeto con dos pronombres (je te l'envoie, je le lui envoie). Vocabulario de apps y
 * aparatos: les réseaux sociaux, publier, partager, supprimer, le commentaire, l'appel vidéo, le
 * fichier, le lien, enregistrer, la batterie, recharger, le chargeur, mettre à jour, l'utilisateur.
 * Variante: francés estándar de Francia; el servicio técnico trata de vous, los hermanos se tutean.
 * Pronunciación: ce qui / ce que (la i y la e se distinguen bien); dont con n nasal y sin t final.
 * Diferencia con el español: «se lo mando» es je le lui envoie (el francés no cambia lui por «se»), y
 * «el día en que» es le jour où.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const FRERES = dialogue(
  'fr.stim.b1-u8-freres',
  'Inès encuentra a su hermano menor, Lucas, con el celular a medianoche.',
  [
    ['Inès', 'Lucas, tu es encore sur ton portable? Il est minuit!'],
    ['Lucas', "Je regarde les commentaires sur la photo que j'ai publiée ce soir."],
    [
      'Inès',
      "Tu passes ta vie sur les réseaux sociaux. Ce qui m'inquiète, c'est que tu ne dors pas assez.",
    ],
    ['Lucas', "Mais tous mes copains sont en ligne le soir! Et moi, j'aime partager mes photos."],
    [
      'Inès',
      "D'accord, mais pense à ce que tu publies. Un jour, un patron va peut-être lire tout ça.",
    ],
    ['Lucas', 'Tu as raison. Je vais supprimer la photo de la fête.'],
    ['Inès', 'Bonne idée. Et maintenant, recharge ton portable et dors!'],
  ],
  FR_B1_RATE,
);

const AVIS = reading(
  'fr.stim.b1-u8-avis',
  'post',
  'Nadia publica en un foro su opinión sobre una app para aprender idiomas.',
  [
    "J'utilise Lingo depuis six mois: c'est l'appli dont tous mes amis parlent.",
    "C'est une appli gratuite: on parle avec des utilisateurs qui habitent au Québec, au Sénégal ou en Belgique.",
    "Ce que j'aime le plus, ce sont les appels vidéo de dix minutes.",
    'On peut aussi enregistrer les mots et les écouter dans le métro.',
    "L'inconvénient, c'est la batterie: après une heure, mon portable est à vingt pour cent.",
    'Je la recommande si vous voulez parler une langue sans payer.',
  ],
  { from: 'Nadia', title: 'Lingo: mon avis' },
);

const SERVICE = dialogue(
  'fr.stim.b1-u8-service',
  'Nadia llama al servicio técnico porque su celular no funciona. Yanis la atiende y la trata de vous.',
  [
    ['Yanis', "Service client, bonjour. Qu'est-ce qui ne marche pas?"],
    [
      'Nadia',
      'Bonjour, monsieur. Mon portable ne marche plus: je ne peux pas recharger la batterie.',
    ],
    ['Yanis', "C'est le chargeur que vous avez reçu avec le portable?"],
    ['Nadia', "Non, c'est celui que j'ai acheté au supermarché."],
    [
      'Yanis',
      "Alors, le problème, c'est peut-être le chargeur. Essayez avec celui que vous avez reçu.",
    ],
    ['Nadia', "D'accord. Et ensuite?"],
    [
      'Yanis',
      "Ensuite, mettez à jour votre portable: c'est ce que je conseille à tous les clients.",
    ],
    ['Nadia', 'Et si ça ne marche pas?'],
    ['Yanis', 'Alors appelez-nous, et on va trouver une solution.'],
  ],
  FR_B1_RATE,
);

const INSTRUCTIONS = reading(
  'fr.stim.b1-u8-appel',
  'directions',
  'Chloé, que vive en Burdeos, les explica a sus abuelos cómo hacer la videollamada del domingo.',
  [
    "D'abord, rechargez l'ordinateur: un appel vidéo, ça prend beaucoup de batterie.",
    "Ensuite, ouvrez l'appli dont je vous ai parlé.",
    "Si l'appli n'est pas à jour, il faut la mettre à jour.",
    'Après, cliquez sur le lien que je vous ai envoyé par message.',
    "Celui qui parle est en grand sur l'écran.",
    'Si ça ne marche pas, appelez-moi sur mon portable. Bisous, Chloé',
  ],
  { from: 'Chloé', title: 'Appel vidéo du dimanche' },
);

export const FR_B1_U08: FrUnitDef = {
  names: ['Yanis', 'Lingo', 'Québec', 'Sénégal', 'Belgique'],
  support: [
    // participios y presentes nuevos
    'publié',
    'publies',
    'supprimé',
    'partagé',
    'partage',
    'utilise',
    // imperativos
    'recharge',
    'rechargez',
    'ouvrez',
    'mettez',
    'cliquez',
    'clique',
  ],
  unit: {
    position: 8,
    title: 'Tecnología y comunicación',
    titleEn: 'Technologie et communication',
    description:
      "Describir apps y aparatos con los relativos (qui, que, où, dont, ce que, celui qui), pedir ayuda técnica cuando el celular no funciona, hablar de las redes sociales y mandar archivos y enlaces con dos pronombres (je te l'envoie).",
    emoji: '📱',
    objective:
      'Puedes describir apps y aparatos, pedir ayuda técnica cuando algo no funciona, explicar cómo hacer una videollamada y hablar de lo que publicas y compartes en las redes sociales.',
    grammar: {
      title: 'Los relativos: qui, que, où, dont · ce qui / ce que · celui qui / celle que',
      explanation:
        "Qui es sujeto (une appli qui marche bien) y que es objeto, con otro sujeto después (l'appli que j'utilise); que se elide: qu'on. Où sirve para el lugar (la ville où j'habite) y también para el tiempo, donde el español dice «en que»: le jour où j'ai acheté mon portable (nunca «le jour que»). Dont reemplaza a de + algo: on parle de l'appli → l'appli dont on parle (la app de la que hablamos). Ce qui y ce que significan «lo que»: ce qui va directamente delante del verbo (ce qui m'inquiète, lo que me preocupa) y ce que, delante de un sujeto (ce que tu publies, lo que publicas). Celui qui / celle qui (el que, la que) y celui que / celle que concuerdan con lo que reemplazan: le chargeur → celui que j'ai acheté; la photo → celle que j'ai publiée. Repaso: con dos pronombres, el orden es me / te / nous / vous + le / la / les + lui / leur: je te l'envoie (te lo mando), je le lui envoie (se lo mando).",
      examples: [
        { target: "C'est l'appli dont je te parle.", base: 'Es la app de la que te hablo.' },
        { target: 'Pense à ce que tu publies.', base: 'Piensa en lo que publicas.' },
        {
          target: "C'était le jour où j'ai reçu mon premier portable.",
          base: 'Era el día en que recibí mi primer celular.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U8), apoyo en español neutro con tú. Sin revisión nativa. Revisar: «dont» traducido como «del que» (también «de la que», «cuyo», aceptados) y sólo enseñado con parler de; «celui qui» como palabra, con celle qui / celui que / celle que como formas aceptadas; «le jour où» frente a «le jour que» (incorrecto en el estándar); «recharger» para «cargar» el celular (también se oye «charger»); «mettre à jour» frente a «actualiser»; «enregistrer» como «guardar» (un archivo) y «grabar»; «l'appel vidéo» (también «la visio», coloquial, no enseñado); «le lien» y «cliquer sur» (cliquez, clique sólo como apoyo); «les réseaux sociaux» sólo en plural (réseau en singular no se usa); «l'appli» (no «l'application») como en el A2; el servicio técnico dice «Service client» sin artículo; «un appel vidéo, ça prend beaucoup de batterie» (registro oral, con ça).",
    },
    words: [
      w(
        'fr-ce-que',
        'ce que',
        'lo que',
        'Pense à ce que tu publies.',
        'Piensa en lo que publicas.',
        ['b1', 'relatives'],
        { acceptedTexts: ['ce qui'] },
      ),
      w(
        'fr-dont',
        'dont',
        'del que',
        "C'est l'appli dont je te parle.",
        'Es la app de la que te hablo.',
        ['b1', 'relatives'],
        { acceptedTranslations: ['de la que', 'de lo que', 'cuyo'] },
      ),
      w(
        'fr-celui-qui',
        'celui qui',
        'el que',
        "Celui qui parle, c'est mon frère.",
        'El que habla es mi hermano.',
        ['b1', 'relatives'],
        { acceptedTexts: ['celle qui', 'celui que', 'celle que'] },
      ),
      w(
        'fr-l-utilisateur',
        "l'utilisateur",
        'el usuario',
        "Cette appli a beaucoup d'utilisateurs.",
        'Esta app tiene muchos usuarios.',
        ['b1', 'technology', 'm'],
        { acceptedTexts: ["l'utilisatrice"] },
      ),
      w(
        'fr-les-reseaux-sociaux',
        'les réseaux sociaux',
        'las redes sociales',
        'Je passe trop de temps sur les réseaux sociaux.',
        'Paso demasiado tiempo en las redes sociales.',
        ['b1', 'technology', 'm'],
        { emoji: '🌐' },
      ),
      w(
        'fr-publier',
        'publier',
        'publicar',
        'Je vais publier les photos du voyage.',
        'Voy a publicar las fotos del viaje.',
        ['b1', 'technology', 'verbs'],
        { acceptedTranslations: ['postear', 'subir'] },
      ),
      w(
        'fr-partager',
        'partager',
        'compartir',
        "J'aime partager mes photos avec ma famille.",
        'Me gusta compartir mis fotos con mi familia.',
        ['b1', 'technology', 'verbs'],
      ),
      w(
        'fr-l-appel-video',
        "l'appel vidéo",
        'la videollamada',
        'Je fais un appel vidéo avec ma mère tous les dimanches.',
        'Hago una videollamada con mi mamá todos los domingos.',
        ['b1', 'technology', 'm'],
        { emoji: '📹' },
      ),
      w(
        'fr-le-fichier',
        'le fichier',
        'el archivo',
        "Je t'ai envoyé le fichier par mail.",
        'Te mandé el archivo por mail.',
        ['b1', 'technology', 'm'],
        { emoji: '📁' },
      ),
      w(
        'fr-la-batterie',
        'la batterie',
        'la batería',
        'Ma batterie est à cinq pour cent.',
        'Mi batería está al cinco por ciento.',
        ['b1', 'technology', 'f'],
        { emoji: '🔋' },
      ),
      w(
        'fr-recharger',
        'recharger',
        'cargar',
        'Il faut recharger la batterie tous les soirs.',
        'Hay que cargar la batería todas las noches.',
        ['b1', 'technology', 'verbs'],
        { acceptedTranslations: ['recargar'] },
      ),
      w(
        'fr-mettre-a-jour',
        'mettre à jour',
        'actualizar',
        "Il faut mettre à jour l'appli.",
        'Hay que actualizar la app.',
        ['b1', 'technology', 'verbs'],
      ),
      w(
        'fr-supprimer',
        'supprimer',
        'borrar',
        "J'ai supprimé la photo de la fête.",
        'Borré la foto de la fiesta.',
        ['b1', 'technology', 'verbs'],
        { acceptedTranslations: ['eliminar'] },
      ),
      w(
        'fr-le-lien',
        'le lien',
        'el enlace',
        "Clique sur le lien que je t'ai envoyé.",
        'Haz clic en el enlace que te mandé.',
        ['b1', 'technology', 'm'],
        { emoji: '🔗', acceptedTranslations: ['el link', 'el vínculo'] },
      ),
      w(
        'fr-le-commentaire',
        'le commentaire',
        'el comentario',
        'Merci pour ton commentaire!',
        '¡Gracias por tu comentario!',
        ['b1', 'technology', 'm'],
        { emoji: '💬' },
      ),
      w(
        'fr-enregistrer',
        'enregistrer',
        'guardar',
        "N'oublie pas d'enregistrer le fichier.",
        'No te olvides de guardar el archivo.',
        ['b1', 'technology', 'verbs'],
        { emoji: '💾', acceptedTranslations: ['grabar'] },
      ),
      w(
        'fr-le-chargeur',
        'le chargeur',
        'el cargador',
        'Tu as ton chargeur? Je dois recharger mon portable.',
        '¿Tienes tu cargador? Tengo que cargar mi celular.',
        ['b1', 'technology', 'm'],
        { emoji: '🔌' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ce que je publie',
        objective: 'Decir «lo que» con ce qui y ce que y hablar de las redes sociales.',
        intro: {
          explanation:
            "Ce qui y ce que significan «lo que». Ce qui va directamente delante del verbo, porque es su sujeto: ce qui m'inquiète (lo que me preocupa). Ce que va delante de otro sujeto (je, tu, on…): ce que tu publies (lo que publicas). Truco: si después viene je, tu, il u on, es ce que. Les réseaux sociaux (las redes sociales) es masculino plural: réseau → réseaux, social → sociaux. En las redes se publie (publier), se partage (partager, compartir), se supprime (supprimer, borrar) y se escribe un commentaire (masculino).",
          examples: [
            { target: 'Pense à ce que tu publies.', base: 'Piensa en lo que publicas.' },
            {
              target: "J'aime partager mes photos avec ma famille.",
              base: 'Me gusta compartir mis fotos con mi familia.',
            },
          ],
        },
        takeaways: [
          'Dices «lo que» con ce qui (delante del verbo) y ce que (delante de un sujeto).',
          'Hablas de lo que publicas, compartes y borras en las redes sociales.',
        ],
        exercises: [
          ex.translationChoice('ce que', 'lo que', ['el que', 'del que', 'porque'], ['fr-ce-que'], {
            id: 'fr.ex.ceewegyv8e8nk7',
          }),
          ex.matchPairs(
            [
              ['les réseaux sociaux', 'las redes sociales'],
              ['publier', 'publicar'],
              ['partager', 'compartir'],
              ['le commentaire', 'el comentario'],
            ],
            ['fr-les-reseaux-sociaux', 'fr-publier', 'fr-partager', 'fr-le-commentaire'],
            { id: 'fr.ex.l5r27k5ea3gz80' },
          ),
          ex.fillBlank(
            'Pense à ___ tu publies.',
            'Piensa en lo que publicas.',
            'ce que',
            ['ce qui', 'qui'],
            ['fr-ce-que', 'fr-publier'],
            {
              id: 'fr.ex.g355dnrs54i9m2',
              explanation:
                'Después viene un sujeto (tu), así que es ce que: lo que tú publicas. Ce qui va directamente delante de un verbo.',
            },
          ),
          ex.fillBlank(
            "___ m'inquiète, c'est que tu ne dors pas assez.",
            'Lo que me preocupa es que no duermes lo suficiente.',
            'Ce qui',
            ['Ce que', 'Qui'],
            ['fr-ce-que'],
            {
              id: 'fr.ex.n9215nu3gknghs',
              explanation:
                "Ce qui es el sujeto de m'inquiète: va directamente delante del verbo. Ce que necesita otro sujeto después (ce que je pense).",
            },
          ),
          ex.listenChoice(
            "J'ai supprimé la photo d'hier.",
            ["J'ai publié la photo d'hier.", "J'ai partagé la photo d'hier."],
            ['fr-supprimer'],
            { id: 'fr.ex.u7cstsqnmfstyg' },
          ),
          question(
            'fr.ex.p35gt1etp099fb',
            FRERES,
            '¿Qué está haciendo Lucas a medianoche?',
            'Mira los comentarios de una foto que publicó.',
            [
              'Publica una foto de la fiesta.',
              'Hace una videollamada con sus amigos.',
              'Juega con la computadora.',
            ],
            ['fr-le-commentaire', 'fr-publier'],
            "Lucas dice «Je regarde les commentaires sur la photo que j'ai publiée ce soir».",
          ),
          question(
            'fr.ex.992jnbj4m9ijec',
            FRERES,
            '¿Qué le preocupa a Inès?',
            'Que Lucas no duerme lo suficiente.',
            [
              'Que Lucas publica fotos de ella.',
              'Que Lucas no tiene amigos.',
              'Que Lucas gasta mucho dinero.',
            ],
            ['fr-ce-que', 'fr-les-reseaux-sociaux'],
            "Inès dice «Ce qui m'inquiète, c'est que tu ne dors pas assez».",
          ),
          question(
            'fr.ex.ok67w4ihlq7nsl',
            FRERES,
            '¿Qué decide hacer Lucas al final?',
            'Borrar la foto de la fiesta.',
            [
              'Compartir la foto con sus amigos.',
              'Cerrar sus redes sociales.',
              'Publicar otra foto.',
            ],
            ['fr-supprimer', 'fr-partager'],
            'Lucas dice «Tu as raison. Je vais supprimer la photo de la fête».',
          ),
          ex.translateWrite(
            'Me gusta lo que publicas.',
            "J'aime ce que tu publies.",
            ['fr-ce-que', 'fr-publier'],
            {
              id: 'fr.ex.kbxiule5awjatm',
              acceptedAnswers: [
                "J'aime bien ce que tu publies.",
                "J'adore ce que tu publies.",
                "J'aime beaucoup ce que tu publies.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu fais sur les réseaux sociaux?",
            'Di que compartes fotos con tu familia (empieza con «Je partage»).',
            'Je partage des photos avec ma famille.',
            [
              'Je partage des photos avec ma famille',
              'Je partage mes photos avec ma famille.',
              'Je partage des photos avec toute ma famille.',
              'Je partage mes photos avec toute ma famille.',
            ],
            ['fr-partager', 'fr-les-reseaux-sociaux'],
            { id: 'fr.ex.pdt59bhqr8wcev' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: "L'appli dont je te parle",
        objective: 'Usar dont con parler de y hablar de apps, usuarios y videollamadas.',
        intro: {
          explanation:
            "Dont reemplaza a de + algo. Se dice parler de quelque chose, así que: on parle de l'appli → l'appli dont on parle (la app de la que hablamos). En español cambia según el caso (del que, de la que, de lo que); en francés siempre es dont, invariable. L'utilisateur (el usuario; una mujer, l'utilisatrice) es masculino. Una videollamada es un appel vidéo, masculino: faire un appel vidéo. Enregistrer es guardar (un archivo, una foto) y también grabar.",
          examples: [
            { target: "C'est l'appli dont je te parle.", base: 'Es la app de la que te hablo.' },
            {
              target: 'Je fais un appel vidéo avec ma mère tous les dimanches.',
              base: 'Hago una videollamada con mi mamá todos los domingos.',
            },
          ],
        },
        takeaways: [
          "Dices «del que / de la que» con dont: l'appli dont je te parle.",
          'Hablas de usuarios, videollamadas y de guardar lo que te interesa.',
        ],
        exercises: [
          ex.translationChoice('dont', 'del que', ['lo que', 'el que', 'donde'], ['fr-dont'], {
            id: 'fr.ex.bq5zvu6bytrfgu',
          }),
          ex.matchPairs(
            [
              ['dont', 'del que'],
              ["l'utilisateur", 'el usuario'],
              ["l'appel vidéo", 'la videollamada'],
              ['enregistrer', 'guardar'],
            ],
            ['fr-dont', 'fr-l-utilisateur', 'fr-l-appel-video', 'fr-enregistrer'],
            { id: 'fr.ex.f3uxefqgckuuo8' },
          ),
          ex.fillBlank(
            "C'est l'appli ___ je te parle.",
            'Es la app de la que te hablo.',
            'dont',
            ['que', 'qui'],
            ['fr-dont'],
            {
              id: 'fr.ex.zki12cft9wxcia',
              explanation:
                "Se dice parler de quelque chose: el de se convierte en dont. «L'appli que je te parle» es un error frecuente.",
            },
          ),
          ex.listenChoice(
            'Je fais un appel vidéo avec mes parents.',
            ['Je fais un appel vidéo avec mes amis.', "J'envoie un message à mes parents."],
            ['fr-l-appel-video'],
            { id: 'fr.ex.6wl8jcsepblk4p' },
          ),
          question(
            'fr.ex.x4bteqnrig11cd',
            AVIS,
            '¿Qué es lo que más le gusta a Nadia de Lingo?',
            'Las videollamadas de diez minutos.',
            ['Las lecciones de gramática.', 'Los juegos con amigos.', 'Las fotos de otros países.'],
            ['fr-ce-que', 'fr-l-appel-video'],
            "Nadia escribe «Ce que j'aime le plus, ce sont les appels vidéo de dix minutes».",
          ),
          question(
            'fr.ex.cb7wggbxb4cxg5',
            AVIS,
            '¿Con quién se habla en Lingo?',
            'Con usuarios que viven en Quebec, Senegal o Bélgica.',
            [
              'Con profesores de París.',
              'Sólo con los amigos de Nadia.',
              'Con usuarios que viven en España.',
            ],
            ['fr-l-utilisateur', 'fr-dont'],
            "Escribe «on parle avec des utilisateurs qui habitent au Québec, au Sénégal ou en Belgique», y es «l'appli dont tous mes amis parlent».",
          ),
          question(
            'fr.ex.77tfwvpnzdkmcd',
            AVIS,
            '¿Qué desventaja tiene la app?',
            'Gasta mucha batería.',
            ['Es cara.', 'No funciona en el metro.', 'No se pueden guardar las palabras.'],
            ['fr-la-batterie', 'fr-enregistrer'],
            "Nadia escribe «L'inconvénient, c'est la batterie: après une heure, mon portable est à vingt pour cent».",
          ),
          ex.fillBlank(
            'Tu peux ___ la photo sur ton portable.',
            'Puedes guardar la foto en tu celular.',
            'enregistrer',
            ['supprimer', 'publier'],
            ['fr-enregistrer'],
            {
              id: 'fr.ex.77qnt4g3jp4r33',
              skill: 'vocabulary',
              explanation:
                'Guardar (un archivo, una foto) es enregistrer. Supprimer es borrar y publier, publicar.',
            },
          ),
          ex.translateWrite(
            'Es la app de la que te hablo.',
            "C'est l'appli dont je te parle.",
            ['fr-dont'],
            {
              id: 'fr.ex.f842b2dmtgcaa8',
              acceptedAnswers: [
                "C'est l'appli dont je vous parle.",
                "C'est l'appli dont je parle.",
              ],
            },
          ),
          ex.shortAnswer(
            'Tu fais souvent des appels vidéo?',
            'Di que haces una videollamada con tus padres todos los domingos.',
            'Je fais un appel vidéo avec mes parents tous les dimanches.',
            [
              'Je fais un appel vidéo avec mes parents tous les dimanches',
              'Oui, je fais un appel vidéo avec mes parents tous les dimanches.',
              'Tous les dimanches, je fais un appel vidéo avec mes parents.',
              'Le dimanche, je fais un appel vidéo avec mes parents.',
              'Oui, avec mes parents, tous les dimanches.',
            ],
            ['fr-l-appel-video'],
            { id: 'fr.ex.0dqscwadtby4au' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Le jour où…',
        objective: 'Usar où para el lugar y el tiempo, y celui qui / celle que.',
        intro: {
          explanation:
            "Où sirve para los lugares (la ville où j'habite) y también para el tiempo: le jour où (el día en que), le mois où, l'année où. Nunca se dice «le jour que». Celui qui / celle qui significan «el que / la que» cuando sigue un verbo; celui que / celle que, cuando sigue un sujeto. Concuerdan con lo que reemplazan: le fichier → celui, la photo → celle. Le fichier es el archivo.",
          examples: [
            {
              target: "C'était le jour où j'ai reçu mon premier portable.",
              base: 'Era el día en que recibí mi primer celular.',
            },
            {
              target: "Quel fichier? Celui que je t'ai envoyé hier.",
              base: '¿Qué archivo? El que te mandé ayer.',
            },
          ],
        },
        takeaways: [
          'Dices «el día en que» con le jour où.',
          'Señalas «el que / la que» con celui qui, celle que y compañía.',
        ],
        exercises: [
          ex.translationChoice(
            'celui qui',
            'el que',
            ['lo que', 'del que', 'el mismo'],
            ['fr-celui-qui'],
            { id: 'fr.ex.ul967a6gc6fmjn' },
          ),
          ex.fillBlank(
            "C'était le jour ___ j'ai reçu mon premier portable.",
            'Era el día en que recibí mi primer celular.',
            'où',
            ['que', 'dont'],
            ['fr-celui-qui'],
            {
              id: 'fr.ex.c1fucvk6mgvk3u',
              explanation:
                "Con una expresión de tiempo (le jour, le mois, l'année), el relativo es où: le jour où. «Le jour que» es un error.",
            },
          ),
          ex.matchPairs(
            [
              ['celui qui', 'el que'],
              ['le fichier', 'el archivo'],
              ['dont', 'del que'],
              ['ce que', 'lo que'],
            ],
            ['fr-celui-qui', 'fr-le-fichier', 'fr-dont', 'fr-ce-que'],
            { id: 'fr.ex.ez6olp934l5mbq' },
          ),
          ex.listenChoice(
            "Celui qui parle, c'est mon frère.",
            ["Celle qui parle, c'est ma sœur.", "Celui que tu vois, c'est mon frère."],
            ['fr-celui-qui'],
            { id: 'fr.ex.jhymt5xn04wni2' },
          ),
          ex.fillBlank(
            "Quel fichier? ___ que je t'ai envoyé hier.",
            '¿Qué archivo? El que te mandé ayer.',
            'Celui',
            ['Celle', 'Ce'],
            ['fr-celui-qui', 'fr-le-fichier'],
            {
              id: 'fr.ex.zhhrqno1q4o1tu',
              explanation:
                'Le fichier es masculino, así que es celui. Celle reemplaza a un femenino (la photo) y ce que es «lo que», no «el que».',
            },
          ),
          ex.fillBlank(
            "La photo? C'est ___ que j'ai publiée hier.",
            '¿La foto? Es la que publiqué ayer.',
            'celle',
            ['celui', 'ce'],
            ['fr-celui-qui'],
            {
              id: 'fr.ex.242w33so6b9005',
              explanation:
                'La photo es femenino: celle que. Fíjate también en publiée, que concuerda con la photo.',
            },
          ),
          ex.translationChoice(
            'le fichier',
            'el archivo',
            ['el enlace', 'la carpeta', 'la pantalla'],
            ['fr-le-fichier'],
            { id: 'fr.ex.35ll4dxzcuyaur' },
          ),
          ex.orderWords(
            "C'est le jour où j'ai acheté mon ordinateur.",
            'Es el día en que compré mi computadora.',
            ['fr-celui-qui'],
            { id: 'fr.ex.sndscc94qtnyl8' },
          ),
          ex.translateWrite(
            'El que habla es mi hermano.',
            "Celui qui parle, c'est mon frère.",
            ['fr-celui-qui'],
            {
              id: 'fr.ex.6r21oihfmceh6j',
              acceptedAnswers: [
                'Celui qui parle est mon frère.',
                "Celui qui parle c'est mon frère.",
              ],
            },
          ),
          ex.shortAnswer(
            'Quel fichier tu veux?',
            'Responde que quieres el que te mandó Sophie ayer (empieza con «Celui que»).',
            "Celui que Sophie m'a envoyé hier.",
            [
              "Celui que Sophie m'a envoyé hier",
              "Je veux celui que Sophie m'a envoyé hier.",
              "Le fichier que Sophie m'a envoyé hier.",
              "Je veux le fichier que Sophie m'a envoyé hier.",
            ],
            ['fr-celui-qui', 'fr-le-fichier'],
            { id: 'fr.ex.h2kff0jc99qd1k' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Mon portable ne marche plus',
        objective: 'Pedir ayuda técnica: la batería, el cargador y las actualizaciones.',
        intro: {
          explanation:
            "Para explicar un problema: mon portable ne marche plus (ya no funciona), je ne peux pas recharger la batterie. Recharger es cargar (el celular, la batería) y le chargeur, el cargador. Mettre à jour es actualizar: il faut mettre à jour l'appli; en passé composé, j'ai mis à jour (como j'ai mis de U1). Repaso de qui y que: une appli qui ne marche pas, le chargeur que j'ai acheté.",
          examples: [
            {
              target: 'Il faut recharger la batterie tous les soirs.',
              base: 'Hay que cargar la batería todas las noches.',
            },
            {
              target: "C'est le chargeur que j'ai acheté au supermarché.",
              base: 'Es el cargador que compré en el supermercado.',
            },
          ],
        },
        takeaways: [
          'Explicas que tu celular no carga y preguntas por el cargador.',
          'Dices que hay que actualizar una app con mettre à jour.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['la batterie', 'la batería'],
              ['recharger', 'cargar'],
              ['le chargeur', 'el cargador'],
              ['mettre à jour', 'actualizar'],
            ],
            ['fr-la-batterie', 'fr-recharger', 'fr-le-chargeur', 'fr-mettre-a-jour'],
            { id: 'fr.ex.9zbf3isfue8pvw' },
          ),
          ex.fillBlank(
            'Ma batterie est à cinq pour cent: je dois ___ mon portable.',
            'Mi batería está al cinco por ciento: tengo que cargar mi celular.',
            'recharger',
            ['supprimer', 'publier'],
            ['fr-recharger', 'fr-la-batterie'],
            {
              id: 'fr.ex.28cm7yhwwnngyn',
              skill: 'vocabulary',
              explanation:
                'Con la batería al cinco por ciento hay que cargar el celular: recharger. Supprimer es borrar y publier, publicar.',
            },
          ),
          ex.listenChoice(
            "Je n'ai pas mon chargeur.",
            ["Je n'ai pas mon portable.", "Je n'ai pas mon ordinateur."],
            ['fr-le-chargeur'],
            { id: 'fr.ex.6wm5tqxmnjulhv' },
          ),
          question(
            'fr.ex.xfzw62wp51axi0',
            SERVICE,
            '¿Cuál es el problema de Nadia?',
            'No puede cargar la batería del celular.',
            [
              'La pantalla del celular está negra.',
              'No puede descargar una app.',
              'Olvidó su contraseña.',
            ],
            ['fr-la-batterie', 'fr-recharger'],
            'Nadia dice «Mon portable ne marche plus: je ne peux pas recharger la batterie».',
          ),
          question(
            'fr.ex.lxj0zjl23o8zmv',
            SERVICE,
            '¿Qué cargador usa Nadia?',
            'Uno que compró en el supermercado.',
            ['El que recibió con el celular.', 'El de su hermana.', 'Uno que le regaló un amigo.'],
            ['fr-le-chargeur', 'fr-celui-qui'],
            "Yanis pregunta si es el cargador que recibió con el celular y Nadia responde «Non, c'est celui que j'ai acheté au supermarché».",
          ),
          question(
            'fr.ex.lif822be7zzliy',
            SERVICE,
            '¿Qué le aconseja Yanis después de probar el otro cargador?',
            'Actualizar el celular.',
            ['Comprar un celular nuevo.', 'Borrar todas sus fotos.', 'Ir a la tienda.'],
            ['fr-mettre-a-jour', 'fr-ce-que'],
            "Yanis dice «Ensuite, mettez à jour votre portable: c'est ce que je conseille à tous les clients».",
          ),
          ex.fillBlank(
            "C'est le chargeur ___ j'ai acheté au supermarché.",
            'Es el cargador que compré en el supermercado.',
            'que',
            ['qui', 'dont'],
            ['fr-le-chargeur'],
            {
              id: 'fr.ex.t3mxlkqc1ze11w',
              explanation:
                "Después viene un sujeto (j'ai acheté): el relativo es que. Qui va directamente delante del verbo (un chargeur qui marche).",
            },
          ),
          ex.orderWords(
            "Il faut mettre à jour l'appli.",
            'Hay que actualizar la app.',
            ['fr-mettre-a-jour'],
            { id: 'fr.ex.4iry8k1rq48z53' },
          ),
          ex.translateWrite(
            'Tengo que cargar mi celular.',
            'Je dois recharger mon portable.',
            ['fr-recharger'],
            {
              id: 'fr.ex.aszm122mmzk3d1',
              acceptedAnswers: [
                'Je dois recharger mon téléphone.',
                'Il faut que je recharge mon portable.',
                'Il faut recharger mon portable.',
              ],
            },
          ),
          ex.shortAnswer(
            'Ton appli ne marche pas?',
            'Di que la vas a actualizar esta noche (empieza con «Je vais»).',
            'Je vais la mettre à jour ce soir.',
            [
              'Je vais la mettre à jour ce soir',
              "Je vais mettre à jour l'appli ce soir.",
              'Non, je vais la mettre à jour ce soir.',
              'Ce soir, je vais la mettre à jour.',
            ],
            ['fr-mettre-a-jour'],
            { id: 'fr.ex.wov8c7674ch660' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: "Je te l'envoie",
        objective: 'Mandar enlaces y archivos con dos pronombres y seguir instrucciones.',
        intro: {
          explanation:
            "Repaso: cuando hay dos pronombres, el orden es me / te / nous / vous + le / la / les + lui / leur. Le lien? Je te l'envoie (te lo mando). Le fichier? Je le lui envoie (se lo mando). Ojo: el español cambia «le lo» por «se lo», pero el francés no cambia nada: je le lui envoie. Le lien es el enlace: on clique sur le lien (se hace clic en el enlace).",
          examples: [
            {
              target: "Le lien? Je te l'envoie ce soir.",
              base: '¿El enlace? Te lo mando esta noche.',
            },
            {
              target: 'Le fichier? Je le lui envoie demain.',
              base: '¿El archivo? Se lo mando mañana.',
            },
          ],
        },
        takeaways: [
          "Mandas cosas con dos pronombres: je te l'envoie, je le lui envoie.",
          'Sigues y das instrucciones para una videollamada.',
        ],
        exercises: [
          ex.translationChoice(
            'le lien',
            'el enlace',
            ['el archivo', 'el comentario', 'la contraseña'],
            ['fr-le-lien'],
            { id: 'fr.ex.c3it4kax645alk' },
          ),
          ex.fillBlank(
            'Le fichier? Je ___ lui envoie demain.',
            '¿El archivo? Se lo mando mañana.',
            'le',
            ['lui', 'les'],
            ['fr-le-fichier'],
            {
              id: 'fr.ex.ji2kyk4h6wrrrk',
              explanation:
                'Le fichier es masculino singular: le. El orden es le + lui: je le lui envoie. Les sería para varios archivos.',
            },
          ),
          ex.listenChoice(
            "Je te l'envoie ce soir.",
            ["Je te l'envoie demain.", 'Je lui envoie un message ce soir.'],
            ['fr-le-lien'],
            { id: 'fr.ex.zfojsp6iuwtorr' },
          ),
          question(
            'fr.ex.j2riaaco09hgql',
            INSTRUCTIONS,
            '¿Qué hay que hacer primero?',
            'Cargar la computadora.',
            ['Abrir la app.', 'Llamar a Chloé.', 'Actualizar la app.'],
            ['fr-recharger', 'fr-la-batterie'],
            "Chloé escribe «D'abord, rechargez l'ordinateur: un appel vidéo, ça prend beaucoup de batterie».",
          ),
          question(
            'fr.ex.sk5yvt886wthys',
            INSTRUCTIONS,
            '¿Dónde está el enlace para la videollamada?',
            'En un mensaje que les mandó Chloé.',
            ['En la app.', 'En un correo de la empresa.', 'En la pantalla de la computadora.'],
            ['fr-le-lien', 'fr-l-appel-video'],
            'Chloé escribe «cliquez sur le lien que je vous ai envoyé par message».',
          ),
          question(
            'fr.ex.4x3ivn7fle8f2y',
            INSTRUCTIONS,
            '¿Quién aparece en grande en la pantalla?',
            'La persona que habla.',
            ['Chloé.', 'Los abuelos.', 'La persona que llama.'],
            ['fr-celui-qui'],
            "Chloé escribe «Celui qui parle est en grand sur l'écran».",
          ),
          ex.fillBlank(
            "Clique sur le ___ que je t'ai envoyé.",
            'Haz clic en el enlace que te mandé.',
            'lien',
            ['chargeur', 'commentaire'],
            ['fr-le-lien'],
            {
              id: 'fr.ex.hmyvkfhtkdw17m',
              skill: 'vocabulary',
              explanation:
                'Se hace clic en un enlace: le lien. Le chargeur es el cargador y le commentaire, el comentario.',
            },
          ),
          ex.orderWords('Je le lui envoie demain.', 'Se lo mando mañana.', ['fr-le-fichier'], {
            id: 'fr.ex.4dkjjn90tmsc91',
          }),
          ex.translateWrite(
            '¿El enlace? Te lo mando esta noche.',
            "Le lien? Je te l'envoie ce soir.",
            ['fr-le-lien'],
            {
              id: 'fr.ex.5x2uvi5k1jzoai',
              acceptedAnswers: [
                "Le lien? Je te l'envoie ce soir",
                "Le lien, je te l'envoie ce soir.",
                "Le lien? Ce soir, je te l'envoie.",
              ],
            },
          ),
          ex.shortAnswer(
            "Tu m'envoies le fichier?",
            "Di que sí, que se lo mandas esta noche (usa te l').",
            "Oui, je te l'envoie ce soir.",
            [
              "Oui, je te l'envoie ce soir",
              "Je te l'envoie ce soir.",
              "Oui, ce soir je te l'envoie.",
              "D'accord, je te l'envoie ce soir.",
              "Oui. Je te l'envoie ce soir.",
            ],
            ['fr-le-fichier'],
            { id: 'fr.ex.uipfz8cqswmkoz' },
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

/** Tareas de escritura de la unidad (docs/FR_B1.md): la guiada y la libre del final de U8. */
export const FR_B1_U08_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.recommander-appli',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u08-l05',
    title: 'Recomienda una app',
    instructions:
      'Escríbele a un amigo una reseña breve de una app que usas (real o inventada): para qué sirve, qué es lo que más te gusta, qué no es tan bueno y a quién se la recomiendas. Usa relativos (qui, que, où, dont, ce que…).',
    prompts: ['Quelle appli tu utilises tous les jours?', "Qu'est-ce que tu aimes le plus?"],
    requirements: [
      {
        id: 'relative',
        label: "Usas una oración relativa (l'appli que…, qui…, où…, dont…, ce que…, celui qui…)",
        kind: 'pattern',
        patterns: [
          ['appli|applis|utilisateurs|portable|ordinateur', "qui|que|qu'on|où|dont"],
          ['ce', 'que|qui'],
          ['celui|celle', 'qui|que'],
          ['dont'],
          ['où'],
        ],
      },
      {
        id: 'tech',
        label:
          "Usas una palabra de tecnología (enregistrer, partager, publier, l'appel vidéo, le fichier, le lien…)",
        kind: 'pattern',
        patterns: [
          [
            'enregistrer|partager|publier|supprimer|recharger|appel|appels|fichier|fichiers|lien|liens|utilisateurs|batterie|réseaux|commentaires|chargeur',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      "Je te recommande Lingo, une appli que j'utilise tous les jours. C'est l'appli dont je t'ai parlé: on fait des appels vidéo avec des utilisateurs qui habitent au Québec ou en Belgique. Ce que j'aime le plus, c'est qu'on peut enregistrer les mots et les écouter dans le métro. L'inconvénient, c'est la batterie: il faut recharger le portable tous les soirs. L'appli est gratuite, mais il faut la mettre à jour tous les mois. Tu devrais la télécharger aujourd'hui!",
    checklist: [
      "Uso qui delante de un verbo y que delante de un sujeto (une appli qui marche, l'appli que j'utilise).",
      "Uso dont con parler de (l'appli dont je t'ai parlé) y où para el lugar y el tiempo (le jour où).",
      'Uso ce que / ce qui para decir «lo que».',
    ],
  },
  {
    ...base,
    id: 'fr.b1.wt.libre-technologie',
    kind: 'free',
    codes: [],
    lesson: 'fr-b1-u08-final',
    block: 1,
    title: 'Escritura libre: la tecnología en tu vida',
    instructions:
      'Escribe sobre el lugar de la tecnología en tu vida: qué aparatos y apps usas, cómo hablas con tu familia y tus amigos, qué publicas o compartes en las redes y qué te preocupa. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista.',
    prompts: [
      'Quelles applis tu utilises tous les jours?',
      'Comment tu parles avec ta famille et tes amis?',
      "Qu'est-ce qui t'inquiète sur les réseaux sociaux?",
    ],
    requirements: [
      {
        id: 'relative',
        label:
          "Pista: describe con qui, que, où, dont o ce que (l'appli que j'utilise…, ce que j'aime…)",
        kind: 'pattern',
        patterns: [
          ['ce', 'que|qui'],
          ['où'],
          ['dont'],
          ['appli|applis|portable|ordinateur|réseaux|amis', "qui|que|qu'on"],
        ],
        optional: true,
      },
      {
        id: 'opinion',
        label:
          "Pista: da tu opinión o di qué te preocupa (à mon avis…, ça m'inquiète, j'ai peur que…)",
        kind: 'pattern',
        patterns: [
          ['à', 'mon', 'avis'],
          ['je', 'pense', 'que'],
          ["m'inquiète"],
          ["j'ai", 'peur', 'que'],
        ],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 90 palabras', kind: 'min_words', min: 90, optional: true },
    ],
    model:
      "J'utilise mon portable toute la journée. Ce que j'utilise le plus, ce sont les réseaux sociaux et une appli où je parle avec ma famille. Tous les dimanches, je fais un appel vidéo avec mes grands-parents, qui habitent à Lyon. J'utilise aussi l'ordinateur pour le travail: tous mes fichiers sont en ligne et je partage les liens avec mes collègues. J'aime publier les photos de mes voyages, mais pas toutes. Ce qui m'inquiète, c'est le temps: à mon avis, je passe trop de temps sur mon portable, et plus je l'utilise, moins je dors. Donc le soir, je recharge mon portable dans la cuisine, loin de mon lit.",
    checklist: [
      'Uso qui, que, où y ce que para unir mis ideas.',
      'Uso plus…, moins… o de plus en plus para hablar de mis hábitos.',
      "Doy mi opinión o digo qué me preocupa (à mon avis…, ce qui m'inquiète, c'est…).",
    ],
  },
];
