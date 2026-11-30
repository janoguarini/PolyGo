import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U12 «Problemas y soluciones» (docs/FR_B1.md §3), última unidad del B1: explicar un
 * problema (en panne, abîmé, réparer, le technicien, le service client), suponer una causa (peut-être,
 * sans doute = seguramente, falso amigo; probablement), los conectores de causa, consecuencia y
 * concesión (puisque, c'est pourquoi, malgré + sustantivo, même si + indicativo, bien que +
 * subjonctif con las formas de U5: soit, aie) y el reclamo formal (Madame, Monsieur, / je vous écris
 * pour me plaindre de… / je souhaiterais être remboursé(e) / je vous prie d'agréer… mes salutations
 * distinguées). Reutiliza el A2 U12 (le problème, la solution, rembourser, ça ne marche pas, donc,
 * pourtant), U5 (je vous écris pour, cordialement, le client) y U11 (le conditionnel).
 * Diferencias con el español: même si va con indicativo (même s'il pleut = aunque llueva); bien que,
 * con subjuntivo como «aunque sea»; sans doute no es «sin duda» (sans aucun doute) sino «seguramente».
 * Escenarios: llamada al servicio al cliente (lavadora descompuesta), hotel en Niza (reclamo por
 * escrito), vecinos en Montpellier (ruido) y la respuesta de una tienda con un reembolso.
 * Pronunciación: la elisión en puisqu'il y en bien qu'il, pero même si il → même s'il.
 * Cultura: en Francia el reclamo por escrito sigue fórmulas fijas, y entre vecinos se usa vous.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const APPEL = dialogue(
  'fr.stim.b1-u12-appel',
  'Nadia llama al servicio al cliente porque su lavadora está descompuesta.',
  [
    ['Conseiller', 'Service client, bonjour. Je vous écoute.'],
    [
      'Nadia',
      "Bonjour, monsieur. Mon lave-linge est en panne, et pourtant je l'ai acheté il y a trois mois.",
    ],
    [
      'Conseiller',
      "D'accord. Ce n'est sans doute pas grave. Puisqu'il est sous garantie, un technicien peut venir chez vous.",
    ],
    ['Nadia', "Très bien. Il peut venir quand? J'ai deux enfants et beaucoup de linge!"],
    ['Conseiller', 'Jeudi matin, peut-être. Le technicien va regarder la machine et la réparer.'],
    ['Nadia', "Et s'il ne peut pas la réparer?"],
    ['Conseiller', 'Alors vous aurez un nouveau lave-linge, ou on vous rembourse.'],
    ['Nadia', 'Parfait. Merci beaucoup, monsieur.'],
  ],
  FR_B1_RATE,
);

const RECLAMATION = reading(
  'fr.stim.b1-u12-reclamation',
  'email',
  'Élise le escribe al hotel donde pasó dos noches en Niza.',
  [
    'Madame, Monsieur,',
    'Je vous écris pour me plaindre de mon séjour dans votre hôtel, à Nice, du 3 au 5 mai.',
    "Bien que j'aie réservé une chambre avec vue sur la mer, j'ai eu une chambre sur la rue.",
    "De plus, l'ascenseur était en panne et ma chambre était au troisième étage.",
    "J'en ai parlé à la réception, mais personne n'a résolu le problème.",
    "C'est pourquoi je souhaiterais être remboursée de la première nuit.",
    "Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.",
  ],
  { from: 'Élise', to: 'Hôtel Azur' },
);

const VOISINS = dialogue(
  'fr.stim.b1-u12-voisins',
  'En un edificio de Montpellier, Julien le habla a su vecina Agnès del ruido.',
  [
    ['Julien', 'Bonsoir, madame. Pardon, je peux vous parler?'],
    ['Agnès', 'Bien sûr. Il y a un problème?'],
    [
      'Julien',
      "Oui, c'est la musique. Même si c'est samedi, je ne peux pas dormir jusqu'à deux heures du matin.",
    ],
    [
      'Agnès',
      "Oh, je suis désolée! C'est sans doute mon fils: il fait souvent la fête avec ses amis.",
    ],
    [
      'Julien',
      'Malgré le bruit, je ne veux pas me plaindre à la police. On pourrait trouver une solution ensemble?',
    ],
    [
      'Agnès',
      "Bien sûr. Puisque vous travaillez tôt, la musique s'arrête à vingt-deux heures, d'accord?",
    ],
    ['Julien', "Parfait, merci beaucoup. C'est très gentil."],
    ['Agnès', "Et s'il y a encore un problème, appelez-moi."],
  ],
  FR_B1_RATE,
);

const REPONSE = reading(
  'fr.stim.b1-u12-reponse',
  'email',
  'El servicio al cliente de una tienda le contesta a Sophie, que hizo un reclamo.',
  [
    'Chère cliente,',
    'Nous avons bien reçu votre réclamation du 12 mars.',
    'Nous sommes désolés: votre ordinateur est arrivé abîmé.',
    "Le technicien l'a regardé, mais il ne peut pas le réparer.",
    'Puisque votre ordinateur est encore sous garantie, nous allons vous rembourser.',
    'Le remboursement de 600 euros arrivera sur votre compte dans cinq jours.',
    'Encore une fois, pardon pour ce problème.',
    'Cordialement,',
  ],
  { from: 'Service client', to: 'Sophie' },
);

export const FR_B1_U12: FrUnitDef = {
  names: ['Nadia', 'Élise', 'Julien', 'Agnès', 'Sophie', 'Léa', 'Nice', 'Montpellier', 'Azur'],
  support: [
    'lave',
    'linge',
    'machine',
    'aurez',
    'aie',
    'vue',
    'réception',
    'résolu',
    'souhaiterais',
    'prie',
    'agréer',
    'salutations',
    'distinguées',
    'arrête',
    'pleuve',
    'achète',
    'arrivera',
  ],
  unit: {
    position: 12,
    title: 'Problemas y soluciones',
    titleEn: 'Problèmes et solutions',
    description:
      "Explicar un problema con un aparato o un servicio (en panne, abîmé), suponer la causa (peut-être, sans doute), unir ideas con puisque, c'est pourquoi, malgré, même si y bien que, presentar un reclamo formal y negociar una solución.",
    emoji: '🛠️',
    objective:
      'Puedes explicar un problema, suponer su causa, presentar un reclamo formal por teléfono o por escrito y negociar una solución con cortesía.',
    grammar: {
      title: "Puisque, c'est pourquoi · malgré, même si, bien que · peut-être, sans doute",
      explanation:
        "Causa: puisque (ya que) presenta una causa que los dos conocen: puisque tu es malade, reste à la maison; delante de il / elle se elide: puisqu'il. Consecuencia: c'est pourquoi (por eso), un poco más formal que donc: le vol était en retard, c'est pourquoi je suis arrivé tard. Concesión, con tres construcciones distintas: malgré + sustantivo (malgré la pluie, a pesar de la lluvia); même si + indicativo, aunque en español uses subjuntivo (même s'il pleut = aunque llueva; même si se elide sólo con il / ils: même s'il); bien que + subjonctif, como aunque + subjuntivo en español (bien que ce soit cher = aunque sea caro, con soit y aie de U5). Probabilidad: peut-être (quizás) y sans doute, que es un falso amigo: no significa «sin duda» (eso es sans aucun doute) sino «seguramente»; también probablement. Reclamo formal: Madame, Monsieur, / Je vous écris pour me plaindre de… / Je souhaiterais être remboursé(e) (conditionnel de cortesía) / Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées (fórmula fija de cierre; más simple: Cordialement).",
      examples: [
        {
          target: "Puisque l'ordinateur est sous garantie, le technicien va le réparer.",
          base: 'Ya que la computadora está en garantía, el técnico la va a reparar.',
        },
        {
          target: 'Bien que ce soit cher, je vais le réparer.',
          base: 'Aunque sea caro, lo voy a reparar.',
        },
        {
          target: 'Je vous écris pour me plaindre du bruit.',
          base: 'Le escribo para quejarme del ruido.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U12), borrador del 2026-11-30, última unidad del B1. Sin revisión nativa: revisar (1) «sans doute» glosado como «seguramente» (acepta «probablemente»): es el uso actual, pero algunos diccionarios todavía dan «sin duda»; ¿conviene aceptarlo también?; (2) «même si» traducido como «aun si» (acepta «incluso si»): en español lo natural suele ser «aunque» + subjuntivo, que ya es la traducción de «bien que»; (3) «la réclamation» como «el reclamo» (acepta «la queja», «la reclamación»); (4) «en panne» como «descompuesto» (México / Latinoamérica) con «averiado» aceptado; (5) «le service client» frente a «le service clients» / «le service après-vente» (SAV); (6) «je souhaiterais être remboursée» (concordancia en femenino porque escribe Élise); (7) la fórmula de cierre «Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées» frente a «Cordialement» (correo); (8) «le lave-linge» (Francia) frente a «la machine à laver»; (9) entre vecinos se usa vous en el diálogo de Montpellier; (10) «bien que j'aie réservé» (subjonctif passé): se muestra como forma de apoyo sin enseñarlo. Apoyo: subjonctif (aie, pleuve; soit viene de U5), conditionnel de cortesía (souhaiterais), futur (aurez, arrivera), la fórmula de cierre (prie, agréer, salutations, distinguées) y vocabulario (lave-linge, machine, vue, réception, résolu, arrête, achète).",
    },
    words: [
      w(
        'fr-en-panne',
        'en panne',
        'descompuesto',
        'Ma voiture est en panne.',
        'Mi auto está descompuesto.',
        ['b1', 'problems'],
        { acceptedTranslations: ['averiado', 'que no funciona', 'descompuesta'], emoji: '🔧' },
      ),
      w(
        'fr-abime',
        'abîmé',
        'dañado',
        'La valise est arrivée abîmée.',
        'La maleta llegó dañada.',
        ['b1', 'problems'],
        { acceptedTranslations: ['estropeado', 'arruinado', 'dañada'], acceptedTexts: ['abîmée'] },
      ),
      w(
        'fr-reparer',
        'réparer',
        'reparar',
        "Le technicien va réparer l'ordinateur.",
        'El técnico va a reparar la computadora.',
        ['b1', 'problems', 'verbs'],
        { acceptedTranslations: ['arreglar'] },
      ),
      w(
        'fr-le-technicien',
        'le technicien',
        'el técnico',
        'Un technicien va venir demain matin.',
        'Un técnico va a venir mañana por la mañana.',
        ['b1', 'problems', 'm'],
        { acceptedTranslations: ['la técnica'], acceptedTexts: ['la technicienne'], emoji: '👷' },
      ),
      w(
        'fr-le-service-client',
        'le service client',
        'el servicio al cliente',
        "J'ai appelé le service client.",
        'Llamé al servicio al cliente.',
        ['b1', 'problems', 'm'],
        { acceptedTranslations: ['la atención al cliente'], emoji: '☎️' },
      ),
      w(
        'fr-peut-etre',
        'peut-être',
        'quizás',
        'Il est peut-être malade.',
        'Quizás está enfermo.',
        ['b1', 'probability'],
        { acceptedTranslations: ['tal vez', 'quizá', 'a lo mejor'], emoji: '🤔' },
      ),
      w(
        'fr-sans-doute',
        'sans doute',
        'seguramente',
        'Il est sans doute en retard.',
        'Seguramente está atrasado.',
        ['b1', 'probability'],
        { acceptedTranslations: ['probablemente'] },
      ),
      w(
        'fr-puisque',
        'puisque',
        'ya que',
        'Puisque tu es malade, reste à la maison.',
        'Ya que estás enfermo, quédate en casa.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['puesto que', 'como'], acceptedTexts: ["puisqu'il"] },
      ),
      w(
        'fr-c-est-pourquoi',
        "c'est pourquoi",
        'por eso',
        "Mon vol était en retard, c'est pourquoi je suis arrivé tard.",
        'Mi vuelo estaba atrasado, por eso llegué tarde.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por esa razón', 'es por eso que'] },
      ),
      w(
        'fr-la-garantie',
        'la garantie',
        'la garantía',
        'Mon portable est encore sous garantie.',
        'Mi celular todavía está en garantía.',
        ['b1', 'problems', 'f'],
        { emoji: '📄' },
      ),
      w(
        'fr-la-reclamation',
        'la réclamation',
        'el reclamo',
        "J'ai fait une réclamation au service client.",
        'Hice un reclamo al servicio al cliente.',
        ['b1', 'complaints', 'f'],
        { acceptedTranslations: ['la queja', 'la reclamación'], emoji: '📝' },
      ),
      w(
        'fr-se-plaindre',
        'se plaindre',
        'quejarse',
        'Je vous écris pour me plaindre du bruit.',
        'Le escribo para quejarme del ruido.',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['reclamar'], acceptedTexts: ['me plaindre'] },
      ),
      w(
        'fr-le-remboursement',
        'le remboursement',
        'el reembolso',
        "Je voudrais un remboursement, s'il vous plaît.",
        'Quisiera un reembolso, por favor.',
        ['b1', 'complaints', 'm'],
        { acceptedTranslations: ['la devolución del dinero'], emoji: '💶' },
      ),
      w(
        'fr-resoudre',
        'résoudre',
        'resolver',
        'On va résoudre ce problème ensemble.',
        'Vamos a resolver este problema juntos.',
        ['b1', 'problems', 'verbs'],
        { acceptedTranslations: ['solucionar'] },
      ),
      w(
        'fr-bien-que',
        'bien que',
        'aunque',
        "Bien que ce soit cher, je l'achète.",
        'Aunque sea caro, lo compro.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['a pesar de que'], acceptedTexts: ["bien qu'il"] },
      ),
      w(
        'fr-meme-si',
        'même si',
        'aun si',
        "Même s'il pleut, on va à la plage.",
        'Aunque llueva, vamos a la playa.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['incluso si'], acceptedTexts: ["même s'il"] },
      ),
      w(
        'fr-malgre',
        'malgré',
        'a pesar de',
        'Malgré la pluie, on va à la plage.',
        'A pesar de la lluvia, vamos a la playa.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['pese a'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Est en panne',
        objective: 'Puedes explicar que algo está descompuesto o dañado y pedir que lo reparen.',
        intro: {
          explanation:
            'Para explicar un problema: en panne (descompuesto) se dice de un aparato o un vehículo que no funciona: ma voiture est en panne, le lave-linge est en panne. Abîmé (dañado) es algo roto o en mal estado, y concuerda como un adjetivo: la valise est arrivée abîmée. Ya conoces ça ne marche pas (A2), más coloquial. Réparer es reparar o arreglar; quien lo hace es le technicien (la technicienne). Le service client es el servicio al cliente, sin preposición en francés (también se oye le service clients o le SAV). Pronunciación: la î de abîmé suena como una i normal; el acento circunflejo recuerda una s antigua.',
          examples: [
            { target: 'Mon ordinateur est en panne.', base: 'Mi computadora está descompuesta.' },
            {
              target: 'Le technicien va réparer la voiture.',
              base: 'El técnico va a reparar el auto.',
            },
          ],
        },
        takeaways: [
          'Dices que algo está en panne o abîmé.',
          'Llamas al service client y pides que un technicien lo repare.',
        ],
        exercises: [
          ex.translationChoice(
            'en panne',
            'descompuesto',
            ['dañado', 'caro', 'atrasado'],
            ['fr-en-panne'],
            { id: 'fr.ex.tw4gs6gc7jouyv' },
          ),
          ex.matchPairs(
            [
              ['en panne', 'descompuesto'],
              ['abîmé', 'dañado'],
              ['réparer', 'reparar'],
              ['le technicien', 'el técnico'],
            ],
            ['fr-en-panne', 'fr-abime', 'fr-reparer', 'fr-le-technicien'],
            { id: 'fr.ex.nyuewsmrgyn1tg' },
          ),
          ex.fillBlank(
            'Ma voiture est en ___: je dois prendre le bus.',
            'Mi auto está descompuesto: tengo que tomar el autobús.',
            'panne',
            ['forme', 'ligne'],
            ['fr-en-panne'],
            {
              id: 'fr.ex.cn8gvhf5yncfew',
              explanation:
                'Un auto que no funciona está en panne. En forme es «en forma» (una persona) y en ligne, «en línea».',
            },
          ),
          ex.fillBlank(
            'La valise est arrivée ___.',
            'La maleta llegó dañada.',
            'abîmée',
            ['abîmé', 'abîmés'],
            ['fr-abime'],
            {
              id: 'fr.ex.7wyk1ub1rld2pm',
              explanation:
                'Abîmé concuerda con el sustantivo: la valise es femenino singular, así que abîmée, con -e (se pronuncia igual).',
            },
          ),
          ex.listenChoice(
            'Le technicien va réparer le lave-linge demain.',
            [
              'Le technicien va regarder le lave-linge demain.',
              'Le technicien va réparer le lave-linge lundi.',
            ],
            ['fr-le-technicien', 'fr-reparer'],
            {
              id: 'fr.ex.u5lvansrsjwmdk',
              explanation:
                'Escucha el verbo (réparer, no regarder) y el final: demain (mañana), no lundi.',
            },
          ),
          ex.fillBlank(
            "J'ai appelé le service ___.",
            'Llamé al servicio al cliente.',
            'client',
            ['technicien', 'problème'],
            ['fr-le-service-client'],
            {
              id: 'fr.ex.w9o93axswbihtp',
              explanation:
                'El servicio al cliente es le service client, sin «au» ni «à la» entre las dos palabras.',
            },
          ),
          ex.fillBlank(
            'Le ___ va venir chez vous jeudi.',
            'El técnico va a ir a su casa el jueves.',
            'technicien',
            ['problème', 'panne'],
            ['fr-le-technicien'],
            {
              id: 'fr.ex.7kdzwdp1s7wkro',
              explanation:
                'Quien viene a reparar es le technicien. Un problème no viene a tu casa, y panne es femenino (la panne).',
            },
          ),
          ex.orderWords(
            'Mon ordinateur est en panne depuis lundi.',
            'Mi computadora está descompuesta desde el lunes.',
            ['fr-en-panne'],
            { id: 'fr.ex.vy9bn7seu2r5r2' },
          ),
          ex.translateWrite(
            'Mi auto está descompuesto.',
            'Ma voiture est en panne.',
            ['fr-en-panne'],
            {
              id: 'fr.ex.7c0t81c4pp43lx',
              acceptedAnswers: ['Ma voiture est en panne', 'Ma voiture ne marche pas.'],
            },
          ),
          ex.shortAnswer(
            'Service client, bonjour. Quel est le problème?',
            'Servicio al cliente, buenos días. ¿Cuál es el problema? (Di que tu lavadora está descompuesta: «Mon lave-linge…».)',
            'Mon lave-linge est en panne.',
            [
              'Mon lave-linge est en panne',
              'Bonjour, mon lave-linge est en panne.',
              'Bonjour, monsieur, mon lave-linge est en panne.',
              'Bonjour, madame, mon lave-linge est en panne.',
              'Le lave-linge est en panne.',
              'Mon lave-linge ne marche pas.',
              'Mon lave-linge est en panne depuis lundi.',
            ],
            ['fr-en-panne'],
            { id: 'fr.ex.wzydyq2vblp4pu' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Peut-être, sans doute, puisque',
        objective: 'Puedes suponer la causa de un problema y explicar causas y consecuencias.',
        intro: {
          explanation:
            "Para suponer: peut-être (quizás) y sans doute, que parece «sin duda» pero significa «seguramente»: il est sans doute en retard (seguramente está atrasado); «sin duda» es sans aucun doute. También existe probablement. Para dar una causa que los dos conocen: puisque (ya que), con elisión delante de il / elle: puisqu'il est malade. Para la consecuencia: c'est pourquoi (por eso), un poco más formal que donc: le vol était en retard, c'est pourquoi je suis arrivé tard. La garantie (la garantía): un aparato está sous garantie (en garantía, literalmente «bajo garantía»).",
          examples: [
            { target: 'Il est sans doute en retard.', base: 'Seguramente está atrasado.' },
            {
              target: "Puisqu'il est sous garantie, le technicien va le réparer.",
              base: 'Ya que está en garantía, el técnico lo va a reparar.',
            },
          ],
        },
        takeaways: [
          'Supones una causa con peut-être o sans doute (seguramente).',
          "Explicas causas con puisque y consecuencias con c'est pourquoi.",
        ],
        exercises: [
          ex.translationChoice(
            'sans doute',
            'seguramente',
            ['a pesar de', 'ya que', 'por eso'],
            ['fr-sans-doute'],
            {
              id: 'fr.ex.ytu83r67dxw392',
              explanation:
                'Sans doute es un falso amigo: no es «sin duda» (sans aucun doute), sino «seguramente».',
            },
          ),
          ex.matchPairs(
            [
              ['peut-être', 'quizás'],
              ['puisque', 'ya que'],
              ["c'est pourquoi", 'por eso'],
              ['la garantie', 'la garantía'],
            ],
            ['fr-peut-etre', 'fr-puisque', 'fr-c-est-pourquoi', 'fr-la-garantie'],
            { id: 'fr.ex.bbjh327wcws18z' },
          ),
          ex.fillBlank(
            '___ tu es malade, reste à la maison.',
            'Ya que estás enfermo, quédate en casa.',
            'Puisque',
            ['Pourtant', 'Enfin'],
            ['fr-puisque'],
            {
              id: 'fr.ex.hpvnupk7qbhe1v',
              explanation:
                'La causa que los dos conocen va con puisque (ya que). Pourtant (sin embargo) y enfin (por fin) no presentan una causa.',
            },
          ),
          ex.fillBlank(
            "Mon vol était en retard, c'est ___ je suis arrivé tard.",
            'Mi vuelo estaba atrasado, por eso llegué tarde.',
            'pourquoi',
            ['comment', 'quand'],
            ['fr-c-est-pourquoi'],
            {
              id: 'fr.ex.5ddvwy8bnk5hxv',
              explanation:
                "La consecuencia va con c'est pourquoi (por eso), la misma palabra que la pregunta pourquoi? (¿por qué?).",
            },
          ),
          ex.listenChoice(
            'Il est peut-être malade.',
            ['Il est sans doute malade.', "Il n'est pas malade."],
            ['fr-peut-etre', 'fr-sans-doute'],
            {
              id: 'fr.ex.bm4tz24ggfkzt6',
              explanation:
                'Peut-être (quizás) y sans doute (seguramente) suenan muy distintos; y en la tercera opción se oye la negación.',
            },
          ),
          question(
            'fr.ex.95wep317d1uk6x',
            APPEL,
            '¿Por qué puede ir un técnico a la casa de Nadia?',
            'Porque la lavadora está en garantía.',
            [
              'Porque Nadia tiene dos hijos.',
              'Porque el problema es muy grave.',
              'Porque Nadia lo paga.',
            ],
            ['fr-puisque', 'fr-la-garantie', 'fr-sans-doute'],
            "El empleado dice «Ce n'est sans doute pas grave. Puisqu'il est sous garantie, un technicien peut venir chez vous».",
          ),
          question(
            'fr.ex.ikvy68kk3olmqh',
            APPEL,
            '¿Cuándo va a ir el técnico?',
            'Quizás el jueves por la mañana.',
            ['Seguro el jueves por la tarde.', 'Mañana a primera hora.', 'En tres meses.'],
            ['fr-peut-etre', 'fr-le-technicien'],
            'Cuando Nadia pregunta «Il peut venir quand?», el empleado responde «Jeudi matin, peut-être».',
          ),
          ex.fillBlank(
            'Mon portable est encore sous ___.',
            'Mi celular todavía está en garantía.',
            'garantie',
            ['panne', 'technicien'],
            ['fr-la-garantie'],
            {
              id: 'fr.ex.lyel63o9bvor4q',
              explanation:
                'En garantía se dice sous garantie (literalmente «bajo garantía»). «Sous panne» no existe: es en panne.',
            },
          ),
          ex.translateWrite(
            'Seguramente está en el trabajo.',
            'Il est sans doute au travail.',
            ['fr-sans-doute'],
            {
              id: 'fr.ex.9mpecdyrzhznp7',
              acceptedAnswers: [
                'Elle est sans doute au travail.',
                'Il est sans doute au bureau.',
                'Elle est sans doute au bureau.',
                'Il est sans doute au travail',
                'Il est probablement au travail.',
              ],
            },
          ),
          ex.shortAnswer(
            'Où est Léa?',
            '¿Dónde está Léa? (Responde con una suposición, por ejemplo que quizás está en su casa: «Elle est peut-être…».)',
            'Elle est peut-être à la maison.',
            [
              'Elle est peut-être à la maison',
              'Elle est peut-être chez elle.',
              'Elle est peut-être au travail.',
              'Elle est peut-être au bureau.',
              'Peut-être à la maison.',
              'Elle est sans doute à la maison.',
              'Je ne sais pas, elle est peut-être à la maison.',
            ],
            ['fr-peut-etre'],
            { id: 'fr.ex.gaaqd4wk66ixmd' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Je vous écris pour me plaindre',
        objective: 'Puedes presentar un reclamo formal y pedir un reembolso.',
        intro: {
          explanation:
            "Un reclamo por escrito en francés sigue fórmulas fijas. Se abre con Madame, Monsieur, (si no sabes quién lee). Después: je vous écris pour me plaindre de… (le escribo para quejarme de…): se plaindre es pronominal, como quejarse: je me plains, tu te plains. Para pedir, el conditionnel de cortesía: je souhaiterais être remboursé (o remboursée, si escribe una mujer) o je voudrais un remboursement (un reembolso). Se cierra con Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées (muy formal) o con Cordialement (U5). Faire une réclamation es presentar un reclamo, y résoudre un problème, resolver un problema (participio: résolu).",
          examples: [
            {
              target: 'Je vous écris pour me plaindre du bruit.',
              base: 'Le escribo para quejarme del ruido.',
            },
            {
              target: 'Je souhaiterais un remboursement.',
              base: 'Desearía un reembolso.',
            },
          ],
        },
        takeaways: [
          'Escribes un reclamo con Madame, Monsieur, y je vous écris pour me plaindre de….',
          'Pides un remboursement con el conditionnel de cortesía.',
        ],
        exercises: [
          ex.translationChoice(
            'se plaindre',
            'quejarse',
            ['reparar', 'resolver', 'confiar'],
            ['fr-se-plaindre'],
            { id: 'fr.ex.5eca0qvxuh1kwh' },
          ),
          ex.matchPairs(
            [
              ['la réclamation', 'el reclamo'],
              ['se plaindre', 'quejarse'],
              ['le remboursement', 'el reembolso'],
              ['résoudre', 'resolver'],
            ],
            ['fr-la-reclamation', 'fr-se-plaindre', 'fr-le-remboursement', 'fr-resoudre'],
            { id: 'fr.ex.qojhv83d6vf18l' },
          ),
          ex.fillBlank(
            'Je vous écris pour me ___ de mon séjour.',
            'Le escribo para quejarme de mi estadía.',
            'plaindre',
            ['réparer', 'résoudre'],
            ['fr-se-plaindre'],
            {
              id: 'fr.ex.ry8r8wbr0lu5ho',
              explanation:
                'Quejarse de algo es se plaindre de: je vous écris pour me plaindre de… «Me réparer» y «me résoudre» no tienen sentido aquí.',
            },
          ),
          ex.fillBlank(
            "Je voudrais un ___, s'il vous plaît.",
            'Quisiera un reembolso, por favor.',
            'remboursement',
            ['rembourser', 'technicien'],
            ['fr-le-remboursement'],
            {
              id: 'fr.ex.0u7v1xkkdj7jh1',
              explanation:
                'Después de un va un sustantivo: un remboursement (un reembolso). Rembourser es el verbo (A2).',
            },
          ),
          ex.listenChoice(
            "J'ai fait une réclamation au service client.",
            [
              "J'ai fait une réclamation à l'hôtel.",
              'Je vais faire une réclamation au service client.',
            ],
            ['fr-la-reclamation', 'fr-le-service-client'],
            {
              id: 'fr.ex.9ossmvubi2d2c7',
              explanation:
                "Escucha el tiempo (j'ai fait, pasado, frente a je vais faire, futuro) y el final: au service client, no à l'hôtel.",
            },
          ),
          question(
            'fr.ex.m203guf1rjawnx',
            RECLAMATION,
            '¿Qué problema tuvo Élise con la habitación?',
            'Reservó una habitación con vista al mar y le dieron una que daba a la calle.',
            [
              'La habitación estaba sucia.',
              'No había habitaciones libres.',
              'La habitación era demasiado cara.',
            ],
            ['fr-se-plaindre', 'fr-la-reclamation'],
            "Élise escribe «Bien que j'aie réservé une chambre avec vue sur la mer, j'ai eu une chambre sur la rue».",
          ),
          question(
            'fr.ex.yz3zkux66i5q1a',
            RECLAMATION,
            '¿Qué pide Élise al final de su correo?',
            'Que le devuelvan el dinero de la primera noche.',
            ['Una noche gratis en mayo.', 'Una habitación más grande.', 'Hablar con la recepción.'],
            ['fr-c-est-pourquoi', 'fr-le-remboursement'],
            "Élise termina con «C'est pourquoi je souhaiterais être remboursée de la première nuit».",
          ),
          ex.fillBlank(
            'On va ___ ce problème ensemble.',
            'Vamos a resolver este problema juntos.',
            'résoudre',
            ['plaindre', 'rembourser'],
            ['fr-resoudre'],
            {
              id: 'fr.ex.cta0z11ejw12p3',
              explanation:
                'Un problema se resuelve: résoudre un problème. Plaindre es compadecer (y se plaindre, quejarse) y rembourser es devolver el dinero.',
            },
          ),
          ex.translateWrite(
            'Quisiera un reembolso.',
            'Je voudrais un remboursement.',
            ['fr-le-remboursement'],
            {
              id: 'fr.ex.slemj8phj8dxfn',
              acceptedAnswers: [
                'Je souhaiterais un remboursement.',
                "J'aimerais un remboursement.",
                'Je voudrais un remboursement',
                "Je voudrais un remboursement, s'il vous plaît.",
              ],
            },
          ),
          ex.shortAnswer(
            'Service client, bonjour. Je peux vous aider?',
            'Servicio al cliente, buenos días. ¿En qué le puedo ayudar? (Di que llamas para quejarte de una lavadora dañada, con «me plaindre».)',
            "J'appelle pour me plaindre d'un lave-linge abîmé.",
            [
              "J'appelle pour me plaindre d'un lave-linge abîmé",
              "Bonjour, j'appelle pour me plaindre d'un lave-linge abîmé.",
              "J'appelle pour me plaindre de mon lave-linge abîmé.",
              "J'appelle pour me plaindre: mon lave-linge est abîmé.",
              "Je voudrais me plaindre d'un lave-linge abîmé.",
              "Bonjour, je voudrais me plaindre d'un lave-linge abîmé.",
            ],
            ['fr-se-plaindre', 'fr-abime'],
            { id: 'fr.ex.y1fi3dl7xsxw73' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Bien que, même si, malgré',
        objective:
          'Puedes reconocer un hecho y mantener tu posición con los conectores de concesión.',
        intro: {
          explanation:
            "Para reconocer un hecho sin cambiar de posición, el francés tiene tres construcciones. Malgré + sustantivo (a pesar de): malgré la pluie, malgré le bruit. Même si + indicativo, aunque en español uses el subjuntivo: même s'il pleut, on va à la plage (aunque llueva, vamos a la playa); si se elide sólo con il / ils: même s'il. Bien que + subjonctif, como «aunque sea» en español: bien que ce soit cher (aunque sea caro), bien qu'il pleuve (aunque llueva); usa las formas de U5 (soit, aie). Bien que es más formal; en la conversación se oye más même si.",
          examples: [
            {
              target: "Même s'il pleut, on va à la plage.",
              base: 'Aunque llueva, vamos a la playa.',
            },
            { target: 'Malgré le bruit, je dors bien.', base: 'A pesar del ruido, duermo bien.' },
          ],
        },
        takeaways: [
          'Usas malgré con un sustantivo y même si con un verbo en indicativo.',
          'Usas bien que con el subjonctif, como aunque + subjuntivo.',
        ],
        exercises: [
          ex.translationChoice(
            'malgré',
            'a pesar de',
            ['ya que', 'por eso', 'quizás'],
            ['fr-malgre'],
            { id: 'fr.ex.yvyawlw8oxdwm1' },
          ),
          ex.fillBlank(
            '___ la pluie, on va à la plage.',
            'A pesar de la lluvia, vamos a la playa.',
            'Malgré',
            ['Même si', 'Bien que'],
            ['fr-malgre', 'fr-meme-si', 'fr-bien-que'],
            {
              id: 'fr.ex.l325mkygizej62',
              explanation:
                "Delante de un sustantivo solo (la pluie) va malgré. Même si y bien que necesitan un verbo: même s'il pleut, bien qu'il pleuve.",
            },
          ),
          ex.fillBlank(
            "Même s'il ___, on va à la plage.",
            'Aunque llueva, vamos a la playa.',
            'pleut',
            ['pleuve', 'pleuvait'],
            ['fr-meme-si'],
            {
              id: 'fr.ex.d89c9dpuxotai0',
              explanation:
                "Después de même si va el indicativo: même s'il pleut, aunque en español digas «aunque llueva». Pleuve (subjonctif) va con bien que: bien qu'il pleuve. Pleuvait (imparfait) pediría el conditionnel en la otra mitad (même s'il pleuvait, on irait), no on va.",
            },
          ),
          ex.fillBlank(
            "Bien que ce ___ cher, je l'achète.",
            'Aunque sea caro, lo compro.',
            'soit',
            ['est', 'sera'],
            ['fr-bien-que'],
            {
              id: 'fr.ex.ql7kmtbm5fdz5g',
              explanation:
                "Bien que siempre va con el subjonctif: bien que ce soit (de être, U5). Est (indicativo) iría con même si: même si c'est cher.",
            },
          ),
          ex.listenChoice(
            "Même si c'est cher, je le prends.",
            ['Bien que ce soit cher, je le prends.', "Même si c'est cher, je ne le prends pas."],
            ['fr-meme-si', 'fr-bien-que'],
            {
              id: 'fr.ex.fzhrrunrtdaiga',
              explanation:
                "Escucha el principio (même si c'est frente a bien que ce soit) y el final: je le prends, sin negación.",
            },
          ),
          ex.matchPairs(
            [
              ['bien que', 'aunque'],
              ['même si', 'aun si'],
              ['malgré', 'a pesar de'],
              ['puisque', 'ya que'],
            ],
            ['fr-bien-que', 'fr-meme-si', 'fr-malgre', 'fr-puisque'],
            { id: 'fr.ex.6tfziawfk3otsr' },
          ),
          question(
            'fr.ex.v16md962iu8vc3',
            VOISINS,
            '¿Cuál es el problema de Julien?',
            'La música no lo deja dormir hasta las dos de la mañana.',
            [
              'Su vecina se queja de su música.',
              'Tiene que trabajar el sábado.',
              'La policía fue a su casa.',
            ],
            ['fr-meme-si'],
            "Julien dice «Même si c'est samedi, je ne peux pas dormir jusqu'à deux heures du matin».",
          ),
          question(
            'fr.ex.4dog1wr5zb4oc0',
            VOISINS,
            'Según Agnès, ¿quién hace el ruido?',
            'Seguramente su hijo, que hace fiestas con sus amigos.',
            ['Ella misma, con su música.', 'Otro vecino del edificio.', 'Los amigos de Julien.'],
            ['fr-sans-doute', 'fr-malgre', 'fr-se-plaindre'],
            "Agnès dice «C'est sans doute mon fils: il fait souvent la fête avec ses amis». Sans doute significa seguramente.",
          ),
          ex.translateWrite(
            'A pesar del ruido, duermo bien.',
            'Malgré le bruit, je dors bien.',
            ['fr-malgre'],
            {
              id: 'fr.ex.q5fj2ujx27ir03',
              acceptedAnswers: [
                'Malgré le bruit je dors bien.',
                'Je dors bien malgré le bruit.',
                'Malgré le bruit, je dors bien',
              ],
            },
          ),
          ex.shortAnswer(
            "Tu vas à la plage s'il pleut?",
            "¿Vas a la playa si llueve? (Responde que sí, que vas aunque llueva, con «même s'il pleut».)",
            "Oui, je vais à la plage même s'il pleut.",
            [
              "Oui, je vais à la plage même s'il pleut",
              "Oui, même s'il pleut.",
              "Oui, même s'il pleut, je vais à la plage.",
              "Je vais à la plage même s'il pleut.",
              "Même s'il pleut, je vais à la plage.",
              "Oui, j'y vais même s'il pleut.",
            ],
            ['fr-meme-si'],
            { id: 'fr.ex.56si85we07794f' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Négocier une solution',
        objective:
          'Puedes explicar un problema, negociar una solución y llegar a un acuerdo con cortesía.',
        intro: {
          explanation:
            "Para negociar: describe el problema (c'est en panne, c'est arrivé abîmé), da la causa (puisque…), reconoce lo justo (bien que…, même si…, malgré…) y di qué quieres (c'est pourquoi je souhaiterais… / je voudrais…). Si no sabes la causa, supón con cortesía: c'est peut-être…, c'est sans doute… Con un servicio al cliente se usa vous, y en Francia también entre vecinos que no son amigos. Para aceptar una propuesta ya tienes d'accord, parfait, très bien; para proponer, on pourrait… (A2) y el conditionnel de U11.",
          examples: [
            {
              target: "Puisque l'ordinateur est sous garantie, je souhaiterais un remboursement.",
              base: 'Ya que la computadora está en garantía, desearía un reembolso.',
            },
            {
              target: "Même si c'est samedi, on pourrait trouver une solution?",
              base: 'Aunque sea sábado, ¿podríamos encontrar una solución?',
            },
          ],
        },
        takeaways: [
          'Explicas el problema, la causa y lo que quieres con los conectores de la unidad.',
          'Negocias una solución y la aceptas con cortesía.',
        ],
        exercises: [
          question(
            'fr.ex.zfx6chgq8oey6z',
            REPONSE,
            '¿Qué le pasó a la computadora de Sophie?',
            'Llegó dañada y el técnico no la puede reparar.',
            [
              'Se perdió en el camino.',
              'Llegó tarde.',
              'Está descompuesta, pero el técnico la va a reparar.',
            ],
            ['fr-abime', 'fr-reparer'],
            "La tienda escribe «votre ordinateur est arrivé abîmé. Le technicien l'a regardé, mais il ne peut pas le réparer».",
          ),
          question(
            'fr.ex.kk4nby2q06241v',
            REPONSE,
            '¿Qué va a recibir Sophie y cuándo?',
            'Un reembolso de 600 euros en cinco días.',
            [
              'Una computadora nueva en cinco días.',
              'Un reembolso de 600 euros en doce días.',
              'Una visita del técnico en marzo.',
            ],
            ['fr-le-remboursement', 'fr-la-garantie', 'fr-puisque'],
            'La tienda escribe «Puisque votre ordinateur est encore sous garantie, nous allons vous rembourser. Le remboursement de 600 euros arrivera sur votre compte dans cinq jours».',
          ),
          question(
            'fr.ex.7yly7w7du7ubhe',
            VOISINS,
            '¿Qué solución encuentran Julien y Agnès?',
            'La música se apaga a las diez de la noche.',
            [
              'Julien va a llamar a la policía.',
              'El hijo de Agnès se va a mudar.',
              'Julien va a ir a las fiestas.',
            ],
            ['fr-puisque', 'fr-resoudre'],
            "Agnès propone «Puisque vous travaillez tôt, la musique s'arrête à vingt-deux heures, d'accord?» y Julien responde «Parfait».",
          ),
          question(
            'fr.ex.vwmbv0aez6e48a',
            RECLAMATION,
            '¿Qué otro problema tuvo Élise en el hotel?',
            'El ascensor estaba descompuesto y su habitación estaba en el tercer piso.',
            [
              'No había agua caliente.',
              'La recepción estaba cerrada.',
              'Hacía mucho ruido en la calle.',
            ],
            ['fr-en-panne', 'fr-resoudre'],
            "Élise escribe «De plus, l'ascenseur était en panne et ma chambre était au troisième étage» y que nadie resolvió el problema («personne n'a résolu le problème»).",
          ),
          question(
            'fr.ex.bzb1itbofop52o',
            APPEL,
            '¿Qué pasa si el técnico no puede reparar la lavadora?',
            'Nadia recibe una lavadora nueva o le devuelven el dinero.',
            [
              'Nadia tiene que pagar la reparación.',
              'El técnico vuelve el lunes.',
              'Nadia tiene que comprar otra lavadora.',
            ],
            ['fr-reparer', 'fr-le-service-client'],
            'El empleado dice «Alors vous aurez un nouveau lave-linge, ou on vous rembourse».',
          ),
          ex.fillBlank(
            'Je souhaiterais être ___ de la première nuit.',
            'Desearía que me devolvieran el dinero de la primera noche.',
            'remboursé',
            ['remboursement', 'rembourser'],
            ['fr-le-remboursement'],
            {
              id: 'fr.ex.llhnqnfbm87nx4',
              explanation:
                'Después de être va el participio: être remboursé (remboursée si escribe una mujer). Remboursement es el sustantivo y rembourser, el infinitivo.',
            },
          ),
          ex.listenChoice(
            "Puisque c'est sous garantie, c'est gratuit.",
            [
              "Puisque c'est sous garantie, ce n'est pas gratuit.",
              "Même si c'est sous garantie, c'est cher.",
            ],
            ['fr-puisque', 'fr-la-garantie'],
            {
              id: 'fr.ex.ykuwnvorbh7uc7',
              explanation:
                "Escucha el conector del principio (puisque, no même si) y el final: c'est gratuit, sin negación.",
            },
          ),
          ex.orderWords(
            'Le technicien va sans doute venir jeudi.',
            'Seguramente el técnico va a venir el jueves.',
            ['fr-sans-doute', 'fr-le-technicien'],
            { id: 'fr.ex.evxtu9gdto5okh' },
          ),
          ex.translateWrite(
            'Ya que está en garantía, quisiera un reembolso.',
            "Puisqu'il est sous garantie, je voudrais un remboursement.",
            ['fr-puisque', 'fr-la-garantie', 'fr-le-remboursement'],
            {
              id: 'fr.ex.r86p8kt3eamgh6',
              acceptedAnswers: [
                "Puisqu'il est sous garantie je voudrais un remboursement.",
                "Puisqu'il est sous garantie, je souhaiterais un remboursement.",
                "Puisqu'il est sous garantie, j'aimerais un remboursement.",
                "Puisque c'est sous garantie, je voudrais un remboursement.",
                "Puisque c'est sous garantie, je souhaiterais un remboursement.",
                "Puisqu'elle est sous garantie, je voudrais un remboursement.",
                "Puisqu'elle est sous garantie, je souhaiterais un remboursement.",
              ],
            },
          ),
          ex.shortAnswer(
            "Le technicien ne peut pas venir cette semaine. Qu'est-ce que vous voulez?",
            'El técnico no puede ir esta semana. ¿Qué quiere usted? (Pide un reembolso con cortesía: «Je souhaiterais…» o «Je voudrais…».)',
            'Je souhaiterais un remboursement.',
            [
              'Je souhaiterais un remboursement',
              'Je voudrais un remboursement.',
              "J'aimerais un remboursement.",
              'Je souhaiterais être remboursé.',
              'Je souhaiterais être remboursée.',
              "Alors je souhaiterais un remboursement, s'il vous plaît.",
              "Je voudrais un remboursement, s'il vous plaît.",
            ],
            ['fr-le-remboursement'],
            { id: 'fr.ex.v171xlrrv2g0gg' },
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

/** Conectores de la unidad como patrones de escritura (el apóstrofo queda dentro de la ficha). */
const CONNECTORS: string[][] = [
  ['puisque'],
  ["puisqu'il|puisqu'elle|puisqu'on|puisqu'ils|puisqu'elles"],
  ["c'est", 'pourquoi'],
  ['malgré'],
  ['même', "si|s'il|s'ils"],
  ['bien', "que|qu'il|qu'elle|qu'on|qu'ils"],
];

/** Tareas de escritura de la unidad (docs/FR_B1.md). */
export const FR_B1_U12_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.reclamation',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u12-l05',
    title: 'Un reclamo formal',
    instructions:
      "Escribe un reclamo formal a una tienda o a un hotel. Ábrelo con Madame, Monsieur, explica el problema y su causa, une las ideas con puisque, c'est pourquoi, malgré, même si o bien que, pide una solución con el conditionnel de cortesía y ciérralo con una fórmula formal.",
    prompts: ['Quel est le problème?', "Qu'est-ce que vous voulez?"],
    requirements: [
      {
        id: 'opening',
        label: 'Abres con Madame, Monsieur',
        kind: 'pattern',
        patterns: [['madame', 'monsieur']],
      },
      {
        id: 'complain',
        label: 'Explicas el reclamo con me plaindre o une réclamation',
        kind: 'pattern',
        patterns: [['me', 'plaindre'], ['réclamation']],
      },
      {
        id: 'connectors',
        label: "Unes las ideas con puisque, c'est pourquoi, malgré, même si o bien que",
        kind: 'pattern',
        patterns: CONNECTORS,
      },
      {
        id: 'request',
        label: "Pides una solución con cortesía (je souhaiterais, je voudrais, j'aimerais)",
        kind: 'pattern',
        patterns: [['souhaiterais'], ['je', 'voudrais'], ["j'aimerais"]],
      },
      {
        id: 'closing',
        label: 'Cierras con una fórmula formal (Cordialement o mes salutations distinguées)',
        kind: 'pattern',
        patterns: [['cordialement'], ['salutations', 'distinguées']],
      },
      ...common(5),
    ],
    model:
      "Madame, Monsieur, je vous écris pour me plaindre d'un ordinateur acheté dans votre magasin le 3 mars. Bien qu'il soit nouveau, l'écran est déjà en panne. J'ai appelé le service client trois fois, mais personne n'a résolu le problème. Puisque l'ordinateur est encore sous garantie, je souhaiterais être remboursé. Malgré ce problème, j'aime beaucoup votre magasin. Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.",
    checklist: [
      'Uso vous en todo el texto (je vous écris, votre magasin).',
      'Abro con Madame, Monsieur, y cierro con Cordialement o con la fórmula de salutations distinguées.',
      'Uso même si con indicativo, bien que con subjonctif (soit, aie) y malgré con un sustantivo.',
    ],
  },
  {
    ...base,
    id: 'fr.b1.wt.libre-probleme',
    kind: 'free',
    codes: [],
    lesson: 'fr-b1-u12-final',
    block: 1,
    title: 'Escritura libre: un problema que resolviste',
    instructions:
      'Escribe sobre un problema que tuviste (con una compra, un viaje, un vecino, en el trabajo…): qué pasó, por qué, qué hiciste y cómo se resolvió al final. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista de control.',
    prompts: ["Qu'est-ce qui s'est passé?", 'Comment est-ce que tu as résolu le problème?'],
    requirements: [
      {
        id: 'connectors',
        label: "Pista: une las ideas (puisque, c'est pourquoi, malgré, même si, bien que)",
        kind: 'pattern',
        patterns: CONNECTORS,
        optional: true,
      },
      {
        id: 'guess',
        label: 'Pista: supón una causa (peut-être, sans doute)',
        kind: 'pattern',
        patterns: [['peut-être'], ['sans', 'doute']],
        optional: true,
      },
      {
        id: 'words',
        label: 'Pista: unas 80 palabras',
        kind: 'min_words',
        min: 80,
        optional: true,
      },
    ],
    model:
      "L'année dernière, j'ai eu un problème avec un vol pour Montréal. Je suis arrivé à l'aéroport très tôt, mais le vol n'est pas parti. C'était peut-être la tempête, mais personne ne nous a rien dit. Bien que je sois resté cinq heures à l'aéroport, il n'y avait pas d'autre vol. C'est pourquoi j'ai appelé le service client pour me plaindre. Puisque j'avais mon billet, on m'a remboursé en une semaine. Malgré la frayeur, finalement, tout s'est bien passé. À mon avis, il est important de se plaindre avec respect.",
    checklist: [
      'Cuento los hechos en passé composé y describo la situación en imparfait.',
      "Explico causas y consecuencias con puisque y c'est pourquoi.",
      'Termino diciendo cómo se resolvió el problema y qué aprendí.',
    ],
  },
];
