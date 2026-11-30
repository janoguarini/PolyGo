import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U6 «Viajes y cultura» (docs/IT_B1.md §3): aconsejar a un visitante (ti consiglio di +
 * infinitivo, è meglio che + congiuntivo, è meglio + infinitivo), el periodo con se + presente +
 * futuro o imperativo (se vai a Matera, prova il pane), el imperativo con pronombres pegados (provalo,
 * dimmi, fammi sapere; en negativo non perderlo) y resolver un retraso o una cancelación en la estación.
 * Contraste con el español: «ti consiglio di + infinitivo» (no «che»), como «te aconsejo + infinitivo»;
 * «dimmi» dobla la m (di' + mi), igual que «fammi», «dammi»; «meta» es el destino de un viaje, no la
 * meta de una carrera; «educato» es cortés, de buenos modales (no «con estudios»); «il giro» es el
 * recorrido o la vuelta; «cancellare» también es borrar.
 * Cultura: los Sassi de Matera, el Frecciarossa y el treno regionale, lo sciopero (la huelga) de
 * transporte, convalidare il biglietto, el saludo con dos besos, no cortar los espaguetis, el espresso
 * al banco en Palermo, la ropa en las iglesias.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MATERA = reading(
  'it.stim.b1-u6-matera',
  'description',
  'Una guía en línea da consejos para visitar Matera, en el sur de Italia.',
  [
    'Matera è una meta perfetta per un fine settimana.',
    'Ti consiglio di dormire in un alloggio nei Sassi, le vecchie case nella roccia.',
    'Il primo giorno fai un giro a piedi con una guida: è meglio che tu prenoti in anticipo.',
    'Ad agosto la città è molto affollata, quindi è meglio partire a maggio o a settembre.',
    'Se hai tempo, visita i negozi di artigianato e compra un piatto di ceramica.',
    'E prova il pane di Matera: è buonissimo!',
  ],
  { title: 'Matera in due giorni' },
);

const STAZIONE = dialogue(
  'it.stim.b1-u6-stazione',
  'Anna, una turista, habla con un empleado en la estación de Firenze.',
  [
    ['Anna', 'Scusi, il Frecciarossa delle dieci per Roma è in ritardo?'],
    ['Impiegato', 'Purtroppo l’hanno cancellato: oggi c’è uno sciopero.'],
    ['Anna', 'Uno sciopero? E adesso? Ho una prenotazione per i Musei Vaticani alle due!'],
    [
      'Impiegato',
      'Le consiglio di prendere il treno delle undici. Ha venti minuti di ritardo, ma parte.',
    ],
    ['Anna', 'E il mio biglietto? Posso usarlo?'],
    ['Impiegato', 'Sì, ma è meglio che Lei vada in biglietteria a cambiarlo. Non costa niente.'],
    ['Anna', 'Grazie mille. Mi scusi, dov’è la biglietteria?'],
    ['Impiegato', 'Lì, a destra. Buon viaggio!'],
  ],
  IT_B1_RATE,
);

const USANZE = dialogue(
  'it.stim.b1-u6-usanze',
  'Martín, un estudiante de Buenos Aires, le pregunta a su amiga Giorgia, de Palermo, por las costumbres italianas.',
  [
    ['Martín', 'Giorgia, dimmi una cosa: in Italia vi salutate sempre con due baci?'],
    [
      'Giorgia',
      'Con gli amici sì, due baci. Ma con una persona che non conosci è meglio darle la mano.',
    ],
    ['Martín', 'In Argentina diamo un bacio solo, anche tra uomini!'],
    [
      'Giorgia',
      'Qui è più raro. E un’altra cosa: a tavola non tagliare mai gli spaghetti, è maleducato!',
    ],
    ['Martín', 'Davvero? E il cappuccino dopo pranzo?'],
    [
      'Giorgia',
      'Quello non è maleducato, è solo strano. Ma ti consiglio di provare l’espresso al banco, come i palermitani.',
    ],
    ['Martín', 'Va bene, domani lo provo. E se sbaglio, dimmelo!'],
  ],
  IT_B1_RATE,
);

const CINQUE = reading(
  'it.stim.b1-u6-cinque',
  'post',
  'Una publicación en un blog de viajes con consejos para turistas en Italia.',
  [
    'Non entrare in una chiesa con i pantaloncini: è meglio che tu porti una giacca o una sciarpa.',
    'Non salutare con «ciao» una persona anziana che non conosci: è più educato dire «buongiorno».',
    'Non arrivare alla stazione all’ultimo minuto: i treni regionali sono spesso affollati e a volte in ritardo.',
    'Non dimenticare di convalidare il biglietto del treno regionale prima di salire!',
    'E non chiedere il cappuccino a cena: puoi farlo, ma il cameriere sorride.',
  ],
  { title: 'Cinque cose da non fare in Italia', from: 'Viaggiare Bene' },
);

export const IT_B1_U06: ItUnitDef = {
  names: [
    'Matera',
    'Sassi',
    'Anna',
    'Firenze',
    'Frecciarossa',
    'Roma',
    'Musei Vaticani',
    'Impiegato',
    'Martín',
    'Buenos Aires',
    'Giorgia',
    'Palermo',
    'Argentina',
    'Viaggiare Bene',
    'Siena',
    'Palio',
    'Venezia',
    'Napoli',
    'Bologna',
    'Marco',
    'Rossi',
    'Sicilia',
  ],
  support: [
    'antica',
    'visitare',
    'prenoti',
    'nei',
    'roccia',
    'compra',
    'piatto',
    'ceramica',
    'ad',
    'spiagge',
    'cancellato',
    'cancella',
    'sciopero',
    'usarlo',
    'biglietteria',
    'cambiarlo',
    'entrare',
    'pantaloncini',
    'sciarpa',
    'conosci',
    'ultimo',
    'minuto',
    'regionale',
    'convalidare',
    'salire',
    'chiedere',
    'verità',
    'dirmi',
    'salutate',
    'darle',
    'mano',
    'diamo',
    'uomini',
    'raro',
    'tagliare',
    'quello',
    'palermitani',
    'dimmelo',
    'dirti',
    'saluta',
    'salutano',
  ],
  unit: {
    position: 6,
    title: 'Viajes y cultura',
    titleEn: 'Viaggi e cultura',
    description:
      'Da consejos a un visitante (ti consiglio di, è meglio che), usa se + presente para recomendar, el imperativo con pronombres (provalo, dimmi) y resuelve un retraso o una cancelación en la estación.',
    emoji: '🧳',
    objective:
      'Puedes recomendar lugares y costumbres a un visitante, resolver un retraso o una cancelación y comportarte con cortesía en otra cultura.',
    grammar: {
      title: 'Aconsejar · se + presente · imperativo con pronombres',
      explanation:
        'Para aconsejar a alguien: ti consiglio di + infinitivo (ti consiglio di partire presto = te aconsejo salir temprano); con Lei, Le consiglio di… Con è meglio hay dos posibilidades: è meglio + infinitivo para un consejo general (è meglio prenotare) y è meglio che + congiuntivo para una persona concreta (è meglio che tu prenoti, è meglio che Lei vada). Para recomendar con una condición: se + presente y después presente, futuro o imperativo (se vai a Matera, prova il pane; se hai tempo, visiterai i Sassi). Atención: en italiano no se usa el futuro después de se en estas frases de consejo, como en español «si vas…». Con el imperativo de tú los pronombres van pegados al final, como en español: prova + lo → provalo (pruébalo), compra + la → comprala. Con los imperativos cortos di’, fa’, da’ la consonante se dobla: dimmi (dime), fammi sapere (avísame), dammi. En negativo el pronombre puede ir pegado al infinitivo: non perderlo (no lo pierdas).',
      examples: [
        {
          target: 'Ti consiglio di visitare Matera in primavera.',
          base: 'Te aconsejo visitar Matera en primavera.',
        },
        {
          target: 'È meglio che tu prenoti l’alloggio in anticipo.',
          base: 'Es mejor que reserves el alojamiento con anticipación.',
        },
        {
          target: 'Se vai a Matera, prova il pane: provalo, è buonissimo!',
          base: 'Si vas a Matera, prueba el pan: ¡pruébalo, es riquísimo!',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U6), sin revisión nativa. Revisar: (1) «Meta» como destino de viaje (falso amigo) y la traducción «destino (del viaje)». (2) «Educato» = cortés; se acepta «educado» porque en el español general también significa de buenos modales. (3) STAZIONE: «l’hanno cancellato: oggi c’è uno sciopero» y el cambio del boleto en biglietteria sin costo: ¿verosímil con Trenitalia? (4) USANZE: «vi salutate con due baci», «darle la mano», «non tagliare mai gli spaghetti, è maleducato»: ¿natural o mejor «è da maleducati»? (5) CINQUE: «convalidare il biglietto» del regional (hoy muchos boletos digitales no se validan): se deja como consejo general. (6) «Il giro» como recorrido / vuelta, y «fare un giro». (7) «Dimmelo» aparece una vez (pronombres combinados se enseñan en U8). (8) «Provalo» como palabra: se practica también «provala» y «provali» en las explicaciones.',
    },
    words: [
      w(
        'it-ti-consiglio-di',
        'ti consiglio di',
        'te aconsejo',
        'Ti consiglio di visitare Matera in primavera.',
        'Te aconsejo visitar Matera en primavera.',
        ['advice', 'travel'],
        { acceptedTranslations: ['te recomiendo'] },
      ),
      w(
        'it-e-meglio-che',
        'è meglio che',
        'es mejor que',
        'È meglio che tu prenoti in anticipo.',
        'Es mejor que reserves con anticipación.',
        ['advice', 'subjunctive'],
      ),
      w(
        'it-tradizione',
        'tradizione',
        'tradición',
        'Il Palio di Siena è una tradizione molto antica.',
        'El Palio de Siena es una tradición muy antigua.',
        ['culture'],
        { acceptedTranslations: ['la tradición', 'costumbre'] },
      ),
      w(
        'it-meta',
        'meta',
        'destino (del viaje)',
        'Matera è una meta perfetta per un fine settimana.',
        'Matera es un destino perfecto para un fin de semana.',
        ['travel'],
        { acceptedTranslations: ['destino', 'el destino'], emoji: '📍' },
      ),
      w(
        'it-alloggio',
        'alloggio',
        'alojamiento',
        'Abbiamo trovato un alloggio economico vicino al mare.',
        'Encontramos un alojamiento barato cerca del mar.',
        ['travel'],
        { acceptedTranslations: ['el alojamiento', 'hospedaje'], emoji: '🏨' },
      ),
      w(
        'it-giro',
        'giro',
        'recorrido',
        'Facciamo un giro della città a piedi?',
        '¿Hacemos un recorrido por la ciudad a pie?',
        ['travel'],
        { acceptedTranslations: ['vuelta', 'paseo', 'el recorrido'] },
      ),
      w(
        'it-ritardo',
        'ritardo',
        'retraso',
        'Il treno è in ritardo di venti minuti.',
        'El tren tiene veinte minutos de retraso.',
        ['travel', 'problems'],
        { acceptedTranslations: ['demora', 'atraso', 'el retraso'], emoji: '⏳' },
      ),
      w(
        'it-cancellare',
        'cancellare',
        'cancelar',
        'Hanno cancellato il volo per lo sciopero.',
        'Cancelaron el vuelo por la huelga.',
        ['travel', 'problems'],
        { acceptedTranslations: ['anular', 'borrar'] },
      ),
      w(
        'it-prenotazione',
        'prenotazione',
        'reserva',
        'Ho una prenotazione a nome Rossi.',
        'Tengo una reserva a nombre de Rossi.',
        ['travel'],
        { acceptedTranslations: ['la reserva', 'reservación'], emoji: '📝' },
      ),
      w(
        'it-in-anticipo',
        'in anticipo',
        'con anticipación',
        'È meglio prenotare il treno in anticipo.',
        'Es mejor reservar el tren con anticipación.',
        ['travel', 'time'],
        { acceptedTranslations: ['con tiempo', 'antes de tiempo'] },
      ),
      w(
        'it-artigianato',
        'artigianato',
        'artesanía',
        'A Matera ci sono molti negozi di artigianato.',
        'En Matera hay muchas tiendas de artesanía.',
        ['culture', 'shopping'],
        { acceptedTranslations: ['artesanías', 'la artesanía'], emoji: '🏺' },
      ),
      w(
        'it-affollato',
        'affollato',
        'lleno de gente',
        'Ad agosto le spiagge sono molto affollate.',
        'En agosto las playas están llenas de gente.',
        ['travel', 'descriptions'],
        { acceptedTranslations: ['abarrotado', 'concurrido', 'repleto'] },
      ),
      w(
        'it-educato',
        'educato',
        'cortés',
        'Marco è molto educato: saluta sempre.',
        'Marco es muy cortés: siempre saluda.',
        ['culture', 'descriptions'],
        { acceptedTranslations: ['educado', 'amable', 'de buenos modales'] },
      ),
      w(
        'it-maleducato',
        'maleducato',
        'maleducado',
        'Non salutare è maleducato.',
        'No saludar es de maleducados.',
        ['culture', 'descriptions'],
        { acceptedTranslations: ['grosero', 'descortés'] },
      ),
      w(
        'it-salutare',
        'salutare',
        'saludar',
        'In Italia gli amici si salutano con due baci.',
        'En Italia los amigos se saludan con dos besos.',
        ['culture'],
        { emoji: '👋' },
      ),
      w(
        'it-provalo',
        'provalo',
        'pruébalo',
        'Questo pane è buonissimo: provalo!',
        'Este pan está riquísimo: ¡pruébalo!',
        ['imperative', 'pronouns'],
      ),
      w(
        'it-dimmi',
        'dimmi',
        'dime',
        'Dimmi la verità: ti piace Matera?',
        'Dime la verdad: ¿te gusta Matera?',
        ['imperative', 'pronouns'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ti consiglio di…',
        objective: 'Aconsejar a un visitante con ti consiglio di y è meglio che.',
        intro: {
          explanation:
            'Para dar un consejo: ti consiglio di + infinitivo, como el español «te aconsejo + infinitivo»: ti consiglio di visitare Matera. Con Lei se dice Le consiglio di… Con è meglio hay dos formas: è meglio + infinitivo para un consejo general (è meglio partire presto) y è meglio che + congiuntivo cuando hablas de una persona concreta (è meglio che tu parta presto). La meta, en un viaje, es el destino: Matera è una meta perfetta. Una tradizione es una tradición: il Palio di Siena è una tradizione antica.',
          examples: [
            {
              target: 'Ti consiglio di visitare Matera in primavera.',
              base: 'Te aconsejo visitar Matera en primavera.',
            },
            {
              target: 'È meglio che tu parta presto.',
              base: 'Es mejor que salgas temprano.',
            },
          ],
        },
        takeaways: [
          'Aconsejas con ti consiglio di + infinitivo y è meglio che + congiuntivo.',
          'Hablas del destino de un viaje (la meta) y de las tradiciones de un lugar.',
        ],
        exercises: [
          ex.translationChoice(
            'ti consiglio di',
            'te aconsejo',
            ['te pido que', 'te digo que', 'te invito a'],
            ['it-ti-consiglio-di'],
            { id: 'it.ex.dei0so8elu28nq' },
          ),
          ex.translationChoice(
            'meta',
            'destino (del viaje)',
            ['mitad', 'mesa', 'mapa'],
            ['it-meta'],
            {
              id: 'it.ex.prlezzhxvr6w4t',
              explanation:
                'En un viaje, la meta es el destino: Matera è una meta perfetta. La mitad es la metà.',
            },
          ),
          ex.fillBlank(
            'Ti consiglio ___ visitare Matera.',
            'Te aconsejo visitar Matera.',
            'di',
            ['che', 'a', 'per'],
            ['it-ti-consiglio-di'],
            {
              id: 'it.ex.s7j9005d2va2nq',
              explanation:
                'Consigliare va con di + infinitivo: ti consiglio di visitare. Con che haría falta otra persona y el congiuntivo.',
            },
          ),
          ex.fillBlank(
            'È meglio che tu ___ presto.',
            'Es mejor que salgas temprano.',
            'parta',
            ['parti', 'partire', 'parte'],
            ['it-e-meglio-che'],
            {
              id: 'it.ex.qs49yaf2vpnjss',
              explanation:
                'Con è meglio che y una persona concreta va el congiuntivo: partire → che tu parta. Parti es el presente.',
            },
          ),
          ex.fillBlank(
            'Il Palio di Siena è una ___ molto antica.',
            'El Palio de Siena es una tradición muy antigua.',
            'tradizione',
            ['tradizioni', 'stazione'],
            ['it-tradizione'],
            {
              id: 'it.ex.i322c5q4fu2ppc',
              skill: 'vocabulary',
              explanation: 'Una tradición es una tradizione (en plural, tradizioni). ',
            },
          ),
          ex.listenChoice(
            'Ti consiglio di partire presto.',
            [
              'Ti consiglio di partire tardi.',
              'È meglio che tu parta presto.',
              'Ti consiglio di dormire presto.',
            ],
            ['it-ti-consiglio-di'],
            { id: 'it.ex.8vlennbnuw62bs' },
          ),
          ex.orderWords(
            'È meglio che tu parta presto.',
            'Es mejor que salgas temprano.',
            ['it-e-meglio-che'],
            { id: 'it.ex.6fuceksrnzmgn5' },
          ),
          question(
            'it.ex.bs9bljjyr8mokb',
            MATERA,
            '¿Qué te aconseja la guía para dormir en Matera?',
            'Un alojamiento en los Sassi, las casas antiguas en la roca',
            [
              'Un hotel grande cerca de la estación',
              'Una casa en el campo',
              'Un albergue en el centro moderno',
            ],
            [
              'it-ti-consiglio-di',
              'it-meta',
              'it-alloggio',
              'it-giro',
              'it-in-anticipo',
              'it-affollato',
              'it-artigianato',
            ],
            'La guía dice: «Ti consiglio di dormire in un alloggio nei Sassi, le vecchie case nella roccia».',
          ),
          ex.translateWrite(
            'Te aconsejo visitar Matera en primavera.',
            'Ti consiglio di visitare Matera in primavera.',
            ['it-ti-consiglio-di'],
            {
              id: 'it.ex.fyttwlotrpj381',
              acceptedAnswers: [
                'Ti consiglio di visitare Matera durante la primavera.',
                'In primavera ti consiglio di visitare Matera.',
              ],
            },
          ),
          ex.shortAnswer(
            'Vado a Matera ad agosto. Cosa mi consigli?',
            'Aconséjale ir en mayo (Ti consiglio di…).',
            'Ti consiglio di andare a maggio.',
            [
              'Ti consiglio di andarci a maggio.',
              'Ti consiglio di partire a maggio.',
              'Ti consiglio di andare a maggio!',
              'È meglio che tu vada a maggio.',
              'È meglio andare a maggio.',
            ],
            ['it-ti-consiglio-di'],
            { id: 'it.ex.3b34ssowi0i5ij' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Se vai a Matera…',
        objective: 'Recomendar con se + presente y organizar el alojamiento y los recorridos.',
        intro: {
          explanation:
            'Para recomendar con una condición: se + presente, y después presente, futuro o imperativo: se vai a Matera, fai un giro nei Sassi; se hai tempo, visiterai anche Bari. Como en español «si vas…», después de se va el presente. Para organizar el viaje: l’alloggio (el alojamiento), il giro (el recorrido o la vuelta: fare un giro = dar una vuelta), prenotare in anticipo (reservar con anticipación). Affollato quiere decir lleno de gente: concuerda como un adjetivo (una spiaggia affollata, treni affollati).',
          examples: [
            {
              target: 'Se vai a Matera, fai un giro nei Sassi.',
              base: 'Si vas a Matera, haz un recorrido por los Sassi.',
            },
            {
              target: 'Ad agosto le spiagge sono molto affollate.',
              base: 'En agosto las playas están llenas de gente.',
            },
          ],
        },
        takeaways: [
          'Recomiendas con se + presente + imperativo o futuro.',
          'Hablas del alloggio, del giro y de reservar in anticipo para evitar los lugares affollati.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['alloggio', 'alojamiento'],
              ['giro', 'recorrido'],
              ['in anticipo', 'con anticipación'],
              ['affollato', 'lleno de gente'],
            ],
            ['it-alloggio', 'it-giro', 'it-in-anticipo', 'it-affollato'],
            { id: 'it.ex.nt4xvmr281um0o' },
          ),
          ex.translationChoice(
            'affollato',
            'lleno de gente',
            ['vacío', 'tranquilo', 'cerrado'],
            ['it-affollato'],
            { id: 'it.ex.aiufesxbo645mx' },
          ),
          ex.fillBlank(
            'Se ___ a Matera, fai un giro nei Sassi.',
            'Si vas a Matera, haz un recorrido por los Sassi.',
            'vai',
            ['va', 'vada', 'andare'],
            ['it-giro'],
            {
              id: 'it.ex.oww0suusq49poz',
              explanation:
                'Después de se, para un consejo, va el presente: se vai. En español también: «si vas».',
            },
          ),
          ex.fillBlank(
            'Ad agosto le spiagge sono molto ___.',
            'En agosto las playas están llenas de gente.',
            'affollate',
            ['affollato', 'affollati', 'affollata'],
            ['it-affollato'],
            {
              id: 'it.ex.0vj5ggyj0m0p25',
              explanation: 'Affollato concuerda con le spiagge, femenino plural: affollate.',
            },
          ),
          ex.fillBlank(
            'È meglio prenotare l’alloggio in ___.',
            'Es mejor reservar el alojamiento con anticipación.',
            'anticipo',
            ['ritardo', 'tempo', 'orario'],
            ['it-in-anticipo', 'it-alloggio'],
            {
              id: 'it.ex.zzzssbv5fmyouy',
              skill: 'vocabulary',
              explanation:
                'In anticipo es con anticipación. In ritardo es lo contrario: tarde, con retraso.',
            },
          ),
          ex.listenChoice(
            'Abbiamo trovato un alloggio vicino al mare.',
            [
              'Abbiamo trovato un albergo vicino al mare.',
              'Abbiamo trovato un alloggio lontano dal mare.',
              'Hanno trovato un alloggio vicino al mare.',
            ],
            ['it-alloggio'],
            { id: 'it.ex.16ioun5jh28u5b' },
          ),
          question(
            'it.ex.1wgtwl2n7s7v5u',
            MATERA,
            '¿Por qué la guía aconseja ir en mayo o en septiembre?',
            'Porque en agosto la ciudad está muy llena de gente',
            [
              'Porque en agosto hace frío',
              'Porque en agosto cierran los negocios',
              'Porque en mayo hay una fiesta tradicional',
            ],
            ['it-affollato', 'it-e-meglio-che'],
            'La guía dice: «Ad agosto la città è molto affollata, quindi è meglio partire a maggio o a settembre».',
          ),
          question(
            'it.ex.z7396at2h1ou0e',
            MATERA,
            '¿Qué hay que hacer para el recorrido con guía?',
            'Reservarlo con anticipación',
            ['Pagarlo en efectivo', 'Ir solo por la mañana', 'Llevar un plato de cerámica'],
            ['it-giro', 'it-in-anticipo', 'it-artigianato'],
            'La guía dice: «fai un giro a piedi con una guida: è meglio che tu prenoti in anticipo».',
          ),
          ex.translateWrite(
            'Si vas a Venecia, haz un recorrido en barco.',
            'Se vai a Venezia, fai un giro in barca.',
            ['it-giro'],
            {
              id: 'it.ex.qvtfydyh4hlhes',
              acceptedAnswers: [
                'Se vai a Venezia fai un giro in barca.',
                'Se vai a Venezia, fa’ un giro in barca.',
                "Se vai a Venezia, fa' un giro in barca.",
              ],
            },
          ),
          ex.shortAnswer(
            'Hai già prenotato l’alloggio?',
            'Responde que sí, que lo reservaste con anticipación (in anticipo).',
            'Sì, l’ho prenotato in anticipo.',
            [
              "Sì, l'ho prenotato in anticipo.",
              'Sì, in anticipo.',
              'Sì, ho prenotato in anticipo.',
              'Sì, l’ho prenotato in anticipo!',
            ],
            ['it-in-anticipo', 'it-alloggio'],
            { id: 'it.ex.eam91a1ktb1c65' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Il treno è in ritardo',
        objective: 'Resolver un retraso o una cancelación en la estación o el aeropuerto.',
        intro: {
          explanation:
            'Cuando algo sale mal en un viaje: il treno è in ritardo (el tren está retrasado), ha venti minuti di ritardo (tiene veinte minutos de retraso). Cancellare es cancelar: hanno cancellato il volo (cancelaron el vuelo); ojo, también quiere decir borrar. La prenotazione es la reserva: ho una prenotazione a nome Rossi. En Italia a veces hay uno sciopero (una huelga) de trenes o de aviones: se anuncia con anticipación. Para pedir ayuda en la estación se usa Lei: Scusi, posso cambiare il biglietto?',
          examples: [
            {
              target: 'Il treno ha venti minuti di ritardo.',
              base: 'El tren tiene veinte minutos de retraso.',
            },
            {
              target: 'Hanno cancellato il volo per lo sciopero.',
              base: 'Cancelaron el vuelo por la huelga.',
            },
          ],
        },
        takeaways: [
          'Hablas de un ritardo y de un viaje cancellato.',
          'Explicas que tienes una prenotazione y pides ayuda con Lei.',
        ],
        exercises: [
          ex.translationChoice(
            'ritardo',
            'retraso',
            ['regreso', 'retrato', 'recuerdo'],
            ['it-ritardo'],
            { id: 'it.ex.sbzelggmaxo5i5' },
          ),
          ex.translationChoice(
            'prenotazione',
            'reserva',
            ['preocupación', 'pregunta', 'promoción'],
            ['it-prenotazione'],
            { id: 'it.ex.z3yc41yvdgdl11' },
          ),
          ex.fillBlank(
            'Il treno ha venti minuti di ___.',
            'El tren tiene veinte minutos de retraso.',
            'ritardo',
            ['anticipo', 'giro', 'orario'],
            ['it-ritardo'],
            {
              id: 'it.ex.mp2r8iamk61ia3',
              skill: 'vocabulary',
              explanation:
                'El retraso es il ritardo: essere in ritardo, avere venti minuti di ritardo.',
            },
          ),
          ex.fillBlank(
            'Hanno ___ il volo per lo sciopero.',
            'Cancelaron el vuelo por la huelga.',
            'cancellato',
            ['cancellare', 'cancella'],
            ['it-cancellare'],
            {
              id: 'it.ex.xk7n92jsaf721e',
              explanation:
                'Passato prossimo con avere: hanno cancellato. Con avere el participio no concuerda con il volo aquí.',
            },
          ),
          ex.listenChoice(
            'Il treno per Roma è in ritardo.',
            [
              'Il treno per Roma è in anticipo.',
              'Il treno per Bari è in ritardo.',
              'Il volo per Roma è in ritardo.',
            ],
            ['it-ritardo'],
            { id: 'it.ex.v3qttrs782k0cz' },
          ),
          question(
            'it.ex.mfrpizg3126wj4',
            STAZIONE,
            '¿Qué pasó con el Frecciarossa de las diez?',
            'Lo cancelaron porque hay una huelga',
            [
              'Tiene veinte minutos de retraso',
              'Salió antes de tiempo',
              'Cambió de andén por una obra',
            ],
            ['it-cancellare', 'it-ritardo'],
            'El empleado dice: «Purtroppo l’hanno cancellato: oggi c’è uno sciopero».',
          ),
          question(
            'it.ex.bt3fmzeco4tk45',
            STAZIONE,
            '¿Qué le aconseja el empleado a Anna?',
            'Tomar el tren de las once y cambiar el boleto en la boletería',
            ['Volver mañana', 'Tomar un autobús a Roma', 'Comprar un boleto nuevo en internet'],
            ['it-e-meglio-che', 'it-ti-consiglio-di', 'it-prenotazione'],
            'El empleado dice: «Le consiglio di prendere il treno delle undici» y «è meglio che Lei vada in biglietteria a cambiarlo».',
          ),
          question(
            'it.ex.0cos7fyw0e8wph',
            CINQUE,
            '¿Qué hay que hacer con el boleto del tren regional?',
            'Validarlo antes de subir',
            ['Imprimirlo en casa', 'Mostrarlo en la boletería', 'Comprarlo en el tren'],
            ['it-ritardo', 'it-affollato', 'it-salutare', 'it-educato'],
            'El blog dice: «Non dimenticare di convalidare il biglietto del treno regionale prima di salire!».',
          ),
          ex.translateWrite(
            'Cancelaron mi vuelo y tengo una reserva en Roma.',
            'Hanno cancellato il mio volo e ho una prenotazione a Roma.',
            ['it-cancellare', 'it-prenotazione'],
            {
              id: 'it.ex.xbajorkh6a8mka',
              acceptedAnswers: [
                'Hanno cancellato il mio volo e ho una prenotazione a Roma!',
                'Hanno cancellato il mio volo, e ho una prenotazione a Roma.',
                'Hanno cancellato il volo e ho una prenotazione a Roma.',
              ],
            },
          ),
          ex.shortAnswer(
            'Il treno è in orario?',
            'Responde que no, que tiene veinte minutos de retraso.',
            'No, ha venti minuti di ritardo.',
            [
              'No, ha venti minuti di ritardo',
              'No, è in ritardo di venti minuti.',
              'No, è in ritardo.',
              'No, venti minuti di ritardo.',
            ],
            ['it-ritardo'],
            { id: 'it.ex.mcapbsbphozluq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Provalo! Dimmi!',
        objective: 'Usar el imperativo con pronombres para animar a alguien a probar algo.',
        intro: {
          explanation:
            'Con el imperativo de tú, los pronombres van pegados al final, como en español: prova + lo → provalo (pruébalo), prova + la → provala, compra + li → comprali. Con los imperativos cortos di’ (decir), fa’ (hacer) y da’ (dar), la consonante del pronombre se dobla: dimmi (dime), fammi sapere (avísame), dammi (dame). En negativo se usa non + infinitivo y el pronombre puede ir pegado: non perderlo (no lo pierdas). L’artigianato es la artesanía: a Matera e in Sicilia c’è molto artigianato di ceramica.',
          examples: [
            {
              target: 'Questo pane è buonissimo: provalo!',
              base: 'Este pan está riquísimo: ¡pruébalo!',
            },
            {
              target: 'Dimmi la verità: ti piace Matera?',
              base: 'Dime la verdad: ¿te gusta Matera?',
            },
          ],
        },
        takeaways: [
          'Pegas los pronombres al imperativo: provalo, comprala, dimmi.',
          'Doblas la consonante con di’, fa’ y da’: dimmi, fammi, dammi.',
        ],
        exercises: [
          ex.translationChoice(
            'provalo',
            'pruébalo',
            ['lo probé', 'pruébala', 'lo pruebo'],
            ['it-provalo'],
            { id: 'it.ex.wycy6cdiyi2ain' },
          ),
          ex.translationChoice(
            'artigianato',
            'artesanía',
            ['artista', 'arte moderno', 'herramienta'],
            ['it-artigianato'],
            { id: 'it.ex.v9e9bwl90hjjx9' },
          ),
          ex.fillBlank(
            'Il pane di Matera è buonissimo: ___!',
            'El pan de Matera está riquísimo: ¡pruébalo!',
            'provalo',
            ['provala', 'lo prova', 'prova'],
            ['it-provalo'],
            {
              id: 'it.ex.2d4zb5lpj8vgg9',
              explanation:
                'Il pane es masculino: lo. Con el imperativo de tú el pronombre va pegado: provalo. Provala sería para una cosa femenina.',
            },
          ),
          ex.fillBlank(
            '___ la verità: ti piace Matera?',
            'Dime la verdad: ¿te gusta Matera?',
            'Dimmi',
            ['Dirmi', 'Dico'],
            ['it-dimmi'],
            {
              id: 'it.ex.id35jl7a6so75w',
              explanation:
                'Di’ (imperativo de dire) + mi = dimmi, con doble m. Dirmi es el infinitivo y dico, «digo».',
            },
          ),
          ex.listenChoice(
            'Dimmi la verità.',
            ['Dimmi la tua verità.', 'Dico la verità.', 'Di’ la verità.'],
            ['it-dimmi'],
            { id: 'it.ex.f3ch95xreegw6w' },
          ),
          ex.orderWords(
            'Questo pane è buonissimo: provalo!',
            'Este pan está riquísimo: ¡pruébalo!',
            ['it-provalo'],
            { id: 'it.ex.i1nncg9igjc58w' },
          ),
          question(
            'it.ex.vau1s7clg0g9og',
            USANZE,
            '¿Qué le pide Martín a Giorgia al final?',
            'Que le diga si se equivoca',
            [
              'Que le pruebe el café',
              'Que lo lleve a Palermo',
              'Que le preste dinero para el café',
            ],
            ['it-dimmi', 'it-provalo', 'it-maleducato', 'it-salutare'],
            'Martín dice: «domani lo provo. E se sbaglio, dimmelo!» (dímelo).',
          ),
          question(
            'it.ex.jpaipmwr3sz0kl',
            CINQUE,
            '¿Qué es mejor llevar para entrar en una iglesia, según el blog?',
            'Una chaqueta o una bufanda',
            ['Un sombrero', 'Pantalones cortos', 'Un boleto de tren'],
            ['it-e-meglio-che'],
            'El blog dice: «Non entrare in una chiesa con i pantaloncini: è meglio che tu porti una giacca o una sciarpa».',
          ),
          ex.translateWrite(
            'Esta pizza está riquísima: ¡pruébala!',
            'Questa pizza è buonissima: provala!',
            ['it-provalo'],
            {
              id: 'it.ex.tinvyuwghexhi7',
              acceptedAnswers: [
                'Questa pizza è buonissima, provala!',
                'Questa pizza è buonissima: provala.',
                'Questa pizza è molto buona: provala!',
              ],
            },
          ),
          ex.shortAnswer(
            'Ho una cosa da dirti…',
            'Pídele que te lo diga: «Dime…» (usa dimmi).',
            'Dimmi!',
            ['Dimmi.', 'Dimmi', 'Dimmi tutto!', 'Dimmi tutto.', 'Sì, dimmi!', 'Sì, dimmi.'],
            ['it-dimmi'],
            { id: 'it.ex.s5s6txkh61ucs6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Educato o maleducato?',
        objective: 'Hablar de costumbres y comportarte con cortesía en Italia.',
        intro: {
          explanation:
            'Educato es un falso amigo a medias: quiere decir cortés, con buenos modales (Marco è educato: saluta sempre), no «que estudió». Lo contrario es maleducato. Salutare es saludar: en Italia, entre amigos, ci si saluta con due baci (dos besos); con alguien que no conoces se da la mano. Con una persona mayor o en un negocio es más educato decir buongiorno o buonasera que ciao. Cada lugar tiene sus tradizioni: paese che vai, usanza che trovi (adonde fueres, haz lo que vieres).',
          examples: [
            {
              target: 'In Italia gli amici si salutano con due baci.',
              base: 'En Italia los amigos se saludan con dos besos.',
            },
            {
              target: 'Non salutare è maleducato.',
              base: 'No saludar es de maleducados.',
            },
          ],
        },
        takeaways: [
          'Dices qué es educato y qué es maleducato en otra cultura.',
          'Sabes cómo salutare en Italia: dos besos con amigos, la mano y buongiorno con desconocidos.',
        ],
        exercises: [
          ex.translationChoice(
            'educato',
            'cortés',
            ['estudiado', 'callado', 'elegante'],
            ['it-educato'],
            {
              id: 'it.ex.87rh9z2gk4gba8',
              explanation:
                'Educato es cortés, de buenos modales (también «educado» en ese sentido). No quiere decir que alguien estudió mucho.',
            },
          ),
          ex.matchPairs(
            [
              ['educato', 'cortés'],
              ['maleducato', 'maleducado'],
              ['salutare', 'saludar'],
              ['tradizione', 'tradición'],
            ],
            ['it-educato', 'it-maleducato', 'it-salutare', 'it-tradizione'],
            { id: 'it.ex.7jywv6kimof2ri' },
          ),
          ex.fillBlank(
            'In Italia gli amici si ___ con due baci.',
            'En Italia los amigos se saludan con dos besos.',
            'salutano',
            ['saluta', 'salutare'],
            ['it-salutare'],
            {
              id: 'it.ex.lng7ityez9cxjw',
              explanation: 'Gli amici es loro: si salutano (se saludan), como un verbo recíproco.',
            },
          ),
          ex.fillBlank(
            'Tagliare gli spaghetti a tavola è ___.',
            'Cortar los espaguetis en la mesa es de maleducados.',
            'maleducato',
            ['educato', 'tradizione', 'affollato'],
            ['it-maleducato'],
            {
              id: 'it.ex.k9rns1o6xl7zuv',
              skill: 'vocabulary',
              explanation:
                'En Italia se considera de mala educación cortar los espaguetis: è maleducato.',
            },
          ),
          ex.listenChoice(
            'Marco è molto educato.',
            ['Marco è molto maleducato.', 'Marco è molto stanco.', 'Marco era molto educato.'],
            ['it-educato'],
            { id: 'it.ex.dlqhl7tn8akz9x' },
          ),
          question(
            'it.ex.4ffaxajfni3hfn',
            USANZE,
            '¿Cómo se saluda en Italia a una persona que no conoces, según Giorgia?',
            'Con un apretón de manos',
            ['Con dos besos', 'Con un beso', 'Con un abrazo'],
            ['it-salutare', 'it-e-meglio-che'],
            'Giorgia dice: «con una persona che non conosci è meglio darle la mano».',
          ),
          question(
            'it.ex.xo8lvkev9f5nsy',
            USANZE,
            '¿Qué es de maleducados en la mesa, según Giorgia?',
            'Cortar los espaguetis',
            [
              'Pedir un capuchino después del almuerzo',
              'Tomar el café en la barra',
              'Saludar con dos besos',
            ],
            ['it-maleducato', 'it-ti-consiglio-di'],
            'Giorgia dice: «a tavola non tagliare mai gli spaghetti, è maleducato!». El capuchino después del almuerzo «non è maleducato, è solo strano».',
          ),
          question(
            'it.ex.wcg9srbztcvlu6',
            CINQUE,
            '¿Cómo es más cortés saludar a una persona mayor que no conoces?',
            'Con «buongiorno» y no con «ciao»',
            ['Con dos besos', 'Con «ciao» y una sonrisa', 'Con su nombre de pila'],
            ['it-educato', 'it-salutare'],
            'El blog dice: «Non salutare con “ciao” una persona anziana che non conosci: è più educato dire “buongiorno”».',
          ),
          ex.translateWrite(
            'En Italia es cortés saludar con «buongiorno».',
            'In Italia è educato salutare con «buongiorno».',
            ['it-educato', 'it-salutare'],
            {
              id: 'it.ex.ys167bihbkvg02',
              acceptedAnswers: [
                'In Italia è educato salutare con buongiorno.',
                'In Italia è educato salutare con "buongiorno".',
                'In Italia è educato dire «buongiorno».',
                'In Italia è educato dire buongiorno.',
              ],
            },
          ),
          ex.shortAnswer(
            'Come si salutano gli amici in Italia?',
            'Responde que se saludan con dos besos.',
            'Si salutano con due baci.',
            [
              'Si salutano con due baci',
              'Con due baci.',
              'Gli amici si salutano con due baci.',
              'In Italia si salutano con due baci.',
            ],
            ['it-salutare'],
            { id: 'it.ex.5dmghlt2rlla96' },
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

const base = { language: 'it', allowInvented: true as const, maxChars: 1500 };

/** Tareas de escritura de la unidad (docs/IT_B1.md). */
export const IT_B1_U06_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.consigli-visitatore',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u06-l05',
    title: 'Consejos para un visitante',
    instructions:
      'Un amigo va a visitar una ciudad que conoces (en Italia o donde vives). Escríbele un mensaje con consejos: qué ver, dónde dormir, cuándo ir y una costumbre del lugar. Usa ti consiglio di + infinitivo, è meglio che + congiuntivo y una frase con se + presente.',
    prompts: ['Cosa consigli di visitare?', 'Dove è meglio dormire?', 'Cosa è educato fare?'],
    requirements: [
      {
        id: 'advise',
        label: 'Aconsejas con ti consiglio di… (o Le consiglio di…)',
        kind: 'pattern',
        patterns: [['consiglio', 'di']],
      },
      {
        id: 'better',
        label: 'Usas è meglio che + congiuntivo (è meglio che tu prenoti…)',
        kind: 'pattern',
        patterns: [['meglio', 'che']],
      },
      {
        id: 'if',
        label: 'Recomiendas con se + presente (se vai…, se hai tempo…)',
        kind: 'pattern',
        patterns: [['se', 'vai|hai|vieni|arrivi|parti|vuoi|ti|resti|visiti|sei']],
      },
      ...common(5),
    ],
    model:
      'Ciao Marco! Se vai a Bologna a maggio, ti consiglio di fare un giro a piedi nel centro. È meglio che tu prenoti l’alloggio in anticipo, perché la città è spesso affollata. Se hai tempo, visita anche i negozi di artigianato. Prova le tagliatelle: sono buonissime! E ricorda: nei negozi è educato salutare con «buongiorno».',
    glossary: [
      { term: 'tagliatelle', meaning: 'tallarines (pasta típica de Bologna)' },
      { term: 'ricorda', meaning: 'recuerda' },
    ],
    checklist: [
      'Aconsejo con ti consiglio di + infinitivo y è meglio che + congiuntivo (prenoti, vada, parta).',
      'Uso se + presente para recomendar: se vai…, se hai tempo…',
      'Cuento una costumbre del lugar: qué es educato y qué es maleducato.',
    ],
  },
];
