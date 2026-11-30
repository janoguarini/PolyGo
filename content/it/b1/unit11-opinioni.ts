import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U11 «Opiniones y relaciones» (docs/IT_B1.md §3): dar una opinión con argumentos
 * (opinione, vantaggio / svantaggio, da un lato… dall'altro, sono contrario), discutir sin pelear
 * (discutere frente a litigare), convencer (convincere qualcuno a…) e imaginar situaciones con el
 * periodo ipotetico della possibilità: se + congiuntivo imperfetto (se avessi, se potessi, se fossi) +
 * condizionale (andrei, comprerei; farei y sarebbe en repaso). Se fossi in te = «yo que tú».
 * Contraste con el español: la estructura es la misma que «si tuviera, iría», así que el error típico
 * no es de lógica sino de forma: nunca condizionale después de se (*se avrei); convincere y fidarsi no
 * llevan «a» / «en»: ho convinto Marco, mi fido di te (= confío en ti); discutere es conversar o
 * debatir, no necesariamente pelear (para eso, litigare).
 * Cultura: el debate en clase, la columna de consejos de una revista, la lotería del aperitivo en
 * Napoli, la costa de Amalfi, los pueblos de las Marcas y de Umbría.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DIBATTITO = dialogue(
  'it.stim.b1-u11-dibattito',
  'En una clase de italiano en Bologna, la profesora Chiara modera un debate sobre trabajar desde casa.',
  [
    [
      'Chiara',
      'Oggi discutiamo una domanda: lavorare da casa è meglio? Qual è la vostra opinione?',
    ],
    [
      'Giulia',
      "Secondo me ci sono molti vantaggi. Da un lato non perdi tempo sul treno, dall'altro puoi organizzare meglio la giornata.",
    ],
    ['Matteo', 'Io invece sono contrario. A casa sono sempre solo e non parlo con i colleghi.'],
    ['Giulia', 'Capisco, ma puoi andare in ufficio una o due volte alla settimana.'],
    [
      'Matteo',
      'È vero, però per me lo svantaggio più grande è un altro: a casa lavoro sempre, anche la sera.',
    ],
    ['Chiara', 'Bene! Avete opinioni diverse. Grazie a tutti e due.'],
  ],
  IT_B1_RATE,
);

const LOTTERIA = dialogue(
  'it.stim.b1-u11-lotteria',
  'A la hora del aperitivo en Napoli, tres amigos imaginan qué harían si ganaran la lotería.',
  [
    ['Luca', 'Se vincessi alla lotteria, comprerei una casa sul mare, ad Amalfi.'],
    ['Anna', 'Io no. Se avessi tanti soldi, andrei a vivere in Giappone per un anno.'],
    ['Luca', 'E il lavoro?'],
    ['Anna', 'Lo lascerei subito!'],
    [
      'Marco',
      'Io invece aiuterei la mia famiglia. E se potessi, aprirei un ristorante con mia sorella.',
    ],
    ['Anna', 'Che bello! Ma ti piace cucinare?'],
    ['Marco', 'Moltissimo! E mia sorella è cuoca.'],
  ],
  IT_B1_RATE,
);

const LETTERA = reading(
  'it.stim.b1-u11-lettera',
  'email',
  'Sofia le escribe a Paola, que responde una columna de consejos en una revista.',
  [
    'Cara Paola,',
    'ho un problema con la mia migliore amica, Elena: siamo amiche da quindici anni.',
    'La settimana scorsa abbiamo litigato per una cosa stupida e adesso non ci sentiamo più.',
    'Lei dice che non mi fido di lei, ma non è vero.',
    'Se fossi più coraggiosa, la chiamerei subito. Ma ho paura.',
    'Secondo te, un’amicizia così lunga può finire per una cosa così?',
  ],
  { from: 'Sofia', to: 'Paola' },
);

const FORUM = reading(
  'it.stim.b1-u11-forum',
  'post',
  'En un foro, varias personas discuten si es mejor vivir en la ciudad o en el campo.',
  [
    "Federica: Da un lato la città offre tante cose, dall'altro è troppo cara e c'è troppo traffico.",
    'Federica: Se potessi, andrei a vivere in un paese delle Marche.',
    'Davide: Io sono contrario! In campagna mi annoierei, e senza macchina non puoi fare niente.',
    'Irene: Io ho vissuto cinque anni in un paese vicino a Perugia: la vita è più lenta e la gente si fida di te.',
    'Davide: Hai ragione, ma per il lavoro la città ha più vantaggi.',
  ],
  { title: 'Vivere in città o in campagna?' },
);

export const IT_B1_U11: ItUnitDef = {
  names: [
    'Chiara',
    'Giulia',
    'Matteo',
    'Luca',
    'Anna',
    'Marco',
    'Sofia',
    'Paola',
    'Elena',
    'Federica',
    'Davide',
    'Irene',
    'Bologna',
    'Napoli',
    'Amalfi',
    'Giappone',
    'Marche',
    'Perugia',
    'Sicilia',
    'Sardegna',
  ],
  support: [
    'perdo',
    'politica',
    'discutiamo',
    'discute',
    'discutete',
    'vostra',
    'convinto',
    'convince',
    'domanda',
    'organizzare',
    'avrei',
    'vincessi',
    'lotteria',
    'lascerei',
    'aiuterei',
    'aprirei',
    'compreresti',
    'chiamerei',
    'sarei',
    'ricco',
    'lavorerei',
    'annoierei',
    'lenta',
    'fido',
    'andresti',
    'litigato',
    'stupida',
    'coraggiosa',
  ],
  unit: {
    position: 11,
    title: 'Opiniones y relaciones',
    titleEn: 'Opinioni e relazioni',
    description:
      'Da tu opinión con argumentos (da un lato… dall’altro, sono contrario), convence a alguien, habla de la amistad y la confianza, e imagina situaciones con se avessi, se potessi, se fossi + andrei, comprerei.',
    emoji: '💬',
    objective:
      'Puedes dar una opinión con argumentos, aceptar o rechazar la de otra persona con cortesía e imaginar situaciones hipotéticas.',
    grammar: {
      title: 'Periodo ipotetico della possibilità · argumentar una opinión',
      explanation:
        'Para imaginar algo posible pero poco probable, el italiano usa la misma estructura que el español: se + congiuntivo imperfetto + condizionale, como «si tuviera, iría». El congiuntivo imperfetto se forma con -assi, -essi, -issi (comprare → se comprassi, vincere → se vincessi, partire → se partissi), y los irregulares más frecuentes son avere → se avessi, potere → se potessi, essere → se fossi, fare → se facessi. En la otra parte va el condizionale: andare → andrei, comprare → comprerei, fare → farei, essere → sarei / sarebbe. El orden puede cambiar (andrei in Giappone, se avessi tempo). Error típico: nunca va condizionale después de se (*se avrei tempo), igual que en español no se dice «si tendría». Se fossi in te… es «yo que tú…». Compara con la condición real (A2): se piove, resto a casa (es probable); se avessi una barca, andrei in Sardegna (es imaginado). Para argumentar: secondo me (repaso), da un lato… dall’altro (por un lado… por otro), il vantaggio / lo svantaggio, sono contrario / contraria (estoy en contra), e invece o però para contrastar. Ojo con dos verbos: convincere qualcuno a fare qualcosa (ho convinto Marco a venire, sin «a» delante de la persona) y fidarsi di qualcuno (mi fido di te = confío en ti). Discutere es debatir o conversar sobre un tema; pelearse es litigare.',
      examples: [
        {
          target: 'Se avessi tempo, andrei in Sicilia.',
          base: 'Si tuviera tiempo, iría a Sicilia.',
        },
        {
          target: 'Se fossi in te, parlerei con lei.',
          base: 'Yo que tú, hablaría con ella.',
        },
        {
          target: "Da un lato la città è comoda, dall'altro è troppo cara.",
          base: 'Por un lado la ciudad es cómoda; por otro, es demasiado cara.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U11), sin revisión nativa. Revisar: (1) «Dall’altro» como palabra sola (en el habla también «dall’altro lato» o «d’altra parte»); se aceptan ambas en las respuestas. (2) «Sono contrario» con a + sustantivo (sono contrario al lavoro da casa) y sin complemento: ¿natural en un debate? (3) Congiuntivo imperfetto presentado sólo con las formas frecuentes (avessi, potessi, fossi, vincessi); ¿falta algo imprescindible para B1? (4) «Lo lascerei subito, naturalmente!» por «dejaría el trabajo»: ¿suena natural o mejor «mi licenzierei»? (5) «Non smetto mai di lavorare» como desventaja del trabajo desde casa. (6) «Litigare» traducido como «pelearse» (también «discutir fuerte»): confirmar que el contraste con discutere es claro. (7) La carta a la columna de consejos: «coraggiosa», «non ci sentiamo più» y el tono. (8) «Mi fido dei miei amici» como traducción de «confío en mis amigos».',
    },
    words: [
      w(
        'it-opinione',
        'opinione',
        'opinión',
        'Qual è la tua opinione?',
        '¿Cuál es tu opinión?',
        ['opinions'],
        { acceptedTranslations: ['la opinión', 'parecer'], emoji: '💭' },
      ),
      w(
        'it-discutere',
        'discutere',
        'discutir',
        'Stasera discutiamo di politica con gli amici.',
        'Esta noche discutimos de política con los amigos.',
        ['opinions'],
        { acceptedTranslations: ['debatir', 'hablar de un tema'] },
      ),
      w(
        'it-litigare',
        'litigare',
        'pelearse',
        'Io e mia sorella abbiamo litigato ieri.',
        'Mi hermana y yo nos peleamos ayer.',
        ['relationships'],
        { acceptedTranslations: ['pelear', 'discutir fuerte'], emoji: '😤' },
      ),
      w(
        'it-convincere',
        'convincere',
        'convencer',
        'Voglio convincere mio padre a venire alla festa.',
        'Quiero convencer a mi papá de venir a la fiesta.',
        ['opinions'],
      ),
      w(
        'it-vantaggio',
        'vantaggio',
        'ventaja',
        'Il lavoro da casa ha molti vantaggi.',
        'El trabajo desde casa tiene muchas ventajas.',
        ['opinions'],
        { acceptedTranslations: ['la ventaja'], emoji: '👍' },
      ),
      w(
        'it-svantaggio',
        'svantaggio',
        'desventaja',
        'Uno svantaggio della città è il traffico.',
        'Una desventaja de la ciudad es el tráfico.',
        ['opinions'],
        { acceptedTranslations: ['la desventaja'], emoji: '👎' },
      ),
      w(
        'it-sono-contrario',
        'sono contrario',
        'estoy en contra',
        'Sono contrario al lavoro da casa.',
        'Estoy en contra del trabajo desde casa.',
        ['opinions'],
        { acceptedTexts: ['sono contraria'] },
      ),
      w(
        'it-da-un-lato',
        'da un lato',
        'por un lado',
        "Da un lato la città è comoda, dall'altro è cara.",
        'Por un lado la ciudad es cómoda; por otro, es cara.',
        ['opinions', 'connectors'],
      ),
      w(
        'it-dall-altro',
        "dall'altro",
        'por otro lado',
        "Da un lato hai ragione, dall'altro no.",
        'Por un lado tienes razón; por otro, no.',
        ['opinions', 'connectors'],
        { acceptedTexts: ['dall’altro', "dall'altro lato"], acceptedTranslations: ['por otro'] },
      ),
      w(
        'it-se-avessi',
        'se avessi',
        'si tuviera',
        'Se avessi tempo, andrei in Sicilia.',
        'Si tuviera tiempo, iría a Sicilia.',
        ['hypothesis'],
      ),
      w(
        'it-se-potessi',
        'se potessi',
        'si pudiera',
        'Se potessi, andrei a vivere a Napoli.',
        'Si pudiera, me iría a vivir a Nápoles.',
        ['hypothesis'],
      ),
      w(
        'it-se-fossi',
        'se fossi',
        'si fuera',
        'Se fossi in te, parlerei con lei.',
        'Yo que tú, hablaría con ella.',
        ['hypothesis'],
        { acceptedTranslations: ['si yo fuera', 'si tú fueras'] },
      ),
      w(
        'it-andrei',
        'andrei',
        'iría',
        'Se potessi, andrei in Giappone.',
        'Si pudiera, iría a Japón.',
        ['hypothesis', 'conditional'],
        { acceptedTranslations: ['yo iría'] },
      ),
      w(
        'it-comprerei',
        'comprerei',
        'compraría',
        'Se avessi tanti soldi, comprerei una casa al mare.',
        'Si tuviera mucho dinero, me compraría una casa en el mar.',
        ['hypothesis', 'conditional'],
        { acceptedTranslations: ['yo compraría'] },
      ),
      w(
        'it-amicizia',
        'amicizia',
        'amistad',
        "L'amicizia è molto importante per me.",
        'La amistad es muy importante para mí.',
        ['relationships'],
        { acceptedTranslations: ['la amistad'], emoji: '🤝' },
      ),
      w('it-fidarsi', 'fidarsi', 'confiar', 'Mi fido di te.', 'Confío en ti.', ['relationships'], {
        acceptedTranslations: ['tener confianza'],
      }),
      w(
        'it-rispetto',
        'rispetto',
        'respeto',
        'Per me il rispetto è la cosa più importante.',
        'Para mí, el respeto es lo más importante.',
        ['relationships'],
        { acceptedTranslations: ['el respeto'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Qual è la tua opinione?',
        objective: 'Pedir y dar una opinión y hablar de ventajas y desventajas.',
        intro: {
          explanation:
            'Para pedir una opinión: qual è la tua opinione? (con Lei: qual è la Sua opinione?). Opinione es femenino: la mia opinione, le nostre opinioni. Para hablar de pros y contras: il vantaggio (la ventaja) y lo svantaggio (la desventaja), con plural vantaggi / svantaggi. Discutere significa debatir o conversar sobre un tema (discutiamo di politica), no necesariamente pelear. Para decir que estás en contra: sono contrario (o contraria, si eres mujer), con a + lo que rechazas: sono contrario al lavoro da casa. Lo contrario es sono favorevole (estoy a favor).',
          examples: [
            { target: 'Qual è la tua opinione?', base: '¿Cuál es tu opinión?' },
            {
              target: 'Il lavoro da casa ha molti vantaggi.',
              base: 'El trabajo desde casa tiene muchas ventajas.',
            },
          ],
        },
        takeaways: [
          'Pides y das una opinión (qual è la tua opinione? secondo me…) y hablas de vantaggi y svantaggi.',
          'Dices que estás en contra con sono contrario / contraria a…',
        ],
        exercises: [
          ex.translationChoice(
            'opinione',
            'opinión',
            ['opción', 'operación', 'oposición'],
            ['it-opinione'],
            { id: 'it.ex.rfp6i2l1pxcibf' },
          ),
          ex.translationChoice(
            'svantaggio',
            'desventaja',
            ['ventaja', 'descuento', 'desventura'],
            ['it-svantaggio'],
            { id: 'it.ex.b0cpg4hhk4zaew' },
          ),
          ex.matchPairs(
            [
              ['vantaggio', 'ventaja'],
              ['svantaggio', 'desventaja'],
              ['opinione', 'opinión'],
              ['discutere', 'discutir'],
            ],
            ['it-vantaggio', 'it-svantaggio', 'it-opinione', 'it-discutere'],
            { id: 'it.ex.u2z2n9j5tbig79' },
          ),
          ex.fillBlank(
            'Il lavoro da casa ha molti ___: non perdo tempo sul treno.',
            'El trabajo desde casa tiene muchas ventajas: no pierdo tiempo en el tren.',
            'vantaggi',
            ['svantaggi', 'vantaggio', 'opinioni'],
            ['it-vantaggio'],
            {
              id: 'it.ex.4aw4u2y7z078z1',
              skill: 'vocabulary',
              explanation:
                'No perder tiempo en el tren es algo bueno: un vantaggio. Después de molti va el plural: vantaggi.',
            },
          ),
          ex.fillBlank(
            'Mia sorella è ___ al lavoro da casa.',
            'Mi hermana está en contra del trabajo desde casa.',
            'contraria',
            ['contrario', 'contrari', 'contrarie'],
            ['it-sono-contrario'],
            {
              id: 'it.ex.yunky7lpbnipi4',
              explanation:
                'Contrario concuerda con la persona: mia sorella es femenino singular, así que contraria. Contrari y contrarie son plurales.',
            },
          ),
          ex.fillBlank(
            'Stasera noi ___ di politica con gli amici.',
            'Esta noche discutimos de política con los amigos.',
            'discutiamo',
            ['discutere', 'discute', 'discutete'],
            ['it-discutere'],
            {
              id: 'it.ex.knehli328i8ivw',
              explanation:
                'Con noi el presente termina en -iamo: discutiamo. Discutere di qualcosa es hablar o debatir sobre un tema.',
            },
          ),
          ex.listenChoice(
            'Qual è la tua opinione?',
            ['Qual è la sua opinione?', 'Qual è la vostra opinione?', 'Qual è il tuo problema?'],
            ['it-opinione'],
            { id: 'it.ex.1zlujkv1j79drl' },
          ),
          ex.orderWords(
            'Sono contrario al lavoro da casa.',
            'Estoy en contra del trabajo desde casa.',
            ['it-sono-contrario'],
            { id: 'it.ex.covds5xaq7381i' },
          ),
          ex.translateWrite(
            'Para mí, el trabajo desde casa tiene muchas ventajas.',
            'Secondo me il lavoro da casa ha molti vantaggi.',
            ['it-vantaggio'],
            {
              id: 'it.ex.ifxa1m6dqy60na',
              acceptedAnswers: [
                'Secondo me, il lavoro da casa ha molti vantaggi.',
                'Per me il lavoro da casa ha molti vantaggi.',
                'Per me, il lavoro da casa ha molti vantaggi.',
                'Secondo me lavorare da casa ha molti vantaggi.',
                'Secondo me, lavorare da casa ha molti vantaggi.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual è uno svantaggio della città?',
            'Di una desventaja de la ciudad (Uno svantaggio è…).',
            'Uno svantaggio è il traffico.',
            [
              'Uno svantaggio è il traffico',
              'Il traffico.',
              'Il traffico',
              'È troppo cara.',
              'Uno svantaggio è che è troppo cara.',
              'Uno svantaggio è che è cara.',
              'Uno svantaggio è il rumore.',
            ],
            ['it-svantaggio'],
            { id: 'it.ex.l6pm9yggwybcil' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: "Da un lato… dall'altro",
        objective: 'Comparar dos aspectos de un tema y convencer a alguien.',
        intro: {
          explanation:
            'Para ordenar un argumento con dos caras: da un lato… dall’altro (lato) = por un lado… por otro (lado). Dall’altro es la contracción da + l’altro, igual que en dall’ufficio. Para contrastar también sirven però, invece y comunque (repaso). Convincere es convencer; el participio es irregular: ho convinto. Ojo: delante de la persona no va «a» (ho convinto Marco, como invitare Marco), y lo que la persona hace va con a + infinitivo: ho convinto Marco a venire (lo convencí de venir).',
          examples: [
            {
              target: "Da un lato hai ragione, dall'altro no.",
              base: 'Por un lado tienes razón; por otro, no.',
            },
            {
              target: 'Voglio convincere mio padre a venire alla festa.',
              base: 'Quiero convencer a mi papá de venir a la fiesta.',
            },
          ],
        },
        takeaways: [
          'Ordenas un argumento con da un lato… dall’altro.',
          'Convences a alguien con convincere qualcuno a + infinitivo, sin «a» delante de la persona.',
        ],
        exercises: [
          ex.translationChoice(
            'da un lato',
            'por un lado',
            ['al lado', 'por todos lados', 'de un lado a otro'],
            ['it-da-un-lato'],
            { id: 'it.ex.azhhn92ny9yxqd' },
          ),
          ex.matchPairs(
            [
              ['da un lato', 'por un lado'],
              ["dall'altro", 'por otro lado'],
              ['convincere', 'convencer'],
              ['sono contrario', 'estoy en contra'],
            ],
            ['it-da-un-lato', 'it-dall-altro', 'it-convincere', 'it-sono-contrario'],
            { id: 'it.ex.s9xo1yhnx2c9xx' },
          ),
          ex.fillBlank(
            'Da un lato è comodo, ___ è caro.',
            'Por un lado es cómodo; por otro, es caro.',
            "dall'altro",
            ['da un lato', "dell'altro", "all'altro"],
            ['it-dall-altro', 'it-da-un-lato'],
            {
              id: 'it.ex.8wx8evyp1yvp8m',
              explanation:
                'Da un lato se cierra con dall’altro (da + l’altro). Dell’altro (di + l’altro) y all’altro (a + l’altro) llevan otra preposición.',
            },
          ),
          ex.fillBlank(
            'Voglio ___ mio padre a venire alla festa.',
            'Quiero convencer a mi papá de venir a la fiesta.',
            'convincere',
            ['convinto', 'vinto', 'convince'],
            ['it-convincere'],
            {
              id: 'it.ex.odthfcziep9ipp',
              explanation:
                'Después de voglio va el infinitivo: convincere. Fíjate: no hay «a» delante de mio padre, pero sí delante de lo que tiene que hacer (a venire).',
            },
          ),
          ex.listenChoice(
            "Da un lato hai ragione, dall'altro no.",
            [
              "Da un lato hai ragione, dall'altro sì.",
              "Da un lato ho ragione, dall'altro no.",
              'Secondo me hai ragione.',
            ],
            ['it-da-un-lato', 'it-dall-altro'],
            { id: 'it.ex.kvfuarulype061' },
          ),
          question(
            'it.ex.16jbod9rcll3t1',
            DIBATTITO,
            '¿Qué ventajas del trabajo desde casa menciona Giulia?',
            'No pierdes tiempo en el tren y organizas mejor el día',
            ['Ganas más dinero', 'Ves más a tus colegas', 'Duermes más horas'],
            ['it-da-un-lato', 'it-dall-altro', 'it-vantaggio'],
            'Giulia dice: «Da un lato non perdi tempo sul treno, dall’altro puoi organizzare meglio la giornata».',
          ),
          question(
            'it.ex.z71dx5p107v299',
            DIBATTITO,
            '¿Por qué Matteo está en contra?',
            'Porque en casa está siempre solo y no habla con sus colegas',
            [
              'Porque su casa es muy pequeña',
              'Porque no tiene computadora',
              'Porque prefiere viajar en tren',
            ],
            ['it-sono-contrario'],
            'Matteo dice: «Io invece sono contrario. A casa sono sempre solo e non parlo con i colleghi».',
          ),
          ex.orderWords(
            'Mi hai convinto: vengo anche io.',
            'Me convenciste: voy yo también.',
            ['it-convincere'],
            { id: 'it.ex.up0u9t7jt8k7d7' },
          ),
          ex.translateWrite(
            'Por un lado tienes razón; por otro, es demasiado caro.',
            "Da un lato hai ragione, dall'altro è troppo caro.",
            ['it-da-un-lato', 'it-dall-altro'],
            {
              id: 'it.ex.f9xngiv5aff4ha',
              acceptedAnswers: [
                "Da un lato hai ragione, dall'altro lato è troppo caro.",
                "Da un lato hai ragione ma dall'altro è troppo caro.",
                "Da un lato hai ragione, ma dall'altro è troppo caro.",
                'Da un lato hai ragione, dall’altro è troppo caro.',
              ],
            },
          ),
          ex.shortAnswer(
            'Sei contrario al lavoro da casa?',
            'Responde si estás en contra o no (Sì, sono contrario… / No, non sono contrario…).',
            'No, non sono contrario.',
            [
              'No, non sono contrario',
              'No, non sono contraria.',
              'Sì, sono contrario.',
              'Sì, sono contraria.',
              'Sì, sono contrario al lavoro da casa.',
              'Sì, sono contraria al lavoro da casa.',
              'No, non sono contrario al lavoro da casa.',
              'No, non sono contraria al lavoro da casa.',
            ],
            ['it-sono-contrario'],
            { id: 'it.ex.c47xe7iq3f0bzp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Se avessi tempo…',
        objective: 'Imaginar qué harías con se avessi / se potessi + condizionale.',
        intro: {
          explanation:
            'Para imaginar algo posible pero poco probable: se + congiuntivo imperfetto, y en la otra parte el condizionale. Es la misma estructura que en español: se avessi tempo, andrei in Sicilia = si tuviera tiempo, iría a Sicilia. Avere → se avessi (si tuviera), potere → se potessi (si pudiera), vincere → se vincessi (si ganara). El condizionale de los verbos en -are cambia la a por e: comprare → comprerei; andare es irregular: andrei. Nunca pongas condizionale después de se: *se avrei es tan incorrecto como «si tendría».',
          examples: [
            {
              target: 'Se avessi tempo, andrei in Sicilia.',
              base: 'Si tuviera tiempo, iría a Sicilia.',
            },
            {
              target: 'Se potessi, comprerei una casa al mare.',
              base: 'Si pudiera, me compraría una casa en el mar.',
            },
          ],
        },
        takeaways: [
          'Imaginas con se + congiuntivo imperfetto (se avessi, se potessi) + condizionale (andrei, comprerei).',
          'Nunca usas el condizionale después de se.',
        ],
        exercises: [
          ex.translationChoice(
            'se avessi',
            'si tuviera',
            ['si tengo', 'si tuve', 'si tendré'],
            ['it-se-avessi'],
            { id: 'it.ex.m9jh0knibfmyjt' },
          ),
          ex.translationChoice(
            'comprerei',
            'compraría',
            ['compraré', 'compré', 'compraba'],
            ['it-comprerei'],
            { id: 'it.ex.0hduf0e8qikpm4' },
          ),
          ex.matchPairs(
            [
              ['se avessi', 'si tuviera'],
              ['se potessi', 'si pudiera'],
              ['andrei', 'iría'],
              ['comprerei', 'compraría'],
            ],
            ['it-se-avessi', 'it-se-potessi', 'it-andrei', 'it-comprerei'],
            { id: 'it.ex.g5yrccwd0la5j4' },
          ),
          ex.fillBlank(
            'Se ___ più soldi, comprerei una macchina nuova.',
            'Si tuviera más dinero, me compraría un auto nuevo.',
            'avessi',
            ['avrei', 'ho', 'avrò'],
            ['it-se-avessi', 'it-comprerei'],
            {
              id: 'it.ex.gpxacpbqsf4tpu',
              explanation:
                'Después de se, en una hipótesis, va el congiuntivo imperfetto: avessi. Avrei es condizionale y nunca va después de se.',
            },
          ),
          ex.fillBlank(
            'Se potessi, ___ a vivere a Napoli.',
            'Si pudiera, me iría a vivir a Nápoles.',
            'andrei',
            ['andrò', 'vado', 'andavo'],
            ['it-se-potessi', 'it-andrei'],
            {
              id: 'it.ex.9o01yu3y9qlx60',
              explanation:
                'Con se potessi la otra parte va en condizionale: andrei (iría). Andrò es futuro y vado presente.',
            },
          ),
          ex.listenChoice(
            'Se avessi tempo, andrei in Sicilia.',
            [
              'Se ho tempo, vado in Sicilia.',
              'Se avessi tempo, andrei in Sardegna.',
              'Quando avrò tempo, andrò in Sicilia.',
            ],
            ['it-se-avessi', 'it-andrei'],
            { id: 'it.ex.glb8r3lvktafxe' },
          ),
          question(
            'it.ex.zw13eftcu6g3y4',
            LOTTERIA,
            '¿Qué compraría Luca si ganara la lotería?',
            'Una casa frente al mar, en Amalfi',
            ['Un auto deportivo', 'Un restaurante en Napoli', 'Un boleto para Japón'],
            ['it-comprerei'],
            'Luca dice: «Se vincessi alla lotteria, comprerei una casa sul mare, ad Amalfi».',
          ),
          question(
            'it.ex.a6iytny1yxqnjk',
            LOTTERIA,
            '¿Qué haría Anna con mucho dinero?',
            'Se iría a vivir un año a Japón',
            ['Abriría un restaurante', 'Se compraría una casa en Amalfi', 'Ayudaría a su familia'],
            ['it-se-avessi', 'it-andrei'],
            'Anna dice: «Se avessi tanti soldi, andrei a vivere in Giappone per un anno».',
          ),
          ex.translateWrite(
            'Si pudiera, iría a Roma mañana.',
            'Se potessi, andrei a Roma domani.',
            ['it-se-potessi', 'it-andrei'],
            {
              id: 'it.ex.pfpqg2r4yjmnyi',
              acceptedAnswers: [
                'Se potessi andrei a Roma domani.',
                'Se potessi, domani andrei a Roma.',
                'Se potessi domani andrei a Roma.',
                'Domani andrei a Roma, se potessi.',
                'Andrei a Roma domani, se potessi.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa compreresti se avessi tanti soldi?',
            'Di qué te comprarías (Se avessi tanti soldi, comprerei…).',
            'Se avessi tanti soldi, comprerei una casa al mare.',
            [
              'Se avessi tanti soldi comprerei una casa al mare.',
              'Comprerei una casa al mare.',
              'Comprerei una casa.',
              'Comprerei una macchina nuova.',
              'Se avessi tanti soldi, comprerei una macchina nuova.',
              'Se avessi tanti soldi, comprerei una casa.',
            ],
            ['it-se-avessi', 'it-comprerei'],
            { id: 'it.ex.9aprw4gqgnmj6n' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Se fossi in te',
        objective: 'Dar consejos con se fossi in te y distinguir lo real de lo imaginado.',
        intro: {
          explanation:
            'Essere hace se fossi (si fuera): se fossi ricco, non lavorerei. Se fossi in te… es la forma de decir «yo que tú» o «yo en tu lugar»: se fossi in te, parlerei con lei. Compara las dos condiciones. Si es real o probable, se + presente (A2): se piove, resto a casa. Si es imaginada o poco probable, se + congiuntivo imperfetto + condizionale: se fossi ricco, andrei in vacanza ogni mese. El condizionale de lavorare es lavorerei, el de parlare, parlerei: igual que comprerei.',
          examples: [
            { target: 'Se fossi in te, parlerei con lei.', base: 'Yo que tú, hablaría con ella.' },
            {
              target: 'Se fossi ricco, non lavorerei più.',
              base: 'Si fuera rico, no trabajaría más.',
            },
          ],
        },
        takeaways: [
          'Das consejos con se fossi in te + condizionale.',
          'Distingues la condición real (se piove, resto) de la imaginada (se fossi ricco, andrei).',
        ],
        exercises: [
          ex.translationChoice(
            'se fossi',
            'si fuera',
            ['si fui', 'si soy', 'si sería'],
            ['it-se-fossi'],
            { id: 'it.ex.9xospwnd9r4gpl' },
          ),
          ex.fillBlank(
            'Se ___ in te, la chiamerei subito.',
            'Yo que tú, la llamaría enseguida.',
            'fossi',
            ['sarei', 'sono', 'ero'],
            ['it-se-fossi'],
            {
              id: 'it.ex.ymtosq2zdd4rw7',
              explanation:
                'Se fossi in te es «yo que tú». Después de se va el congiuntivo imperfetto fossi; sarei es condizionale.',
            },
          ),
          ex.fillBlank(
            'Se fossi ricco, non ___ più.',
            'Si fuera rico, no trabajaría más.',
            'lavorerei',
            ['lavoro', 'lavorerò', 'lavoriamo'],
            ['it-se-fossi'],
            {
              id: 'it.ex.ku5818gua7xxnw',
              explanation:
                'En la hipótesis, la parte sin se va en condizionale: lavorerei (trabajaría). Lavorerò es futuro.',
            },
          ),
          ex.listenChoice(
            'Se fossi in te, non andrei.',
            ['Se fossi in te, andrei.', 'Se fossi ricco, non andrei.', 'Se potessi, non andrei.'],
            ['it-se-fossi', 'it-andrei'],
            { id: 'it.ex.9yjfra6z3nd13n' },
          ),
          question(
            'it.ex.msdaj9c9xq6mxw',
            DIBATTITO,
            '¿Qué le responde Giulia a Matteo?',
            'Que puede ir a la oficina una o dos veces por semana',
            [
              'Que tiene razón y que ella también está en contra',
              'Que debe cambiar de trabajo',
              'Que en casa nunca está solo',
            ],
            ['it-opinione'],
            'Giulia contesta: «Capisco, ma puoi andare in ufficio una o due volte alla settimana».',
          ),
          question(
            'it.ex.lt7uhhav87d27j',
            LOTTERIA,
            '¿Qué haría Marco si pudiera?',
            'Abriría un restaurante con su hermana',
            ['Viviría en Japón', 'Se compraría una casa en Amalfi', 'Dejaría su trabajo'],
            ['it-se-potessi'],
            'Marco dice: «Io invece aiuterei la mia famiglia. E se potessi, aprirei un ristorante con mia sorella».',
          ),
          question(
            'it.ex.87sje4t6j0txix',
            FORUM,
            '¿Dónde viviría Federica si pudiera?',
            'En un pueblo de las Marcas',
            ['En el centro de Milano', 'En un apartamento en Roma', 'Cerca del mar, en Sicilia'],
            ['it-se-potessi', 'it-andrei'],
            'Federica escribe: «Se potessi, andrei a vivere in un paese delle Marche». Paese aquí es «pueblo».',
          ),
          ex.orderWords(
            'Parlerei con lui se fossi in te.',
            'Yo que tú, hablaría con él.',
            ['it-se-fossi'],
            { id: 'it.ex.z3bjipryig7hpm' },
          ),
          ex.translateWrite(
            'Yo que tú, no compraría ese auto.',
            'Se fossi in te, non comprerei quella macchina.',
            ['it-se-fossi', 'it-comprerei'],
            {
              id: 'it.ex.7n1k2imy9ds16o',
              acceptedAnswers: [
                'Se fossi in te non comprerei quella macchina.',
                'Al posto tuo, non comprerei quella macchina.',
                'Al posto tuo non comprerei quella macchina.',
                'Io non comprerei quella macchina.',
              ],
            },
          ),
          ex.shortAnswer(
            'Se fossi in Italia adesso, dove andresti?',
            'Di adónde irías (Se fossi in Italia, andrei a…).',
            'Se fossi in Italia, andrei a Roma.',
            [
              'Se fossi in Italia andrei a Roma.',
              'Andrei a Roma.',
              'Andrei a Napoli.',
              'Andrei in Sicilia.',
              'Andrei al mare.',
              'Se fossi in Italia, andrei a Napoli.',
              'Se fossi in Italia, andrei in Sicilia.',
              'Se fossi in Italia, andrei al mare.',
            ],
            ['it-se-fossi', 'it-andrei'],
            { id: 'it.ex.imtt7dohavsoq5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Amicizia e rispetto',
        objective: 'Hablar de la amistad, la confianza y las peleas.',
        intro: {
          explanation:
            'L’amicizia es la amistad (femenino, como en español). Fidarsi di qualcuno es confiar en alguien: es reflexivo y lleva di, no in: mi fido di te (confío en ti), non si fida di nessuno. Litigare es pelearse o discutir fuerte (abbiamo litigato = nos peleamos), mientras que discutere puede ser sólo conversar sobre un tema. Il rispetto es el respeto: con rispetto, avere rispetto per qualcuno.',
          examples: [
            { target: 'Mi fido di te.', base: 'Confío en ti.' },
            {
              target: "L'amicizia è molto importante per me.",
              base: 'La amistad es muy importante para mí.',
            },
          ],
        },
        takeaways: [
          'Hablas de la amistad con amicizia, fidarsi di y rispetto.',
          'Distingues litigare (pelearse) de discutere (debatir).',
        ],
        exercises: [
          ex.translationChoice(
            'amicizia',
            'amistad',
            ['amiga', 'compañía', 'enemistad'],
            ['it-amicizia'],
            { id: 'it.ex.0rdaqtcm1jjrt2' },
          ),
          ex.matchPairs(
            [
              ['amicizia', 'amistad'],
              ['fidarsi', 'confiar'],
              ['rispetto', 'respeto'],
              ['litigare', 'pelearse'],
            ],
            ['it-amicizia', 'it-fidarsi', 'it-rispetto', 'it-litigare'],
            { id: 'it.ex.mvb62y0z0877az' },
          ),
          ex.fillBlank(
            'Non mi fido ___ lui.',
            'No confío en él.',
            'di',
            ['in', 'a', 'con'],
            ['it-fidarsi'],
            {
              id: 'it.ex.s7qabwciaiuwq4',
              explanation:
                'Fidarsi va con di: mi fido di te, non mi fido di lui. En español es «confiar en», pero en italiano nunca *fidarsi in.',
            },
          ),
          ex.fillBlank(
            'Ieri io e mia sorella abbiamo ___ per una cosa stupida.',
            'Ayer mi hermana y yo nos peleamos por una tontería.',
            'litigato',
            ['litigare', 'discutere', 'convincere'],
            ['it-litigare'],
            {
              id: 'it.ex.193vnyb20nle3q',
              explanation:
                'Después de abbiamo va el participio, no el infinitivo: litigato. Litigare se conjuga con avere: abbiamo litigato (nos peleamos).',
            },
          ),
          ex.listenChoice(
            "L'amicizia è molto importante.",
            [
              "L'amica è molto importante.",
              'Il rispetto è molto importante.',
              "L'amicizia è molto difficile.",
            ],
            ['it-amicizia'],
            { id: 'it.ex.f74egxsqsw12nb' },
          ),
          question(
            'it.ex.z0g8wssgk2mxc6',
            LETTERA,
            '¿Por qué Sofia y Elena no se hablan?',
            'Se pelearon la semana pasada por una tontería',
            [
              'Elena se mudó a otra ciudad',
              'Sofia se olvidó de su cumpleaños',
              'Elena tiene un trabajo nuevo',
            ],
            ['it-litigare', 'it-amicizia'],
            'Sofia escribe: «La settimana scorsa abbiamo litigato per una cosa stupida e adesso non ci parliamo».',
          ),
          question(
            'it.ex.z5no7qon17niit',
            LETTERA,
            '¿Qué haría Sofia si fuera más valiente?',
            'La llamaría enseguida',
            ['Le escribiría una carta', 'Iría a su casa', 'Le pediría ayuda a Paola'],
            ['it-se-fossi', 'it-fidarsi'],
            'Sofia escribe: «Se fossi più coraggiosa, la chiamerei subito. Ma ho paura».',
          ),
          question(
            'it.ex.82mcsmytg3r5qn',
            FORUM,
            '¿Qué dice Irene de la vida en un pueblo?',
            'Es más lenta y la gente confía en ti',
            ['Es aburrida y cara', 'No hay trabajo para nadie', 'Sin auto no puedes hacer nada'],
            ['it-fidarsi'],
            'Irene escribe: «la vita è più lenta e la gente si fida di te». Lo del auto lo dice Davide.',
          ),
          ex.translateWrite('Confío en mis amigos.', 'Mi fido dei miei amici.', ['it-fidarsi'], {
            id: 'it.ex.p306vjfsr8fuw4',
            acceptedAnswers: [
              'Io mi fido dei miei amici.',
              'Mi fido delle mie amiche.',
              'Io mi fido delle mie amiche.',
            ],
          }),
          ex.shortAnswer(
            "Per te, cosa è più importante in un'amicizia?",
            'Responde con una frase (Per me è importante il rispetto…).',
            'Per me è importante il rispetto.',
            [
              'Per me è importante il rispetto',
              'Il rispetto.',
              'Il rispetto',
              'Per me il rispetto.',
              'Secondo me il rispetto.',
              'Per me è importante fidarsi.',
              'Fidarsi.',
              'Il rispetto è la cosa più importante.',
            ],
            ['it-rispetto', 'it-amicizia'],
            { id: 'it.ex.hshc9hxx8fk4il' },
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
    label: 'Terminas con punto, signo de exclamación o de interrogación',
    kind: 'end_punctuation',
  },
];

const base = { language: 'it', allowInvented: true as const, maxChars: 1500 };

/** Tareas de escritura de la unidad (docs/IT_B1.md). */
export const IT_B1_U11_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.opinione',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u11-l05',
    title: 'Tu opinión',
    instructions:
      'Da tu opinión sobre un tema (trabajar desde casa, vivir en la ciudad o en el campo…). Presenta una ventaja y una desventaja con da un lato… dall’altro, y di qué harías tú si pudieras elegir (se potessi…, se avessi…, + andrei, comprerei…).',
    prompts: ['Qual è la tua opinione sul lavoro da casa?', 'Cosa faresti se potessi?'],
    requirements: [
      {
        id: 'opinion',
        label: 'Das tu opinión (secondo me, per me, sono contrario…)',
        kind: 'pattern',
        patterns: [
          ['secondo', 'me'],
          ['per', 'me'],
          ['sono', 'contrario|contraria'],
        ],
      },
      {
        id: 'sides',
        label: "Comparas dos aspectos con da un lato… dall'altro",
        kind: 'pattern',
        patterns: [['da', 'un', 'lato']],
      },
      {
        id: 'hypothesis',
        label: 'Imaginas con se + avessi / potessi / fossi',
        kind: 'pattern',
        patterns: [['se', 'avessi|potessi|fossi']],
      },
      ...common(5),
    ],
    model:
      "Secondo me il lavoro da casa ha molti vantaggi. Da un lato non perdo tempo sul treno, dall'altro posso organizzare meglio la giornata. Però c'è anche uno svantaggio: a casa sono sempre solo. Se potessi, andrei in ufficio solo due volte alla settimana. Se fossi il capo, farei così per tutti!",
    checklist: [
      'Doy mi opinión con secondo me o sono contrario / contraria.',
      'Comparo con da un lato… dall’altro y hablo de vantaggi y svantaggi.',
      'Después de se uso avessi, potessi o fossi, y en la otra parte el condizionale (andrei, farei).',
    ],
  },
];
