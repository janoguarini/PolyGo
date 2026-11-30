import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U12 «Problemas y soluciones» (docs/IT_B1.md §3), cierre del B1: conectores de causa,
 * consecuencia y concesión (dato che, perciò, anche se, nonostante), probabilidad (forse,
 * probabilmente; magari en repaso), un aparato averiado o dañado (guasto, danneggiato, la garanzia,
 * riparare, l'assistenza clienti), el reclamo formal (Le scrivo per segnalare…, lamentarsi, la
 * lamentela, risolvere) y ci / ne ampliados (ci penso io, ne ho parlato).
 * Contraste con el español: anche se va siempre con indicativo (anche se piove, esco = aunque llueva,
 * salgo); forse también (forse arriva tardi = quizás llegue tarde); nonostante + sustantivo es «a pesar
 * de» (nonostante il traffico). Falso amigo: guasto no es «gastado» sino «averiado». Ci y ne no tienen
 * equivalente directo: ci penso io = yo me encargo; ne ho parlato = hablé de eso.
 * Cultura: el tren regional con retraso, la asistencia técnica que «manda un técnico», la queja a un
 * hotel de Positano en agosto, el ruido entre vecinos y el administrador del edificio en Torino.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MESSAGGI = reading(
  'it.stim.b1-u12-messaggi',
  'message',
  'Marta le escribe a su colega Enrico desde el tren.',
  [
    'Marta: Il treno per Bologna è in ritardo di quaranta minuti, perciò arrivo tardi alla riunione.',
    'Marta: Dato che non ci sono all’inizio, puoi cominciare tu?',
    'Enrico: Certo, nessun problema.',
    'Enrico: Forse è meglio spostare la riunione alle undici.',
    'Marta: Sì, grazie! Anche se arrivo tardi, porto io i documenti.',
    'Enrico: Perfetto. Probabilmente anche il capo arriva tardi!',
  ],
);

const LAVATRICE = dialogue(
  'it.stim.b1-u12-lavatrice',
  'Giorgia llama al servicio al cliente porque su lavadora nueva está averiada.',
  [
    ['Operatore', 'Assistenza clienti, buongiorno. Come posso aiutarLa?'],
    [
      'Giorgia',
      'Buongiorno. Ho comprato una lavatrice un mese fa, ma è già guasta: non funziona più.',
    ],
    ['Operatore', 'Mi dispiace. La lavatrice è ancora in garanzia?'],
    ['Giorgia', 'Sì, la garanzia è di due anni. Dato che è nuova, vorrei una lavatrice nuova.'],
    ['Operatore', 'Capisco. Prima però deve venire un tecnico: forse si può riparare.'],
    ['Giorgia', 'Va bene, ma quando? Ho due bambini e tanti vestiti da lavare!'],
    ['Operatore', 'Probabilmente giovedì mattina. Le scrivo un messaggio per confermare.'],
  ],
  IT_B1_RATE,
);

const ALBERGO = reading(
  'it.stim.b1-u12-albergo',
  'email',
  'Lorenzo le escribe una queja formal a un hotel de Positano, en la costa amalfitana.',
  [
    'Gentile Direzione,',
    'Le scrivo per segnalare alcuni problemi durante il mio soggiorno a Positano, dal 3 al 6 agosto.',
    'Nonostante il prezzo alto, la camera era sporca e l’aria condizionata era guasta.',
    'Ho chiamato la reception tre volte, ma nessuno ha risolto il problema.',
    'Anche se il personale è stato gentile, la vacanza è stata rovinata.',
    'Perciò chiedo un rimborso parziale.',
    'Cordiali saluti, Lorenzo',
  ],
  { from: 'Lorenzo', to: 'Direzione' },
);

const RUMORE = dialogue(
  'it.stim.b1-u12-rumore',
  'Dos vecinos de un edificio en Torino buscan una solución al ruido.',
  [
    ['Silvia', 'Scusa, Paolo, posso parlarti un momento? Ieri sera c’era musica fino all’una.'],
    ['Paolo', 'Hai ragione, mi dispiace. Era il compleanno di mia figlia.'],
    ['Silvia', 'Capisco, ma anche la settimana scorsa… Io mi alzo alle sei per lavorare.'],
    ['Paolo', 'Non lo sapevo! Perché non me l’hai detto prima?'],
    ['Silvia', 'Ne ho parlato con l’amministratore, ma non volevo lamentarmi con te.'],
    [
      'Paolo',
      'Allora facciamo così: dopo le undici niente musica. Ci penso io a dirlo ai ragazzi.',
    ],
    ['Silvia', 'Grazie, sei molto gentile!'],
  ],
  IT_B1_RATE,
);

const NEGOZIO = reading(
  'it.stim.b1-u12-negozio',
  'email',
  'Una tienda de electrónica de Bari le responde a un cliente que se quejó.',
  [
    'Gentile signor Rossi,',
    'grazie per la Sua segnalazione: ci scusiamo per il problema.',
    'Il portatile che ha comprato è arrivato danneggiato: probabilmente è caduto durante il trasporto.',
    'Dato che il prodotto è ancora in garanzia, Le offriamo due soluzioni:',
    'un portatile nuovo entro cinque giorni oppure il rimborso completo.',
    'Ci faccia sapere che cosa preferisce.',
    'Cordiali saluti, l’assistenza clienti',
  ],
  { from: 'Assistenza clienti', to: 'Rossi' },
);

export const IT_B1_U12: ItUnitDef = {
  names: [
    'Marta',
    'Enrico',
    'Bologna',
    'Giorgia',
    'Operatore',
    'Lorenzo',
    'Positano',
    'Direzione',
    'Silvia',
    'Paolo',
    'Torino',
    'Rossi',
    'Bari',
  ],
  support: [
    'esco',
    'arrivano',
    'quaranta',
    'inizio',
    'spostare',
    'tecnico',
    'lavare',
    'confermare',
    'segnalazione',
    'scusiamo',
    'trasporto',
    'prodotto',
    'soluzione',
    'oppure',
    'completo',
    'chiamare',
    'segnalato',
    'lamenta',
    'risolto',
    'sporca',
    'condizionata',
    'reception',
    'rovinata',
    'chiedo',
    'parziale',
    'lamento',
    'parlarti',
    'lamentarmi',
    'dirlo',
  ],
  unit: {
    position: 12,
    title: 'Problemas y soluciones',
    titleEn: 'Problemi e soluzioni',
    description:
      'Explica un problema con conectores (anche se, perciò, dato che, nonostante), di qué es probable (forse, probabilmente), resuelve una avería con la garantía y el servicio al cliente, escribe un reclamo formal y ofrécete a ayudar con ci penso io.',
    emoji: '🛠️',
    objective: 'Puedes explicar un problema, presentar un reclamo formal y negociar una solución.',
    grammar: {
      title: 'Conectores · probabilidad · ci y ne · el reclamo formal',
      explanation:
        'Conectores para argumentar: dato che (ya que) da la causa y suele ir al principio: dato che è tardi, torno a casa. Perciò (por eso) da la consecuencia, como quindi (A2). Anche se (aunque) va SIEMPRE con indicativo: anche se piove, esco, mientras que en español es frecuente el subjuntivo («aunque llueva»). Nonostante es «a pesar de» delante de un sustantivo: nonostante il traffico, sono arrivato in tempo (con un verbo pide congiuntivo: nonostante sia tardi; aquí sólo lo reconoces). Probabilidad: forse (quizás) y probabilmente también van con indicativo (forse arriva domani = quizás llegue mañana); magari (A2) es más coloquial. Ci y ne reemplazan un complemento: ci = a eso / en eso (ci penso io = yo me encargo, literalmente «lo pienso yo»), ne = de eso (ne ho parlato con il capo = hablé de eso con el jefe). Para un reclamo formal se usa Lei: Gentile…, Le scrivo per segnalare un problema…, chiedo il rimborso / una soluzione, Cordiali saluti. Ojo con el falso amigo guasto: no es «gastado», sino «averiado»; danneggiato es «dañado» por un golpe.',
      examples: [
        {
          target: 'Anche se piove, esco.',
          base: 'Aunque llueva, salgo.',
        },
        {
          target: 'Dato che è ancora in garanzia, vorrei il rimborso.',
          base: 'Ya que todavía está en garantía, quisiera el reembolso.',
        },
        {
          target: 'Le scrivo per segnalare un problema.',
          base: 'Le escribo para informarle de un problema.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U12), cierre del B1, sin revisión nativa. Revisar: (1) «Segnalare» traducido como «avisar (de un problema)» / «informar»: ¿hay una equivalencia mejor? (2) «Guasto» como adjetivo (è guasta) y como sustantivo (un guasto): se enseña el adjetivo con la traducción «averiado». (3) «Lamentela» frente a «reclamo» (más formal y frecuente en un correo): se eligió lamentela para no chocar con el español «reclamo»; confirmar el registro. (4) «Ci penso io a dirlo ai ragazzi»: ¿natural? (5) El correo al hotel (Gentile Direzione, rimborso parziale, la vacanza è stata rovinata) y la respuesta de la tienda (Ci faccia sapere che cosa preferisce). (6) «Nonostante» sólo con sustantivo; con verbo (nonostante sia) se nombra en la gramática. (7) «Anche se» siempre con indicativo en el registro neutro: confirmar. (8) «Non volevo lamentarmi con te» en una conversación entre vecinos que se tutean.',
    },
    words: [
      w(
        'it-anche-se',
        'anche se',
        'aunque',
        'Anche se piove, esco.',
        'Aunque llueva, salgo.',
        ['connectors'],
        { acceptedTranslations: ['incluso si'] },
      ),
      w(
        'it-percio',
        'perciò',
        'por eso',
        'Il treno è in ritardo, perciò arrivo tardi.',
        'El tren está retrasado, por eso llego tarde.',
        ['connectors'],
        { acceptedTexts: ['percio'], acceptedTranslations: ['por lo tanto', 'así que'] },
      ),
      w(
        'it-dato-che',
        'dato che',
        'ya que',
        'Dato che è tardi, torno a casa.',
        'Ya que es tarde, vuelvo a casa.',
        ['connectors'],
        { acceptedTranslations: ['como', 'puesto que', 'dado que'] },
      ),
      w(
        'it-nonostante',
        'nonostante',
        'a pesar de',
        'Nonostante il traffico, sono arrivato in tempo.',
        'A pesar del tráfico, llegué a tiempo.',
        ['connectors'],
      ),
      w(
        'it-forse',
        'forse',
        'quizás',
        'Non è qui: forse è ancora in riunione.',
        'No está aquí: quizás todavía está en una reunión.',
        ['probability'],
        { acceptedTranslations: ['tal vez', 'quizá'], emoji: '🤔' },
      ),
      w(
        'it-probabilmente',
        'probabilmente',
        'probablemente',
        'Probabilmente arrivano domani.',
        'Probablemente llegan mañana.',
        ['probability'],
      ),
      w(
        'it-lamentela',
        'lamentela',
        'queja',
        'Ho scritto una lamentela all’albergo.',
        'Le escribí una queja al hotel.',
        ['complaints'],
        { acceptedTranslations: ['la queja', 'reclamo'] },
      ),
      w(
        'it-lamentarsi',
        'lamentarsi',
        'quejarse',
        'Mio padre si lamenta sempre.',
        'Mi papá siempre se queja.',
        ['complaints'],
      ),
      w(
        'it-segnalare',
        'segnalare',
        'avisar (de un problema)',
        'Le scrivo per segnalare un problema.',
        'Le escribo para informarle de un problema.',
        ['complaints'],
        { acceptedTranslations: ['avisar', 'informar', 'reportar'] },
      ),
      w(
        'it-guasto',
        'guasto',
        'averiado',
        'La lavatrice è guasta.',
        'La lavadora está averiada.',
        ['problems'],
        { acceptedTexts: ['guasta'], acceptedTranslations: ['descompuesto', 'avería'] },
      ),
      w(
        'it-danneggiato',
        'danneggiato',
        'dañado',
        'Il portatile è arrivato danneggiato.',
        'La computadora portátil llegó dañada.',
        ['problems'],
        { acceptedTexts: ['danneggiata'] },
      ),
      w(
        'it-garanzia',
        'garanzia',
        'garantía',
        'Il portatile è ancora in garanzia.',
        'La computadora portátil todavía está en garantía.',
        ['problems', 'shopping'],
        { acceptedTranslations: ['la garantía'], emoji: '📄' },
      ),
      w(
        'it-riparare',
        'riparare',
        'arreglar',
        'Viene un tecnico a riparare la lavatrice.',
        'Viene un técnico a arreglar la lavadora.',
        ['problems'],
        { acceptedTranslations: ['reparar'], emoji: '🔧' },
      ),
      w(
        'it-risolvere',
        'risolvere',
        'resolver',
        'Dobbiamo risolvere il problema.',
        'Tenemos que resolver el problema.',
        ['problems'],
        { acceptedTranslations: ['solucionar'] },
      ),
      w(
        'it-assistenza-clienti',
        'assistenza clienti',
        'servicio al cliente',
        "Devo chiamare l'assistenza clienti.",
        'Tengo que llamar al servicio al cliente.',
        ['problems', 'shopping'],
        { acceptedTranslations: ['atención al cliente'], emoji: '☎️' },
      ),
      w(
        'it-ci-penso-io',
        'ci penso io',
        'yo me encargo',
        'Va bene, ci penso io.',
        'Está bien, yo me encargo.',
        ['ci-ne'],
        { acceptedTranslations: ['de eso me ocupo yo', 'me ocupo yo'] },
      ),
      w(
        'it-ne-ho-parlato',
        'ne ho parlato',
        'hablé de eso',
        'Ne ho parlato con il capo.',
        'Hablé de eso con el jefe.',
        ['ci-ne'],
        { acceptedTranslations: ['lo hablé'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Anche se piove',
        objective: 'Unir ideas con anche se, perciò y dato che.',
        intro: {
          explanation:
            'Tres conectores para explicar un problema. Dato che (ya que) da la causa y suele ir al principio: dato che è tardi, torno a casa. Perciò (por eso) da la consecuencia, como quindi: il treno è in ritardo, perciò arrivo tardi. Anche se (aunque) presenta un obstáculo que no cambia nada, y va siempre con indicativo: anche se piove, esco. En español es frecuente el subjuntivo («aunque llueva»), pero en italiano no: nunca digas *anche se piova. Ojo: perché es «porque» (causa) y perciò, «por eso» (consecuencia).',
          examples: [
            { target: 'Anche se piove, esco.', base: 'Aunque llueva, salgo.' },
            { target: 'Dato che è tardi, torno a casa.', base: 'Ya que es tarde, vuelvo a casa.' },
          ],
        },
        takeaways: [
          'Das la causa con dato che y la consecuencia con perciò.',
          'Usas anche se siempre con indicativo (anche se piove).',
        ],
        exercises: [
          ex.translationChoice(
            'anche se',
            'aunque',
            ['también si', 'además', 'aun así'],
            ['it-anche-se'],
            { id: 'it.ex.lr1baq0lfn3csn' },
          ),
          ex.translationChoice(
            'perciò',
            'por eso',
            ['por qué', 'para eso', 'sin embargo'],
            ['it-percio'],
            { id: 'it.ex.17lgnl1ptb9mqe' },
          ),
          ex.matchPairs(
            [
              ['anche se', 'aunque'],
              ['perciò', 'por eso'],
              ['dato che', 'ya que'],
              ['invece', 'en cambio'],
            ],
            ['it-anche-se', 'it-percio', 'it-dato-che'],
            { id: 'it.ex.xic98g2sqmydol' },
          ),
          ex.fillBlank(
            '___ piove, vado a correre.',
            'Aunque llueva, voy a correr.',
            'Anche se',
            ['Perciò', 'Quindi', 'Però'],
            ['it-anche-se'],
            {
              id: 'it.ex.ib6ezkemg1zku6',
              explanation:
                'Anche se presenta un obstáculo: llueve, pero igual voy a correr. Va con indicativo (piove), aunque en español digas «aunque llueva».',
            },
          ),
          ex.fillBlank(
            'Il treno è in ritardo, ___ arrivo tardi.',
            'El tren está retrasado, por eso llego tarde.',
            'perciò',
            ['anche se', 'dato che', 'perché'],
            ['it-percio'],
            {
              id: 'it.ex.6twq9fxsy040tk',
              explanation:
                'Llegar tarde es la consecuencia del retraso: perciò (por eso). Perché y dato che dan la causa, no la consecuencia.',
            },
          ),
          ex.fillBlank(
            '___ è tardi, torno a casa.',
            'Ya que es tarde, vuelvo a casa.',
            'Dato che',
            ['Anche se', 'Perciò', 'Quindi'],
            ['it-dato-che'],
            {
              id: 'it.ex.s88g0owrvnr7ju',
              explanation:
                'Dato che (ya que) da la causa al principio de la frase: es tarde, y por eso vuelvo a casa.',
            },
          ),
          ex.listenChoice(
            'Anche se sono stanco, esco con gli amici.',
            [
              'Anche se sono stanca, esco con le amiche.',
              'Dato che sono stanco, sto a casa.',
              'Sono stanco, perciò sto a casa.',
            ],
            ['it-anche-se'],
            { id: 'it.ex.dzedfhjccxrtse' },
          ),
          ex.orderWords('Esco anche se piove.', 'Salgo aunque llueva.', ['it-anche-se'], {
            id: 'it.ex.4sdypl64hylte2',
          }),
          ex.translateWrite(
            'Aunque está cansada, trabaja hasta tarde.',
            'Anche se è stanca, lavora fino a tardi.',
            ['it-anche-se'],
            {
              id: 'it.ex.x2igdt6611eyne',
              acceptedAnswers: [
                'Anche se è stanca lavora fino a tardi.',
                'Lavora fino a tardi anche se è stanca.',
                'Anche se è stanca, lavora fino a tardi la sera.',
                'Anche se lei è stanca, lavora fino a tardi.',
              ],
            },
          ),
          ex.shortAnswer(
            'Esci anche se piove?',
            'Responde con anche se o con dato che (Sì, esco anche se piove / No, dato che piove…).',
            'Sì, esco anche se piove.',
            [
              'Sì, esco anche se piove',
              'Sì, anche se piove.',
              'No, dato che piove, sto a casa.',
              'No, dato che piove sto a casa.',
              'No, sto a casa.',
              'Esco anche se piove.',
            ],
            ['it-anche-se', 'it-dato-che'],
            { id: 'it.ex.i5as19hv4ccsi9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Forse, probabilmente',
        objective: 'Decir qué es probable y presentar un obstáculo con nonostante.',
        intro: {
          explanation:
            'Para hablar de lo probable: forse (quizás, tal vez) y probabilmente. En italiano van con indicativo: forse arriva domani (quizás llegue mañana). Magari (A2) es más coloquial y también puede ser «ojalá». Nonostante es «a pesar de» y va delante de un sustantivo: nonostante il traffico, sono arrivato in tempo. Compara: anche se + verbo (anche se c’è traffico…), nonostante + sustantivo (nonostante il traffico…).',
          examples: [
            { target: 'Forse è ancora in riunione.', base: 'Quizás todavía está en una reunión.' },
            {
              target: 'Nonostante il traffico, sono arrivato in tempo.',
              base: 'A pesar del tráfico, llegué a tiempo.',
            },
          ],
        },
        takeaways: [
          'Dices qué es probable con forse y probabilmente (con indicativo).',
          'Presentas un obstáculo con nonostante + sustantivo o anche se + verbo.',
        ],
        exercises: [
          ex.translationChoice('forse', 'quizás', ['fuerza', 'siempre', 'pronto'], ['it-forse'], {
            id: 'it.ex.01hspryp8ldma0',
          }),
          ex.translationChoice(
            'nonostante',
            'a pesar de',
            ['gracias a', 'además de', 'en lugar de'],
            ['it-nonostante'],
            { id: 'it.ex.z26b3nyenk57o8' },
          ),
          ex.matchPairs(
            [
              ['forse', 'quizás'],
              ['probabilmente', 'probablemente'],
              ['nonostante', 'a pesar de'],
              ['anche se', 'aunque'],
            ],
            ['it-forse', 'it-probabilmente', 'it-nonostante', 'it-anche-se'],
            { id: 'it.ex.5f60bw7kduv59z' },
          ),
          ex.fillBlank(
            '___ il traffico, sono arrivato in tempo.',
            'A pesar del tráfico, llegué a tiempo.',
            'Nonostante',
            ['Anche se', 'Dato che', 'Perciò'],
            ['it-nonostante'],
            {
              id: 'it.ex.y3bwvrtfgteool',
              explanation:
                'Delante de un sustantivo (il traffico) va nonostante. Anche se necesita un verbo: anche se c’è traffico.',
            },
          ),
          ex.fillBlank(
            'Non è qui: ___ è ancora in riunione.',
            'No está aquí: quizás todavía está en una reunión.',
            'forse',
            ['perciò', 'anche se', 'nonostante'],
            ['it-forse'],
            {
              id: 'it.ex.5ar7dog156b1on',
              skill: 'vocabulary',
              explanation:
                'No sabemos dónde está: es una suposición, así que forse (quizás). Fíjate en que sigue el indicativo: è.',
            },
          ),
          ex.listenChoice(
            'Probabilmente arrivano domani.',
            [
              'Probabilmente arrivano oggi.',
              'Forse arrivano domani.',
              'Probabilmente arriva domani.',
            ],
            ['it-probabilmente'],
            { id: 'it.ex.cliv38b5zx6qbs' },
          ),
          question(
            'it.ex.90740xllrnzrje',
            MESSAGGI,
            '¿Por qué Marta llega tarde a la reunión?',
            'Porque su tren a Bologna tiene cuarenta minutos de retraso',
            ['Porque perdió el tren', 'Porque está enferma', 'Porque olvidó los documentos'],
            ['it-percio', 'it-dato-che'],
            'Marta escribe: «Il treno per Bologna è in ritardo di quaranta minuti, perciò arrivo tardi alla riunione».',
          ),
          question(
            'it.ex.5vxjfbg23q13lf',
            MESSAGGI,
            '¿Qué propone Enrico?',
            'Pasar la reunión a las once',
            [
              'Cancelar la reunión',
              'Empezar sin los documentos',
              'Hacer la reunión por videollamada',
            ],
            ['it-forse', 'it-probabilmente'],
            'Enrico escribe: «Forse è meglio spostare la riunione alle undici».',
          ),
          ex.translateWrite(
            'Quizás el jefe también llega tarde.',
            'Forse anche il capo arriva tardi.',
            ['it-forse'],
            {
              id: 'it.ex.3a5m58y7p3z13y',
              acceptedAnswers: [
                'Forse anche il capo arriva in ritardo.',
                'Forse il capo arriva tardi anche lui.',
                'Forse anche il capo arriva tardi',
                'Probabilmente anche il capo arriva tardi.',
              ],
            },
          ),
          ex.shortAnswer(
            'Domani piove?',
            'Responde con forse o probabilmente.',
            'Forse sì.',
            [
              'Forse sì',
              'Probabilmente sì.',
              'Forse no.',
              'Probabilmente no.',
              'Forse piove.',
              'Probabilmente piove.',
              'Forse.',
            ],
            ['it-forse', 'it-probabilmente'],
            { id: 'it.ex.udvleqjauw1hfa' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'È guasta!',
        objective: 'Explicar que algo está averiado o dañado y pedir que lo arreglen.',
        intro: {
          explanation:
            'Guasto es un falso amigo: no significa «gastado», sino averiado, que no funciona (la lavatrice è guasta). Danneggiato es dañado por un golpe o un accidente (il pacco è arrivato danneggiato); rotto (A2) es roto. Si el aparato está in garanzia, lo arreglan gratis: riparare es arreglar o reparar. Para eso llamas a l’assistenza clienti (el servicio al cliente), que a menudo manda un tecnico (un técnico).',
          examples: [
            { target: 'La lavatrice è guasta.', base: 'La lavadora está averiada.' },
            {
              target: 'Il portatile è ancora in garanzia.',
              base: 'La computadora portátil todavía está en garantía.',
            },
          ],
        },
        takeaways: [
          'Explicas una avería con guasto, danneggiato y non funziona.',
          'Pides ayuda a l’assistenza clienti y preguntas por la garanzia.',
        ],
        exercises: [
          ex.translationChoice(
            'guasto',
            'averiado',
            ['gastado', 'sabroso', 'barato'],
            ['it-guasto'],
            { id: 'it.ex.8qacrxmn8k63ua' },
          ),
          ex.matchPairs(
            [
              ['garanzia', 'garantía'],
              ['riparare', 'arreglar'],
              ['danneggiato', 'dañado'],
              ['assistenza clienti', 'servicio al cliente'],
            ],
            ['it-garanzia', 'it-riparare', 'it-danneggiato', 'it-assistenza-clienti'],
            { id: 'it.ex.yrun88qckolm6z' },
          ),
          ex.fillBlank(
            'La lavatrice è ___: non funziona più.',
            'La lavadora está averiada: ya no funciona.',
            'guasta',
            ['guasto', 'guasti', 'guaste'],
            ['it-guasto'],
            {
              id: 'it.ex.cmux2n91yhfwhf',
              explanation:
                'Guasto concuerda con lo que está averiado: la lavatrice es femenino singular, así que guasta.',
            },
          ),
          ex.fillBlank(
            'È ancora in ___, quindi non pago niente.',
            'Todavía está en garantía, así que no pago nada.',
            'garanzia',
            ['assistenza', 'scontrino', 'rimborso'],
            ['it-garanzia'],
            {
              id: 'it.ex.zhkccjgqms6cm0',
              skill: 'vocabulary',
              explanation: 'Essere in garanzia es estar en garantía: la reparación es gratis.',
            },
          ),
          ex.listenChoice(
            'Il telefono è arrivato danneggiato.',
            [
              'Il telefono è arrivato in ritardo.',
              'Il telefono è arrivato ieri.',
              'Il portatile è arrivato danneggiato.',
            ],
            ['it-danneggiato'],
            { id: 'it.ex.w2w3a97ay2kweg' },
          ),
          question(
            'it.ex.i2xuvnj9s2pw2h',
            LAVATRICE,
            '¿Qué problema tiene Giorgia?',
            'Su lavadora tiene un mes y ya está averiada',
            ['La lavadora llegó dañada', 'No tiene el ticket', 'La garantía terminó hace un mes'],
            ['it-guasto', 'it-assistenza-clienti'],
            'Giorgia dice: «Ho comprato una lavatrice un mese fa, ma è già guasta: non funziona più».',
          ),
          question(
            'it.ex.f0bigby9sod5gy',
            LAVATRICE,
            '¿Qué le dice el operador?',
            'Que primero tiene que ir un técnico, porque quizás se puede arreglar',
            [
              'Que le cambian la lavadora enseguida',
              'Que la garantía no cubre el problema',
              'Que tiene que llevar la lavadora a la tienda',
            ],
            ['it-riparare', 'it-garanzia'],
            'El operador dice: «Prima però deve venire un tecnico: forse si può riparare».',
          ),
          question(
            'it.ex.68sbdxp3jj3wc0',
            NEGOZIO,
            '¿Qué le pasó a la computadora portátil del señor Rossi?',
            'Llegó dañada, probablemente porque se cayó durante el transporte',
            ['Se rompió después de un año', 'Nunca llegó', 'Llegó sin batería'],
            ['it-danneggiato', 'it-probabilmente'],
            'La tienda escribe: «Il portatile che ha comprato è arrivato danneggiato: probabilmente è caduto durante il trasporto».',
          ),
          ex.translateWrite(
            'Tengo que llamar al servicio al cliente.',
            "Devo chiamare l'assistenza clienti.",
            ['it-assistenza-clienti'],
            {
              id: 'it.ex.cyihs9k1rbdnd4',
              acceptedAnswers: [
                'Devo chiamare l’assistenza clienti.',
                "Devo telefonare all'assistenza clienti.",
                'Devo telefonare all’assistenza clienti.',
              ],
            },
          ),
          ex.shortAnswer(
            'Il tuo portatile è guasto. Cosa fai?',
            'Di qué haces (Chiamo l’assistenza clienti…).',
            "Chiamo l'assistenza clienti.",
            [
              'Chiamo l’assistenza clienti.',
              "Chiamo l'assistenza clienti",
              "Telefono all'assistenza clienti.",
              'Telefono all’assistenza clienti.',
              'Lo porto a riparare.',
            ],
            ['it-guasto', 'it-assistenza-clienti', 'it-riparare'],
            { id: 'it.ex.jxdu7re5k1zlj7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Le scrivo per segnalare…',
        objective: 'Quejarte por escrito con un reclamo formal.',
        intro: {
          explanation:
            'En un reclamo formal se usa Lei: Gentile Direzione, Le scrivo per segnalare un problema… (le escribo para informarle de un problema), y al final Cordiali saluti. Segnalare es avisar o informar de un problema. Lamentarsi es quejarse; es reflexivo y lleva di: mi lamento del rumore, si lamenta sempre. La queja es la lamentela. Risolvere (resolver) tiene participio irregular: nessuno ha risolto il problema.',
          examples: [
            {
              target: 'Le scrivo per segnalare un problema.',
              base: 'Le escribo para informarle de un problema.',
            },
            { target: 'Nessuno ha risolto il problema.', base: 'Nadie resolvió el problema.' },
          ],
        },
        takeaways: [
          'Empiezas un reclamo formal con Gentile… Le scrivo per segnalare…',
          'Te quejas con lamentarsi di y cuentas lo que (no) se ha risolto.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['lamentela', 'queja'],
              ['lamentarsi', 'quejarse'],
              ['segnalare', 'avisar'],
              ['risolvere', 'resolver'],
            ],
            ['it-lamentela', 'it-lamentarsi', 'it-segnalare', 'it-risolvere'],
            { id: 'it.ex.c3cyb9ebndizj3' },
          ),
          ex.fillBlank(
            'Le scrivo per ___ un problema con la camera.',
            'Le escribo para informarle de un problema con la habitación.',
            'segnalare',
            ['segnalato', 'lamentela', 'garanzia'],
            ['it-segnalare'],
            {
              id: 'it.ex.hk2gen69msswok',
              explanation:
                'Después de per va un infinitivo: segnalare (avisar, informar). Segnalato es el participio.',
            },
          ),
          ex.fillBlank(
            'Mio padre si ___ sempre del traffico.',
            'Mi papá siempre se queja del tráfico.',
            'lamenta',
            ['lamentela', 'lamentarsi', 'lamento'],
            ['it-lamentarsi'],
            {
              id: 'it.ex.5s0i7g65uowexp',
              explanation:
                'Lamentarsi es reflexivo: (lui) si lamenta. Lamentela es el sustantivo (la queja) y lamento es la forma de io.',
            },
          ),
          ex.fillBlank(
            'Nessuno ha ___ il problema.',
            'Nadie resolvió el problema.',
            'risolto',
            ['risolvere', 'segnalare', 'lamentarsi'],
            ['it-risolvere'],
            {
              id: 'it.ex.9l2evi5gcxdqqb',
              explanation:
                'Después de ha va el participio, y el de risolvere es irregular: risolto.',
            },
          ),
          ex.listenChoice(
            'Le scrivo per segnalare un problema.',
            [
              'Le scrivo per risolvere un problema.',
              'Ti scrivo per segnalare un problema.',
              'Le scrivo per segnalare due problemi.',
            ],
            ['it-segnalare'],
            { id: 'it.ex.20qozn8io1vxcq' },
          ),
          question(
            'it.ex.ow2u5wa6gj4x8c',
            LAVATRICE,
            '¿Cuándo va a ir probablemente el técnico?',
            'El jueves por la mañana',
            ['Hoy por la tarde', 'El lunes', 'Dentro de dos semanas'],
            ['it-probabilmente', 'it-riparare'],
            'El operador dice: «Probabilmente giovedì mattina. Le scrivo un messaggio per confermare».',
          ),
          question(
            'it.ex.bl4hp1k37gbrtn',
            ALBERGO,
            '¿De qué se queja Lorenzo?',
            'La habitación estaba sucia y el aire acondicionado no funcionaba',
            ['El hotel estaba lejos del mar', 'El personal fue maleducado', 'No había desayuno'],
            ['it-lamentela', 'it-segnalare', 'it-nonostante'],
            'Lorenzo escribe: «Nonostante il prezzo alto, la camera era sporca e l’aria condizionata era guasta». Del personal dice que fue gentile.',
          ),
          question(
            'it.ex.0ms2hkqil52kdf',
            ALBERGO,
            '¿Qué pide Lorenzo al final?',
            'Un reembolso parcial',
            ['Una habitación nueva', 'Una disculpa por escrito', 'Una noche gratis'],
            ['it-risolvere', 'it-percio'],
            'Lorenzo termina: «Perciò chiedo un rimborso parziale», porque «nessuno ha risolto il problema».',
          ),
          ex.translateWrite(
            'Nadie resolvió el problema, por eso me quejo.',
            'Nessuno ha risolto il problema, perciò mi lamento.',
            ['it-risolvere', 'it-lamentarsi', 'it-percio'],
            {
              id: 'it.ex.ncqqwoky8rp0js',
              acceptedAnswers: [
                'Nessuno ha risolto il problema perciò mi lamento.',
                'Nessuno ha risolto il problema, quindi mi lamento.',
                'Nessuno ha risolto il problema e perciò mi lamento.',
                'Nessuno ha risolto il problema, per questo mi lamento.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa scrivi all’inizio di una lamentela formale?',
            'Escribe la primera frase de una queja formal (Le scrivo per segnalare…).',
            'Le scrivo per segnalare un problema.',
            [
              'Le scrivo per segnalare un problema',
              'Gentile Direzione, Le scrivo per segnalare un problema.',
              'Gentile Direzione, le scrivo per segnalare un problema.',
              'Le scrivo per segnalare alcuni problemi.',
              'Gentile signora, Le scrivo per segnalare un problema.',
              'Gentile signore, Le scrivo per segnalare un problema.',
            ],
            ['it-segnalare', 'it-lamentela'],
            { id: 'it.ex.afs7v73b3epmma' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ci penso io',
        objective: 'Ofrecerte a resolver algo con ci penso io y contar con quién hablaste con ne.',
        intro: {
          explanation:
            'Ci y ne reemplazan algo que ya se dijo. Ci = a eso, en eso: ci penso io (yo me encargo, literalmente «pienso en eso yo»), como ci vado (A2). Ne = de eso: ne ho parlato con il capo (hablé de eso con el jefe), como ne prendo tre (A2). Van delante del verbo: ne ho parlato, no *ho parlato ne. Ci penso io es la frase perfecta para ofrecer ayuda y cerrar un problema.',
          examples: [
            { target: 'Va bene, ci penso io.', base: 'Está bien, yo me encargo.' },
            { target: 'Ne ho parlato con il capo.', base: 'Hablé de eso con el jefe.' },
          ],
        },
        takeaways: [
          'Te ofreces a resolver algo con ci penso io.',
          'Dices de qué hablaste con ne ho parlato (ne = de eso).',
        ],
        exercises: [
          ex.translationChoice(
            'ci penso io',
            'yo me encargo',
            ['yo pienso así', 'no lo pienso', 'lo pienso después'],
            ['it-ci-penso-io'],
            { id: 'it.ex.n08nz4ajz3jxoi' },
          ),
          ex.translationChoice(
            'ne ho parlato',
            'hablé de eso',
            ['no hablé', 'hablé con él', 'lo dije'],
            ['it-ne-ho-parlato'],
            { id: 'it.ex.217ufy5hph8oyq' },
          ),
          ex.fillBlank(
            'Il problema? ___ ho parlato con il capo.',
            '¿El problema? Hablé de eso con el jefe.',
            'Ne',
            ['Ci', 'Lo', 'Gli'],
            ['it-ne-ho-parlato'],
            {
              id: 'it.ex.ogdya7exae3ow6',
              explanation:
                'Parlare di qualcosa: el «de eso» se reemplaza con ne. Ci sería «a eso / en eso».',
            },
          ),
          ex.fillBlank(
            'Va bene, ci ___ io.',
            'Está bien, yo me encargo.',
            'penso',
            ['pensi', 'parlo', 'vado'],
            ['it-ci-penso-io'],
            {
              id: 'it.ex.9z2wb936b901rj',
              explanation: 'Ci penso io (yo me encargo): el verbo concuerda con io, así que penso.',
            },
          ),
          ex.listenChoice(
            'Ci penso io.',
            ['Ci vado io.', 'Ne parlo io.', 'Ci penso dopo.'],
            ['it-ci-penso-io'],
            { id: 'it.ex.61m283dmupsnax' },
          ),
          question(
            'it.ex.25em4p1z5hc61t',
            RUMORE,
            '¿Por qué había música hasta la una?',
            'Era el cumpleaños de la hija de Paolo',
            [
              'Paolo tenía una fiesta de trabajo',
              'Silvia estaba de vacaciones',
              'Había un concierto en la calle',
            ],
            ['it-ne-ho-parlato'],
            'Paolo dice: «Hai ragione, mi dispiace. Era il compleanno di mia figlia».',
          ),
          question(
            'it.ex.l5t7nb78dotcc3',
            RUMORE,
            '¿Qué solución propone Paolo?',
            'Nada de música después de las once; él se lo dice a los chicos',
            [
              'Hablar con el administrador',
              'Poner la música más baja hasta la una',
              'Hacer las fiestas en otro lugar',
            ],
            ['it-ci-penso-io', 'it-lamentarsi'],
            'Paolo dice: «dopo le undici niente musica. Ci penso io a dirlo ai ragazzi».',
          ),
          question(
            'it.ex.2h1z8yqs8pwx5j',
            NEGOZIO,
            '¿Qué soluciones ofrece la tienda?',
            'Una computadora portátil nueva en cinco días o el reembolso completo',
            [
              'Arreglar la computadora gratis',
              'Un descuento para la próxima compra',
              'Cambiarla por un celular',
            ],
            ['it-garanzia', 'it-risolvere'],
            'La tienda escribe: «Le offriamo due soluzioni: un portatile nuovo entro cinque giorni oppure il rimborso completo».',
          ),
          ex.translateWrite(
            'Hablé de eso con mi hermana.',
            'Ne ho parlato con mia sorella.',
            ['it-ne-ho-parlato'],
            {
              id: 'it.ex.32egh6pms6t1n7',
              acceptedAnswers: [
                'Ne ho parlato a mia sorella.',
                'Io ne ho parlato con mia sorella.',
                'Ne ho già parlato con mia sorella.',
              ],
            },
          ),
          ex.shortAnswer(
            'Chi chiama il ristorante?',
            'Ofrécete a encargarte (Ci penso io).',
            'Ci penso io!',
            ['Ci penso io.', 'Ci penso io', 'Va bene, ci penso io.', 'Va bene, ci penso io!'],
            ['it-ci-penso-io'],
            { id: 'it.ex.7ihvhtnnh2shq9' },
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

/** Conectores de la unidad (para los requisitos de escritura). */
const CONNETTIVI: string[][] = [['anche', 'se'], ['perciò'], ['dato', 'che'], ['nonostante']];

/** Tareas de escritura de la unidad (docs/IT_B1.md): la guiada y la libre del cierre del B1. */
export const IT_B1_U12_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.reclamo',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u12-l05',
    title: 'Un reclamo formal',
    instructions:
      'Escribe un reclamo formal (real o inventado) por un aparato averiado, un hotel o un servicio. Usa Lei: empieza con Gentile… y Le scrivo per segnalare…, explica el problema con conectores (dato che, anche se, nonostante, perciò) y pide una solución (el reembolso, que lo arreglen…). Termina con Cordiali saluti.',
    prompts: ['Che problema vuoi segnalare?', 'Che cosa chiedi?'],
    requirements: [
      {
        id: 'formal',
        label: 'Escribes en registro formal (Le scrivo per…)',
        kind: 'pattern',
        patterns: [['le', 'scrivo', 'per']],
      },
      {
        id: 'connectors',
        label: 'Usas al menos un conector (dato che, anche se, nonostante, perciò)',
        kind: 'pattern',
        patterns: CONNETTIVI,
      },
      {
        id: 'solution',
        label: 'Pides una solución (il rimborso, riparare, cambiare…)',
        kind: 'pattern',
        patterns: [['rimborso'], ['riparare'], ['cambiare']],
      },
      ...common(5),
    ],
    model:
      "Gentile Direzione, Le scrivo per segnalare un problema con la lavatrice che ho comprato il mese scorso. Dato che è ancora in garanzia, ho chiamato l'assistenza clienti tre volte. Nonostante le mie chiamate, nessuno è venuto a riparare il guasto. Anche se capisco che avete molto lavoro, aspetto da due settimane. Perciò chiedo una lavatrice nuova o il rimborso. Cordiali saluti.",
    checklist: [
      'Uso Lei y las fórmulas Gentile…, Le scrivo per segnalare…, Cordiali saluti.',
      'Explico el problema con dato che, anche se (con indicativo), nonostante o perciò.',
      'Pido una solución concreta: il rimborso, riparare, cambiare.',
    ],
  },
  {
    ...base,
    id: 'it.b1.wt.libero-problema',
    kind: 'free',
    codes: [],
    lesson: 'it-b1-u12-final',
    block: 1,
    title: 'Escritura libre: un problema que resolviste',
    instructions:
      'Cuenta un problema que tuviste (en casa, en un viaje, en el trabajo o con algo que compraste) y cómo lo resolviste. Explica las causas y las consecuencias con conectores y di qué aprendiste. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista.',
    prompts: ['Che problema hai avuto?', 'Come l’hai risolto?', 'Che cosa hai imparato?'],
    requirements: [
      {
        id: 'connectors',
        label: 'Consejo: une las ideas con dato che, anche se, nonostante, perciò',
        kind: 'pattern',
        patterns: CONNETTIVI,
        optional: true,
      },
      {
        id: 'solved',
        label: 'Consejo: di cómo se resolvió (risolto, riparato, alla fine…)',
        kind: 'pattern',
        patterns: [['risolto'], ['riparato'], ['alla', 'fine']],
        optional: true,
      },
      {
        id: 'words',
        label: 'Consejo: unas 80 palabras',
        kind: 'min_words',
        min: 80,
        optional: true,
      },
    ],
    model:
      "L'anno scorso ho avuto un problema con il mio portatile. Dato che era guasto, per una settimana sono andata a lavorare in ufficio. Ho chiamato l'assistenza clienti, ma all'inizio non c'era nessuno. Anche se ero molto stanca, ho scritto una lamentela gentile e ho spiegato tutto. Nonostante le feste, il giorno dopo è venuto un tecnico e ha risolto il problema in un'ora. Alla fine il negozio mi ha chiesto scusa. Perciò adesso penso che con calma si può risolvere quasi tutto. E se c'è un problema, è meglio chiamare subito l'assistenza clienti!",
    checklist: [
      'Cuento el problema en orden con el passato prossimo y el imperfetto.',
      'Uno las ideas con dato che, anche se, nonostante y perciò.',
      'Digo cómo se resolvió y qué aprendí.',
    ],
  },
];
