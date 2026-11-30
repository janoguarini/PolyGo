import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { FrUnitDef } from '../../fr-course';
import { dialogue, ex, FR_B1_RATE, question, reading, w } from '../helpers';

/**
 * Francés B1 U5 «Trabajo y estudios» (docs/FR_B1.md §3): el subjonctif présent, presentado por primera
 * vez como sistema (formación regular: raíz de ils en presente + -e, -es, -e, -ions, -iez, -ent: ils
 * finissent → que je finisse; y los irregulares frecuentes sois, aie, fasse, aille, puisse, sache) con
 * voluntad y necesidad: je veux que, il faut que, il est important que, je souhaite que. Dos sujetos
 * distintos → que + subjuntivo; un solo sujeto o una regla general → infinitivo (je veux travailler, il
 * faut parler anglais). El correo formal (Madame, Monsieur, / Chers collègues, je vous écris pour…,
 * cordialement) y vous en el trabajo (la entrevista, el anuncio, la jefa que escribe al equipo).
 * Pronunciación: con los verbos en -er, que je parle / que tu parles / qu'il parle suenan igual que el
 * presente; se oye la diferencia en nous / vous (que vous parliez: -iez) y en los irregulares (que tu
 * aies suena como «è», que tu sois como «suá»). Diferencia con el español: la lógica es la misma
 * (quiero que hables = je veux que tu parles), pero en francés el que nunca se omite y muchas formas
 * del subjuntivo suenan como el presente. Escenarios: Lyon, Toulouse, Burdeos, Montpellier, Montreal.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const OFFRE = reading(
  'fr.stim.b1-u5-offre',
  'ad',
  'Una oferta de trabajo de una tienda de ropa de Lyon.',
  [
    'Magasin de vêtements à Lyon cherche un vendeur ou une vendeuse pour le week-end.',
    'Il faut que vous parliez anglais et que vous ayez déjà une expérience avec les clients.',
    "Il est important que vous soyez à l'heure et que vous sachiez travailler en équipe.",
    "Le poste est pour des étudiants: c'est un bon travail pendant les études.",
    "Le salaire est de douze euros de l'heure.",
    'Pour postuler, envoyez votre CV avant le 15 mars.',
  ],
  { title: "Offre d'emploi" },
);

const ENTRETIEN = dialogue(
  'fr.stim.b1-u5-entretien',
  'Entrevista de trabajo en una tienda de Toulouse. Sandrine, la gerente, y Mehdi, el candidato, se tratan de vous.',
  [
    ['Sandrine', "Bonjour, Mehdi. Merci d'être venu."],
    ['Mehdi', 'Bonjour, madame. Merci à vous pour cet entretien.'],
    ['Sandrine', 'Alors, pourquoi est-ce que vous avez postulé à ce poste?'],
    ['Mehdi', "J'ai fini mes études l'année dernière et j'adore travailler avec les clients."],
    [
      'Sandrine',
      'Très bien. Ici, il faut que vous parliez anglais, parce que beaucoup de clients sont étrangers.',
    ],
    ['Mehdi', "Pas de problème: j'ai vécu deux ans à Londres et je parle anglais tous les jours."],
    ['Sandrine', "Parfait. Je dois embaucher quelqu'un en avril. Je vous appelle vendredi."],
    ['Mehdi', 'Merci beaucoup, madame. À vendredi, alors!'],
  ],
  FR_B1_RATE,
);

const COURRIEL = reading(
  'fr.stim.b1-u5-courriel',
  'email',
  'Isabelle, jefa de un equipo en una empresa de Burdeos, le escribe a su equipo.',
  [
    'Chers collègues,',
    'Je vous écris pour vous donner deux nouvelles importantes.',
    "D'abord, Julien a démissionné la semaine dernière: il va partir à Montréal en juin.",
    "Ensuite, Camille a eu une promotion: à partir de lundi, c'est elle la patronne de l'équipe. Bravo, Camille!",
    'Le projet pour le client de Nantes a une date limite: vendredi 20 mai.',
    "Il faut que vous finissiez votre partie avant jeudi, parce que je veux qu'on lise tout ensemble vendredi matin.",
    'Merci pour votre travail.',
    'Cordialement, Isabelle',
  ],
  { from: 'Isabelle' },
);

const BOURSE = dialogue(
  'fr.stim.b1-u5-bourse',
  'Dos estudiantes de la universidad de Montpellier hablan de una beca.',
  [
    ['Inès', 'Karim, tu as vu la bourse pour étudier un an à Montréal?'],
    ['Karim', "Oui, je veux postuler! Mais qu'est-ce qu'il faut faire?"],
    [
      'Inès',
      'Il faut que tu aies de bonnes notes et que tu écrives une lettre en français et en anglais.',
    ],
    ['Karim', 'Et quelle est la date limite?'],
    [
      'Inès',
      'Le 30 avril. Il est important que tu envoies ta candidature avant, donc tu as trois semaines.',
    ],
    ['Karim', "C'est court… Tu peux m'aider avec la lettre en anglais?"],
    ['Inès', "Bien sûr. Je souhaite que tu l'aies, cette bourse!"],
    ['Karim', "Merci! Si je l'ai, je t'invite à Montréal!"],
  ],
  FR_B1_RATE,
);

export const FR_B1_U05: FrUnitDef = {
  names: [
    'Sandrine',
    'Mehdi',
    'Isabelle',
    'Julien',
    'Camille',
    'Inès',
    'Karim',
    'Londres',
    'Montréal',
    'Nantes',
    'Toulouse',
    'Montpellier',
  ],
  support: [
    // Subjonctif présent (formas nuevas)
    'parliez',
    'ayez',
    'aies',
    'soyez',
    'soit',
    'sachiez',
    'finisses',
    'finissiez',
    'aille',
    'fasse',
    'écrives',
    'lise',
    'embauche',
    // Otras formas verbales
    'veut',
    'postulé',
    'démissionné',
    'invite',
    // Léxico
    'lettre',
    'notes',
    'bravo',
  ],
  unit: {
    position: 5,
    title: 'Trabajo y estudios',
    titleEn: 'Travail et études',
    description:
      'Conoce el subjonctif présent: di qué quieres que hagan otros (je veux que, je souhaite que) y qué es necesario o importante (il faut que, il est important que), postúlate a un puesto, pasa una entrevista con vous y escribe un correo formal.',
    emoji: '💼',
    objective:
      'Puedes postularte a un trabajo o a una beca, presentarte en una entrevista con vous, decir qué quieres, deseas o necesitas que hagan otros con el subjuntivo y escribir un correo formal corto.',
    grammar: {
      title: 'Subjonctif présent · je veux que, il faut que, il est important que',
      explanation:
        "Como en español, el francés tiene un subjuntivo que se usa después de expresiones de voluntad y necesidad cuando la oración tiene dos sujetos distintos: je veux que tu parles (quiero que hables). Con un solo sujeto o con una regla general va el infinitivo: je veux parler (quiero hablar), il faut parler anglais (hay que hablar inglés), pero il faut que vous parliez anglais (es necesario que usted hable inglés). Cómo se forma: toma la forma de ils en presente, quita -ent y agrega -e, -es, -e, -ions, -iez, -ent. Ils parlent → que je parle, que tu parles, qu'il parle, que vous parliez; ils finissent → que je finisse, que tu finisses; ils écrivent → que tu écrives. Con los verbos en -er, je, tu, il e ils suenan igual que el presente; la diferencia se oye con nous y vous (-ions, -iez). Algunos verbos muy frecuentes son irregulares y se aprenden de memoria: être → que je sois, tu sois, il soit, vous soyez; avoir → que j'aie, tu aies, il ait, vous ayez; faire → que je fasse; aller → que j'aille; pouvoir → que je puisse; savoir → que je sache. A diferencia del español, el que nunca se omite y se vuelve qu' delante de vocal: je veux qu'il vienne. En el trabajo se usa vous. Un correo formal empieza con Madame, Monsieur, (o Chers collègues, para el equipo), explica el motivo con je vous écris pour + infinitivo y termina con Cordialement y el nombre.",
      examples: [
        {
          target: 'Je veux que tu parles avec le client.',
          base: 'Quiero que hables con el cliente.',
        },
        {
          target: 'Il faut que vous parliez anglais pour ce poste.',
          base: 'Es necesario que hable inglés para este puesto.',
        },
        { target: 'Je souhaite que tu aies la bourse.', base: 'Deseo que consigas la beca.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "B1 nuevo (U5), redactado 2026-11-30. Sin revisión nativa. Revisar: (1) la regla de formación «raíz de ils + -e, -es…» (simplificación pedagógica: no cubre los verbos con dos raíces como venir/prendre, que no se practican aquí); (2) je souhaite que traducido «deseo que»: en el uso real «j'espère que» (+ indicativo) es más frecuente para «espero que»; se aceptan «espero que» y «ojalá» como traducción, pero j'espère no se enseña todavía (y no lleva subjuntivo, a diferencia del español); (3) «postuler à un poste» frente a «postuler pour un poste» / «postuler un poste» (se usa à en todas las respuestas); (4) «la candidature» traducido «la candidatura / la postulación»; (5) el anuncio sin artículo «Magasin de vêtements à Lyon cherche…» (estilo telegráfico de anuncio) y «douze euros de l'heure»; (6) «Je vous appelle vendredi» (presente con valor de futuro, natural en lo oral); (7) «je veux qu'on lise tout ensemble» en el correo de la jefa (on por nous, registro semiformal en un correo interno; ¿«que nous lisions» sería más adecuado?); (8) «Chers collègues,» con coma y minúscula después; Cordialement en un correo interno; (9) «Bravo, Camille!» en un correo interno; (10) la bourse también es «la bolsa (de valores)»: se menciona en la L5; (11) «de bonnes notes» (de delante de adjetivo plural, registro cuidado; en lo oral «des bonnes notes»); (12) «le patron» es algo coloquial para el jefe directo («le / la responsable», «le chef» son alternativas); se acepta la patronne.",
    },
    words: [
      w(
        'fr-je-veux-que',
        'je veux que',
        'quiero que',
        'Je veux que tu parles avec le client.',
        'Quiero que hables con el cliente.',
        ['b1', 'subjunctive', 'wishes'],
        { acceptedTranslations: ['yo quiero que'] },
      ),
      w(
        'fr-il-faut-que',
        'il faut que',
        'es necesario que',
        'Il faut que tu finisses ce travail avant lundi.',
        'Es necesario que termines este trabajo antes del lunes.',
        ['b1', 'subjunctive', 'necessity'],
        { acceptedTranslations: ['hace falta que', 'es preciso que'] },
      ),
      w(
        'fr-il-est-important-que',
        'il est important que',
        'es importante que',
        "Il est important que vous soyez à l'heure.",
        'Es importante que llegue a tiempo.',
        ['b1', 'subjunctive', 'necessity'],
      ),
      w(
        'fr-je-souhaite-que',
        'je souhaite que',
        'deseo que',
        'Je souhaite que tu aies le poste.',
        'Deseo que consigas el puesto.',
        ['b1', 'subjunctive', 'wishes'],
        { acceptedTranslations: ['espero que', 'ojalá'] },
      ),
      w(
        'fr-le-patron',
        'le patron',
        'el jefe',
        'Mon patron veut que je travaille samedi.',
        'Mi jefe quiere que trabaje el sábado.',
        ['b1', 'work', 'm'],
        {
          acceptedTranslations: ['la jefa', 'el patrón'],
          acceptedTexts: ['la patronne'],
          emoji: '👔',
        },
      ),
      w(
        'fr-le-poste',
        'le poste',
        'el puesto',
        'Il y a un poste de vendeur dans ce magasin.',
        'Hay un puesto de vendedor en esta tienda.',
        ['b1', 'work', 'm'],
        { acceptedTranslations: ['el cargo', 'el puesto de trabajo'] },
      ),
      w(
        'fr-postuler',
        'postuler',
        'postularse',
        'Je vais postuler à ce poste de vendeur.',
        'Voy a postularme a este puesto de vendedor.',
        ['b1', 'work', 'verbs'],
        { acceptedTranslations: ['postular', 'presentarse'] },
      ),
      w(
        'fr-embaucher',
        'embaucher',
        'contratar',
        "L'entreprise veut embaucher deux ingénieurs.",
        'La empresa quiere contratar a dos ingenieros.',
        ['b1', 'work', 'verbs'],
      ),
      w(
        'fr-la-candidature',
        'la candidature',
        'la candidatura',
        "J'ai envoyé ma candidature lundi.",
        'Mandé mi candidatura el lunes.',
        ['b1', 'work', 'f'],
        { acceptedTranslations: ['la postulación', 'la solicitud'] },
      ),
      w(
        'fr-la-bourse',
        'la bourse',
        'la beca',
        'Ma sœur a une bourse pour étudier à Montréal.',
        'Mi hermana tiene una beca para estudiar en Montreal.',
        ['b1', 'studies', 'f'],
        { emoji: '🎓' },
      ),
      w(
        'fr-le-client',
        'le client',
        'el cliente',
        "Aujourd'hui, j'ai une réunion avec un client de Nantes.",
        'Hoy tengo una reunión con un cliente de Nantes.',
        ['b1', 'work', 'm'],
        { acceptedTranslations: ['la clienta'], acceptedTexts: ['la cliente'] },
      ),
      w(
        'fr-je-vous-ecris-pour',
        'je vous écris pour',
        'le escribo para',
        'Madame, je vous écris pour postuler au poste de vendeuse.',
        'Señora: le escribo para postularme al puesto de vendedora.',
        ['b1', 'formal'],
        { acceptedTranslations: ['les escribo para'] },
      ),
      w(
        'fr-cordialement',
        'cordialement',
        'saludos cordiales',
        'Merci pour votre temps. Cordialement, Mehdi.',
        'Gracias por su tiempo. Saludos cordiales, Mehdi.',
        ['b1', 'formal'],
        { acceptedTranslations: ['atentamente', 'cordialmente'] },
      ),
      w(
        'fr-la-date-limite',
        'la date limite',
        'la fecha límite',
        "La date limite pour la bourse, c'est le 30 avril.",
        'La fecha límite para la beca es el 30 de abril.',
        ['b1', 'work', 'studies', 'f'],
        { acceptedTranslations: ['el plazo'], emoji: '📅' },
      ),
      w(
        'fr-demissionner',
        'démissionner',
        'renunciar',
        "Julien veut démissionner parce qu'il n'aime pas son travail.",
        'Julien quiere renunciar porque no le gusta su trabajo.',
        ['b1', 'work', 'verbs'],
        { acceptedTranslations: ['dimitir'] },
      ),
      w(
        'fr-la-promotion',
        'la promotion',
        'el ascenso',
        "Camille a eu une promotion: c'est la nouvelle patronne.",
        'A Camille la ascendieron: es la nueva jefa.',
        ['b1', 'work', 'f'],
        { acceptedTranslations: ['la promoción'] },
      ),
      w(
        'fr-les-etudes',
        'les études',
        'los estudios',
        "Après mes études, je veux travailler à l'étranger.",
        'Después de mis estudios, quiero trabajar en el extranjero.',
        ['b1', 'studies', 'f'],
        { emoji: '📚' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Je veux que…',
        objective:
          'Decir qué quieres o deseas que haga otra persona con je veux que y je souhaite que + subjuntivo.',
        intro: {
          explanation:
            "Compara je veux travailler (quiero trabajar: un solo sujeto) con je veux que tu travailles (quiero que trabajes: dos sujetos). Cuando la persona que quiere y la que actúa son distintas, el francés usa que + subjuntivo, igual que el español. Para formarlo, toma la forma de ils en presente, quita -ent y agrega -e, -es, -e, -ions, -iez, -ent: ils travaillent → que je travaille, que tu travailles; ils finissent → que tu finisses. Con los verbos en -er, je, tu e il suenan igual que el presente: lo que cambia es que van después de que. Algunos verbos frecuentes son irregulares: être → que je sois, avoir → que tu aies (suena como «è»), aller → que j'aille. Je souhaite que (deseo que) funciona igual: je souhaite que tu aies le poste. Le patron es el jefe (la patronne, la jefa) y le poste, el puesto de trabajo.",
          examples: [
            {
              target: 'Ma patronne veut que je travaille samedi.',
              base: 'Mi jefa quiere que trabaje el sábado.',
            },
            {
              target: 'Je souhaite que tu aies une bonne journée.',
              base: 'Deseo que tengas un buen día.',
            },
          ],
        },
        takeaways: [
          'Dices qué quieres que haga otra persona con je veux que + subjuntivo.',
          'Formas el subjuntivo con la raíz de ils: ils finissent → que tu finisses.',
        ],
        exercises: [
          ex.translationChoice(
            'je veux que',
            'quiero que',
            ['quiero', 'deseo que', 'creo que'],
            ['fr-je-veux-que'],
            { id: 'fr.ex.y42nugc3dqhafi' },
          ),
          ex.fillBlank(
            'Ma patronne veut que je ___ samedi.',
            'Mi jefa quiere que trabaje el sábado.',
            'travaille',
            ['travailler', 'travaillez', 'travaillons'],
            ['fr-je-veux-que', 'fr-le-patron'],
            {
              id: 'fr.ex.265zohatptbrjy',
              explanation:
                'Dos sujetos (mi jefa quiere / yo trabajo): que + subjuntivo. Con los verbos en -er, el subjuntivo de je se escribe y suena igual que el presente: que je travaille.',
            },
          ),
          ex.listenChoice(
            'Je veux que tu travailles samedi.',
            ['Je veux travailler samedi.', "Je veux qu'il travaille samedi."],
            ['fr-je-veux-que'],
            {
              id: 'fr.ex.vfouoa7a4wdn68',
              explanation:
                "Escucha lo que viene después de veux: que tu (quiero que trabajes), qu'il (quiero que él trabaje) o directamente el infinitivo (quiero trabajar).",
            },
          ),
          ex.fillBlank(
            'Je souhaite que tu ___ une bonne journée.',
            'Deseo que tengas un buen día.',
            'aies',
            ['as', 'avoir', 'avais'],
            ['fr-je-souhaite-que'],
            {
              id: 'fr.ex.sx94y6xqh6d9a2',
              explanation:
                "Avoir es irregular en subjuntivo: que j'aie, que tu aies, qu'il ait. Tu as es el presente; después de je souhaite que va el subjuntivo.",
            },
          ),
          ex.matchPairs(
            [
              ['je veux que', 'quiero que'],
              ['je souhaite que', 'deseo que'],
              ['le patron', 'el jefe'],
              ['le poste', 'el puesto'],
            ],
            ['fr-je-veux-que', 'fr-je-souhaite-que', 'fr-le-patron', 'fr-le-poste'],
            { id: 'fr.ex.s35jxmvxbj3ivb' },
          ),
          ex.fillBlank(
            "Mon patron veut que je ___ à l'heure.",
            'Mi jefe quiere que sea puntual.',
            'sois',
            ['suis', 'être', 'étais'],
            ['fr-je-veux-que', 'fr-le-patron'],
            {
              id: 'fr.ex.7qilc955d1hhg1',
              explanation:
                "Être es irregular en subjuntivo: que je sois, que tu sois, qu'il soit, que vous soyez. Je suis es el presente.",
            },
          ),
          ex.fillBlank(
            'Je veux que tu ___ ce travail avant lundi.',
            'Quiero que termines este trabajo antes del lunes.',
            'finisses',
            ['finis', 'finit', 'fini'],
            ['fr-je-veux-que'],
            {
              id: 'fr.ex.s6l3eqtciv9za6',
              explanation:
                'Raíz de ils finissent (finiss-) + -es: que tu finisses. Tu finis es el presente: después de je veux que va el subjuntivo.',
            },
          ),
          ex.orderWords(
            'Je veux que tu parles avec le patron.',
            'Quiero que hables con el jefe.',
            ['fr-je-veux-que', 'fr-le-patron'],
            { id: 'fr.ex.o07254a48wzfsf' },
          ),
          ex.translateWrite(
            'Mi jefe quiere que vaya a Lyon el lunes.',
            "Mon patron veut que j'aille à Lyon lundi.",
            ['fr-je-veux-que', 'fr-le-patron'],
            {
              id: 'fr.ex.5a7hzcsngzgdg4',
              explanation:
                "Aller es irregular en subjuntivo: que j'aille, que tu ailles, qu'il aille. Delante de vocal, que je se vuelve que j'.",
              acceptedAnswers: [
                "Mon patron veut que j'aille à Lyon ce lundi.",
                "Lundi, mon patron veut que j'aille à Lyon.",
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce que ton patron veut?",
            '¿Qué quiere tu jefe? (Responde que quiere que trabajes el sábado; empieza con «Il veut que».)',
            'Il veut que je travaille samedi.',
            [
              'Il veut que je travaille ce samedi.',
              'Mon patron veut que je travaille samedi.',
              'Il veut que je travaille le samedi.',
            ],
            ['fr-je-veux-que', 'fr-le-patron'],
            { id: 'fr.ex.ys7dlr2z36hpw7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Il faut que…',
        objective:
          'Decir qué es necesario o importante para un trabajo con il faut que e il est important que, y reconocer los subjuntivos irregulares.',
        intro: {
          explanation:
            "Ya conoces il faut + infinitivo (hay que), para una regla general: il faut parler anglais. Cuando hablas de una persona concreta, usa il faut que + subjuntivo: il faut que vous parliez anglais (es necesario que usted hable inglés). Lo mismo con il est important que: il est important que tu sois à l'heure. Con vous, el subjuntivo termina en -iez (que vous parliez, que vous finissiez) y se distingue bien del presente (vous parlez). Los irregulares más frecuentes: être → que je sois, qu'il soit, que vous soyez; avoir → que j'aie, que vous ayez; faire → que je fasse; aller → que j'aille; pouvoir → que je puisse; savoir → que je sache, que vous sachiez. Los anuncios de trabajo los usan mucho, con vous. Les études son los estudios (en plural en este sentido) y postuler à un poste es postularse a un puesto.",
          examples: [
            {
              target: 'Il faut que vous parliez anglais.',
              base: 'Es necesario que hable inglés.',
            },
            {
              target: "Il est important que tu sois à l'heure.",
              base: 'Es importante que seas puntual.',
            },
          ],
        },
        takeaways: [
          'Dices qué es necesario o importante para alguien con il faut que / il est important que + subjuntivo.',
          'Reconoces los subjuntivos irregulares sois, soit, aies, ayez, fasse, aille y sachiez.',
        ],
        exercises: [
          ex.translationChoice(
            'il faut que',
            'es necesario que',
            ['es importante que', 'quiero que', 'creo que'],
            ['fr-il-faut-que'],
            { id: 'fr.ex.er0r3ptmcgiwp9' },
          ),
          ex.fillBlank(
            'Il faut que vous ___ anglais pour ce poste.',
            'Es necesario que hable inglés para este puesto.',
            'parliez',
            ['parles', 'parler', 'parlé'],
            ['fr-il-faut-que', 'fr-le-poste'],
            {
              id: 'fr.ex.c8vb45lrpng6y1',
              explanation:
                'Con vous, el subjuntivo termina en -iez: que vous parliez. Tu parles va con tu, y parlé es el participio; después de il faut que va el subjuntivo.',
            },
          ),
          ex.listenChoice(
            "Il est important que tu sois à l'heure.",
            ["Il est important d'être à l'heure.", "Il est important que vous soyez à l'heure."],
            ['fr-il-est-important-que'],
            {
              id: 'fr.ex.a9sazturfh8zs5',
              explanation:
                "Escucha después de important: que tu sois (tú), que vous soyez (usted) o d'être (regla general, con infinitivo).",
            },
          ),
          ex.fillBlank(
            'Il est important que le client ___ content.',
            'Es importante que el cliente esté contento.',
            'soit',
            ['est', 'être', 'sois'],
            ['fr-il-est-important-que', 'fr-le-client'],
            {
              id: 'fr.ex.o2xc4cijnepwgh',
              explanation:
                'Le client es il: que le client soit (subjuntivo de être). Que tu sois va con tu, e il est es el presente.',
            },
          ),
          ex.fillBlank(
            'Il faut que je ___ les courses ce soir.',
            'Es necesario que haga las compras esta noche.',
            'fasse',
            ['fais', 'faire', 'fait'],
            ['fr-il-faut-que'],
            {
              id: 'fr.ex.ejesswn804b1vb',
              explanation:
                "Faire es irregular en subjuntivo: que je fasse, que tu fasses, qu'il fasse. Je fais es el presente.",
            },
          ),
          ex.matchPairs(
            [
              ['il faut que', 'es necesario que'],
              ['postuler', 'postularse'],
              ['le client', 'el cliente'],
              ['les études', 'los estudios'],
            ],
            ['fr-il-faut-que', 'fr-postuler', 'fr-le-client', 'fr-les-etudes'],
            { id: 'fr.ex.yse4po74kwhdbk' },
          ),
          question(
            'fr.ex.max61fm594aiyb',
            OFFRE,
            '¿Qué es necesario para el puesto?',
            'Hablar inglés y tener experiencia con clientes.',
            ['Tener un título universitario.', 'Vivir en Lyon.', 'Trabajar todos los días.'],
            ['fr-il-faut-que', 'fr-le-client'],
            'El anuncio dice «Il faut que vous parliez anglais et que vous ayez déjà une expérience avec les clients». Parliez y ayez son subjuntivos.',
          ),
          question(
            'fr.ex.60hre1y3kre7q4',
            OFFRE,
            '¿Para quién es el puesto, según el anuncio?',
            'Para estudiantes: es un trabajo para hacer durante los estudios.',
            [
              'Para personas con muchos años de experiencia.',
              'Para profesores de inglés.',
              'Para personas que viven en el extranjero.',
            ],
            ['fr-les-etudes', 'fr-le-poste', 'fr-il-est-important-que'],
            "El anuncio dice «Le poste est pour des étudiants: c'est un bon travail pendant les études».",
          ),
          ex.translateWrite(
            'Es importante que seas amable con los clientes.',
            'Il est important que tu sois gentil avec les clients.',
            ['fr-il-est-important-que', 'fr-le-client'],
            {
              id: 'fr.ex.smo2iu0nmobten',
              acceptedAnswers: [
                'Il est important que tu sois gentille avec les clients.',
                'Il est important que vous soyez gentil avec les clients.',
                'Il est important que vous soyez gentille avec les clients.',
                'Il est important que vous soyez gentils avec les clients.',
                'Il est important que tu sois sympa avec les clients.',
              ],
            },
          ),
          ex.shortAnswer(
            "Qu'est-ce qu'il faut pour ce poste?",
            '¿Qué hace falta para este puesto? (Responde que es necesario que la persona hable inglés; empieza con «Il faut que vous».)',
            'Il faut que vous parliez anglais.',
            [
              'Pour ce poste, il faut que vous parliez anglais.',
              'Il faut que vous parliez anglais pour ce poste.',
            ],
            ['fr-il-faut-que', 'fr-le-poste'],
            { id: 'fr.ex.wfyahmuek3qfz8' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: "L'entretien",
        objective:
          'Presentarte en una entrevista de trabajo con vous y hablar de tus estudios y tu experiencia.',
        intro: {
          explanation:
            "En una entrevista de trabajo (l'entretien) se usa vous: pourquoi est-ce que vous avez postulé à ce poste? Embaucher es lo que hace la empresa (contratar: l'entreprise embauche deux vendeurs); postuler, lo que hace el candidato. La candidature es tu postulación: el CV y la carta. Para hablar de tus estudios: j'ai fini mes études l'année dernière. Ojo con el sujeto: si quieres algo para ti, va el infinitivo, sin que: je veux travailler ici (nunca «je veux que je travaille»).",
          examples: [
            {
              target: "L'entreprise veut embaucher deux ingénieurs.",
              base: 'La empresa quiere contratar a dos ingenieros.',
            },
            {
              target: "J'ai fini mes études l'année dernière.",
              base: 'Terminé mis estudios el año pasado.',
            },
          ],
        },
        takeaways: [
          'Respondes preguntas de una entrevista sobre tus estudios y tu experiencia con vous.',
          'Hablas de contratar y de postularte con embaucher, postuler y la candidature.',
        ],
        exercises: [
          ex.translationChoice(
            'embaucher',
            'contratar',
            ['postularse', 'renunciar', 'pagar'],
            ['fr-embaucher'],
            { id: 'fr.ex.qigfcm1gy4t52l' },
          ),
          ex.fillBlank(
            "L'entreprise veut ___ deux ingénieurs.",
            'La empresa quiere contratar a dos ingenieros.',
            'embaucher',
            ['postuler', 'travailler', 'rester'],
            ['fr-embaucher', 'fr-postuler'],
            {
              id: 'fr.ex.9hcfx2q5trre9k',
              skill: 'vocabulary',
              explanation:
                'La empresa contrata: embaucher + persona (sin preposición). Postuler es lo que hace el candidato.',
            },
          ),
          ex.listenChoice(
            'Je veux travailler ici.',
            ['Je veux que tu travailles ici.', 'Je dois travailler ici.'],
            ['fr-je-veux-que'],
            {
              id: 'fr.ex.eis4jbvro7tyjf',
              explanation:
                'Con un solo sujeto (yo quiero / yo trabajo), el francés usa el infinitivo: je veux travailler. Je veux que tu travailles tiene dos sujetos.',
            },
          ),
          question(
            'fr.ex.p7r13cn2108oyx',
            ENTRETIEN,
            '¿Por qué se postuló Mehdi a este puesto?',
            'Porque terminó sus estudios y le encanta trabajar con clientes.',
            [
              'Porque el sueldo es muy bueno.',
              'Porque vive cerca de la tienda.',
              'Porque quiere vivir en Londres.',
            ],
            ['fr-postuler', 'fr-les-etudes', 'fr-le-client'],
            "Mehdi responde «J'ai fini mes études l'année dernière et j'adore travailler avec les clients».",
          ),
          question(
            'fr.ex.v7boa5opzn446t',
            ENTRETIEN,
            '¿Por qué tiene que hablar inglés Mehdi?',
            'Porque muchos clientes son extranjeros.',
            [
              'Porque va a vivir en Londres.',
              'Porque la gerente no habla francés.',
              'Porque tiene que escribir correos en inglés.',
            ],
            ['fr-il-faut-que', 'fr-le-poste'],
            'Sandrine dice «il faut que vous parliez anglais, parce que beaucoup de clients sont étrangers». Mehdi vivió en Londres, pero no va a vivir allí.',
          ),
          question(
            'fr.ex.r8pu2j3bp0pnby',
            ENTRETIEN,
            '¿Qué dice Sandrine al final?',
            'Que tiene que contratar a alguien en abril y que lo llama el viernes.',
            [
              'Que Mehdi empieza a trabajar el lunes.',
              'Que no quiere contratar a nadie este año.',
              'Que Mehdi tiene que volver mañana.',
            ],
            ['fr-embaucher'],
            "Sandrine dice «Je dois embaucher quelqu'un en avril. Je vous appelle vendredi». Je vous appelle (presente) habla aquí del futuro cercano.",
          ),
          ex.fillBlank(
            "J'ai envoyé ma ___ pour le poste de vendeur.",
            'Mandé mi candidatura para el puesto de vendedor.',
            'candidature',
            ['réunion', 'valise', 'chambre'],
            ['fr-la-candidature', 'fr-le-poste'],
            {
              id: 'fr.ex.s54xrkv8wmgmun',
              skill: 'vocabulary',
              explanation:
                'Para un puesto se manda la candidature (el CV y la carta). La réunion es una reunión de trabajo.',
            },
          ),
          ex.matchPairs(
            [
              ['embaucher', 'contratar'],
              ['la candidature', 'la candidatura'],
              ['postuler', 'postularse'],
              ['les études', 'los estudios'],
            ],
            ['fr-embaucher', 'fr-la-candidature', 'fr-postuler', 'fr-les-etudes'],
            { id: 'fr.ex.uwrjo8ku21q1oy' },
          ),
          ex.translateWrite(
            'Deseo que la empresa me contrate.',
            "Je souhaite que l'entreprise m'embauche.",
            ['fr-je-souhaite-que', 'fr-embaucher'],
            {
              id: 'fr.ex.59cxb83mq8113o',
              explanation:
                "Embaucher es un verbo en -er: el subjuntivo de il / elle suena igual que el presente (qu'elle m'embauche). Me se vuelve m' delante de vocal.",
              acceptedAnswers: ["Je souhaite que cette entreprise m'embauche."],
            },
          ),
          ex.shortAnswer(
            'Pourquoi est-ce que vous voulez ce poste?',
            "¿Por qué quiere este puesto? (Responde que te encanta trabajar con clientes; empieza con «J'adore».)",
            "J'adore travailler avec les clients.",
            [
              "J'adore travailler avec des clients.",
              "Parce que j'adore travailler avec les clients.",
              "J'aime beaucoup travailler avec les clients.",
            ],
            ['fr-le-poste', 'fr-le-client'],
            { id: 'fr.ex.6ywhgyc7va5lvf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Je vous écris pour…',
        objective:
          'Entender y escribir un correo formal de trabajo, y hablar de fechas límite, ascensos y renuncias.',
        intro: {
          explanation:
            'Un correo formal en francés empieza con Madame, Monsieur, (si no conoces el nombre) o Madame Durand, con coma, y la primera palabra del texto va en minúscula. A un equipo: Chers collègues,. El motivo va con je vous écris pour + infinitivo (le escribo para…), con vous aunque escribas a una sola persona. Se cierra con Cordialement y tu nombre. Démissionner es renunciar a un trabajo, sin preposición: Julien a démissionné. La promotion es el ascenso (ojo: en una tienda, en promotion significa en oferta). La date limite es la fecha límite.',
          examples: [
            {
              target: 'Madame, Monsieur, je vous écris pour postuler au poste de vendeur.',
              base: 'Señora, señor: le escribo para postularme al puesto de vendedor.',
            },
            {
              target: 'Julien a démissionné la semaine dernière.',
              base: 'Julien renunció la semana pasada.',
            },
          ],
        },
        takeaways: [
          'Escribes un correo formal con Madame, Monsieur, je vous écris pour… y cordialement.',
          'Hablas de fechas límite, ascensos y renuncias.',
        ],
        exercises: [
          ex.translationChoice(
            'la promotion',
            'el ascenso',
            ['la fecha límite', 'la candidatura', 'la reunión'],
            ['fr-la-promotion'],
            { id: 'fr.ex.pgggwty2zmo4zt' },
          ),
          ex.fillBlank(
            'Madame, Monsieur, je vous ___ pour postuler au poste de vendeuse.',
            'Señora, señor: le escribo para postularme al puesto de vendedora.',
            'écris',
            ['écrire', 'dis', 'parle'],
            ['fr-je-vous-ecris-pour', 'fr-postuler'],
            {
              id: 'fr.ex.ysjox4s1862p16',
              explanation:
                'La fórmula del correo formal es je vous écris pour + infinitivo. Después de je va el presente (écris), no el infinitivo.',
            },
          ),
          ex.listenChoice(
            'Je vous écris pour postuler au poste.',
            ['Je vous écris pour démissionner.', "Je t'écris pour postuler au poste."],
            ['fr-je-vous-ecris-pour', 'fr-demissionner'],
            {
              id: 'fr.ex.h4mamt5w3fddyb',
              explanation:
                "Escucha el pronombre (vous, formal; t', informal) y lo que viene después de pour: postuler (postularse) o démissionner (renunciar).",
            },
          ),
          ex.fillBlank(
            "Je n'aime pas mon travail: je vais ___.",
            'No me gusta mi trabajo: voy a renunciar.',
            'démissionner',
            ['embaucher', 'postuler', 'réussir'],
            ['fr-demissionner'],
            {
              id: 'fr.ex.iyz08u55nm6h94',
              skill: 'vocabulary',
              explanation:
                'Si no te gusta tu trabajo, lo dejas: démissionner. Embaucher es lo que hace la empresa cuando te contrata.',
            },
          ),
          question(
            'fr.ex.3jacizyyjdohkn',
            COURRIEL,
            '¿Por qué Julien se va del equipo?',
            'Renunció porque se va a Montreal.',
            ['Lo ascendieron.', 'La empresa ya no lo quería.', 'Se va a estudiar a Nantes.'],
            ['fr-demissionner'],
            'Isabelle escribe «Julien a démissionné la semaine dernière: il va partir à Montréal en juin».',
          ),
          question(
            'fr.ex.s5utc7x5s3mr1g',
            COURRIEL,
            '¿Qué le pasó a Camille?',
            'La ascendieron: desde el lunes es la jefa del equipo.',
            ['Renunció.', 'Se va a Montreal.', 'Tiene que terminar sola todo el proyecto.'],
            ['fr-la-promotion', 'fr-le-patron', 'fr-je-vous-ecris-pour'],
            "Isabelle escribe «Camille a eu une promotion: à partir de lundi, c'est elle la patronne de l'équipe».",
          ),
          question(
            'fr.ex.r5rj5uq5orwt9o',
            COURRIEL,
            '¿Cuándo es la fecha límite del proyecto?',
            'El viernes 20 de mayo.',
            ['El jueves.', 'El lunes.', 'La semana que viene.'],
            ['fr-la-date-limite', 'fr-je-veux-que', 'fr-cordialement'],
            'La fecha límite es «vendredi 20 mai». El jueves es el día para que cada uno termine su parte («Il faut que vous finissiez votre partie avant jeudi»), así la leen juntos el viernes.',
          ),
          ex.matchPairs(
            [
              ['je vous écris pour', 'le escribo para'],
              ['cordialement', 'saludos cordiales'],
              ['la date limite', 'la fecha límite'],
              ['démissionner', 'renunciar'],
            ],
            ['fr-je-vous-ecris-pour', 'fr-cordialement', 'fr-la-date-limite', 'fr-demissionner'],
            { id: 'fr.ex.cikkzxgjoiame6' },
          ),
          ex.translateWrite(
            'Es importante que mandes el proyecto antes de la fecha límite.',
            'Il est important que tu envoies le projet avant la date limite.',
            ['fr-il-est-important-que', 'fr-la-date-limite'],
            {
              id: 'fr.ex.f8o1e2ismy4msz',
              acceptedAnswers: [
                'Il est important que tu envoies ce projet avant la date limite.',
                'Avant la date limite, il est important que tu envoies le projet.',
              ],
            },
          ),
          ex.shortAnswer(
            'Pourquoi ce mail?',
            '¿Por qué este mail? (En un correo formal, di que escribes para postularte al puesto; empieza con «Je vous écris pour».)',
            'Je vous écris pour postuler au poste.',
            [
              'Je vous écris pour postuler à ce poste.',
              'Madame, Monsieur, je vous écris pour postuler au poste.',
              'Je vous écris pour postuler au poste de vendeur.',
              'Je vous écris pour postuler au poste de vendeuse.',
            ],
            ['fr-je-vous-ecris-pour', 'fr-postuler'],
            { id: 'fr.ex.kvicx9va0p4nt4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'La bourse',
        objective:
          'Entender una conversación sobre una beca y un anuncio de trabajo, y usar el subjuntivo para hablar de requisitos y deseos.',
        intro: {
          explanation:
            'La bourse es la beca (también es la bolsa de valores, pero aquí siempre hablamos de estudios): postuler à une bourse. Los requisitos van con il faut que + subjuntivo: il faut que tu aies de bonnes notes (las notas, las calificaciones). Delante de un adjetivo en plural, en un registro cuidado, des se vuelve de: de bonnes notes. Écrire forma el subjuntivo con la raíz de ils écrivent: que tu écrives. Para desear suerte: je souhaite que tu aies la bourse.',
          examples: [
            {
              target: 'Ma sœur a une bourse pour étudier à Montréal.',
              base: 'Mi hermana tiene una beca para estudiar en Montreal.',
            },
            {
              target: 'Il faut que tu aies de bonnes notes.',
              base: 'Es necesario que tengas buenas notas.',
            },
          ],
        },
        takeaways: [
          'Entiendes los requisitos y la fecha límite de una beca.',
          'Deseas suerte con je souhaite que + subjuntivo.',
        ],
        exercises: [
          ex.translationChoice(
            'la bourse',
            'la beca',
            ['la candidatura', 'los estudios', 'la fecha límite'],
            ['fr-la-bourse'],
            { id: 'fr.ex.cctgnvgyadqv42' },
          ),
          question(
            'fr.ex.p14bd7r21a7rdq',
            BOURSE,
            '¿Qué quiere hacer Karim?',
            'Postularse a una beca para estudiar un año en Montreal.',
            [
              'Buscar trabajo en Montreal.',
              'Estudiar inglés en Montpellier.',
              'Visitar a Inès en Montreal.',
            ],
            ['fr-la-bourse', 'fr-postuler'],
            'Inès habla de «la bourse pour étudier un an à Montréal» y Karim responde «Oui, je veux postuler!».',
          ),
          question(
            'fr.ex.i7ez2pkfb65t28',
            BOURSE,
            '¿Qué hace falta para la beca?',
            'Buenas notas y una carta en francés y en inglés.',
            ['Una entrevista en inglés.', 'Dos años de experiencia.', 'Una carta de un profesor.'],
            ['fr-il-faut-que', 'fr-la-bourse', 'fr-je-souhaite-que'],
            'Inès dice «Il faut que tu aies de bonnes notes et que tu écrives une lettre en français et en anglais». Aies y écrives son subjuntivos.',
          ),
          question(
            'fr.ex.uq69x06qlq0jei',
            BOURSE,
            '¿Cuánto tiempo tiene Karim antes de la fecha límite?',
            'Tres semanas.',
            ['Tres días.', 'Hasta mayo.', 'Un año.'],
            ['fr-la-date-limite', 'fr-la-candidature'],
            'La fecha límite es el 30 de abril, e Inès dice «Il est important que tu envoies ta candidature avant, donc tu as trois semaines».',
          ),
          ex.listenChoice(
            'Il faut que tu aies de bonnes notes.',
            [
              'Il faut que vous ayez de bonnes notes.',
              'Il est important que tu aies de bonnes notes.',
            ],
            ['fr-il-faut-que'],
            {
              id: 'fr.ex.906qkscngfotnm',
              explanation:
                'Escucha el comienzo (il faut que / il est important que) y la persona: tu aies (suena como «è») frente a vous ayez.',
            },
          ),
          ex.fillBlank(
            'Il faut que tu ___ une lettre en anglais.',
            'Es necesario que escribas una carta en inglés.',
            'écrives',
            ['écris', 'écrire'],
            ['fr-il-faut-que'],
            {
              id: 'fr.ex.fes9v3ia0tclek',
              explanation:
                'Raíz de ils écrivent (écriv-) + -es: que tu écrives. Tu écris es el presente.',
            },
          ),
          question(
            'fr.ex.eunix87kl4gqgq',
            OFFRE,
            '¿Cómo te postulas al puesto del anuncio de Lyon?',
            'Mandando el CV antes del 15 de marzo.',
            [
              'Yendo a la tienda el sábado.',
              'Llamando por teléfono a la tienda.',
              'Escribiendo una carta en inglés.',
            ],
            ['fr-postuler', 'fr-la-date-limite'],
            'El anuncio termina con «Pour postuler, envoyez votre CV avant le 15 mars».',
          ),
          ex.orderWords(
            'Je veux postuler à une bourse pour étudier à Montréal.',
            'Quiero postularme a una beca para estudiar en Montreal.',
            ['fr-postuler', 'fr-la-bourse'],
            { id: 'fr.ex.b555y8liehy7ze' },
          ),
          ex.translateWrite(
            'Es necesario que mandes tu candidatura antes de la fecha límite.',
            'Il faut que tu envoies ta candidature avant la date limite.',
            ['fr-il-faut-que', 'fr-la-candidature', 'fr-la-date-limite'],
            {
              id: 'fr.ex.mmd1a5vi081koj',
              acceptedAnswers: [
                'Avant la date limite, il faut que tu envoies ta candidature.',
                'Il faut envoyer ta candidature avant la date limite.',
              ],
            },
          ),
          ex.shortAnswer(
            "Ton amie a un entretien demain. Qu'est-ce que tu lui dis?",
            'Tu amiga tiene una entrevista mañana. ¿Qué le dices? (Deséale que consiga el puesto; empieza con «Je souhaite que».)',
            'Je souhaite que tu aies le poste.',
            ['Je souhaite que tu aies ce poste.', 'Je souhaite que tu aies le poste!'],
            ['fr-je-souhaite-que', 'fr-le-poste'],
            { id: 'fr.ex.g0miykncwhqy1j' },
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
export const FR_B1_U05_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'fr.b1.wt.candidature',
    kind: 'guided',
    codes: [],
    lesson: 'fr-b1-u05-l05',
    title: 'Un correo formal para postularte a un trabajo',
    instructions:
      'Escribe un correo formal para postularte a un trabajo (con datos reales o inventados). Empieza con Madame, Monsieur, di por qué escribes (je vous écris pour…), qué estudiaste y qué experiencia tienes, di qué es importante para ti o qué deseas con il est important que, il faut que o je souhaite que + subjuntivo, y termina con Cordialement. Usa vous y no pongas datos de contacto reales.',
    prompts: [
      'Quel poste est-ce que vous voulez?',
      "Qu'est-ce que vous avez fait comme études?",
      "Qu'est-ce qui est important pour vous?",
    ],
    requirements: [
      {
        id: 'greeting',
        label: 'Empiezas con Madame, Monsieur (o Madame / Monsieur + apellido)',
        kind: 'pattern',
        patterns: [['madame|monsieur']],
      },
      {
        id: 'purpose',
        label: 'Dices por qué escribes (je vous écris pour…)',
        kind: 'pattern',
        patterns: [['je', 'vous', 'écris', 'pour']],
      },
      {
        id: 'subjunctive',
        label:
          'Usas una expresión de voluntad o necesidad + que (il faut que, il est important que, je souhaite que, je veux que…)',
        kind: 'pattern',
        patterns: [
          ['faut', "que|qu'il|qu'elle|qu'on"],
          ['important', "que|qu'il|qu'elle|qu'on"],
          ['souhaite', "que|qu'il|qu'elle|qu'on"],
          ['veux', "que|qu'il|qu'elle|qu'on"],
        ],
      },
      {
        id: 'closing',
        label: 'Terminas con Cordialement',
        kind: 'pattern',
        patterns: [['cordialement']],
      },
      ...common(5),
    ],
    model:
      "Madame, Monsieur, je vous écris pour postuler au poste de vendeur dans votre magasin. J'ai fini mes études l'année dernière et j'ai une expérience de deux ans avec les clients. Je parle anglais et je peux travailler le week-end. Pour moi, il est important que le client soit content. J'aimerais avoir un entretien avec vous. Merci pour votre temps. Cordialement, Mehdi.",
    checklist: [
      'Empiezo con Madame, Monsieur, y termino con Cordialement y mi nombre.',
      'Uso vous todo el tiempo: votre magasin, je vous écris.',
      'Después de il faut que, il est important que o je souhaite que, el verbo va en subjuntivo (soit, aies, parliez).',
    ],
  },
];
