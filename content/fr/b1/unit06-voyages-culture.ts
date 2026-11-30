import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U6 «Viajes y cultura» (docs/FR_B1.md §3): aconsejar y recomendar a un visitante con je te
 * conseille de + infinitivo (el español usa «te aconsejo que» + subjuntivo), je te recommande + nombre
 * y il vaut mieux que + subjonctif (U5: que tu réserves, que tu dises, que vous appeliez); la condición
 * real si + presente → futuro o imperativo (si le vol est annulé, il y aura un autre vol; si tu vas à
 * Aix, va au marché); el imperativo con pronombres: detrás y con guion en afirmativo (goûte-le, vas-y),
 * delante en negativo (n'y va pas). Vous en el aeropuerto (je vous conseille de…).
 * Pronunciación: vas-y con la s que suena z (enlace); il vaut mieux: la x final no suena; la bise con
 * s sonora (z), frente a bis.
 * Cultura: la bise (dos besos en París, a veces tres o cuatro en el sur), saludar siempre al entrar a
 * una tienda, el saludo largo con noticias de la familia en Senegal, muchos museos cerrados el lunes o
 * el martes, la sobremesa con café. Escenarios: Provenza (Aviñón, Aix-en-Provence), Niza, París,
 * Montpellier, Dakar / Senegal.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GUIDE = reading(
  'fr.stim.b1-u6-guide',
  'description',
  'Una guía corta de la Provenza para visitantes.',
  [
    'Si tu aimes le soleil, les marchés et les traditions, la Provence est une destination parfaite.',
    'Je te recommande Avignon et son pont, un monument très connu.',
    "Pour le visiter, je te conseille de prendre une visite guidée le matin, parce que l'après-midi, il fait très chaud.",
    "Le samedi, va au marché d'Aix-en-Provence: il y a des légumes, du fromage et de l'artisanat.",
    "Pour l'hébergement, il vaut mieux que tu réserves deux mois avant: en été, il y a beaucoup de touristes.",
    "Et si tu as le temps, visite un village dans la montagne: c'est calme et très beau.",
  ],
  { title: 'La Provence en été' },
);

const AEROPORT = dialogue(
  'fr.stim.b1-u6-aeroport',
  'En el mostrador de una aerolínea en el aeropuerto de Niza. Lucas, un viajero, y Nadia, la empleada, se tratan de vous.',
  [
    ['Lucas', 'Bonjour, madame. Le vol pour Montréal a du retard?'],
    ['Nadia', 'Oui, monsieur. Il a trois heures de retard: il neige beaucoup à Montréal.'],
    ['Lucas', "Trois heures! Et le vol n'est pas annulé, au moins?"],
    ['Nadia', 'Non, monsieur. Mais si la neige continue, il y aura un autre vol demain matin.'],
    ['Lucas', "D'accord. Qu'est-ce que je peux faire pendant trois heures?"],
    [
      'Nadia',
      "Je vous conseille d'aller au restaurant du premier étage: c'est calme et pas trop cher.",
    ],
    ['Lucas', "Et ma réservation d'hôtel à Montréal? Je vais arriver très tard…"],
    ['Nadia', "Il vaut mieux que vous appeliez l'hôtel maintenant."],
    ['Lucas', 'Bonne idée. Merci, madame, vous êtes très gentille.'],
  ],
  FR_B1_RATE,
);

const COUTUMES = dialogue(
  'fr.stim.b1-u6-coutumes',
  'Awa, que es de Dakar, y Chloé, que es de París, comparan costumbres.',
  [
    ['Chloé', 'Awa, au Sénégal, vous faites la bise pour dire bonjour?'],
    [
      'Awa',
      'Pas souvent. Chez nous, on prend le temps de saluer chaque personne et de parler de la famille.',
    ],
    ['Chloé', "Ici, à Paris, on fait deux bises aux amis. À Montpellier, c'est parfois trois!"],
    ['Awa', 'Et au travail? Je fais la bise à mes collègues?'],
    [
      'Chloé',
      'Non, il vaut mieux que tu dises bonjour et que tu attendes. Si un collègue te fait la bise, tu peux la faire aussi.',
    ],
    ['Awa', "D'accord. Et dans un magasin, c'est impoli de ne pas dire bonjour?"],
    [
      'Chloé',
      "Oui, très! Dis toujours bonjour au vendeur ou à la vendeuse: ici, c'est très important.",
    ],
    ['Awa', "Chez nous aussi: saluer, c'est une tradition très importante!"],
  ],
  FR_B1_RATE,
);

const CINQ = reading(
  'fr.stim.b1-u6-cinq-choses',
  'post',
  'Una bloguera de viajes da consejos para visitar Francia.',
  [
    "N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli.",
    "Ne fais pas la bise à ton patron le premier jour: dis bonjour, c'est plus poli.",
    'Au restaurant, ne pars pas après le dessert: prends un café et parle avec tes amis.',
    'Le dimanche, beaucoup de magasins sont fermés: fais tes courses le samedi.',
    "Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller.",
  ],
  { title: 'Cinq choses à ne pas faire en France' },
);

export const FR_B1_U06: FrUnitDef = {
  names: [
    'Lucas',
    'Nadia',
    'Awa',
    'Chloé',
    'Provence',
    'Avignon',
    'Aix',
    'Sénégal',
    'Dakar',
    'Montréal',
    'Montpellier',
  ],
  support: [
    // Subjonctif présent (formas nuevas)
    'réserve',
    'appeliez',
    'dises',
    'attendes',
    // Imperativo y otras formas verbales
    'goûte',
    'annulé',
    'entre',
    // Léxico
    'restaurant',
    'touristes',
    'pont',
  ],
  unit: {
    position: 6,
    title: 'Viajes y cultura',
    titleEn: 'Voyages et culture',
    description:
      "Aconseja y recomienda a un visitante (je te conseille de, je te recommande, il vaut mieux que + subjuntivo), resuelve un retraso o una cancelación en el aeropuerto con si + presente, da consejos con el imperativo y los pronombres (goûte-le, vas-y, n'y va pas) y aprende las costumbres de cortesía: saludar y la bise.",
    emoji: '🧳',
    objective:
      'Puedes recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación en el aeropuerto y comportarte con cortesía en otra cultura.',
    grammar: {
      title: 'Je te conseille de · il vaut mieux que + subjonctif · imperativo con pronombres',
      explanation:
        "Para aconsejar: je te conseille de + infinitivo (je vous conseille de con vous). Ojo: el español dice «te aconsejo que tomes» con subjuntivo, pero el francés usa de + infinitivo: je te conseille de prendre le train. Je te recommande va con un nombre (je te recommande ce restaurant) o con de + infinitivo. Il vaut mieux (es mejor) va con infinitivo para una regla general (il vaut mieux réserver) y con que + subjuntivo para una persona (il vaut mieux que tu réserves), como il faut que en la U5. Para una condición real: si + presente y después futuro o imperativo: si le vol est annulé, il y aura un autre vol; si tu vas à Aix, va au marché. Después de si nunca va futuro. Imperativo con pronombres: en afirmativo, el pronombre va detrás con guion (goûte-le, prends-la, vas-y: con y, va recupera la s); en negativo, va delante (ne le goûte pas, n'y va pas).",
      examples: [
        {
          target: 'Je te conseille de prendre une visite guidée.',
          base: 'Te aconsejo hacer una visita guiada.',
        },
        {
          target: "Il vaut mieux que tu réserves avant l'été.",
          base: 'Es mejor que reserves antes del verano.',
        },
        {
          target: 'Si tu vas au marché, goûte le fromage!',
          base: 'Si vas al mercado, ¡prueba el queso!',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U6), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) «je te conseille de» traducido «te aconsejo» (se acepta «te aconsejo que»; ¿conviene insistir más en el contraste con el subjuntivo del español?); (2) «prendre une visite guidée» frente a «faire une visite guidée» (las dos se usan; ¿es mejor «faire»?); (3) «Avignon et son pont, un monument très connu» (el pont Saint-Bénézet; «célèbre» sería más natural pero no está enseñado); (4) la cantidad de bises por región («à Montpellier, c'est parfois trois»): simplificación cultural; (5) «Ne fais pas la bise à ton patron le premier jour»: la costumbre en el trabajo varía mucho según la empresa; (6) «beaucoup de musées sont fermés le lundi» (en París varios cierran el martes: el Louvre); (7) «il vaut mieux que vous appeliez l'hôtel» en el aeropuerto; (8) «il y a trois heures de retard» frente a «le vol a trois heures de retard» (se usan las dos); (9) el saludo en Senegal («prendre le temps de saluer chaque personne et de parler de la famille»): descripción general de la cortesía wolof, revisar con alguien de Dakar; (10) «la bise» traducido «el beso en la mejilla» (en las respuestas se acepta «el beso»); (11) «poli» traducido «educado» (en el sentido de cortés, no de instruido); (12) «Le vol a du retard» frente a «Le vol est en retard» (A2): las dos son correctas.",
    },
    words: [
      w(
        'fr-je-te-conseille-de',
        'je te conseille de',
        'te aconsejo',
        "Je te conseille de réserver ton hôtel avant l'été.",
        'Te aconsejo reservar tu hotel antes del verano.',
        ['b1', 'advice'],
        { acceptedTranslations: ['te aconsejo que'], acceptedTexts: ['je vous conseille de'] },
      ),
      w(
        'fr-je-te-recommande',
        'je te recommande',
        'te recomiendo',
        'Je te recommande ce restaurant: le poisson est très bon.',
        'Te recomiendo este restaurante: el pescado es muy bueno.',
        ['b1', 'advice'],
        { acceptedTexts: ['je vous recommande'] },
      ),
      w(
        'fr-il-vaut-mieux-que',
        'il vaut mieux que',
        'es mejor que',
        "Il vaut mieux que tu réserves avant l'été.",
        'Es mejor que reserves antes del verano.',
        ['b1', 'advice', 'subjunctive'],
        { acceptedTranslations: ['más vale que', 'conviene que'] },
      ),
      w(
        'fr-la-tradition',
        'la tradition',
        'la tradición',
        'En Provence, le marché du samedi est une tradition.',
        'En la Provenza, el mercado de los sábados es una tradición.',
        ['b1', 'culture', 'f'],
      ),
      w(
        'fr-la-destination',
        'la destination',
        'el destino',
        "Nice est une destination parfaite pour l'été.",
        'Niza es un destino perfecto para el verano.',
        ['b1', 'travel', 'f'],
        { emoji: '📍' },
      ),
      w(
        'fr-l-hebergement',
        "l'hébergement",
        'el alojamiento',
        "L'hébergement est compris dans le prix du voyage.",
        'El alojamiento está incluido en el precio del viaje.',
        ['b1', 'travel', 'm'],
        { emoji: '🏨' },
      ),
      w(
        'fr-la-visite-guidee',
        'la visite guidée',
        'la visita guiada',
        'La visite guidée du musée commence à dix heures.',
        'La visita guiada del museo empieza a las diez.',
        ['b1', 'travel', 'f'],
        { acceptedTranslations: ['el recorrido guiado'] },
      ),
      w(
        'fr-le-retard',
        'le retard',
        'el retraso',
        'Le train a une heure de retard.',
        'El tren tiene una hora de retraso.',
        ['b1', 'travel', 'm'],
        { acceptedTranslations: ['la demora', 'el atraso'], emoji: '⏰' },
      ),
      w(
        'fr-annuler',
        'annuler',
        'cancelar',
        'Il neige beaucoup: ils vont annuler le vol.',
        'Nieva mucho: van a cancelar el vuelo.',
        ['b1', 'travel', 'verbs'],
        { acceptedTranslations: ['anular'] },
      ),
      w(
        'fr-la-reservation',
        'la réservation',
        'la reserva',
        "J'ai une réservation pour deux nuits.",
        'Tengo una reserva para dos noches.',
        ['b1', 'travel', 'f'],
        { acceptedTranslations: ['la reservación'] },
      ),
      w(
        'fr-le-marche',
        'le marché',
        'el mercado',
        'Le samedi, je fais les courses au marché.',
        'Los sábados hago las compras en el mercado.',
        ['b1', 'travel', 'culture', 'm'],
        { emoji: '🧺' },
      ),
      w(
        'fr-l-artisanat',
        "l'artisanat",
        'la artesanía',
        "Au marché, il y a de l'artisanat de Provence.",
        'En el mercado hay artesanía de la Provenza.',
        ['b1', 'culture', 'm'],
        { acceptedTranslations: ['las artesanías'] },
      ),
      w(
        'fr-le-monument',
        'le monument',
        'el monumento',
        'La tour Eiffel est le monument le plus visité de Paris.',
        'La torre Eiffel es el monumento más visitado de París.',
        ['b1', 'travel', 'm'],
        { emoji: '🗼' },
      ),
      w(
        'fr-poli',
        'poli',
        'educado',
        "Dire bonjour dans un magasin, c'est poli.",
        'Saludar en una tienda es de buena educación.',
        ['b1', 'culture', 'adjectives'],
        { acceptedTranslations: ['cortés', 'de buena educación'], acceptedTexts: ['polie'] },
      ),
      w(
        'fr-impoli',
        'impoli',
        'maleducado',
        "Ne pas dire bonjour, c'est impoli.",
        'No saludar es de mala educación.',
        ['b1', 'culture', 'adjectives'],
        {
          acceptedTranslations: ['grosero', 'descortés', 'de mala educación'],
          acceptedTexts: ['impolie'],
        },
      ),
      w(
        'fr-saluer',
        'saluer',
        'saludar',
        'En France, il faut saluer le vendeur dans un magasin.',
        'En Francia, hay que saludar al vendedor en una tienda.',
        ['b1', 'culture', 'verbs'],
      ),
      w(
        'fr-la-bise',
        'la bise',
        'el beso en la mejilla',
        'À Paris, on fait deux bises pour dire bonjour.',
        'En París, se dan dos besos en la mejilla para saludar.',
        ['b1', 'culture', 'f'],
        { acceptedTranslations: ['el beso'], emoji: '😘' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Je te conseille de…',
        objective:
          'Recomendar lugares a un visitante con je te conseille de + infinitivo y je te recommande.',
        intro: {
          explanation:
            'Para dar un consejo: je te conseille de + infinitivo (je vous conseille de con vous). En español decimos «te aconsejo que tomes el tren», con subjuntivo; en francés va de + infinitivo: je te conseille de prendre le train (nunca «je te conseille que»). Je te recommande va con un nombre: je te recommande ce musée. La destination es el destino de un viaje, le monument es un monumento y la visite guidée, una visita con guía. Una tradition es una costumbre de un lugar: le marché du samedi est une tradition.',
          examples: [
            { target: 'Je te conseille de prendre le train.', base: 'Te aconsejo tomar el tren.' },
            { target: 'Je te recommande ce musée.', base: 'Te recomiendo este museo.' },
          ],
        },
        takeaways: [
          'Aconsejas con je te conseille de + infinitivo (je vous conseille de con vous).',
          'Recomiendas un lugar con je te recommande + nombre.',
        ],
        exercises: [
          ex.translationChoice(
            'je te conseille de',
            'te aconsejo',
            ['te recomiendo', 'es mejor que', 'te invito a'],
            ['fr-je-te-conseille-de'],
            { id: 'fr.ex.0brhgmm30gpxi2' },
          ),
          ex.fillBlank(
            'Je te conseille ___ prendre le train.',
            'Te aconsejo tomar el tren.',
            'de',
            ['que', 'à', 'pour'],
            ['fr-je-te-conseille-de'],
            {
              id: 'fr.ex.lgh3hcen227031',
              explanation:
                'Conseiller va con de + infinitivo: je te conseille de prendre. El español dice «te aconsejo que tomes», pero en francés no va que.',
            },
          ),
          ex.listenChoice(
            'Je te conseille de visiter le musée.',
            ['Je vous conseille de visiter le musée.', 'Je te recommande de visiter le musée.'],
            ['fr-je-te-conseille-de', 'fr-je-te-recommande'],
            {
              id: 'fr.ex.g619xbpyb026x0',
              explanation:
                'Escucha el pronombre (te, informal; vous, formal) y el verbo: conseille (aconsejo) o recommande (recomiendo).',
            },
          ),
          ex.translationChoice(
            'je te recommande',
            'te recomiendo',
            ['te aconsejo', 'te invito a', 'te pido'],
            ['fr-je-te-recommande'],
            { id: 'fr.ex.9g8o5hjmcvacir' },
          ),
          ex.fillBlank(
            "Pour l'été, Nice est une ___ parfaite.",
            'Para el verano, Niza es un destino perfecto.',
            'destination',
            ['valise', 'chambre', 'gare'],
            ['fr-la-destination'],
            {
              id: 'fr.ex.7xe4vtcilkmx8h',
              skill: 'vocabulary',
              explanation:
                'La destination es el lugar adonde viajas. Es femenino en francés (une destination parfaite), aunque en español sea «el destino».',
            },
          ),
          ex.fillBlank(
            'La tour Eiffel est le ___ le plus visité de Paris.',
            'La torre Eiffel es el monumento más visitado de París.',
            'monument',
            ['magasin', 'village', 'voyage'],
            ['fr-le-monument'],
            {
              id: 'fr.ex.bfj85wiaie1gmk',
              skill: 'vocabulary',
              explanation:
                'La torre Eiffel es un monumento: le monument (masculino, como en español).',
            },
          ),
          ex.fillBlank(
            'La ___ guidée du musée commence à dix heures.',
            'La visita guiada del museo empieza a las diez.',
            'visite',
            ['visiter', 'voyage', 'ville'],
            ['fr-la-visite-guidee'],
            {
              id: 'fr.ex.35vus5ck7ou6mh',
              explanation:
                'Después de la va un sustantivo: la visite (la visita). Visiter es el verbo (visitar).',
            },
          ),
          ex.matchPairs(
            [
              ['la tradition', 'la tradición'],
              ['la destination', 'el destino'],
              ['le monument', 'el monumento'],
              ['la visite guidée', 'la visita guiada'],
            ],
            ['fr-la-tradition', 'fr-la-destination', 'fr-le-monument', 'fr-la-visite-guidee'],
            { id: 'fr.ex.0iklhb138tygdd' },
          ),
          ex.translateWrite(
            'Te aconsejo visitar el museo por la mañana.',
            'Je te conseille de visiter le musée le matin.',
            ['fr-je-te-conseille-de'],
            {
              id: 'fr.ex.wlhwh91vm35o6c',
              acceptedAnswers: [
                'Le matin, je te conseille de visiter le musée.',
                'Je vous conseille de visiter le musée le matin.',
                'Je te conseille de visiter le musée le matin!',
              ],
            },
          ),
          ex.shortAnswer(
            "Ton ami va à Paris. Qu'est-ce que tu lui conseilles?",
            'Tu amigo va a París. ¿Qué le aconsejas? (Aconséjale visitar la torre Eiffel; empieza con «Je te conseille de».)',
            'Je te conseille de visiter la tour Eiffel.',
            [
              'Je te conseille de visiter la tour Eiffel!',
              'À Paris, je te conseille de visiter la tour Eiffel.',
            ],
            ['fr-je-te-conseille-de', 'fr-le-monument'],
            { id: 'fr.ex.la8f3jdm5hkk9r' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Il vaut mieux que…',
        objective:
          'Aconsejar con il vaut mieux que + subjuntivo y hablar de alojamiento, reservas y mercados.',
        intro: {
          explanation:
            "Il vaut mieux significa es mejor. Con infinitivo da una regla general: il vaut mieux réserver (es mejor reservar). Con que + subjuntivo habla de una persona concreta: il vaut mieux que tu réserves (es mejor que reserves), igual que il faut que en la U5. Réserver forma el subjuntivo con la raíz de ils réservent: que tu réserves (suena igual que el presente). L'hébergement es el alojamiento (hotel, apartamento, casa); la réservation, la reserva; le marché, el mercado (ojo: bon marché significa barato); y l'artisanat, la artesanía, siempre en singular.",
          examples: [
            {
              target: "Il vaut mieux que tu réserves avant l'été.",
              base: 'Es mejor que reserves antes del verano.',
            },
            { target: 'Il vaut mieux prendre le train.', base: 'Es mejor tomar el tren.' },
          ],
        },
        takeaways: [
          'Aconsejas con il vaut mieux que + subjuntivo (o il vaut mieux + infinitivo).',
          'Hablas del alojamiento, la reserva y el mercado de un lugar.',
        ],
        exercises: [
          ex.translationChoice(
            'il vaut mieux que',
            'es mejor que',
            ['es necesario que', 'te aconsejo', 'quiero que'],
            ['fr-il-vaut-mieux-que'],
            { id: 'fr.ex.rwhi0umbiwcjov' },
          ),
          ex.fillBlank(
            "Il vaut mieux que tu ___ l'hôtel avant l'été.",
            'Es mejor que reserves el hotel antes del verano.',
            'réserves',
            ['réserver', 'réservé'],
            ['fr-il-vaut-mieux-que'],
            {
              id: 'fr.ex.lm95vqswaol4um',
              explanation:
                'Después de il vaut mieux que va el subjuntivo: que tu réserves (raíz de ils réservent + -es). Réserver es el infinitivo y réservé, el participio.',
            },
          ),
          ex.listenChoice(
            'Il vaut mieux que tu réserves.',
            ['Il vaut mieux réserver.', 'Il faut que tu réserves.'],
            ['fr-il-vaut-mieux-que'],
            {
              id: 'fr.ex.vcm0uk9moo7brj',
              explanation:
                'Escucha el comienzo (il vaut mieux / il faut) y lo que sigue: que tu réserves (para ti) o réserver (regla general).',
            },
          ),
          ex.fillBlank(
            "Il vaut mieux que vous ___ à l'heure à l'aéroport.",
            'Es mejor que llegue a tiempo al aeropuerto.',
            'soyez',
            ['êtes', 'être'],
            ['fr-il-vaut-mieux-que'],
            {
              id: 'fr.ex.h1pxt5e0ushlev',
              explanation:
                'Être es irregular en subjuntivo (U5): que vous soyez. Vous êtes es el presente.',
            },
          ),
          ex.matchPairs(
            [
              ['il vaut mieux que', 'es mejor que'],
              ["l'hébergement", 'el alojamiento'],
              ['la réservation', 'la reserva'],
              ['le marché', 'el mercado'],
            ],
            ['fr-il-vaut-mieux-que', 'fr-l-hebergement', 'fr-la-reservation', 'fr-le-marche'],
            { id: 'fr.ex.la6hyoa6u1lcod' },
          ),
          ex.fillBlank(
            "Au ___, il y a des légumes, du fromage et de l'artisanat.",
            'En el mercado hay verduras, queso y artesanía.',
            'marché',
            ['musée', 'bureau', 'cinéma'],
            ['fr-le-marche', 'fr-l-artisanat'],
            {
              id: 'fr.ex.7ahc70a4zawusu',
              skill: 'vocabulary',
              explanation:
                'Las verduras, el queso y la artesanía se compran en el mercado: au marché (à + le).',
            },
          ),
          question(
            'fr.ex.ipr47k6z6yof21',
            GUIDE,
            '¿Qué consejo da la guía sobre el alojamiento?',
            'Es mejor reservar dos meses antes, porque en verano hay muchos turistas.',
            [
              'Es mejor no reservar y buscar al llegar.',
              'Es mejor dormir en un pueblo de la montaña.',
              'Es mejor reservar sólo una noche.',
            ],
            ['fr-il-vaut-mieux-que', 'fr-l-hebergement', 'fr-la-reservation'],
            "La guía dice «Pour l'hébergement, il vaut mieux que tu réserves deux mois avant: en été, il y a beaucoup de touristes».",
          ),
          question(
            'fr.ex.x0a6oh1wsv8wl3',
            GUIDE,
            '¿Qué puedes encontrar en el mercado de Aix-en-Provence?',
            'Verduras, queso y artesanía.',
            ['Ropa y zapatos.', 'Libros viejos.', 'Sólo pescado.'],
            ['fr-le-marche', 'fr-l-artisanat', 'fr-la-tradition'],
            "La guía dice «Le samedi, va au marché d'Aix-en-Provence: il y a des légumes, du fromage et de l'artisanat».",
          ),
          ex.translateWrite(
            'Es mejor que reserves el hotel antes del verano.',
            "Il vaut mieux que tu réserves l'hôtel avant l'été.",
            ['fr-il-vaut-mieux-que'],
            {
              id: 'fr.ex.vldveg2e2lh943',
              acceptedAnswers: [
                "Avant l'été, il vaut mieux que tu réserves l'hôtel.",
                "Il vaut mieux réserver l'hôtel avant l'été.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que je fais samedi à Aix?",
            '¿Qué hago el sábado en Aix? (Dile que es mejor que vaya al mercado; empieza con «Il vaut mieux que tu».)',
            'Il vaut mieux que tu ailles au marché.',
            [
              'Samedi, il vaut mieux que tu ailles au marché.',
              'Il vaut mieux que tu ailles au marché!',
              "Il vaut mieux que tu ailles au marché d'Aix.",
            ],
            ['fr-il-vaut-mieux-que', 'fr-le-marche'],
            { id: 'fr.ex.2tyyi555znj8nl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Le vol a du retard',
        objective:
          'Resolver un retraso o una cancelación en el aeropuerto y hacer planes con si + presente.',
        intro: {
          explanation:
            "Le retard es el retraso: le vol a du retard, le vol a trois heures de retard. Ya conoces être en retard (llegar tarde). Annuler es cancelar: le vol est annulé (el vuelo está cancelado). Para una condición real: si + presente y después futuro o imperativo: si le vol est annulé, il y aura un autre vol (habrá otro vuelo); si tu as le temps, visite le musée. Después de si nunca va futuro. En el mostrador del aeropuerto se usa vous: je vous conseille de…, il vaut mieux que vous appeliez l'hôtel.",
          examples: [
            {
              target: 'Le vol a trois heures de retard.',
              base: 'El vuelo tiene tres horas de retraso.',
            },
            {
              target: 'Si le vol est annulé, il y aura un autre vol demain.',
              base: 'Si cancelan el vuelo, va a haber otro vuelo mañana.',
            },
          ],
        },
        takeaways: [
          'Hablas de un retraso o una cancelación con le retard y annuler.',
          'Haces planes con si + presente → futuro o imperativo.',
        ],
        exercises: [
          ex.translationChoice(
            'le retard',
            'el retraso',
            ['la reserva', 'la llegada', 'el vuelo'],
            ['fr-le-retard'],
            { id: 'fr.ex.vckkiqo5vy9c6c' },
          ),
          ex.fillBlank(
            'Le vol a trois heures de ___.',
            'El vuelo tiene tres horas de retraso.',
            'retard',
            ['vol', 'voyage', 'billet'],
            ['fr-le-retard'],
            {
              id: 'fr.ex.sbizj6yvx0hh7m',
              skill: 'vocabulary',
              explanation:
                'Tres horas de retraso: trois heures de retard (sin artículo después de de).',
            },
          ),
          ex.listenChoice(
            'Le vol est annulé.',
            ['Le vol est en retard.', 'Le vol est arrivé.'],
            ['fr-annuler', 'fr-le-retard'],
            {
              id: 'fr.ex.70lfotj5s5rhq3',
              explanation:
                'Escucha el final: annulé (cancelado), en retard (atrasado) o arrivé (llegó).',
            },
          ),
          ex.fillBlank(
            'Si le vol est annulé, il y ___ un autre vol demain.',
            'Si cancelan el vuelo, va a haber otro vuelo mañana.',
            'aura',
            ['a', 'avait'],
            ['fr-annuler'],
            {
              id: 'fr.ex.fciclc2tcox6wh',
              explanation:
                'Si + presente (le vol est annulé) y después futuro: il y aura (habrá). El imperfecto il y avait no sirve para un plan.',
            },
          ),
          ex.fillBlank(
            'Si tu ___ le temps, visite le musée.',
            'Si tienes tiempo, visita el museo.',
            'as',
            ['avais', 'aies'],
            ['fr-la-visite-guidee'],
            {
              id: 'fr.ex.oc9e70zlweeu2y',
              explanation:
                'Después de si va el presente: si tu as. Que tu aies es el subjuntivo (va después de il faut que, il vaut mieux que…), nunca después de si.',
            },
          ),
          question(
            'fr.ex.u8jddugbkn3up4',
            AEROPORT,
            '¿Cuánto retraso tiene el vuelo de Lucas?',
            'Tres horas.',
            ['Media hora.', 'Un día entero.', 'No tiene retraso: está cancelado.'],
            ['fr-le-retard'],
            'Nadia dice «Il a trois heures de retard: il neige beaucoup à Montréal».',
          ),
          question(
            'fr.ex.utkqpxnprciea7',
            AEROPORT,
            '¿Qué pasa si sigue nevando?',
            'Va a haber otro vuelo a la mañana siguiente.',
            [
              'Le devuelven el dinero del pasaje.',
              'Lucas tiene que tomar el tren.',
              'Lucas va a dormir en el aeropuerto.',
            ],
            ['fr-annuler'],
            'Nadia dice «si la neige continue, il y aura un autre vol demain matin»: si + presente y después futuro.',
          ),
          question(
            'fr.ex.wg7ass5zzwyjqq',
            AEROPORT,
            '¿Qué le aconseja Nadia a Lucas?',
            'Ir al restaurante del primer piso y llamar ahora al hotel.',
            [
              'Volver a su casa y esperar un mensaje.',
              'Cambiar la reserva del hotel para mañana.',
              'Ir a visitar Niza durante tres horas.',
            ],
            ['fr-je-te-conseille-de', 'fr-la-reservation', 'fr-il-vaut-mieux-que'],
            "Nadia dice «Je vous conseille d'aller au restaurant du premier étage» y, sobre la reserva, «Il vaut mieux que vous appeliez l'hôtel maintenant».",
          ),
          ex.translateWrite(
            'El vuelo tiene dos horas de retraso.',
            'Le vol a deux heures de retard.',
            ['fr-le-retard'],
            {
              id: 'fr.ex.tcwrt2jsjd7kaq',
              acceptedAnswers: [
                'Il y a deux heures de retard.',
                'Le vol a un retard de deux heures.',
              ],
            },
          ),
          ex.shortAnswer(
            "Et si le vol est annulé? Qu'est-ce que tu vas faire?",
            '¿Y si cancelan el vuelo? ¿Qué vas a hacer? (Responde que si cancelan el vuelo, tomarás el tren; empieza con «Si le vol est annulé».)',
            'Si le vol est annulé, je prendrai le train.',
            [
              'Si le vol est annulé, je vais prendre le train.',
              'Si le vol est annulé, je prends le train.',
            ],
            ['fr-annuler'],
            { id: 'fr.ex.n71wv9zfuowmgv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Saluer et faire la bise',
        objective:
          'Hablar de costumbres de cortesía: saludar, dar un beso en la mejilla y saber qué es educado o maleducado.',
        intro: {
          explanation:
            "Faire la bise es saludar con un beso en la mejilla: entre amigos y en la familia. En París se dan dos bises; en otras ciudades, a veces tres o cuatro. En el trabajo, al principio, il vaut mieux que tu dises bonjour (dire → que tu dises). Saluer es saludar: en Francia hay que saluer al vendedor al entrar a una tienda. Poli (polie) es educado, cortés, e impoli, maleducado: c'est impoli de ne pas dire bonjour. Una tradition es una costumbre: saluer, c'est une tradition.",
          examples: [
            {
              target: 'À Paris, on fait deux bises pour dire bonjour.',
              base: 'En París, se dan dos besos en la mejilla para saludar.',
            },
            {
              target: "C'est impoli de ne pas dire bonjour.",
              base: 'Es de mala educación no saludar.',
            },
          ],
        },
        takeaways: [
          'Hablas de cómo se saluda en distintos lugares con saluer y faire la bise.',
          "Dices qué es educado o maleducado con c'est poli / c'est impoli de…",
        ],
        exercises: [
          ex.translationChoice(
            'la bise',
            'el beso en la mejilla',
            ['el abrazo', 'el saludo con la mano', 'la sonrisa'],
            ['fr-la-bise'],
            { id: 'fr.ex.w7pwtqq7rq41gd' },
          ),
          ex.fillBlank(
            'À Paris, on ___ deux bises pour dire bonjour.',
            'En París, se dan dos besos en la mejilla para saludar.',
            'fait',
            ['dit', 'va', 'prend'],
            ['fr-la-bise'],
            {
              id: 'fr.ex.l8zj83qz9gne5k',
              explanation: 'Dar un beso en la mejilla se dice faire la bise: on fait deux bises.',
            },
          ),
          ex.listenChoice(
            "C'est impoli de ne pas saluer.",
            ["C'est poli de saluer.", "C'est impoli de ne pas parler."],
            ['fr-impoli', 'fr-saluer'],
            {
              id: 'fr.ex.wjamxg7hjpihr3',
              explanation:
                'Escucha el comienzo (impoli / poli) y el último verbo: saluer (saludar) o parler (hablar).',
            },
          ),
          ex.fillBlank(
            "Dire bonjour dans un magasin, c'est ___.",
            'Saludar en una tienda es de buena educación.',
            'poli',
            ['impoli', 'fermé', 'cher'],
            ['fr-poli', 'fr-impoli'],
            {
              id: 'fr.ex.cfbsaavigpv12e',
              skill: 'vocabulary',
              explanation:
                'Saludar es de buena educación: poli. Impoli es lo contrario (maleducado).',
            },
          ),
          ex.matchPairs(
            [
              ['saluer', 'saludar'],
              ['poli', 'educado'],
              ['impoli', 'maleducado'],
              ['la bise', 'el beso en la mejilla'],
            ],
            ['fr-saluer', 'fr-poli', 'fr-impoli', 'fr-la-bise'],
            { id: 'fr.ex.4fvz3xeirfxffr' },
          ),
          question(
            'fr.ex.exg73ynt6uto2h',
            COUTUMES,
            '¿Cómo se saluda en Senegal, según Awa?',
            'Se toman tiempo para saludar a cada persona y hablar de la familia.',
            [
              'Con dos besos en la mejilla.',
              'Con un abrazo.',
              'Con un «bonjour» rápido y nada más.',
            ],
            ['fr-saluer', 'fr-la-tradition'],
            'Awa dice «Chez nous, on prend le temps de saluer chaque personne et de parler de la famille».',
          ),
          question(
            'fr.ex.se31k828algsei',
            COUTUMES,
            '¿Qué le aconseja Chloé a Awa para el trabajo?',
            'Decir bonjour y esperar: si un colega le da un beso, ella también puede dárselo.',
            [
              'Dar dos besos a todos sus colegas.',
              'No saludar a nadie el primer día.',
              'Dar un beso sólo a su jefe.',
            ],
            ['fr-il-vaut-mieux-que', 'fr-la-bise'],
            'Chloé dice «il vaut mieux que tu dises bonjour et que tu attendes. Si un collègue te fait la bise, tu peux la faire aussi». Dises y attendes son subjuntivos.',
          ),
          question(
            'fr.ex.tqe7o1u6b8zs55',
            COUTUMES,
            '¿Qué es importante hacer en una tienda en Francia, según Chloé?',
            'Saludar siempre al vendedor o a la vendedora.',
            ['Dar un beso en la mejilla al vendedor.', 'Pagar con tarjeta.', 'Hablar en voz baja.'],
            ['fr-impoli', 'fr-poli', 'fr-saluer'],
            "Awa pregunta si es maleducado no saludar («c'est impoli de ne pas dire bonjour?») y Chloé responde «Oui, très! Dis toujours bonjour au vendeur ou à la vendeuse».",
          ),
          ex.translateWrite(
            'Es de mala educación no saludar.',
            "C'est impoli de ne pas saluer.",
            ['fr-impoli', 'fr-saluer'],
            {
              id: 'fr.ex.wwlotun4c21woa',
              acceptedAnswers: [
                "Ne pas saluer, c'est impoli.",
                "C'est impoli de ne pas dire bonjour.",
                "Ne pas dire bonjour, c'est impoli.",
              ],
            },
          ),
          ex.shortAnswer(
            "En France, qu'est-ce qu'on fait pour dire bonjour à une amie?",
            'En Francia, ¿qué se hace para saludar a una amiga? (Responde que se da un beso en la mejilla; empieza con «On fait».)',
            'On fait la bise.',
            ['On lui fait la bise.', 'On fait deux bises.', 'On fait la bise!'],
            ['fr-la-bise'],
            { id: 'fr.ex.9wurq9wvrpkeu7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Goûte-le!',
        objective:
          "Dar consejos a un visitante con el imperativo y los pronombres (goûte-le, vas-y, n'y va pas) y entender una lista de costumbres.",
        intro: {
          explanation:
            "En el imperativo afirmativo, el pronombre va detrás del verbo, con guion: goûte-le (pruébalo), prends-la (tómala), vas-y (ve). Con y, va recupera la s para el enlace: vas-y. En el negativo, el pronombre vuelve delante: ne le goûte pas, n'y va pas (no vayas). Goûter es probar una comida (j'ai goûté, U1). El imperativo de aller con tu es va, sin s: va au marché. Con si + presente, el consejo va en imperativo: si tu vas à Aix, va au marché le samedi.",
          examples: [
            {
              target: 'Ce fromage est très bon: goûte-le!',
              base: 'Este queso está muy rico: ¡pruébalo!',
            },
            {
              target: "Le musée est fermé lundi: n'y va pas lundi.",
              base: 'El museo está cerrado el lunes: no vayas el lunes.',
            },
          ],
        },
        takeaways: [
          "Das consejos con el imperativo y los pronombres: goûte-le, vas-y, n'y va pas.",
          'Entiendes una lista de costumbres para visitar Francia.',
        ],
        exercises: [
          ex.fillBlank(
            'Ce fromage est très bon: goûte-___!',
            'Este queso está muy rico: ¡pruébalo!',
            'le',
            ['la', 'les', 'lui'],
            ['fr-je-te-recommande'],
            {
              id: 'fr.ex.an06gchs08fgsv',
              explanation:
                'Le fromage es masculino singular: goûte-le. En el imperativo afirmativo, el pronombre va detrás con guion.',
            },
          ),
          ex.listenChoice(
            "N'y va pas lundi.",
            ['Vas-y lundi.', 'Il y va lundi.'],
            ['fr-je-te-conseille-de'],
            {
              id: 'fr.ex.hgnknyohw3k42y',
              explanation:
                "Escucha el comienzo: n'y va pas (no vayas), vas-y (ve, con la s que suena z) o il y va (él va).",
            },
          ),
          ex.fillBlank(
            "Le musée est fermé: n'___ va pas aujourd'hui.",
            'El museo está cerrado: no vayas hoy.',
            'y',
            ['en', 'le', 'lui'],
            ['fr-le-monument'],
            {
              id: 'fr.ex.s8534bp2ywk4yw',
              explanation:
                "Y reemplaza al lugar (au musée). En el imperativo negativo va delante del verbo: n'y va pas.",
            },
          ),
          ex.fillBlank(
            'Si tu vas à Aix, ___ au marché le samedi.',
            'Si vas a Aix, ve al mercado el sábado.',
            'va',
            ['vas', 'aller', 'allé'],
            ['fr-le-marche'],
            {
              id: 'fr.ex.npjdfui421mquf',
              explanation:
                'El imperativo de aller con tu es va, sin s (la s sólo vuelve en vas-y). Si + presente (tu vas) y después el consejo en imperativo.',
            },
          ),
          question(
            'fr.ex.k0nxw1bnx2gyk8',
            CINQ,
            'Según la publicación, ¿qué no debes hacer al entrar a una tienda?',
            'Entrar sin decir bonjour.',
            ['Hablar en inglés.', 'Pagar con tarjeta.', 'Entrar con una maleta.'],
            ['fr-impoli', 'fr-saluer'],
            "La publicación dice «N'entre pas dans un magasin sans dire bonjour: pour les Français, c'est très impoli».",
          ),
          question(
            'fr.ex.23cxtoxkym1es0',
            CINQ,
            '¿Qué aconseja hacer antes de ir a un museo un lunes?',
            'Mirar en internet, porque muchos museos cierran los lunes.',
            ['Comprar el boleto el domingo.', 'Hacer una visita guiada.', 'Llegar muy temprano.'],
            ['fr-je-te-conseille-de', 'fr-la-bise', 'fr-poli'],
            "La publicación dice «Le lundi, beaucoup de musées sont fermés: regarde en ligne avant d'y aller». Y reemplaza a au musée.",
          ),
          question(
            'fr.ex.dj930a2ph8od7i',
            GUIDE,
            '¿Por qué la guía aconseja hacer la visita guiada por la mañana?',
            'Porque por la tarde hace mucho calor.',
            [
              'Porque por la tarde está cerrado.',
              'Porque por la mañana es más barato.',
              'Porque por la tarde hay mercado.',
            ],
            ['fr-la-visite-guidee', 'fr-je-te-conseille-de', 'fr-la-destination'],
            "La guía dice «je te conseille de prendre une visite guidée le matin, parce que l'après-midi, il fait très chaud».",
          ),
          ex.orderWords(
            'Goûte le fromage si tu vas au marché.',
            'Prueba el queso si vas al mercado.',
            ['fr-le-marche'],
            { id: 'fr.ex.tqltijcjmqv66l' },
          ),
          ex.translateWrite(
            'Esta tarta está muy rica: ¡pruébala!',
            'Cette tarte est très bonne: goûte-la!',
            ['fr-je-te-recommande'],
            {
              id: 'fr.ex.9ccg5q9kkeh7c7',
              explanation: 'La tarte es femenino: goûte-la, con el pronombre detrás y un guion.',
              acceptedAnswers: [
                'Cette tarte est très bonne, goûte-la!',
                'Cette tarte est très bonne: goûte-la.',
              ],
            },
          ),
          ex.shortAnswer(
            'Je vais à Nice samedi. Tu as une idée?',
            'Voy a Niza el sábado. ¿Tienes alguna idea? (Recomiéndale el mercado de Niza; empieza con «Je te recommande».)',
            'Je te recommande le marché de Nice.',
            [
              'Je te recommande le marché.',
              "Je te recommande d'aller au marché de Nice.",
              "Je te recommande d'aller au marché.",
            ],
            ['fr-je-te-recommande', 'fr-le-marche'],
            { id: 'fr.ex.upvtmdojf89no8' },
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
export const FR_B1_U06_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.conseils',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u06-l05',
    title: 'Consejos para un visitante',
    instructions:
      'Un amigo va a visitar tu ciudad o un lugar que conoces. Escríbele consejos: qué lugares visitar (je te conseille de…, je te recommande…), qué es mejor hacer (il vaut mieux que + subjuntivo), qué hacer según la situación (si + presente) y qué es educado o maleducado allí. Puedes inventar los datos.',
    prompts: [
      'Quelle destination est-ce que tu recommandes?',
      "Qu'est-ce qu'il vaut mieux faire?",
      "Qu'est-ce qui est poli ou impoli dans ton pays?",
    ],
    requirements: [
      {
        id: 'conseil',
        label: 'Aconsejas o recomiendas con je te conseille de… o je te recommande…',
        kind: 'pattern',
        patterns: [
          ['je', 'te|vous', 'conseille'],
          ['je', 'te|vous', 'recommande'],
        ],
      },
      {
        id: 'mieux',
        label: 'Usas il vaut mieux (que)…',
        kind: 'pattern',
        patterns: [['vaut', 'mieux']],
      },
      {
        id: 'si',
        label: 'Das un consejo para una situación con si + presente (si tu vas…, si tu as…)',
        kind: 'pattern',
        patterns: [['si', 'tu|vous'], ["s'il"]],
      },
      ...common(5),
    ],
    model:
      "Si tu vas en Provence, je te conseille de visiter Avignon et son pont. Je te recommande aussi le marché d'Aix le samedi: goûte le fromage! Pour l'hébergement, il vaut mieux que tu réserves avant l'été. Si tu as le temps, visite un village dans la montagne. N'oublie pas de saluer le vendeur dans les magasins: c'est très poli.",
    checklist: [
      'Uso je te conseille de + infinitivo (no «je te conseille que»).',
      'Después de il vaut mieux que, el verbo va en subjuntivo (que tu réserves, que tu ailles).',
      'Después de si va el presente, nunca el futuro (si tu vas…, si tu as…).',
    ],
  },
];
