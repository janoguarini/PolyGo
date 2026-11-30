import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U5 «Trabajo y estudios» (docs/IT_B1.md §3): el congiuntivo presente (regular: parli,
 * scriva, finisca; irregulares frecuentes: sia, abbia, faccia, vada, possa, venga) después de deseo y
 * necesidad (voglio che, spero che, è importante che, bisogna che); con el mismo sujeto, infinitivo
 * (spero di trovare lavoro / spero che tu trovi lavoro); el vocabulario de buscar trabajo y estudiar
 * (azienda, posto di lavoro, candidarsi, assumere, tirocinio, borsa di studio) y el correo formal
 * (Gentile…, Le scrivo per…, Cordiali saluti) con Lei.
 * Contraste con el español: el congiuntivo funciona casi igual que el subjuntivo después de «quiero
 * que / espero que / es importante que», pero las tres personas del singular son iguales (che io
 * parli, che tu parli, che lui parli), por eso a menudo se pone el sujeto. Falsos amigos: «gentile» en
 * una carta es «estimado», no sólo «amable»; «la promozione» es el ascenso (y también la oferta de una
 * tienda); «licenziare» es despedir y «dimettersi», renunciar. «Il corso di laurea» = la carrera.
 * Cultura: el Erasmus, la laurea triennale y magistrale, el tirocinio después de la universidad, las
 * empresas de moda de Milano, «in bocca al lupo» — «crepi».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ANNUNCIO = reading(
  'it.stim.b1-u5-annuncio',
  'ad',
  'Un aviso de trabajo en un sitio de empleo de Milano.',
  [
    'Azienda di moda a Milano cerca un assistente per l’ufficio vendite.',
    'Offriamo un contratto di un anno e, dopo, la possibilità di una promozione.',
    'È importante che il candidato parli bene l’inglese e lo spagnolo.',
    'Bisogna che abbia almeno un anno di esperienza in un negozio o in un ufficio.',
    'Per i giovani del corso di laurea in economia c’è anche un tirocinio di sei mesi.',
    'Per candidarsi, mandare il curriculum entro il 15 marzo: dopo la scadenza non leggiamo più niente!',
  ],
  { title: 'Lavoro a Milano' },
);

const COLLOQUIO = dialogue(
  'it.stim.b1-u5-colloquio',
  'Luca tiene una entrevista de trabajo con la directora de una agencia de viajes en Verona.',
  [
    ['Direttrice', 'Buongiorno, si accomodi. Perché vuole lavorare nella nostra azienda?'],
    ['Luca', 'Perché è un’azienda giovane e mi piacerebbe crescere con voi.'],
    ['Direttrice', 'Ha già fatto un tirocinio?'],
    ['Luca', 'Sì, di sei mesi, in un albergo di Verona, dopo il corso di laurea in turismo.'],
    [
      'Direttrice',
      'Bene. Qui le riunioni sono spesso in inglese: è importante che Lei lo parli bene.',
    ],
    ['Luca', 'Nessun problema: ho vissuto un anno a Londra.'],
    ['Direttrice', 'Perfetto. Allora spero che possa cominciare il primo maggio.'],
    ['Luca', 'Certo! Grazie mille.'],
  ],
  IT_B1_RATE,
);

const EMAIL = reading(
  'it.stim.b1-u5-email',
  'email',
  'Giulia, la jefa de una oficina de Torino, escribe a su equipo.',
  [
    'Gentili colleghi,',
    'domani alle dieci c’è una riunione importante nella sala grande.',
    'Voglio che tutti portino le idee per il nuovo progetto.',
    'La scadenza per il cliente di Bologna è venerdì, quindi bisogna che finiamo tutto entro giovedì.',
    'Infine, una bella novità: Marco ha avuto una promozione e dal mese prossimo è il nuovo capo dell’ufficio vendite!',
    'Cordiali saluti,',
    'Giulia',
  ],
  { from: 'Giulia', to: 'Il gruppo', title: 'Riunione di domani' },
);

const BORSA = dialogue(
  'it.stim.b1-u5-borsa',
  'Chiara y Davide, estudiantes de la universidad de Bologna, hablan de una beca Erasmus.',
  [
    ['Chiara', 'Hai visto? L’università offre dieci borse di studio per l’Erasmus.'],
    ['Davide', 'Sì! Mi piacerebbe andare a Valencia. Quando è la scadenza?'],
    [
      'Chiara',
      'Il trenta aprile. Bisogna che tu scriva una lettera e che parli con la professoressa.',
    ],
    ['Davide', 'E tu? Ti candidi?'],
    ['Chiara', 'No, quest’anno faccio un tirocinio in un’azienda di Bologna.'],
    ['Davide', 'Brava! E i tuoi genitori cosa dicono?'],
    ['Chiara', 'Sono contenti, ma mia madre vuole che io finisca prima il corso di laurea.'],
    ['Davide', 'Ha ragione. Allora… in bocca al lupo!'],
  ],
  IT_B1_RATE,
);

export const IT_B1_U05: ItUnitDef = {
  names: [
    'Milano',
    'Luca',
    'Verona',
    'Londra',
    'Giulia',
    'Torino',
    'Bologna',
    'Marco',
    'Chiara',
    'Davide',
    'Valencia',
    'Erasmus',
    'Direttrice',
    'Elena',
    'Ricci',
    'Paolo',
    'Firenze',
  ],
  support: [
    'trovi',
    'offre',
    'aprile',
    'professoressa',
    'candidi',
    'brava',
    'dicono',
    'contenti',
    'finisca',
    'bocca',
    'lupo',
    'candidato',
    'abbia',
    'sia',
    'finiamo',
    'assistente',
    'moda',
    'vendite',
    'offriamo',
    'contratto',
    'possibilità',
    'almeno',
    'curriculum',
    'leggiamo',
    'candido',
    'candidarmi',
    'sala',
    'dimesso',
    'dimessa',
    'avuto',
    'crescere',
    'turismo',
    'cominciare',
    'mille',
    'portino',
    'infine',
    'novità',
    'dell',
    'interessante',
    'finisci',
    'formale',
    'venga',
  ],
  unit: {
    position: 5,
    title: 'Trabajo y estudios',
    titleEn: 'Lavoro e studio',
    description:
      'Expresa deseos y necesidades con el congiuntivo presente (voglio che, spero che, è importante che, bisogna che), busca trabajo o una beca y escribe un correo formal con Gentile… y Cordiali saluti.',
    emoji: '💼',
    objective:
      'Puedes postularte a un puesto, presentarte en una entrevista y escribir un correo formal.',
    grammar: {
      title: 'Congiuntivo presente con deseo y necesidad · el correo formal',
      explanation:
        'Después de un verbo de deseo o de necesidad con OTRO sujeto, el italiano usa el congiuntivo, como el español usa el subjuntivo: voglio che tu venga (quiero que vengas), spero che Marco trovi lavoro, è importante che Lei parli inglese, bisogna che finiamo oggi (hace falta que terminemos hoy). Formación regular: los verbos en -are toman -i (parlare → che io / tu / lui parli, che loro parlino); los verbos en -ere y en -ire toman -a (scrivere → scriva, partire → parta; finire → finisca). Las tres personas del singular son iguales, por eso muchas veces se pone el sujeto: che io parli, che tu parli. Con noi es como el presente (che parliamo, che finiamo). Irregulares frecuentes: essere → sia, avere → abbia, fare → faccia, andare → vada, potere → possa, venire → venga, dire → dica. Si el sujeto es el mismo, no hay che sino infinitivo: spero di trovare lavoro (espero encontrar trabajo), pero spero che tu trovi lavoro. En el correo formal se usa Lei (con mayúscula en la carta): se abre con Gentile signora / Gentile dottore (estimada señora, estimado doctor), se dice el motivo con Le scrivo per… y se cierra con Cordiali saluti (saludos cordiales).',
      examples: [
        {
          target: 'Voglio che tu venga alla riunione.',
          base: 'Quiero que vengas a la reunión.',
        },
        {
          target: 'È importante che il candidato parli bene l’inglese.',
          base: 'Es importante que el candidato hable bien inglés.',
        },
        {
          target: 'Gentile signora, Le scrivo per candidarmi al posto di assistente.',
          base: 'Estimada señora: le escribo para postularme al puesto de asistente.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U5), sin revisión nativa. Revisar: (1) el aviso ANNUNCIO usa infinitivo impersonal («mandare il curriculum entro il 15 marzo»), típico de los avisos: ¿natural? (2) «Gentile» traducido como «estimado» en cartas; se aceptan «amable» y «estimada». (3) «Bisogna che» como «hace falta que»: en el habla se oye más «bisogna + infinitivo»; se enseña la forma con che para practicar el congiuntivo. (4) «Il corso di laurea» = la carrera universitaria; la laurea triennale / magistrale sólo se menciona. (5) «Dimettersi» (renunciar) se conjuga como reflexivo: mi sono dimesso / dimessa; «licenziare» (despedir) aparece sólo en una explicación. (6) «In bocca al lupo» como fórmula de buena suerte (respuesta: «crepi»): sólo en el diálogo. (7) «Promozione» = ascenso; en una tienda es una oferta: se aclara en L4. (8) «Direttrice» se usa como rol del diálogo.',
    },
    words: [
      w(
        'it-voglio-che',
        'voglio che',
        'quiero que',
        'Voglio che tu venga alla riunione.',
        'Quiero que vengas a la reunión.',
        ['subjunctive', 'wishes'],
      ),
      w(
        'it-spero-che',
        'spero che',
        'espero que',
        'Spero che Marco trovi un buon lavoro.',
        'Espero que Marco encuentre un buen trabajo.',
        ['subjunctive', 'wishes'],
      ),
      w(
        'it-e-importante-che',
        'è importante che',
        'es importante que',
        'È importante che Lei parli bene l’inglese.',
        'Es importante que usted hable bien inglés.',
        ['subjunctive', 'work'],
      ),
      w(
        'it-bisogna-che',
        'bisogna che',
        'hace falta que',
        'Bisogna che finiamo tutto entro venerdì.',
        'Hace falta que terminemos todo para el viernes.',
        ['subjunctive', 'work'],
        { acceptedTranslations: ['es necesario que', 'hay que'] },
      ),
      w(
        'it-azienda',
        'azienda',
        'empresa',
        'Lavoro in un’azienda di moda a Milano.',
        'Trabajo en una empresa de moda en Milán.',
        ['work'],
        { acceptedTranslations: ['la empresa', 'compañía'], emoji: '🏢' },
      ),
      w(
        'it-posto-di-lavoro',
        'posto di lavoro',
        'puesto de trabajo',
        'Ho trovato un nuovo posto di lavoro a Torino.',
        'Encontré un nuevo puesto de trabajo en Turín.',
        ['work'],
        { acceptedTranslations: ['empleo'] },
      ),
      w(
        'it-candidarsi',
        'candidarsi',
        'postularse',
        'Voglio candidarmi per questo lavoro.',
        'Quiero postularme para este trabajo.',
        ['work'],
        { acceptedTranslations: ['presentarse como candidato', 'aplicar'] },
      ),
      w(
        'it-assumere',
        'assumere',
        'contratar',
        'L’azienda vuole assumere tre giovani.',
        'La empresa quiere contratar a tres jóvenes.',
        ['work'],
      ),
      w(
        'it-riunione',
        'riunione',
        'reunión',
        'La riunione è alle dieci nella sala grande.',
        'La reunión es a las diez en la sala grande.',
        ['work'],
        { acceptedTranslations: ['la reunión'], emoji: '👥' },
      ),
      w(
        'it-corso-di-laurea',
        'corso di laurea',
        'carrera (universitaria)',
        'Ho finito il corso di laurea in economia.',
        'Terminé la carrera de Economía.',
        ['studies'],
        { acceptedTranslations: ['carrera', 'carrera universitaria'] },
      ),
      w(
        'it-borsa-di-studio',
        'borsa di studio',
        'beca',
        'Ho vinto una borsa di studio per l’Erasmus.',
        'Gané una beca para el Erasmus.',
        ['studies'],
        { acceptedTranslations: ['la beca'], emoji: '🎓' },
      ),
      w(
        'it-tirocinio',
        'tirocinio',
        'pasantía',
        'Faccio un tirocinio di sei mesi in un albergo.',
        'Hago una pasantía de seis meses en un hotel.',
        ['work', 'studies'],
        { acceptedTranslations: ['prácticas', 'la pasantía'] },
      ),
      w(
        'it-scadenza',
        'scadenza',
        'fecha límite',
        'La scadenza è il 15 marzo.',
        'La fecha límite es el 15 de marzo.',
        ['work'],
        { acceptedTranslations: ['plazo', 'vencimiento'], emoji: '⏰' },
      ),
      w(
        'it-gentile',
        'gentile',
        'estimado (en cartas)',
        'Gentile signora, Le scrivo per il posto di assistente.',
        'Estimada señora: le escribo por el puesto de asistente.',
        ['formal', 'letters'],
        { acceptedTranslations: ['estimado', 'estimada', 'amable'] },
      ),
      w(
        'it-cordiali-saluti',
        'cordiali saluti',
        'saludos cordiales',
        'Grazie per il Suo tempo. Cordiali saluti, Elena.',
        'Gracias por su tiempo. Saludos cordiales, Elena.',
        ['formal', 'letters'],
        { acceptedTranslations: ['atentamente', 'cordiales saludos'] },
      ),
      w(
        'it-dimettersi',
        'dimettersi',
        'renunciar',
        'Paolo vuole dimettersi perché lo stipendio è basso.',
        'Paolo quiere renunciar porque el sueldo es bajo.',
        ['work'],
        { acceptedTranslations: ['renunciar al trabajo', 'dimitir'] },
      ),
      w(
        'it-promozione',
        'promozione',
        'ascenso',
        'Marco ha avuto una promozione: adesso è il capo.',
        'Marco tuvo un ascenso: ahora es el jefe.',
        ['work'],
        { acceptedTranslations: ['el ascenso'], emoji: '📈' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Cercare lavoro',
        objective: 'Hablar de buscar trabajo, de pasantías y de becas.',
        intro: {
          explanation:
            'Para buscar trabajo: un’azienda (una empresa) cerca o vuole assumere (contratar) a alguien para un posto di lavoro (un puesto de trabajo). Tú ti candidi (te postulas): candidarsi es reflexivo, como el español postularse (mi candido, ti candidi, si candida). Después de la universidad (il corso di laurea, la carrera) muchos jóvenes hacen un tirocinio (una pasantía). Para estudiar en otro país se puede ganar una borsa di studio (una beca): ojo, la borsa sola es la cartera o el bolso.',
          examples: [
            {
              target: 'L’azienda vuole assumere tre giovani.',
              base: 'La empresa quiere contratar a tres jóvenes.',
            },
            {
              target: 'Mi candido per un tirocinio a Milano.',
              base: 'Me postulo para una pasantía en Milán.',
            },
          ],
        },
        takeaways: [
          'Hablas de buscar trabajo con azienda, posto di lavoro, assumere y candidarsi.',
          'Hablas de estudios con corso di laurea, tirocinio y borsa di studio.',
        ],
        exercises: [
          ex.translationChoice(
            'azienda',
            'empresa',
            ['agenda', 'oficina', 'tienda'],
            ['it-azienda'],
            { id: 'it.ex.tq2w8cs3tuezi9' },
          ),
          ex.matchPairs(
            [
              ['assumere', 'contratar'],
              ['candidarsi', 'postularse'],
              ['tirocinio', 'pasantía'],
              ['borsa di studio', 'beca'],
            ],
            ['it-assumere', 'it-candidarsi', 'it-tirocinio', 'it-borsa-di-studio'],
            { id: 'it.ex.c35w96tiwjep6k' },
          ),
          ex.fillBlank(
            'Ho trovato un nuovo ___ di lavoro a Torino.',
            'Encontré un nuevo puesto de trabajo en Turín.',
            'posto',
            ['porto', 'pasto'],
            ['it-posto-di-lavoro'],
            {
              id: 'it.ex.s45kic9xec0954',
              skill: 'vocabulary',
              explanation: 'Un puesto de trabajo es un posto di lavoro.',
            },
          ),
          ex.fillBlank(
            'Domani mi ___ per un tirocinio.',
            'Mañana me postulo para una pasantía.',
            'candido',
            ['candidi', 'candidarsi'],
            ['it-candidarsi', 'it-tirocinio'],
            {
              id: 'it.ex.v4luwmoym3kywo',
              explanation: 'Candidarsi es reflexivo: io mi candido, tu ti candidi, lui si candida.',
            },
          ),
          ex.fillBlank(
            'Ho finito il corso di ___ in economia.',
            'Terminé la carrera de Economía.',
            'laurea',
            ['lauro', 'lavoro', 'lettera'],
            ['it-corso-di-laurea'],
            {
              id: 'it.ex.7fefk6xt5x1927',
              skill: 'vocabulary',
              explanation:
                'La carrera universitaria es il corso di laurea; la laurea es el título.',
            },
          ),
          ex.listenChoice(
            'L’azienda vuole assumere tre giovani.',
            [
              'L’azienda vuole assumere due giovani.',
              'L’azienda deve assumere tre giovani.',
              'L’azienda non vuole assumere tre giovani.',
            ],
            ['it-azienda', 'it-assumere'],
            { id: 'it.ex.8y92p6c7xz9c6g' },
          ),
          question(
            'it.ex.ezuhevrhb76rja',
            ANNUNCIO,
            '¿Qué ofrece la empresa a los estudiantes de Economía?',
            'Una pasantía de seis meses',
            ['Una beca para el Erasmus', 'Un contrato de dos años', 'Un ascenso enseguida'],
            [
              'it-tirocinio',
              'it-corso-di-laurea',
              'it-scadenza',
              'it-azienda',
              'it-candidarsi',
              'it-promozione',
              'it-e-importante-che',
              'it-bisogna-che',
            ],
            'El aviso dice: «Per i giovani del corso di laurea in economia c’è anche un tirocinio di sei mesi».',
          ),
          question(
            'it.ex.m7mxnzzagtejij',
            BORSA,
            '¿Por qué Chiara no se postula a la beca?',
            'Porque este año hace una pasantía en una empresa de Bologna',
            [
              'Porque no habla español',
              'Porque la fecha límite ya pasó',
              'Porque su madre no quiere',
            ],
            ['it-candidarsi', 'it-tirocinio', 'it-borsa-di-studio', 'it-corso-di-laurea'],
            'Davide le pregunta «Ti candidi?» y Chiara responde: «No, quest’anno faccio un tirocinio in un’azienda di Bologna».',
          ),
          ex.translateWrite(
            'La empresa quiere contratar a una asistente.',
            'L’azienda vuole assumere un’assistente.',
            ['it-azienda', 'it-assumere'],
            {
              id: 'it.ex.9qr9cwwvwta4fx',
              acceptedAnswers: [
                "L'azienda vuole assumere un'assistente.",
                'L’azienda vuole assumere una assistente.',
                "L'azienda vuole assumere una assistente.",
              ],
            },
          ),
          ex.shortAnswer(
            'Hai mai fatto un tirocinio?',
            'Responde que sí, que hiciste una pasantía de seis meses.',
            'Sì, ho fatto un tirocinio di sei mesi.',
            [
              'Sì, ho fatto un tirocinio di sei mesi',
              'Sì, un tirocinio di sei mesi.',
              'Sì, di sei mesi.',
              'Sì, ho fatto un tirocinio.',
            ],
            ['it-tirocinio'],
            { id: 'it.ex.dqcz37sz9c5jpk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Voglio che…, spero che…',
        objective: 'Decir qué quieres o esperas que haga otra persona con el congiuntivo presente.',
        intro: {
          explanation:
            'Cuando quieres o esperas algo de OTRA persona, el italiano usa che + congiuntivo, como el español usa que + subjuntivo: voglio che tu venga (quiero que vengas), spero che Marco trovi lavoro (espero que Marco encuentre trabajo). Los verbos en -are toman -i: parlare → che lui parli, trovare → che lei trovi. Los verbos en -ere / -ire toman -a: scrivere → che scriva, partire → che parta, finire → che finisca. En plural se agrega -no: che parlino, che scrivano. Ojo: las tres personas del singular son iguales (che io parli, che tu parli, che lei parli). Si el sujeto es el mismo, no hay che: spero di trovare lavoro (espero encontrar trabajo).',
          examples: [
            {
              target: 'Voglio che Marco parli con il capo.',
              base: 'Quiero que Marco hable con el jefe.',
            },
            {
              target: 'Spero che tu trovi un buon lavoro.',
              base: 'Espero que encuentres un buen trabajo.',
            },
          ],
        },
        takeaways: [
          'Usas voglio che y spero che + congiuntivo cuando hablas de otra persona.',
          'Formas el congiuntivo regular: -are → parli; -ere / -ire → scriva, parta, finisca.',
        ],
        exercises: [
          ex.translationChoice(
            'voglio che',
            'quiero que',
            ['quería que', 'quiero ver', 'espero que'],
            ['it-voglio-che'],
            { id: 'it.ex.84bh332e2to1vv' },
          ),
          ex.translationChoice(
            'spero che',
            'espero que',
            ['espero ver', 'creo que', 'sé que'],
            ['it-spero-che'],
            { id: 'it.ex.0gx0z8sr3hkgl5' },
          ),
          ex.fillBlank(
            'Voglio che Marco ___ con il capo.',
            'Quiero que Marco hable con el jefe.',
            'parli',
            ['parla', 'parlare', 'parlo'],
            ['it-voglio-che'],
            {
              id: 'it.ex.7kg38gmsp40ivz',
              explanation:
                'Después de voglio che va el congiuntivo. Parlare es de -are, así que toma -i: che lui parli. Parla es el presente normal.',
            },
          ),
          ex.fillBlank(
            'Spero che Chiara ___ la lettera oggi.',
            'Espero que Chiara escriba la carta hoy.',
            'scriva',
            ['scrive', 'scrivi', 'scrivo'],
            ['it-spero-che'],
            {
              id: 'it.ex.7j2qdqi3kwfq0n',
              explanation:
                'Scrivere es de -ere: el congiuntivo toma -a (che lei scriva). Scrive es el presente normal.',
            },
          ),
          ex.fillBlank(
            'Spero ___ trovare un lavoro a Milano.',
            'Espero encontrar un trabajo en Milán.',
            'di',
            ['che', 'a', 'per'],
            ['it-spero-che'],
            {
              id: 'it.ex.qxicwipwlkrggp',
              explanation:
                'Si el sujeto es el mismo (yo espero, yo encuentro), no hay che: spero di + infinitivo.',
            },
          ),
          ex.listenChoice(
            'Voglio che tu parli con il capo.',
            [
              'Voglio parlare con il capo.',
              'Spero che tu parli con il capo.',
              'Voglio che tu parli con lei.',
            ],
            ['it-voglio-che'],
            { id: 'it.ex.4vohy374oh98ou' },
          ),
          question(
            'it.ex.yaqu9o6netu57c',
            BORSA,
            '¿Qué quiere la madre de Chiara?',
            'Que Chiara termine primero la carrera',
            [
              'Que Chiara se vaya de Erasmus',
              'Que Chiara deje la pasantía',
              'Que Chiara viva en Valencia',
            ],
            ['it-voglio-che', 'it-corso-di-laurea'],
            'Chiara dice: «mia madre vuole che io finisca prima il corso di laurea». Finisca es el congiuntivo de finire.',
          ),
          question(
            'it.ex.lswfx9o1o4slu1',
            BORSA,
            '¿Adónde le gustaría ir a Davide?',
            'A Valencia, con una beca Erasmus',
            ['A Bologna, a hacer una pasantía', 'A Londres, a trabajar', 'A Milán, a estudiar'],
            ['it-borsa-di-studio', 'it-spero-che', 'it-bisogna-che'],
            'Chiara habla de las «borse di studio per l’Erasmus» y Davide responde: «Mi piacerebbe andare a Valencia».',
          ),
          ex.translateWrite(
            'Quiero que Marco hable con el jefe.',
            'Voglio che Marco parli con il capo.',
            ['it-voglio-che'],
            {
              id: 'it.ex.lwx7z5t1yk5h71',
              acceptedAnswers: [
                'Voglio che Marco parli col capo.',
                'Io voglio che Marco parli con il capo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa speri per il tuo amico?',
            'Responde con «Spero che…» + congiuntivo (por ejemplo, que encuentre trabajo).',
            'Spero che trovi un buon lavoro.',
            [
              'Spero che trovi un lavoro.',
              'Spero che trovi lavoro.',
              'Spero che lui trovi un buon lavoro.',
              'Spero che lui trovi lavoro.',
              'Spero che sia felice.',
              'Spero che stia bene.',
              'Spero che vinca la borsa di studio.',
            ],
            ['it-spero-che'],
            { id: 'it.ex.25f0u9ugk3rcu0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'È importante che, bisogna che',
        objective:
          'Decir qué es importante o necesario con los congiuntivi irregulares más usados.',
        intro: {
          explanation:
            'È importante che (es importante que) y bisogna che (hace falta que) también llevan congiuntivo. Los irregulares más frecuentes: essere → sia, avere → abbia, fare → faccia, andare → vada, potere → possa, venire → venga, dire → dica. Con noi el congiuntivo es como el presente: bisogna che finiamo, che andiamo. Muchas veces se dice también bisogna + infinitivo, sin persona: bisogna finire oggi (hay que terminar hoy). La scadenza es la fecha límite: la scadenza è venerdì.',
          examples: [
            {
              target: 'È importante che il candidato abbia esperienza.',
              base: 'Es importante que el candidato tenga experiencia.',
            },
            {
              target: 'Bisogna che finiamo tutto entro venerdì.',
              base: 'Hace falta que terminemos todo para el viernes.',
            },
          ],
        },
        takeaways: [
          'Usas è importante che y bisogna che + congiuntivo para hablar de necesidades.',
          'Reconoces los congiuntivi irregulares sia, abbia, faccia, vada, possa y venga.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['voglio che', 'quiero que'],
              ['spero che', 'espero que'],
              ['è importante che', 'es importante que'],
              ['bisogna che', 'hace falta que'],
            ],
            ['it-voglio-che', 'it-spero-che', 'it-e-importante-che', 'it-bisogna-che'],
            { id: 'it.ex.wlrar23xq8oml8' },
          ),
          ex.translationChoice(
            'scadenza',
            'fecha límite',
            ['horario', 'reunión', 'sueldo'],
            ['it-scadenza'],
            { id: 'it.ex.v7itchglumbejd' },
          ),
          ex.fillBlank(
            'È importante che il candidato ___ esperienza.',
            'Es importante que el candidato tenga experiencia.',
            'abbia',
            ['ha', 'avere', 'aveva'],
            ['it-e-importante-che'],
            {
              id: 'it.ex.34tuymiwr1oogr',
              explanation:
                'Avere es irregular en el congiuntivo: che lui abbia. Ha es el presente normal y no puede ir después de è importante che.',
            },
          ),
          ex.fillBlank(
            'Bisogna che tu ___ dal medico.',
            'Hace falta que vayas al médico.',
            'vada',
            ['vai', 'andare', 'va'],
            ['it-bisogna-che'],
            {
              id: 'it.ex.fxo59hjm7uqinw',
              explanation:
                'Andare es irregular: che tu vada. Vai es el presente; con bisogna che hace falta el congiuntivo.',
            },
          ),
          ex.fillBlank(
            'È importante che la riunione ___ oggi.',
            'Es importante que la reunión sea hoy.',
            'sia',
            ['è', 'era', 'sarà'],
            ['it-e-importante-che', 'it-riunione'],
            {
              id: 'it.ex.yrusm1jrzw5dxk',
              explanation:
                'El congiuntivo de essere es sia (como el español «sea»). È es el presente.',
            },
          ),
          ex.listenChoice(
            'Bisogna che finiamo tutto entro venerdì.',
            [
              'Bisogna finire tutto entro venerdì.',
              'Bisogna che finiamo tutto entro giovedì.',
              'È importante che finiamo tutto venerdì.',
            ],
            ['it-bisogna-che'],
            { id: 'it.ex.v0o8woo5z8m2ap' },
          ),
          question(
            'it.ex.qhcwon03nlwle7',
            ANNUNCIO,
            '¿Qué es importante para la empresa de moda?',
            'Que el candidato hable bien inglés y español',
            [
              'Que el candidato viva en Milán',
              'Que el candidato tenga una carrera en moda',
              'Que el candidato pueda trabajar los sábados',
            ],
            ['it-e-importante-che', 'it-azienda'],
            'El aviso dice: «È importante che il candidato parli bene l’inglese e lo spagnolo».',
          ),
          question(
            'it.ex.jfy106q9kw9q9b',
            ANNUNCIO,
            '¿Qué pasa si mandas el currículum después del 15 de marzo?',
            'No lo leen: es la fecha límite',
            [
              'Te llaman igual para una entrevista',
              'Te ofrecen una pasantía',
              'Tienes que mandarlo dos veces',
            ],
            ['it-scadenza', 'it-candidarsi'],
            'El aviso dice: «mandare il curriculum entro il 15 marzo: dopo la scadenza non leggiamo più niente!».',
          ),
          ex.translateWrite(
            'Es importante que tengas experiencia.',
            'È importante che tu abbia esperienza.',
            ['it-e-importante-che'],
            {
              id: 'it.ex.dpd5q1eygvwesq',
              acceptedAnswers: [
                'È importante che tu abbia un po’ di esperienza.',
                'E importante che tu abbia esperienza.',
              ],
            },
          ),
          ex.shortAnswer(
            'Quando è la scadenza?',
            'Di que la fecha límite es el viernes (la scadenza…).',
            'La scadenza è venerdì.',
            ['È venerdì.', 'Venerdì.', 'La scadenza è venerdì!', 'È venerdì!'],
            ['it-scadenza'],
            { id: 'it.ex.2nrq2t7g1rnyiq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Il colloquio',
        objective:
          'Presentarte en una entrevista con Lei y hablar de reuniones, ascensos y renuncias.',
        intro: {
          explanation:
            'En una entrevista se usa Lei, que va con el verbo en tercera persona, como usted: Perché vuole lavorare con noi? (¿Por qué quiere trabajar con nosotros?). En el trabajo hay riunioni (reuniones), y si trabajas bien puedes tener una promozione (un ascenso; en una tienda, la promozione es una oferta). Si te quieres ir, ti dimetti: dimettersi (renunciar) es reflexivo y en pasado va con essere (mi sono dimesso, mi sono dimessa). No lo confundas con licenziare: cuando la empresa te echa, ti licenzia.',
          examples: [
            {
              target: 'Perché vuole lavorare nella nostra azienda?',
              base: '¿Por qué quiere trabajar en nuestra empresa?',
            },
            {
              target: 'Marco ha avuto una promozione.',
              base: 'Marco tuvo un ascenso.',
            },
          ],
        },
        takeaways: [
          'Respondes en una entrevista con Lei.',
          'Hablas de riunione, promozione y dimettersi en el trabajo.',
        ],
        exercises: [
          ex.translationChoice(
            'promozione',
            'ascenso',
            ['reunión', 'sueldo', 'contrato'],
            ['it-promozione'],
            { id: 'it.ex.dyykia5n6bxw8c' },
          ),
          ex.translationChoice(
            'dimettersi',
            'renunciar',
            ['despedir', 'contratar', 'descansar'],
            ['it-dimettersi'],
            { id: 'it.ex.6ei2m13gn2f8jh' },
          ),
          ex.fillBlank(
            'La ___ è alle dieci nella sala grande.',
            'La reunión es a las diez en la sala grande.',
            'riunione',
            ['ragione', 'promozione'],
            ['it-riunione'],
            {
              id: 'it.ex.ptcbvlnbtb3ia4',
              skill: 'vocabulary',
              explanation: 'Una reunión de trabajo es una riunione.',
            },
          ),
          ex.fillBlank(
            'Paolo si è ___ perché lo stipendio era basso.',
            'Paolo renunció porque el sueldo era bajo.',
            'dimesso',
            ['dimessa', 'dimettersi'],
            ['it-dimettersi'],
            {
              id: 'it.ex.l3putknrkyabxj',
              explanation:
                'Dimettersi es reflexivo: en pasado va con essere y el participio irregular dimesso concuerda con Paolo (masculino).',
            },
          ),
          ex.listenChoice(
            'Marco ha avuto una promozione.',
            [
              'Marco ha avuto una riunione.',
              'Marco vuole una promozione.',
              'Marco non ha avuto una promozione.',
            ],
            ['it-promozione'],
            { id: 'it.ex.1v3ke58o712llp' },
          ),
          question(
            'it.ex.5esausxzyla40p',
            COLLOQUIO,
            '¿Por qué quiere Luca trabajar en esa empresa?',
            'Porque es una empresa joven y le gustaría crecer con ellos',
            [
              'Porque paga un buen sueldo',
              'Porque está cerca de su casa',
              'Porque busca un trabajo en Londres',
            ],
            ['it-azienda'],
            'Luca dice: «Perché è un’azienda giovane e mi piacerebbe crescere con voi».',
          ),
          question(
            'it.ex.d3bsguz76a4at5',
            COLLOQUIO,
            '¿Por qué es importante el inglés en ese trabajo?',
            'Porque las reuniones son a menudo en inglés',
            [
              'Porque los clientes son de Londres',
              'Porque la directora no habla italiano',
              'Porque Luca va a vivir en Londres',
            ],
            ['it-riunione', 'it-e-importante-che'],
            'La directora dice: «Qui le riunioni sono spesso in inglese: è importante che Lei lo parli bene».',
          ),
          question(
            'it.ex.s0h3g4b5mbexhw',
            EMAIL,
            '¿Qué buena noticia da Giulia al final del correo?',
            'Que Marco tuvo un ascenso y va a ser el nuevo jefe de ventas',
            [
              'Que la empresa va a contratar a tres personas',
              'Que la reunión se cancela',
              'Que Marco renunció',
            ],
            ['it-promozione', 'it-gentile', 'it-cordiali-saluti'],
            'Giulia escribe: «Marco ha avuto una promozione e dal mese prossimo è il nuovo capo dell’ufficio vendite!».',
          ),
          ex.translateWrite(
            'Mi hermana renunció ayer.',
            'Mia sorella si è dimessa ieri.',
            ['it-dimettersi'],
            {
              id: 'it.ex.y24jnnfn8o7t37',
              acceptedAnswers: ['Ieri mia sorella si è dimessa.', 'Mia sorella ieri si è dimessa.'],
            },
          ),
          ex.shortAnswer(
            'A che ora è la riunione?',
            'Di que la reunión es a las diez.',
            'La riunione è alle dieci.',
            ['È alle dieci.', 'Alle dieci.', 'La riunione è alle 10.', 'Alle 10.'],
            ['it-riunione'],
            { id: 'it.ex.ydwj3f20n06e0m' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Gentile…, cordiali saluti',
        objective: 'Escribir un correo formal para postularte, con el congiuntivo y Lei.',
        intro: {
          explanation:
            'Un correo formal en italiano se abre con Gentile + título o nombre: Gentile signora, Gentile dottor Ricci, Gentili colleghi (en plural). Gentile aquí es «estimado / estimada», no sólo «amable». Después se dice el motivo: Le scrivo per candidarmi… (le escribo para postularme…), con Le en mayúscula, que es el Lei de la cortesía. Al final: Cordiali saluti (saludos cordiales), coma y tu nombre. Para terminar con amabilidad se puede usar el congiuntivo: Spero che il mio curriculum sia interessante.',
          examples: [
            {
              target: 'Gentile signora, Le scrivo per candidarmi al posto di assistente.',
              base: 'Estimada señora: le escribo para postularme al puesto de asistente.',
            },
            {
              target: 'Grazie per il Suo tempo. Cordiali saluti, Elena.',
              base: 'Gracias por su tiempo. Saludos cordiales, Elena.',
            },
          ],
        },
        takeaways: [
          'Abres un correo formal con Gentile… y lo cierras con Cordiali saluti.',
          'Dices el motivo con Le scrivo per… y usas Lei todo el tiempo.',
        ],
        exercises: [
          ex.translationChoice(
            'cordiali saluti',
            'saludos cordiales',
            ['muchas gracias', 'hasta pronto', 'buenas tardes'],
            ['it-cordiali-saluti'],
            { id: 'it.ex.upmu35jjr0e2ce' },
          ),
          ex.matchPairs(
            [
              ['gentile', 'estimado (en cartas)'],
              ['cordiali saluti', 'saludos cordiales'],
              ['scadenza', 'fecha límite'],
              ['promozione', 'ascenso'],
            ],
            ['it-gentile', 'it-cordiali-saluti', 'it-scadenza', 'it-promozione'],
            { id: 'it.ex.193zi8zpijsn98' },
          ),
          ex.fillBlank(
            '___ signora, Le scrivo per candidarmi.',
            'Estimada señora: le escribo para postularme.',
            'Gentile',
            ['Cara', 'Ciao', 'Cordiali'],
            ['it-gentile', 'it-candidarsi'],
            {
              id: 'it.ex.nozc8j2juico5b',
              explanation:
                'En un correo formal se abre con Gentile. Cara es para amigos y familiares; ciao es informal.',
            },
          ),
          ex.fillBlank(
            'Gentile signora, ___ scrivo per il tirocinio.',
            'Estimada señora: le escribo por la pasantía.',
            'Le',
            ['Ti', 'Lo', 'Mi'],
            ['it-gentile'],
            {
              id: 'it.ex.h0fjgotz6lon89',
              explanation:
                'Con Lei (usted), el pronombre de «a usted» es Le, que en las cartas se escribe con mayúscula. Ti es de tú.',
            },
          ),
          ex.fillBlank(
            'Spero che il mio curriculum ___ interessante.',
            'Espero que mi currículum sea interesante.',
            'sia',
            ['è', 'era', 'sarà'],
            ['it-spero-che'],
            {
              id: 'it.ex.hhly247qgbrmhe',
              explanation: 'Después de spero che, essere va en congiuntivo: sia.',
            },
          ),
          ex.listenChoice(
            'Grazie per il Suo tempo. Cordiali saluti.',
            [
              'Grazie per il tuo tempo. Cordiali saluti.',
              'Grazie per la Sua lettera. Cordiali saluti.',
              'Grazie mille. A presto.',
            ],
            ['it-cordiali-saluti'],
            { id: 'it.ex.wja1ka9nzysu8u' },
          ),
          question(
            'it.ex.gb8rkjluc1x8ou',
            EMAIL,
            '¿Qué quiere Giulia para la reunión de mañana?',
            'Que todos lleven ideas para el nuevo proyecto',
            [
              'Que todos lleguen a las nueve',
              'Que nadie hable de Marco',
              'Que todos terminen el trabajo hoy',
            ],
            ['it-voglio-che', 'it-riunione'],
            'Giulia escribe: «Voglio che tutti portino le idee per il nuovo progetto». Portino es el congiuntivo de portare.',
          ),
          question(
            'it.ex.nqz6a1g27dazwv',
            EMAIL,
            '¿Para cuándo tienen que terminar el trabajo del cliente de Bologna?',
            'Para el jueves, porque la fecha límite es el viernes',
            ['Para el viernes a la noche', 'Para mañana a las diez', 'Para el mes que viene'],
            ['it-scadenza', 'it-bisogna-che', 'it-gentile', 'it-cordiali-saluti'],
            'Giulia escribe: «La scadenza … è venerdì, quindi bisogna che finiamo tutto entro giovedì».',
          ),
          ex.translateWrite(
            'Estimada señora: le escribo para postularme al puesto.',
            'Gentile signora, Le scrivo per candidarmi al posto.',
            ['it-gentile', 'it-candidarsi'],
            {
              id: 'it.ex.37ts53bw10s00r',
              acceptedAnswers: [
                'Gentile signora, le scrivo per candidarmi al posto.',
                'Gentile signora, Le scrivo per candidarmi per il posto.',
                'Gentile signora, le scrivo per candidarmi per il posto.',
                'Gentile signora, Le scrivo per candidarmi al posto di lavoro.',
              ],
            },
          ),
          ex.shortAnswer(
            'Come finisci una mail formale?',
            'Responde con la fórmula de cierre formal y tu nombre (por ejemplo, Elena).',
            'Cordiali saluti, Elena.',
            ['Cordiali saluti, Elena', 'Cordiali saluti.', 'Cordiali saluti', 'Cordiali saluti!'],
            ['it-cordiali-saluti'],
            { id: 'it.ex.zemb1eob6sewtf' },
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
export const IT_B1_U05_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.candidatura',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u05-l05',
    title: 'Un correo formal para postularte',
    instructions:
      'Escribe un correo formal para postularte a un puesto o a una pasantía (datos reales o inventados, sin datos de contacto). Abre con Gentile…, di el motivo con Le scrivo per…, cuenta qué estudiaste y qué experiencia tienes, usa spero che o è importante che + congiuntivo y cierra con Cordiali saluti. Usa Lei todo el tiempo.',
    prompts: ['Per quale posto si candida?', 'Che esperienza ha?', 'Cosa spera?'],
    requirements: [
      {
        id: 'greeting',
        label: 'Abres con Gentile… (Gentile signora, Gentile dottore…)',
        kind: 'pattern',
        patterns: [['gentile|gentili']],
      },
      {
        id: 'purpose',
        label: 'Dices el motivo (Le scrivo per…)',
        kind: 'pattern',
        patterns: [['le', 'scrivo', 'per']],
      },
      {
        id: 'subjunctive',
        label: 'Usas un deseo o una necesidad + che (spero che, è importante che, voglio che…)',
        kind: 'pattern',
        patterns: [
          ['spero', 'che'],
          ['importante', 'che'],
          ['voglio', 'che'],
          ['bisogna', 'che'],
        ],
      },
      {
        id: 'closing',
        label: 'Cierras con Cordiali saluti',
        kind: 'pattern',
        patterns: [['cordiali', 'saluti']],
      },
      ...common(5),
    ],
    model:
      'Gentile signora Ricci, Le scrivo per candidarmi al posto di assistente nella Sua azienda. Ho finito il corso di laurea in economia a Firenze e ho fatto un tirocinio di sei mesi in un albergo. Parlo bene l’inglese e lo spagnolo. Spero che il mio curriculum sia interessante per Lei. Grazie per il Suo tempo. Cordiali saluti, Elena.',
    checklist: [
      'Abro con Gentile… y cierro con Cordiali saluti y mi nombre.',
      'Uso Lei todo el tiempo: Le scrivo, la Sua azienda, per Lei.',
      'Después de spero che o è importante che, el verbo va en congiuntivo (sia, abbia, possa).',
    ],
  },
];
