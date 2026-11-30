import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U7 «Salud y bienestar» (docs/FR_B1.md §3): el condicional para aconsejar (à ta place,
 * je… ; tu ferais mieux de + infinitivo; ce serait mieux de + infinitivo), el subjonctif con verbos de
 * sentimiento cuando cambia el sujeto (je suis content que tu ailles mieux, j'ai peur que tu sois
 * malade) y la progresión (plus je dors, mieux je me sens; de plus en plus). Vocabulario de salud y
 * hábitos: la santé, le régime, sain, l'exercice, maigrir, fumer, le stress, méditer, prendre soin de
 * soi, le bien-être.
 * Variante: francés estándar de Francia. La nutricionista trata de vous al paciente (à votre place,
 * vous feriez mieux de); entre amigas, tu (à ta place, tu ferais mieux de).
 * Pronunciación: el condicional en -rais suena como la è de mère (je dormirais ≠ je dormirai en el habla
 * cuidada); travailles suena igual en indicativo y en subjuntivo; mieux nunca se confunde con meilleur.
 * Diferencia con el español: «cuanto más…, más…» es plus…, plus… sin artículo, y «hacer ejercicio»
 * lleva partitivo: faire de l'exercice.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const NUTRITIONNISTE = dialogue(
  'fr.stim.b1-u7-nutritionniste',
  'Mathieu va a la consulta de Sylvie, su nutricionista en Montpellier. Se tratan de vous.',
  [
    ['Sylvie', 'Bonjour, monsieur. Alors, ça va avec le régime?'],
    [
      'Mathieu',
      'Pas très bien. Je mange plus de légumes, mais je bois encore du soda tous les jours.',
    ],
    ['Sylvie', "Le soda, ce n'est pas du tout sain. À votre place, je boirais de l'eau."],
    ['Mathieu', "D'accord. C'est que je voudrais maigrir avant l'été."],
    ['Sylvie', "Pour maigrir, il faut aussi faire de l'exercice."],
    ['Mathieu', "Oui, mais je rentre du travail épuisé et je n'ai pas le temps."],
    ['Sylvie', 'Alors ce serait mieux de marcher une demi-heure le matin, avant le travail.'],
    ['Mathieu', 'Bon, je vais essayer. Et la viande?'],
    ['Sylvie', 'Oui, mais pas trop. Vous feriez mieux de manger plus de poisson.'],
  ],
  FR_B1_RATE,
);

const DORMIR = reading(
  'fr.stim.b1-u7-dormir',
  'description',
  'Un artículo breve de una página de salud.',
  [
    'Beaucoup de gens dorment mal et sont fatigués toute la journée.',
    'Pourtant, bien dormir est très important pour la santé.',
    "D'abord, ne buvez pas de café après cinq heures de l'après-midi.",
    'Il vaut mieux aussi dîner tôt.',
    "Éteignez votre portable une heure avant de dormir: plus vous regardez l'écran, plus vous dormez mal.",
    'Et si vous avez beaucoup de stress, méditez dix minutes le soir.',
    'Plus le soir est calme, mieux vous dormez.',
  ],
  { title: 'Comment mieux dormir' },
);

const STRESS = dialogue(
  'fr.stim.b1-u7-stress',
  'Élodie y Sandrine, dos amigas que trabajan en la misma oficina de Lyon, hablan a la hora del almuerzo.',
  [
    ['Élodie', 'Sandrine, tu es très fatiguée, non? Ça va?'],
    ['Sandrine', "Pas très bien. J'ai beaucoup de stress au travail et je dors très mal."],
    ['Élodie', "Ça m'inquiète. Hier, tu es partie du bureau à dix heures du soir!"],
    ['Sandrine', 'Mon patron veut le projet pour vendredi.'],
    ['Élodie', "J'ai peur que tu sois malade. À ta place, je parlerais avec lui."],
    ['Sandrine', "Tu as raison. Et toi, qu'est-ce que tu fais quand tu as du stress?"],
    ['Élodie', 'Je médite dix minutes tous les matins. Plus je médite, plus je suis calme.'],
    ['Sandrine', "Méditer? Je ne l'ai jamais fait."],
    ['Élodie', "Ce soir, je t'envoie une appli: elle est très bien."],
  ],
  FR_B1_RATE,
);

const MESSAGE = reading(
  'fr.stim.b1-u7-message',
  'message',
  'Bastien le escribe a su amigo Karim, que tuvo un año difícil.',
  [
    'Salut, Karim!',
    "Ta sœur m'a dit que tu allais mieux.",
    'Je suis très content que tu prennes soin de toi!',
    'Maintenant, tu as une vie plus saine: tu as arrêté de fumer, tu fais du sport et tu manges mieux.',
    "Mais j'ai peur que tu travailles trop, comme avant.",
    "N'oublie pas: ton bien-être, c'est le plus important.",
    'On va nager samedi? Bises, Bastien',
  ],
  { from: 'Bastien', to: 'Karim' },
);

export const FR_B1_U07: FrUnitDef = {
  names: ['Mathieu', 'Sylvie', 'Montpellier', 'Élodie', 'Sandrine', 'Bastien'],
  support: [
    // condicional de consejo
    'dormirais',
    'parlerais',
    'boirais',
    'rentre',
    'serait',
    // subjonctif con sentimientos
    'dormes',
    'fumes',
    'prennes',
    'fasses',
    // presentes e imperativos nuevos
    'fume',
    'médite',
    'méditez',
    'dorment',
    'dormez',
    'éteignez',
    // otras formas
    'soda',
    'minutes',
  ],
  unit: {
    position: 7,
    title: 'Salud y bienestar',
    titleEn: 'Santé et bien-être',
    description:
      "Aconsejar con el condicional (à ta place, tu ferais mieux de, ce serait mieux de), hablar de la dieta, el ejercicio, el sueño y el estrés, y reaccionar a lo que cuenta otra persona con je suis content que y j'ai peur que + subjonctif. Plus… plus y de plus en plus.",
    emoji: '🧘',
    objective:
      'Puedes dar y pedir consejos de salud, hablar del estrés y de hábitos sanos, decir que cuanto más haces algo mejor (o peor) te sientes y reaccionar con emoción a lo que te cuenta otra persona.',
    grammar: {
      title:
        "Consejos con el condicional · je suis content que / j'ai peur que + subjonctif · plus… plus",
      explanation:
        "Para aconsejar ya conoces tu devrais + infinitivo. Para ponerte en el lugar del otro se dice à ta place (con vous, à votre place) y después el condicional: à ta place, je dormirais. El condicional se forma con la raíz del futuro y las terminaciones del imparfait: je dormirais, je parlerais, je ferais, j'irais. Un consejo más directo: tu ferais mieux de + infinitivo (más te vale, mejor deberías): tu ferais mieux de rester au lit. Y ce serait mieux de + infinitivo (sería mejor): ce serait mieux de marcher un peu. Ojo: aquí «mejor» es mieux (adverbio), nunca meilleur. Con los verbos de sentimiento (je suis content que, j'ai peur que), si la otra persona hace la acción, el verbo va en subjonctif, como con je veux que (U5): je suis content que tu ailles mieux, j'ai peur que tu sois malade, j'ai peur que tu ne dormes pas assez. Si el sujeto es el mismo, de + infinitivo: je suis content de faire du sport. Para decir que dos cosas crecen juntas: plus…, plus… sin artículo (cuanto más…, más…): plus je médite, plus je suis calme. Con bien, plus…, mieux…: plus je dors, mieux je me sens. De plus en plus es «cada vez más»: j'ai de plus en plus de stress.",
      examples: [
        {
          target: 'À ta place, je dormirais un peu plus.',
          base: 'En tu lugar, dormiría un poco más.',
        },
        {
          target: "J'ai peur que tu ne dormes pas assez.",
          base: 'Temo que no duermas lo suficiente.',
        },
        { target: 'Plus je dors, mieux je me sens.', base: 'Cuanto más duermo, mejor me siento.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U7), apoyo en español neutro con tú. Sin revisión nativa. Revisar: «à ta place» + condicional (también se oye «si j'étais toi», que no se enseña); «tu ferais mieux de» traducido como «más te vale» / «mejor deberías» (¿suena demasiado fuerte?); «ce serait mieux de» + infinitivo frente a «ce serait mieux que» + subjonctif (no enseñado); «j'ai peur que tu ne dormes pas assez»: el ne es negación real (con pas), no el ne expletivo, que no se enseña; «je suis content que» frente a «je suis heureux que» (no enseñado); «le régime» como dieta habitual y como dieta para adelgazar (faire un régime); «le soda» para las bebidas gaseosas; «faire de l'exercice» con partitivo; «prendre soin de soi» como palabra y «prends soin de toi» como fórmula de despedida; la nutricionista trata de vous al paciente (relación profesional) y por eso dice «à votre place» y «vous feriez mieux de», aceptados como variantes; «Je suis désolé que tu sois épuisé» en el modelo de escritura (désolé que + subjonctif no se enseña aparte). Se evitó «stressé» como palabra (sólo le stress).",
    },
    words: [
      w(
        'fr-a-ta-place',
        'à ta place',
        'en tu lugar',
        'Tu es épuisé? À ta place, je dormirais un peu.',
        '¿Estás agotado? En tu lugar, dormiría un poco.',
        ['b1', 'advice', 'conditional'],
        { acceptedTranslations: ['yo que tú', 'yo en tu lugar'], acceptedTexts: ['à votre place'] },
      ),
      w(
        'fr-tu-ferais-mieux-de',
        'tu ferais mieux de',
        'más te vale',
        'Tu as de la fièvre: tu ferais mieux de rester au lit.',
        'Tienes fiebre: más te vale quedarte en la cama.',
        ['b1', 'advice', 'conditional'],
        {
          acceptedTranslations: ['mejor deberías', 'harías mejor en'],
          acceptedTexts: ['vous feriez mieux de'],
        },
      ),
      w(
        'fr-je-suis-content-que',
        'je suis content que',
        'me alegra que',
        'Je suis content que tu ailles mieux.',
        'Me alegra que estés mejor.',
        ['b1', 'emotions', 'subjunctive'],
        {
          acceptedTranslations: ['me alegro de que', 'estoy contento de que'],
          acceptedTexts: ['je suis contente que'],
        },
      ),
      w(
        'fr-j-ai-peur-que',
        "j'ai peur que",
        'temo que',
        "J'ai peur que tu sois malade.",
        'Temo que estés enfermo.',
        ['b1', 'emotions', 'subjunctive'],
        { acceptedTranslations: ['tengo miedo de que', 'me da miedo que'] },
      ),
      w(
        'fr-ca-m-inquiete',
        "ça m'inquiète",
        'me preocupa',
        "Tu ne dors pas assez, et ça m'inquiète.",
        'No duermes lo suficiente, y eso me preocupa.',
        ['b1', 'emotions'],
        { acceptedTranslations: ['eso me preocupa'] },
      ),
      w(
        'fr-la-sante',
        'la santé',
        'la salud',
        "Fumer, c'est mauvais pour la santé.",
        'Fumar es malo para la salud.',
        ['b1', 'health', 'f'],
        { emoji: '🩺' },
      ),
      w(
        'fr-le-stress',
        'le stress',
        'el estrés',
        "J'ai beaucoup de stress au travail.",
        'Tengo mucho estrés en el trabajo.',
        ['b1', 'health', 'm'],
        { emoji: '😫' },
      ),
      w(
        'fr-le-regime',
        'le régime',
        'la dieta',
        'Mon régime a beaucoup de légumes et peu de viande.',
        'Mi dieta tiene muchas verduras y poca carne.',
        ['b1', 'health', 'food', 'm'],
        { emoji: '🥗', acceptedTranslations: ['el régimen'] },
      ),
      w(
        'fr-sain',
        'sain',
        'sano',
        'Je voudrais une vie plus saine.',
        'Quisiera una vida más sana.',
        ['b1', 'health', 'adjectives'],
        { acceptedTranslations: ['saludable'], acceptedTexts: ['saine'] },
      ),
      w(
        'fr-l-exercice',
        "l'exercice",
        'el ejercicio',
        "Je fais de l'exercice trois fois par semaine.",
        'Hago ejercicio tres veces por semana.',
        ['b1', 'health', 'sport', 'm'],
        { emoji: '🏃' },
      ),
      w(
        'fr-prendre-soin-de-soi',
        'prendre soin de soi',
        'cuidarse',
        'Quand on a du stress, il faut prendre soin de soi.',
        'Cuando uno tiene estrés, hay que cuidarse.',
        ['b1', 'health', 'verbs'],
        { acceptedTranslations: ['cuidar de uno mismo'], acceptedTexts: ['prends soin de toi'] },
      ),
      w(
        'fr-maigrir',
        'maigrir',
        'adelgazar',
        "Mon père veut maigrir avant l'été.",
        'Mi papá quiere adelgazar antes del verano.',
        ['b1', 'health', 'verbs'],
        { acceptedTranslations: ['bajar de peso'] },
      ),
      w(
        'fr-fumer',
        'fumer',
        'fumar',
        "Il ne faut pas fumer à l'hôpital.",
        'No hay que fumar en el hospital.',
        ['b1', 'health', 'verbs'],
        { emoji: '🚭' },
      ),
      w(
        'fr-epuise',
        'épuisé',
        'agotado',
        'Je travaille douze heures par jour et je suis épuisé.',
        'Trabajo doce horas por día y estoy agotado.',
        ['b1', 'health', 'adjectives'],
        { acceptedTranslations: ['exhausto'], acceptedTexts: ['épuisée'] },
      ),
      w(
        'fr-le-bien-etre',
        'le bien-être',
        'el bienestar',
        'Pour mon bien-être, je fais du sport et je médite.',
        'Para mi bienestar, hago deporte y medito.',
        ['b1', 'health', 'm'],
      ),
      w(
        'fr-plus-plus',
        'plus… plus',
        'cuanto más… más',
        'Plus je dors, plus je suis en forme.',
        'Cuanto más duermo, más en forma estoy.',
        ['b1', 'comparison'],
      ),
      w(
        'fr-mediter',
        'méditer',
        'meditar',
        "J'aime méditer le matin, avant le travail.",
        'Me gusta meditar por la mañana, antes del trabajo.',
        ['b1', 'health', 'verbs'],
        { emoji: '🧘' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'À ta place, je dormirais',
        objective: 'Aconsejar con à ta place, tu ferais mieux de y ce serait mieux de.',
        intro: {
          explanation:
            'Ya aconsejas con tu devrais + infinitivo. Para ponerte en el lugar del otro, el francés dice à ta place (en tu lugar; con vous, à votre place) y después un verbo en condicional: à ta place, je dormirais. El condicional es la raíz del futuro + -ais: dormir → je dormirais, parler → je parlerais, faire → je ferais. Tu ferais mieux de + infinitivo (más te vale) es un consejo más directo. Ce serait mieux de + infinitivo es «sería mejor». En los dos casos «mejor» es mieux, nunca meilleur.',
          examples: [
            {
              target: 'Tu es épuisé? À ta place, je dormirais un peu.',
              base: '¿Estás agotado? En tu lugar, dormiría un poco.',
            },
            {
              target: 'Tu ferais mieux de rester au lit.',
              base: 'Más te vale quedarte en la cama.',
            },
          ],
        },
        takeaways: [
          'Aconsejas con à ta place + un verbo en condicional (-rais).',
          'Das un consejo más directo con tu ferais mieux de y ce serait mieux de + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'à ta place',
            'en tu lugar',
            ['en tu casa', 'en tu opinión', 'a tu lado'],
            ['fr-a-ta-place'],
            { id: 'fr.ex.ohrhim3dqgoe5b' },
          ),
          ex.matchPairs(
            [
              ['à ta place', 'en tu lugar'],
              ['tu ferais mieux de', 'más te vale'],
              ['la santé', 'la salud'],
              ['épuisé', 'agotado'],
            ],
            ['fr-a-ta-place', 'fr-tu-ferais-mieux-de', 'fr-la-sante', 'fr-epuise'],
            { id: 'fr.ex.5pajs6ls5c3we4' },
          ),
          ex.fillBlank(
            'Tu es épuisé? À ta place, je ___ un peu.',
            '¿Estás agotado? En tu lugar, dormiría un poco.',
            'dormirais',
            ['dors', 'dormir', 'dormais'],
            ['fr-a-ta-place', 'fr-epuise'],
            {
              id: 'fr.ex.d2mu2nheq3x0yb',
              explanation:
                'Después de à ta place el verbo va en condicional: dormir → je dormirais (dormiría). Dors es presente, dormais es imparfait y dormir es el infinitivo.',
            },
          ),
          ex.translationChoice(
            'épuisé',
            'agotado',
            ['aburrido', 'sano', 'enfermo'],
            ['fr-epuise'],
            { id: 'fr.ex.b3o0qofhgdydbj' },
          ),
          ex.listenChoice(
            'À ta place, je parlerais avec le médecin.',
            ['À ta place, je parle avec le médecin.', "J'ai parlé avec le médecin."],
            ['fr-a-ta-place'],
            {
              id: 'fr.ex.8b5j2qar96m4c2',
              explanation:
                'En je parlerais se oye una sílaba más (par-le-rais) que en je parle: es el condicional del consejo.',
            },
          ),
          ex.fillBlank(
            'Tu as de la fièvre? Tu ferais mieux de ___ au lit.',
            '¿Tienes fiebre? Más te vale quedarte en la cama.',
            'rester',
            ['restes', 'resté'],
            ['fr-tu-ferais-mieux-de'],
            {
              id: 'fr.ex.w7nmytd2hkbok4',
              explanation:
                'Después de tu ferais mieux de va siempre un infinitivo: rester. Restes es el presente y resté, el participio.',
            },
          ),
          ex.fillBlank(
            'Ce serait ___ de manger à la maison.',
            'Sería mejor comer en casa.',
            'mieux',
            ['meilleur', 'plus'],
            ['fr-tu-ferais-mieux-de'],
            {
              id: 'fr.ex.soypxzq523sxmx',
              explanation:
                'Ce serait mieux de + infinitivo: «mejor» como adverbio es mieux. Meilleur es adjetivo (un meilleur médecin) y no puede ir aquí.',
            },
          ),
          ex.orderWords(
            'Tu ferais mieux de rester à la maison.',
            'Más te vale quedarte en casa.',
            ['fr-tu-ferais-mieux-de'],
            { id: 'fr.ex.5ahjf984z93mg4' },
          ),
          ex.translateWrite(
            'En tu lugar, hablaría con el médico.',
            'À ta place, je parlerais avec le médecin.',
            ['fr-a-ta-place'],
            {
              id: 'fr.ex.f8og4dq461vqti',
              acceptedAnswers: [
                'À ta place je parlerais avec le médecin.',
                'À ta place, je parlerais au médecin.',
                'À ta place je parlerais au médecin.',
                'À ta place, je parlerais avec un médecin.',
                'À votre place, je parlerais avec le médecin.',
                'À votre place je parlerais avec le médecin.',
                'À votre place, je parlerais au médecin.',
              ],
            },
          ),
          ex.shortAnswer(
            "Je suis épuisé. Qu'est-ce que je fais?",
            'Tu amigo está agotado. Aconséjale con «À ta place…» y el condicional de dormir.',
            'À ta place, je dormirais.',
            [
              'À ta place je dormirais.',
              'À ta place, je dormirais un peu.',
              'À ta place, je dormirais plus.',
              'À ta place, je dormirais beaucoup.',
              'À ta place, je dormirais un peu plus.',
              'À ta place je dormirais un peu.',
              'À ta place je dormirais plus.',
            ],
            ['fr-a-ta-place', 'fr-epuise'],
            { id: 'fr.ex.wit5jqtclo51py' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Un régime sain',
        objective: 'Hablar de la dieta, el ejercicio, el peso y el cigarrillo.',
        intro: {
          explanation:
            "Le régime es lo que comes habitualmente y también la dieta para adelgazar (faire un régime, hacer dieta). Sain es sano y concuerda como cualquier adjetivo: une vie saine. Ojo: hacer ejercicio lleva partitivo en francés: faire de l'exercice. Maigrir (adelgazar) se conjuga como finir: je maigris, j'ai maigri. Fumer es regular: je fume, tu fumes; dejar de fumar es arrêter de fumer.",
          examples: [
            {
              target: "Je fais de l'exercice trois fois par semaine.",
              base: 'Hago ejercicio tres veces por semana.',
            },
            {
              target: "Mon père veut maigrir avant l'été.",
              base: 'Mi papá quiere adelgazar antes del verano.',
            },
          ],
        },
        takeaways: [
          "Hablas de tu dieta y dices que haces ejercicio con faire de l'exercice.",
          'Dices que alguien quiere adelgazar o que dejó de fumar.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['le régime', 'la dieta'],
              ['sain', 'sano'],
              ["l'exercice", 'el ejercicio'],
              ['maigrir', 'adelgazar'],
            ],
            ['fr-le-regime', 'fr-sain', 'fr-l-exercice', 'fr-maigrir'],
            { id: 'fr.ex.0l0z3qtlkjz8su' },
          ),
          ex.fillBlank(
            "Je fais ___ l'exercice trois fois par semaine.",
            'Hago ejercicio tres veces por semana.',
            'de',
            ['à', 'en'],
            ['fr-l-exercice'],
            {
              id: 'fr.ex.v6o7a7rhu0b5vl',
              explanation:
                "Hacer ejercicio es faire de l'exercice, con partitivo (como faire du sport). En español no lleva artículo.",
            },
          ),
          ex.listenChoice(
            'Je ne fume plus depuis un an.',
            ['Je ne fume plus depuis un mois.', 'Je fume depuis un an.'],
            ['fr-fumer'],
            { id: 'fr.ex.j6pvsgp3htlt15' },
          ),
          question(
            'fr.ex.mb9my419bykaqb',
            NUTRITIONNISTE,
            '¿Qué hace todavía Mathieu que no es sano?',
            'Toma refresco todos los días.',
            ['Come demasiada carne.', 'Fuma después del trabajo.', 'No come verduras.'],
            ['fr-le-regime', 'fr-sain'],
            "Mathieu dice «je bois encore du soda tous les jours» y Sylvie responde «Le soda, ce n'est pas du tout sain».",
          ),
          question(
            'fr.ex.w3ufxrcxolfgo1',
            NUTRITIONNISTE,
            '¿Por qué Mathieu no hace ejercicio?',
            'Vuelve del trabajo agotado y no tiene tiempo.',
            ['No le gusta el deporte.', 'Le duele la espalda.', 'Trabaja por la mañana.'],
            ['fr-l-exercice', 'fr-epuise'],
            "Dice «je rentre du travail épuisé et je n'ai pas le temps».",
          ),
          question(
            'fr.ex.tmojwe9uyq0k9y',
            NUTRITIONNISTE,
            '¿Qué le aconseja Sylvie sobre la carne?',
            'Comer más pescado.',
            [
              'No comer nada de carne.',
              'Comer carne todos los días.',
              'Comer más verduras con la carne.',
            ],
            ['fr-tu-ferais-mieux-de', 'fr-maigrir'],
            'Sylvie dice «Oui, mais pas trop. Vous feriez mieux de manger plus de poisson».',
          ),
          ex.fillBlank(
            'Ma sœur veut ___: elle mange plus de légumes et moins de pain.',
            'Mi hermana quiere adelgazar: come más verduras y menos pan.',
            'maigrir',
            ['fumer', 'grandir'],
            ['fr-maigrir'],
            {
              id: 'fr.ex.p3wf5nkdaxfeg9',
              skill: 'vocabulary',
              explanation:
                'Comer más verduras y menos pan es para adelgazar: maigrir. Grandir es crecer y fumer, fumar.',
            },
          ),
          ex.orderWords(
            'Je voudrais un régime plus sain.',
            'Quisiera una dieta más sana.',
            ['fr-le-regime', 'fr-sain'],
            { id: 'fr.ex.khlr3hs5mtocib' },
          ),
          ex.translateWrite(
            'Fumar es malo para la salud.',
            "Fumer, c'est mauvais pour la santé.",
            ['fr-fumer', 'fr-la-sante'],
            {
              id: 'fr.ex.kjnralfcujmb1c',
              acceptedAnswers: [
                "Fumer c'est mauvais pour la santé.",
                'Fumer est mauvais pour la santé.',
                "Fumer, c'est très mauvais pour la santé.",
                'Fumer est très mauvais pour la santé.',
                "Fumer, ce n'est pas bon pour la santé.",
                "Fumer n'est pas bon pour la santé.",
              ],
            },
          ),
          ex.shortAnswer(
            "Tu fais de l'exercice?",
            'Responde que sí: haces ejercicio tres veces por semana.',
            "Oui, je fais de l'exercice trois fois par semaine.",
            [
              "Oui, je fais de l'exercice trois fois par semaine",
              "Je fais de l'exercice trois fois par semaine.",
              "Oui. Je fais de l'exercice trois fois par semaine.",
              'Oui, trois fois par semaine.',
              "Oui, j'en fais trois fois par semaine.",
            ],
            ['fr-l-exercice'],
            { id: 'fr.ex.3z2zj24wk45k7n' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Plus je dors, mieux je me sens',
        objective: 'Decir que dos cosas crecen juntas con plus… plus y de plus en plus.',
        intro: {
          explanation:
            "Para decir que una cosa crece con otra, el francés repite plus al principio de las dos partes, sin artículo: plus je médite, plus je suis calme (cuanto más medito, más tranquila estoy). Con bien no se dice «plus bien», sino mieux: plus je dors, mieux je me sens. También funciona con moins: plus tu bois de café, moins tu dors. «Cada vez más» es de plus en plus: j'ai de plus en plus de stress. Le stress es masculino y se pronuncia con s al principio, sin la e del español.",
          examples: [
            {
              target: 'Plus je dors, mieux je me sens.',
              base: 'Cuanto más duermo, mejor me siento.',
            },
            {
              target: "J'ai de plus en plus de stress au travail.",
              base: 'Tengo cada vez más estrés en el trabajo.',
            },
          ],
        },
        takeaways: [
          'Dices «cuanto más…, más / mejor…» con plus…, plus / mieux…',
          'Hablas del estrés y del sueño, y dices «cada vez más» con de plus en plus.',
        ],
        exercises: [
          ex.translationChoice(
            'le stress',
            'el estrés',
            ['el descanso', 'la salud', 'la dieta'],
            ['fr-le-stress'],
            { id: 'fr.ex.8q04nwmiyxwe9b' },
          ),
          ex.fillBlank(
            'Plus tu bois de café, ___ tu dors.',
            'Cuanto más café tomas, menos duermes.',
            'moins',
            ['mieux', 'très'],
            ['fr-plus-plus'],
            {
              id: 'fr.ex.ftl8yx54zey8nl',
              explanation:
                'Después de plus…, la segunda parte empieza con plus, moins o mieux. Más café quiere decir menos sueño: moins tu dors. Très no puede ir aquí.',
            },
          ),
          ex.listenChoice(
            'Plus je dors, mieux je me sens.',
            ['Plus je dors, plus je suis fatigué.', 'Quand je dors, je me sens bien.'],
            ['fr-plus-plus'],
            { id: 'fr.ex.z8mamm53628520' },
          ),
          question(
            'fr.ex.z4wva7a4k3ckpo',
            DORMIR,
            '¿A partir de qué hora no hay que tomar café, según el artículo?',
            'Después de las cinco de la tarde.',
            ['Después del almuerzo.', 'Una hora antes de dormir.', 'Después de la cena.'],
            ['fr-la-sante'],
            "El artículo dice «ne buvez pas de café après cinq heures de l'après-midi».",
          ),
          question(
            'fr.ex.7e6km32t0x9k5s',
            DORMIR,
            '¿Por qué hay que apagar el celular una hora antes de dormir?',
            'Porque cuanto más miras la pantalla, peor duermes.',
            [
              'Porque la luz despierta a la familia.',
              'Porque los mensajes dan estrés.',
              'Porque gasta mucha batería.',
            ],
            ['fr-plus-plus'],
            "Dice «plus vous regardez l'écran, plus vous dormez mal».",
          ),
          question(
            'fr.ex.doyxa5495fvxjb',
            DORMIR,
            '¿Qué recomienda el artículo si tienes mucho estrés?',
            'Meditar diez minutos por la noche.',
            ['Caminar una hora.', 'Hablar con un médico.', 'Dormir la siesta.'],
            ['fr-le-stress', 'fr-mediter'],
            'El artículo dice «si vous avez beaucoup de stress, méditez dix minutes le soir».',
          ),
          ex.fillBlank(
            "J'ai de plus en ___ de stress au travail.",
            'Tengo cada vez más estrés en el trabajo.',
            'plus',
            ['moins', 'trop'],
            ['fr-le-stress', 'fr-plus-plus'],
            {
              id: 'fr.ex.o1n0bnrw8b7y5d',
              explanation:
                '«Cada vez más» es de plus en plus: las dos palabras son plus. «De plus en moins» no existe.',
            },
          ),
          ex.orderWords(
            "J'ai de plus en plus de stress au travail.",
            'Tengo cada vez más estrés en el trabajo.',
            ['fr-le-stress'],
            { id: 'fr.ex.lmqkbqgej9cuum' },
          ),
          ex.translateWrite(
            'Cuanto más duermo, mejor me siento.',
            'Plus je dors, mieux je me sens.',
            ['fr-plus-plus'],
            {
              id: 'fr.ex.8i44fd993auw88',
              acceptedAnswers: [
                'Plus je dors mieux je me sens.',
                'Plus je dors, plus je me sens bien.',
                'Plus je dors plus je me sens bien.',
              ],
            },
          ),
          ex.shortAnswer(
            'Pourquoi tu es épuisée?',
            "Di que tienes mucho estrés en el trabajo (empieza con «J'ai»).",
            "J'ai beaucoup de stress au travail.",
            [
              "J'ai beaucoup de stress au travail",
              "J'ai beaucoup de stress.",
              "J'ai trop de stress au travail.",
              "J'ai de plus en plus de stress au travail.",
              "J'ai beaucoup de stress au bureau.",
              "Parce que j'ai beaucoup de stress au travail.",
            ],
            ['fr-le-stress', 'fr-epuise'],
            { id: 'fr.ex.yy4vhoqcswhv5l' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: "J'ai peur que tu sois malade",
        objective:
          "Expresar preocupación con j'ai peur que + subjonctif y ça m'inquiète, y hablar de cuidarse.",
        intro: {
          explanation:
            "Cuando reaccionas a lo que hace otra persona, el verbo después de que va en subjonctif: j'ai peur que tu sois malade (temo que estés enfermo). Se forma como en U5, con la raíz de ils + -e, -es, -e: ils dorment → que tu dormes, ils prennent → que tu prennes. Con travailler, que tu travailles suena igual que el presente. Si hablas de ti mismo, de + infinitivo: j'ai peur d'être malade. Ça m'inquiète (me preocupa) va solo, después de lo que te preocupa. Prendre soin de soi es cuidarse; a un amigo le dices prends soin de toi (cuídate).",
          examples: [
            { target: "J'ai peur que tu sois malade.", base: 'Temo que estés enfermo.' },
            { target: 'Prends soin de toi!', base: '¡Cuídate!' },
          ],
        },
        takeaways: [
          "Dices qué te preocupa de alguien con j'ai peur que + subjonctif o con ça m'inquiète.",
          'Le dices a un amigo que se cuide y hablas de meditar.',
        ],
        exercises: [
          ex.translationChoice(
            "j'ai peur que",
            'temo que',
            ['me alegra que', 'creo que', 'en tu lugar'],
            ['fr-j-ai-peur-que'],
            { id: 'fr.ex.853q1ymm9oov3e' },
          ),
          ex.fillBlank(
            "J'ai peur que tu ne ___ pas assez.",
            'Temo que no duermas lo suficiente.',
            'dormes',
            ['dors', 'dormir'],
            ['fr-j-ai-peur-que'],
            {
              id: 'fr.ex.4n4w9ezejnvfo5',
              explanation:
                "J'ai peur que + otra persona lleva subjonctif: ils dorment → que tu dormes. Dors es el presente y dormir sólo va sin que.",
            },
          ),
          ex.matchPairs(
            [
              ["j'ai peur que", 'temo que'],
              ["ça m'inquiète", 'me preocupa'],
              ['prendre soin de soi', 'cuidarse'],
              ['méditer', 'meditar'],
            ],
            ['fr-j-ai-peur-que', 'fr-ca-m-inquiete', 'fr-prendre-soin-de-soi', 'fr-mediter'],
            { id: 'fr.ex.p8lzh0mfyptwni' },
          ),
          question(
            'fr.ex.hv09ocexl7dd4a',
            STRESS,
            '¿Qué le preocupa a Élodie?',
            'Que Sandrine trabaja hasta muy tarde.',
            [
              'Que Sandrine come mal.',
              'Que Sandrine quiere cambiar de trabajo.',
              'Que Sandrine fuma mucho.',
            ],
            ['fr-ca-m-inquiete', 'fr-le-stress'],
            "Élodie dice «Ça m'inquiète. Hier, tu es partie du bureau à dix heures du soir!».",
          ),
          question(
            'fr.ex.7j2c2uddf86tsa',
            STRESS,
            '¿Qué le aconseja Élodie a Sandrine?',
            'Hablar con su jefe.',
            ['Terminar el proyecto el viernes.', 'Cambiar de oficina.', 'Ir al médico.'],
            ['fr-a-ta-place', 'fr-j-ai-peur-que'],
            "Dice «J'ai peur que tu sois malade. À ta place, je parlerais avec lui», y lui es el jefe (le patron) de Sandrine.",
          ),
          question(
            'fr.ex.2jl4xv73rg6tli',
            STRESS,
            '¿Qué hace Élodie contra el estrés?',
            'Medita diez minutos todas las mañanas.',
            ['Nada después del trabajo.', 'Duerme la siesta.', 'Camina hasta la oficina.'],
            ['fr-mediter', 'fr-plus-plus'],
            'Élodie dice «Je médite dix minutes tous les matins. Plus je médite, plus je suis calme».',
          ),
          ex.listenChoice(
            'Tu dois prendre soin de toi.',
            ['Tu dois prendre ton médicament.', 'Tu dois rester chez toi.'],
            ['fr-prendre-soin-de-soi'],
            { id: 'fr.ex.twbtygla2mrvhh' },
          ),
          ex.fillBlank(
            "J'ai peur que tu ___ trop.",
            'Temo que fumes demasiado.',
            'fumes',
            ['fumer', 'fume'],
            ['fr-j-ai-peur-que', 'fr-fumer'],
            {
              id: 'fr.ex.nmksn1omo0duki',
              explanation:
                "Después de j'ai peur que + tu, el subjonctif termina en -es: que tu fumes. Fume es la forma de je o il, y fumer, el infinitivo.",
            },
          ),
          ex.translateWrite(
            'Temo que trabajes demasiado.',
            "J'ai peur que tu travailles trop.",
            ['fr-j-ai-peur-que'],
            {
              id: 'fr.ex.4nht5selmfkgul',
              acceptedAnswers: [
                "J'ai peur que tu travailles beaucoup trop.",
                "J'ai peur que vous travailliez trop.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que tu fais pour prendre soin de toi?",
            'Di que meditas todas las mañanas (empieza con «Je médite»).',
            'Je médite tous les matins.',
            [
              'Je médite tous les matins',
              'Je médite chaque matin.',
              'Je médite le matin.',
              'Je médite tous les jours le matin.',
              'Je médite dix minutes tous les matins.',
            ],
            ['fr-mediter', 'fr-prendre-soin-de-soi'],
            { id: 'fr.ex.couc7egpc1uaoi' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Je suis content que tu ailles mieux',
        objective:
          'Reaccionar a una buena noticia con je suis content que + subjonctif y hablar del bienestar.',
        intro: {
          explanation:
            "Je suis content que (me alegra que) funciona como j'ai peur que: si la otra persona hace la acción, el verbo va en subjonctif. Algunos son irregulares: aller → que tu ailles, être → que tu sois, faire → que tu fasses: je suis content que tu ailles mieux. Una mujer dice je suis contente que. Con el mismo sujeto, de + infinitivo: je suis content de faire du sport. Le bien-être (el bienestar) es masculino y lleva guion: es más que la salud (dormir bien, tener tiempo libre, ver a los amigos).",
          examples: [
            { target: 'Je suis content que tu ailles mieux.', base: 'Me alegra que estés mejor.' },
            {
              target: 'Pour mon bien-être, je fais du sport et je médite.',
              base: 'Para mi bienestar, hago deporte y medito.',
            },
          ],
        },
        takeaways: [
          'Reaccionas a una buena noticia con je suis content que + subjonctif.',
          'Hablas del bienestar y animas a un amigo.',
        ],
        exercises: [
          ex.translationChoice(
            'je suis content que',
            'me alegra que',
            ['temo que', 'me preocupa', 'en tu lugar'],
            ['fr-je-suis-content-que'],
            { id: 'fr.ex.rb8e9n6yfv6pxk' },
          ),
          ex.fillBlank(
            'Je suis content que tu ___ mieux.',
            'Me alegra que estés mejor.',
            'ailles',
            ['vas', 'aller'],
            ['fr-je-suis-content-que'],
            {
              id: 'fr.ex.i54xdv2pehlcre',
              explanation:
                'Je suis content que + otra persona lleva subjonctif. Aller es irregular: que tu ailles. Vas es el presente y aller, el infinitivo.',
            },
          ),
          question(
            'fr.ex.jbo3p3k5ekyped',
            MESSAGE,
            '¿Cómo sabe Bastien que Karim está mejor?',
            'Se lo dijo la hermana de Karim.',
            ['Karim lo llamó.', 'Lo vio en el trabajo.', 'Se lo dijo el médico de Karim.'],
            ['fr-je-suis-content-que'],
            "Bastien escribe «Ta sœur m'a dit que tu allais mieux».",
          ),
          question(
            'fr.ex.43376jqzerpwos',
            MESSAGE,
            '¿Qué cambió Karim en su vida?',
            'Dejó de fumar, hace deporte y come mejor.',
            [
              'Cambió de trabajo y se mudó.',
              'Empezó a meditar y duerme más.',
              'Trabaja menos y se fue de vacaciones.',
            ],
            ['fr-fumer', 'fr-sain', 'fr-prendre-soin-de-soi'],
            'Bastien escribe «tu as une vie plus saine: tu as arrêté de fumer, tu fais du sport et tu manges mieux».',
          ),
          question(
            'fr.ex.4hfqoyf41dzj9b',
            MESSAGE,
            '¿Qué le preocupa todavía a Bastien?',
            'Que Karim trabaje demasiado, como antes.',
            ['Que Karim no duerma.', 'Que Karim vuelva a fumar.', 'Que Karim esté solo.'],
            ['fr-j-ai-peur-que', 'fr-le-bien-etre'],
            "Escribe «j'ai peur que tu travailles trop, comme avant» y le recuerda que su bienestar es lo más importante.",
          ),
          ex.listenChoice(
            'Je suis content que tu fasses du sport.',
            ["J'ai peur que tu ne fasses pas de sport.", 'Je suis content de faire du sport.'],
            ['fr-je-suis-content-que'],
            { id: 'fr.ex.hm62dek50l7oas' },
          ),
          ex.translationChoice(
            'le bien-être',
            'el bienestar',
            ['el estrés', 'la dieta', 'el ejercicio'],
            ['fr-le-bien-etre'],
            { id: 'fr.ex.0adj0tb4os6um3' },
          ),
          ex.orderWords(
            'Je suis très content que tu prennes soin de toi.',
            'Me alegra mucho que te cuides.',
            ['fr-je-suis-content-que', 'fr-prendre-soin-de-soi'],
            { id: 'fr.ex.vlwkxb5mp5xz9p' },
          ),
          ex.translateWrite(
            'Me alegra que estés mejor.',
            'Je suis content que tu ailles mieux.',
            ['fr-je-suis-content-que'],
            {
              id: 'fr.ex.f69z7syefk69me',
              acceptedAnswers: [
                'Je suis contente que tu ailles mieux.',
                'Je suis très content que tu ailles mieux.',
                'Je suis très contente que tu ailles mieux.',
              ],
            },
          ),
          ex.shortAnswer(
            'Maintenant, je fais du sport tous les jours.',
            'Tu amigo te da una buena noticia. Reacciona con «Je suis content que…».',
            'Je suis content que tu fasses du sport.',
            [
              'Je suis content que tu fasses du sport',
              'Je suis contente que tu fasses du sport.',
              'Je suis très content que tu fasses du sport.',
              'Je suis très contente que tu fasses du sport.',
              'Je suis content que tu fasses du sport tous les jours.',
              'Je suis contente que tu fasses du sport tous les jours.',
              'Je suis content que tu prennes soin de toi.',
              'Je suis contente que tu prennes soin de toi.',
            ],
            ['fr-je-suis-content-que'],
            { id: 'fr.ex.gpefptdphvgpe7' },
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

/** Tarea de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U07_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.conseils-stress',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u07-l05',
    title: 'Consejos para un amigo estresado',
    instructions:
      'Un amigo te cuenta que está agotado y estresado. Escríbele un mensaje: reacciona a lo que te cuenta, dile qué te preocupa y dale consejos con el condicional.',
    prompts: ["Je suis épuisé et j'ai beaucoup de stress. Qu'est-ce que je fais?"],
    requirements: [
      {
        id: 'advice',
        label:
          'Das un consejo con el condicional (à ta place…, tu ferais mieux de…, ce serait mieux de…, tu devrais…)',
        kind: 'pattern',
        patterns: [['à', 'ta', 'place'], ['ferais', 'mieux'], ['serait', 'mieux'], ['devrais']],
      },
      {
        id: 'emotion',
        label: "Reaccionas con j'ai peur que o je suis content(e) que + subjonctif",
        kind: 'pattern',
        patterns: [
          ["j'ai", 'peur', 'que'],
          ['content|contente', 'que'],
        ],
      },
      {
        id: 'health',
        label:
          "Nombras un hábito sano (l'exercice, dormir, méditer, le régime, prendre soin de toi…)",
        kind: 'pattern',
        patterns: [
          [
            "l'exercice|dormir|dormirais|méditer|médites|régime|soin|sport|marcher|nager|sain|saine",
          ],
        ],
      },
      ...common(5),
    ],
    model:
      "Salut, Hugo! Je suis désolé que tu sois épuisé. J'ai peur que tu travailles trop et que tu ne dormes pas assez. À ta place, je parlerais avec ton patron. Ce serait mieux de marcher un peu le matin, avant le travail. Et le soir, tu ferais mieux de ne pas prendre ton portable au lit. Pourquoi tu ne médites pas? Plus on est calme, mieux on dort. Prends soin de toi! Bises, Léa.",
    checklist: [
      'Después de à ta place uso un verbo en condicional (je parlerais, je dormirais).',
      'Después de tu ferais mieux de y ce serait mieux de uso un infinitivo (marcher, rester).',
      "Después de j'ai peur que / je suis content que, el verbo de la otra persona va en subjonctif (sois, dormes, ailles).",
    ],
  },
];
