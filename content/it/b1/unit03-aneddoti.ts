import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U3 «Anécdotas» (docs/IT_B1.md §3): contar una anécdota en orden con el trapassato
 * prossimo (avevo dimenticato, ero già uscito), la narración con passato prossimo (los hechos) e
 * imperfetto (la escena) y los conectores del relato (in quel momento, appena, finalmente, alla fine,
 * all'improvviso en repaso); accorgersi di (mi sono accorto / accorta); reaccionar (che storia!, che
 * spavento!, mi fa ridere).
 * Contraste con el español: el trapassato equivale al pluscuamperfecto (había olvidado) pero elige
 * el auxiliar como el passato prossimo (ero uscito, no «avevo uscito»); raccontare es «contar una
 * historia» y contare es «contar números»; finalmente es «por fin», no «para terminar»; sbagliare no
 * lleva «se» (ho sbagliato strada = me equivoqué de calle); fare una figuraccia (hacer el ridículo,
 * quedar mal) frente a fare bella figura, muy italiano; appena también es «recién» (sono appena
 * arrivato).
 * Cultura: la metro de Milano, una boda en una iglesia de Lecce (los anillos olvidados), un susto en
 * Genova, una cena de trabajo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SPAVENTO = dialogue(
  'it.stim.b1-u3-spavento',
  'En una oficina de Genova, Chiara ve cansado a su colega Luca.',
  [
    ['Chiara', 'Luca, hai una faccia stanca. Tutto bene?'],
    ['Luca', 'Sì, ma ieri sera ho preso un grande spavento.'],
    ['Chiara', 'Davvero? Cos’è successo?'],
    ['Luca', 'Sono tornato a casa tardi e la porta era aperta.'],
    ['Chiara', 'Oh no! E cosa hai fatto?'],
    ['Luca', 'Ho chiamato subito mia sorella e poi sono entrato piano piano.'],
    ['Chiara', 'E c’era qualcuno in casa?'],
    [
      'Luca',
      'Sì: il mio gatto, che dormiva sul divano! La mattina non avevo chiuso bene la porta.',
    ],
    ['Chiara', 'Che storia! Scusa, ma mi fa ridere.'],
  ],
  IT_B1_RATE,
);

const MATRIMONIO = reading(
  'it.stim.b1-u3-matrimonio',
  'post',
  'Anna cuenta en su blog la boda de su hermana en Lecce.',
  [
    'Sabato scorso mia sorella Elisa e il suo fidanzato Pietro si sono sposati a Lecce.',
    'La mattina era tutto perfetto: c’era il sole e la chiesa era piena di fiori.',
    'Appena siamo arrivati in chiesa, mio fratello si è accorto che aveva dimenticato gli anelli a casa!',
    'In quel momento nessuno sapeva cosa fare.',
    'Per fortuna nostro zio è tornato a casa in macchina ed è arrivato dopo venti minuti.',
    'Finalmente gli sposi hanno detto «sì» e tutti hanno fatto un grande applauso.',
    'Alla fine è stata una giornata indimenticabile.',
  ],
  { title: 'Il matrimonio di mia sorella', from: 'Anna' },
);

const FIGURACCIA = reading(
  'it.stim.b1-u3-figuraccia',
  'message',
  'Marta le escribe a su amiga Sofia después de una cena de trabajo.',
  [
    'Ciao Sofia! Non ci crederai: ieri sera ho fatto una figuraccia terribile.',
    'Ero a cena con i colleghi del mio nuovo lavoro, in un ristorante in centro.',
    'A un certo punto è arrivato un signore e io ho detto: «Ciao Marco, come stai?».',
    'Purtroppo non era Marco: era il nuovo capo!',
    'Mi sono vergognata tantissimo, ma lui ha riso e ha detto: «Non c’è problema».',
    'Alla fine abbiamo parlato tutta la sera e lui è molto simpatico.',
    'Domani ti racconto il resto!',
  ],
  { from: 'Marta', to: 'Sofia' },
);

const METRO = dialogue(
  'it.stim.b1-u3-metro',
  'En Milano, Giulia llega tarde a la oficina y le cuenta a Davide qué le pasó.',
  [
    ['Davide', 'Giulia, finalmente! Perché sei arrivata così tardi?'],
    ['Giulia', 'Ti racconto una storia incredibile. Stamattina ho preso la metro come sempre.'],
    ['Davide', 'E allora? Cos’è successo?'],
    ['Giulia', 'Dopo tre fermate mi sono accorta che avevo dimenticato la borsa a casa.'],
    ['Davide', 'Con il portafoglio e le chiavi? Che spavento!'],
    ['Giulia', 'Sì! In quel momento sono scesa e sono tornata a casa di corsa.'],
    ['Davide', 'E poi?'],
    [
      'Giulia',
      'Ho preso la borsa, ma poi, per sbaglio, sono salita sulla metro nella direzione sbagliata!',
    ],
    ['Davide', 'Non ci credo! Scusa, ma mi fa ridere.'],
  ],
  IT_B1_RATE,
);

export const IT_B1_U03: ItUnitDef = {
  names: [
    'Chiara',
    'Luca',
    'Anna',
    'Elisa',
    'Pietro',
    'Lecce',
    'Marta',
    'Sofia',
    'Marco',
    'Giulia',
    'Davide',
    'Milano',
    'Genova',
    'Torino',
    'Roma',
  ],
  support: [
    'faccia',
    'davvero',
    'entrato',
    'piano',
    'qualcuno',
    'dormiva',
    'matrimonio',
    'chiesa',
    'piena',
    'fiori',
    'anelli',
    'sapeva',
    'sposi',
    'applauso',
    'crederai',
    'punto',
    'vergognata',
    'resto',
    'incredibile',
    'metro',
    'fermate',
    'direzione',
    'sbagliato',
    'credo',
    'ride',
    'ridi',
    'avevano',
    'racconto',
    'rispondo',
    'pagato',
    'guardavano',
  ],
  unit: {
    position: 3,
    title: 'Anécdotas',
    titleEn: 'Aneddoti',
    description:
      'Cuenta anécdotas en orden: la escena en imperfetto, los hechos en passato prossimo, lo que ya había pasado con el trapassato prossimo (avevo dimenticato) y conectores como in quel momento, appena y alla fine.',
    emoji: '😅',
    objective:
      'Puedes contar una anécdota en orden, decir qué ya había pasado antes y reaccionar a la historia de otra persona.',
    grammar: {
      title: 'Trapassato prossimo · relato en pasado · conectores',
      explanation:
        'El trapassato prossimo es el pluscuamperfecto del español (había olvidado): el imperfetto de avere o essere + el participio. Sirve para una acción anterior a otra acción pasada: quando sono arrivato, il treno era già partito (cuando llegué, el tren ya había salido). El auxiliar es el mismo que en el passato prossimo: ho dimenticato → avevo dimenticato; sono uscito → ero uscito (nunca «avevo uscito»), y con essere el participio concuerda: Giulia era già uscita, i ragazzi erano già partiti. Già va entre el auxiliar y el participio: ero già uscito. Para contar una anécdota se combinan tres tiempos: el imperfetto para la escena (era sabato, pioveva, c’era tanta gente), el passato prossimo para los hechos que hacen avanzar la historia (sono arrivato, mi sono accorto) y el trapassato para lo que había pasado antes (avevo dimenticato le chiavi). Los conectores ordenan el relato: all’improvviso (de repente), in quel momento (en ese momento), appena (en cuanto: appena sono arrivata…), poi (después), finalmente (por fin, algo que esperabas: ojo, no es «para terminar») y alla fine (al final, cómo terminó todo). Accorgersi (darse cuenta) es reflexivo y va con essere: mi sono accorto / mi sono accorta che avevo dimenticato la borsa.',
      examples: [
        {
          target: 'Quando sono arrivato, il treno era già partito.',
          base: 'Cuando llegué, el tren ya había salido.',
        },
        {
          target: 'Mi sono accorta che avevo dimenticato le chiavi.',
          base: 'Me di cuenta de que había olvidado las llaves.',
        },
        {
          target: 'Appena siamo arrivati, tutti hanno cominciato a ridere.',
          base: 'En cuanto llegamos, todos empezaron a reírse.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U3), apoyo en español neutro con tú; sin revisión nativa. Revisar: (1) «ho preso un grande spavento» frente a «mi sono preso uno spavento» (más coloquial) y «un gran spavento»; se acepta «uno spavento» en las respuestas. (2) «Mi fa ridere» traducido como «me da risa»: confirmar que suena natural para un adulto. (3) En Milano se dice «la metro» o «la metropolitana»; en METRO, «sono salita sulla metro nella direzione sbagliata»: ¿natural o mejor «ho preso la metro nella direzione sbagliata»? (4) «Fare una figuraccia» = «hacer el ridículo / quedar mal»; «fare bella figura» sólo se menciona en la explicación. (5) «Vergognarsi» traducido como «darle vergüenza a uno»; diferencia con «imbarazzato» (A2). (6) «Appena» presentado como «en cuanto» y, de paso, «recién» (sono appena arrivato). (7) «Finalmente» = «por fin»: el falso amigo con el «finalmente» español se explica en L3. (8) La boda en Lecce: «gli sposi hanno detto “sì”» y «un grande applauso». (9) En FIGURACCIA, «a un certo punto» se usa en el texto sin enseñarlo como palabra.',
    },
    words: [
      w(
        'it-aneddoto',
        'aneddoto',
        'anécdota',
        'Ti racconto un aneddoto del mio viaggio.',
        'Te cuento una anécdota de mi viaje.',
        ['stories'],
        { emoji: '💬' },
      ),
      w(
        'it-raccontare',
        'raccontare',
        'contar',
        'Mi piace raccontare storie ai bambini.',
        'Me gusta contarles historias a los niños.',
        ['stories', 'verbs'],
        { acceptedTranslations: ['relatar', 'contar (una historia)'] },
      ),
      w(
        'it-storia',
        'storia',
        'historia',
        'È una storia incredibile.',
        'Es una historia increíble.',
        ['stories'],
        { acceptedTranslations: ['cuento', 'la historia'], emoji: '📖' },
      ),
      w(
        'it-dimenticare',
        'dimenticare',
        'olvidar',
        'Non dimenticare il biglietto!',
        '¡No olvides el boleto!',
        ['verbs'],
        { acceptedTranslations: ['olvidarse'] },
      ),
      w(
        'it-avevo-dimenticato',
        'avevo dimenticato',
        'había olvidado',
        'Avevo dimenticato le chiavi in ufficio.',
        'Había olvidado las llaves en la oficina.',
        ['past-perfect'],
        { acceptedTranslations: ['me había olvidado'] },
      ),
      w(
        'it-ero-gia-uscito',
        'ero già uscito',
        'ya había salido',
        'Quando hai chiamato, ero già uscito.',
        'Cuando llamaste, ya había salido.',
        ['past-perfect'],
        { acceptedTexts: ['ero già uscita'], acceptedTranslations: ['yo ya había salido'] },
      ),
      w(
        'it-mi-sono-accorto',
        'mi sono accorto',
        'me di cuenta',
        'Mi sono accorto che non avevo il portafoglio.',
        'Me di cuenta de que no tenía la billetera.',
        ['stories', 'reflexive'],
        { acceptedTexts: ['mi sono accorta'] },
      ),
      w(
        'it-in-quel-momento',
        'in quel momento',
        'en ese momento',
        'In quel momento è arrivato il treno.',
        'En ese momento llegó el tren.',
        ['connectors'],
        { acceptedTranslations: ['en aquel momento'] },
      ),
      w(
        'it-finalmente',
        'finalmente',
        'por fin',
        'Finalmente è arrivato il fine settimana!',
        '¡Por fin llegó el fin de semana!',
        ['connectors'],
        { acceptedTranslations: ['al fin'] },
      ),
      w(
        'it-alla-fine',
        'alla fine',
        'al final',
        'Alla fine è andato tutto bene.',
        'Al final todo salió bien.',
        ['connectors'],
      ),
      w(
        'it-appena',
        'appena',
        'en cuanto',
        'Appena sono arrivato, ti ho chiamato.',
        'En cuanto llegué, te llamé.',
        ['connectors'],
        { acceptedTranslations: ['apenas', 'ni bien'] },
      ),
      w(
        'it-sbagliare',
        'sbagliare',
        'equivocarse',
        'Ho paura di sbagliare.',
        'Tengo miedo de equivocarme.',
        ['verbs', 'mistakes'],
        { acceptedTranslations: ['cometer un error'] },
      ),
      w(
        'it-per-sbaglio',
        'per sbaglio',
        'por error',
        'Ho preso il tuo ombrello per sbaglio.',
        'Tomé tu paraguas por error.',
        ['mistakes'],
        { acceptedTranslations: ['sin querer', 'por equivocación'] },
      ),
      w(
        'it-spavento',
        'spavento',
        'susto',
        'Ieri ho preso un grande spavento.',
        'Ayer me llevé un gran susto.',
        ['feelings'],
        { acceptedTranslations: ['el susto'], emoji: '😱' },
      ),
      w(
        'it-ridere',
        'ridere',
        'reír',
        'Questo film mi fa ridere.',
        'Esta película me da risa.',
        ['feelings', 'verbs'],
        { acceptedTranslations: ['reírse'], emoji: '😂' },
      ),
      w(
        'it-fare-una-figuraccia',
        'fare una figuraccia',
        'hacer el ridículo',
        'Ho fatto una figuraccia davanti al capo.',
        'Hice el ridículo delante del jefe.',
        ['mistakes', 'feelings'],
        { acceptedTranslations: ['quedar mal'], emoji: '🙈' },
      ),
      w(
        'it-vergognarsi',
        'vergognarsi',
        'darle vergüenza a uno',
        'A volte è difficile non vergognarsi.',
        'A veces es difícil no sentir vergüenza.',
        ['feelings', 'reflexive'],
        { acceptedTranslations: ['avergonzarse', 'sentir vergüenza'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ti racconto una storia',
        objective: 'Presentar una anécdota y reaccionar a la historia de otra persona.',
        intro: {
          explanation:
            'Raccontare es «contar» una historia, un viaje o lo que pasó: ti racconto una cosa (te cuento algo). Ojo: para contar números se usa otro verbo, contare. La storia es «la historia» (sin h) y también «el cuento»; un aneddoto es una historia breve y personal. Para reaccionar a lo que te cuentan: che storia! (¡qué historia!), che spavento! (¡qué susto!) y mi fa ridere (me da risa). Ridere es «reír»; lo que te da risa se dice con fare: questa storia mi fa ridere. Prendere uno spavento es «llevarse un susto»: ho preso un grande spavento.',
          examples: [
            {
              target: 'Ieri ho preso un grande spavento.',
              base: 'Ayer me llevé un gran susto.',
            },
            { target: 'Che storia! Mi fa ridere.', base: '¡Qué historia! Me da risa.' },
          ],
        },
        takeaways: [
          'Cuentas lo que pasó con raccontare: ti racconto una storia.',
          'Reaccionas con che storia!, che spavento! y mi fa ridere.',
        ],
        exercises: [
          ex.translationChoice(
            'raccontare',
            'contar',
            ['recordar', 'contestar', 'encontrar'],
            ['it-raccontare'],
            { id: 'it.ex.htry53owp45d21' },
          ),
          ex.matchPairs(
            [
              ['storia', 'historia'],
              ['aneddoto', 'anécdota'],
              ['spavento', 'susto'],
              ['ridere', 'reír'],
            ],
            ['it-storia', 'it-aneddoto', 'it-spavento', 'it-ridere'],
            { id: 'it.ex.wqyjeikenidhvt' },
          ),
          ex.fillBlank(
            'Stasera ti ___ una storia.',
            'Esta noche te cuento una historia.',
            'racconto',
            ['conto', 'rispondo', 'ricordo'],
            ['it-raccontare', 'it-storia'],
            {
              id: 'it.ex.dtvi05jr75mv53',
              explanation:
                'Contar una historia es raccontare: ti racconto. Il conto es «la cuenta», rispondo es «respondo» y ricordo es «recuerdo».',
            },
          ),
          ex.fillBlank(
            'Ieri sera ho preso un grande ___.',
            'Anoche me llevé un gran susto.',
            'spavento',
            ['sogno', 'problema', 'viaggio'],
            ['it-spavento'],
            {
              id: 'it.ex.w656zodjd6w39f',
              skill: 'vocabulary',
              explanation:
                'Prendere uno spavento es «llevarse un susto». Il sogno es «el sueño» (lo que sueñas).',
            },
          ),
          ex.fillBlank(
            'Questa storia mi fa ___.',
            'Esta historia me da risa.',
            'ridere',
            ['ride', 'riso', 'ridi'],
            ['it-ridere'],
            {
              id: 'it.ex.thfzmd1iwstb3e',
              explanation:
                'Después de fare va el infinitivo: mi fa ridere (me hace reír). Ride y ridi son formas conjugadas; il riso es «el arroz».',
            },
          ),
          ex.listenChoice(
            'Che storia! Mi fa ridere.',
            ['Che spavento! Mi fa paura.', 'Che bella storia!', 'Che storia! Non mi fa ridere.'],
            ['it-storia', 'it-ridere'],
            { id: 'it.ex.qmu8i3tufgnjxz' },
          ),
          question(
            'it.ex.rlce261enwq1ld',
            SPAVENTO,
            '¿Por qué se asustó Luca anoche?',
            'Volvió tarde a casa y encontró la puerta abierta',
            [
              'Perdió las llaves de la casa',
              'Su hermana no contestaba el teléfono',
              'Vio a un desconocido en el sillón',
            ],
            ['it-spavento'],
            'Luca cuenta: «ieri sera ho preso un grande spavento… Sono tornato a casa tardi e la porta era aperta».',
          ),
          question(
            'it.ex.imbo9y7ss5bnfu',
            SPAVENTO,
            '¿Quién estaba en la casa de Luca?',
            'Su gato, que dormía en el sillón',
            ['Su hermana', 'Un ladrón', 'Nadie'],
            ['it-storia', 'it-ridere'],
            'Luca dice: «il mio gatto, che dormiva sul divano!», y Chiara contesta «Che storia! Scusa, ma mi fa ridere».',
          ),
          ex.translateWrite(
            'Anoche me llevé un gran susto.',
            'Ieri sera ho preso un grande spavento.',
            ['it-spavento'],
            {
              id: 'it.ex.t2ii4ex5iaoxh0',
              acceptedAnswers: [
                'Ieri sera ho preso un grande spavento!',
                'Ho preso un grande spavento ieri sera.',
                'Ieri sera ho preso uno spavento.',
              ],
            },
          ),
          ex.shortAnswer(
            'Ti piace raccontare storie?',
            'Responde con «Sì, mi piace raccontare…» o «No, non mi piace…».',
            'Sì, mi piace raccontare storie.',
            [
              'No, non mi piace raccontare storie.',
              'Sì, mi piace.',
              'No, non mi piace.',
              'Sì, molto.',
              'Sì, mi piace molto raccontare storie.',
              'Sì, mi piace molto.',
            ],
            ['it-raccontare'],
            { id: 'it.ex.ggmixm7qar66gn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Avevo dimenticato',
        objective: 'Decir qué ya había pasado antes de otro hecho del pasado.',
        intro: {
          explanation:
            'El trapassato prossimo es el «había + participio» del español: el imperfetto de avere o essere + el participio. Úsalo para algo que pasó antes de otro hecho pasado: quando sono arrivato, il treno era già partito. El auxiliar es el del passato prossimo: ho dimenticato → avevo dimenticato, ho chiuso → avevo chiuso, sono uscito → ero uscito (nunca «avevo uscito»). Con essere el participio concuerda: Marta era già uscita, i miei amici erano già usciti. Già (ya) va entre el auxiliar y el participio. Dimenticare es «olvidar» y no lleva «se»: ho dimenticato le chiavi (me olvidé de las llaves).',
          examples: [
            {
              target: 'Avevo dimenticato le chiavi in ufficio.',
              base: 'Había olvidado las llaves en la oficina.',
            },
            {
              target: 'Quando hai chiamato, ero già uscito.',
              base: 'Cuando llamaste, ya había salido.',
            },
          ],
        },
        takeaways: [
          'Formas el trapassato con avevo / ero + participio: avevo dimenticato, ero già uscito.',
          'Usas el mismo auxiliar que en el passato prossimo y concuerdas el participio con essere.',
        ],
        exercises: [
          ex.translationChoice(
            'avevo dimenticato',
            'había olvidado',
            ['olvidé', 'olvidaba', 'habré olvidado'],
            ['it-avevo-dimenticato'],
            { id: 'it.ex.5b75qo7yblh7nx' },
          ),
          ex.translationChoice(
            'dimenticare',
            'olvidar',
            ['recordar', 'despertar', 'perder'],
            ['it-dimenticare'],
            { id: 'it.ex.qwjq7n7udikjb4' },
          ),
          ex.fillBlank(
            'Quando sono arrivato alla stazione, il treno ___ già partito.',
            'Cuando llegué a la estación, el tren ya había salido.',
            'era',
            ['aveva', 'ha', 'ho'],
            ['it-ero-gia-uscito'],
            {
              id: 'it.ex.ci2uesrn4tie5o',
              explanation:
                'Partire va con essere (è partito), así que en el trapassato es era partito. Aveva partito no existe.',
            },
          ),
          ex.fillBlank(
            'Al bar non ho pagato: ___ dimenticato il portafoglio a casa.',
            'En el bar no pagué: había olvidado la billetera en casa.',
            'avevo',
            ['ero', 'sono', 'avevi'],
            ['it-avevo-dimenticato'],
            {
              id: 'it.ex.igwo6zzjeyizl9',
              explanation:
                'Dimenticare va con avere (ho dimenticato), así que el trapassato es avevo dimenticato. Avevi es la forma de tú.',
            },
          ),
          ex.fillBlank(
            'Quando Marta è arrivata, io ero già ___.',
            'Cuando Marta llegó, yo ya había salido.',
            'uscito',
            ['uscire', 'usciti', 'uscite'],
            ['it-ero-gia-uscito'],
            {
              id: 'it.ex.0lduowgg9i4ywz',
              explanation:
                'Después de ero già va el participio: uscito (uscita si quien habla es mujer). Uscire es el infinitivo.',
            },
          ),
          ex.listenChoice(
            'Ero già uscito quando hai chiamato.',
            [
              'Sono già uscito quando hai chiamato.',
              'Ero già arrivato quando hai chiamato.',
              'Ero già uscito quando ha chiamato.',
            ],
            ['it-ero-gia-uscito'],
            { id: 'it.ex.63fdnvm8bto8v1' },
          ),
          ex.orderWords(
            'Avevo dimenticato le chiavi in ufficio.',
            'Había olvidado las llaves en la oficina.',
            ['it-avevo-dimenticato'],
            { id: 'it.ex.gdvmaxkdujx7ws' },
          ),
          question(
            'it.ex.xdr0a63rno05re',
            SPAVENTO,
            '¿Por qué estaba abierta la puerta de Luca?',
            'Porque en la mañana él no la había cerrado bien',
            [
              'Porque su hermana la había abierto',
              'Porque el gato la había abierto',
              'Porque la llave estaba rota',
            ],
            ['it-avevo-dimenticato'],
            'Luca explica: «La mattina non avevo chiuso bene la porta». Avevo chiuso es trapassato: había pasado antes.',
          ),
          ex.translateWrite(
            'Cuando llegué, mis amigos ya habían salido.',
            'Quando sono arrivato, i miei amici erano già usciti.',
            ['it-ero-gia-uscito'],
            {
              id: 'it.ex.xnz45pxpsen5di',
              acceptedAnswers: [
                'Quando sono arrivata, i miei amici erano già usciti.',
                'Quando sono arrivato i miei amici erano già usciti.',
                'Quando sono arrivata i miei amici erano già usciti.',
                'Quando sono arrivato, i miei amici erano usciti.',
              ],
            },
          ),
          ex.shortAnswer(
            'Hai mai dimenticato le chiavi a casa?',
            'Responde con «Sì, una volta ho dimenticato…» o «No, mai».',
            'Sì, una volta ho dimenticato le chiavi a casa.',
            [
              'No, mai.',
              'Sì, una volta.',
              'No, non ho mai dimenticato le chiavi.',
              'No, non ho mai dimenticato le chiavi a casa.',
              'Sì, ho dimenticato le chiavi a casa.',
              'Sì, più volte.',
              'Sì, tante volte.',
            ],
            ['it-dimenticare'],
            { id: 'it.ex.fphe1js86be9yr' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'In quel momento',
        objective: 'Ordenar un relato con conectores y decir de qué te diste cuenta.',
        intro: {
          explanation:
            'Los conectores ordenan una anécdota: all’improvviso (de repente), in quel momento (en ese momento), appena + passato prossimo (en cuanto: appena sono arrivata, ho chiamato), poi (después), finalmente (por fin: algo que esperabas) y alla fine (al final: cómo terminó todo). Ojo con el falso amigo: finalmente en italiano es «por fin»; para «finalmente, para terminar» se dice alla fine o infine. Appena también significa «recién»: sono appena arrivato (acabo de llegar). Accorgersi (darse cuenta) es reflexivo y va con essere: mi sono accorto / mi sono accorta che la porta era aperta.',
          examples: [
            {
              target: 'Appena sono arrivata, mi sono accorta che la porta era aperta.',
              base: 'En cuanto llegué, me di cuenta de que la puerta estaba abierta.',
            },
            {
              target: 'Finalmente è arrivato l’autobus!',
              base: '¡Por fin llegó el autobús!',
            },
          ],
        },
        takeaways: [
          'Ordenas el relato con in quel momento, appena, finalmente y alla fine.',
          'Dices de qué te diste cuenta con mi sono accorto / accorta che…',
        ],
        exercises: [
          ex.translationChoice(
            'finalmente',
            'por fin',
            ['para siempre', 'al principio', 'de repente'],
            ['it-finalmente'],
            {
              id: 'it.ex.kqfsvfalj13cwz',
              explanation:
                'Finalmente es «por fin», cuando llega algo que esperabas. De repente es all’improvviso.',
            },
          ),
          ex.matchPairs(
            [
              ['in quel momento', 'en ese momento'],
              ['alla fine', 'al final'],
              ['appena', 'en cuanto'],
              ['finalmente', 'por fin'],
            ],
            ['it-in-quel-momento', 'it-alla-fine', 'it-appena', 'it-finalmente'],
            { id: 'it.ex.7kk1jj9bo6xqd8' },
          ),
          ex.fillBlank(
            '___ sono arrivato a casa, ho chiamato mia madre.',
            'En cuanto llegué a casa, llamé a mi madre.',
            'Appena',
            ['Finalmente', 'Alla', 'Poi'],
            ['it-appena'],
            {
              id: 'it.ex.cfwlozxnz5eadv',
              explanation:
                'Appena + passato prossimo = «en cuanto»: appena sono arrivato… Finalmente es «por fin».',
            },
          ),
          ex.fillBlank(
            'Dopo due ore, ___ è arrivato l’autobus!',
            'Después de dos horas, ¡por fin llegó el autobús!',
            'finalmente',
            ['appena', 'mentre', 'prima'],
            ['it-finalmente'],
            {
              id: 'it.ex.jjrcr1ogp8xcgf',
              skill: 'vocabulary',
              explanation:
                'Después de una espera larga, finalmente: «por fin». Appena y mentre necesitan otro verbo después.',
            },
          ),
          ex.fillBlank(
            'Mi ___ accorto che non avevo le chiavi.',
            'Me di cuenta de que no tenía las llaves.',
            'sono',
            ['ho', 'avevo', 'sei'],
            ['it-mi-sono-accorto'],
            {
              id: 'it.ex.jnzymr42oi3mrd',
              explanation:
                'Accorgersi es reflexivo, y los reflexivos van con essere: mi sono accorto. Con avere («mi ho») no se puede.',
            },
          ),
          ex.listenChoice(
            'In quel momento mi sono accorto del problema.',
            [
              'In quel momento mi sono accorta del problema.',
              'Alla fine mi sono accorto del problema.',
              'In quel momento non c’era nessun problema.',
            ],
            ['it-in-quel-momento', 'it-mi-sono-accorto'],
            { id: 'it.ex.u89bdphturr5a9' },
          ),
          question(
            'it.ex.7k81vsqm6nt6z4',
            MATRIMONIO,
            '¿Qué olvidó el hermano de Anna?',
            'Los anillos',
            ['El vestido de la novia', 'Las llaves del auto', 'Las flores de la iglesia'],
            ['it-appena', 'it-mi-sono-accorto', 'it-avevo-dimenticato'],
            'Anna escribe: «Appena siamo arrivati in chiesa, mio fratello si è accorto che aveva dimenticato gli anelli a casa!».',
          ),
          question(
            'it.ex.4o4x4xo7xzueug',
            MATRIMONIO,
            '¿Cómo se resolvió el problema?',
            'El tío volvió a casa en auto y llegó veinte minutos después',
            [
              'El novio compró otros anillos',
              'La boda se hizo sin anillos',
              'El hermano volvió a pie',
            ],
            ['it-in-quel-momento', 'it-finalmente'],
            'Anna cuenta: «Per fortuna nostro zio è tornato a casa in macchina ed è arrivato dopo venti minuti. Finalmente gli sposi hanno detto “sì”».',
          ),
          ex.translateWrite(
            'En cuanto llegué, me di cuenta de que la puerta estaba abierta.',
            'Appena sono arrivato, mi sono accorto che la porta era aperta.',
            ['it-appena', 'it-mi-sono-accorto'],
            {
              id: 'it.ex.tmbfxq87ot20mc',
              acceptedAnswers: [
                'Appena sono arrivata, mi sono accorta che la porta era aperta.',
                'Appena sono arrivato mi sono accorto che la porta era aperta.',
                'Appena sono arrivata mi sono accorta che la porta era aperta.',
                'Appena sono arrivato, ho visto che la porta era aperta.',
              ],
            },
          ),
          ex.shortAnswer(
            'Com’è finita la storia?',
            'Di que al final todo salió bien (Alla fine…).',
            'Alla fine è andato tutto bene.',
            [
              'Alla fine tutto è andato bene.',
              'Alla fine è andata bene.',
              'Alla fine tutto bene.',
              'È andato tutto bene alla fine.',
            ],
            ['it-alla-fine'],
            { id: 'it.ex.v0kqehgyr7veb2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Che figuraccia!',
        objective: 'Contar un error y decir cómo te sentiste.',
        intro: {
          explanation:
            'Sbagliare es «equivocarse» y no lleva «se»: ho sbagliato strada (me equivoqué de calle), ho sbagliato numero. Per sbaglio es «por error, sin querer»: ho preso il tuo ombrello per sbaglio. Fare una figuraccia es «hacer el ridículo, quedar mal» delante de otros; lo contrario, muy italiano, es fare bella figura (quedar bien). Vergognarsi (darle vergüenza a uno) es reflexivo y va con essere: mi vergogno, mi sono vergognato / vergognata tantissimo. Imbarazzato (A2) describe el momento incómodo; vergognarsi es más fuerte.',
          examples: [
            {
              target: 'Ho sbagliato strada e sono arrivato tardi.',
              base: 'Me equivoqué de calle y llegué tarde.',
            },
            {
              target: 'Che figuraccia! Mi sono vergognata tantissimo.',
              base: '¡Qué ridículo! Me dio muchísima vergüenza.',
            },
          ],
        },
        takeaways: [
          'Cuentas un error con ho sbagliato y per sbaglio.',
          'Dices que hiciste el ridículo (ho fatto una figuraccia) y que te dio vergüenza (mi sono vergognato).',
        ],
        exercises: [
          ex.translationChoice(
            'fare una figuraccia',
            'hacer el ridículo',
            ['hacer un dibujo', 'pasarla bien', 'hacer una fiesta'],
            ['it-fare-una-figuraccia'],
            { id: 'it.ex.fwba7tj97g24zx' },
          ),
          ex.translationChoice(
            'per sbaglio',
            'por error',
            ['por suerte', 'a propósito', 'por favor'],
            ['it-per-sbaglio'],
            { id: 'it.ex.vrqplm9ws57r3l' },
          ),
          ex.fillBlank(
            'Scusi, ho ___ numero.',
            'Disculpe, me equivoqué de número.',
            'sbagliato',
            ['sbagliare', 'scelto', 'dimenticare'],
            ['it-sbagliare'],
            {
              id: 'it.ex.nc1gh79r5rtc37',
              explanation:
                'Después de ho va el participio: ho sbagliato numero (me equivoqué de número), sin «se» y sin «de».',
            },
          ),
          ex.fillBlank(
            'Ho mandato il messaggio a mia madre per ___.',
            'Le mandé el mensaje a mi madre por error.',
            'sbaglio',
            ['fortuna', 'favore', 'sempre'],
            ['it-per-sbaglio'],
            {
              id: 'it.ex.o6pgyqe1d16t39',
              skill: 'vocabulary',
              explanation: 'Per sbaglio = por error, sin querer. Per fortuna es «por suerte».',
            },
          ),
          ex.fillBlank(
            'Mi ___ tantissimo: tutti mi guardavano!',
            '¡Me dio muchísima vergüenza: todos me miraban!',
            'sono vergognato',
            ['ho vergognato', 'vergognarsi', 'sono vergognati'],
            ['it-vergognarsi'],
            {
              id: 'it.ex.1i763bxltfa87x',
              explanation:
                'Vergognarsi es reflexivo: en passato prossimo va con essere y participio, mi sono vergognato (vergognata si es mujer).',
            },
          ),
          ex.listenChoice(
            'Che figuraccia! Mi sono vergognata tantissimo.',
            [
              'Che spavento! Mi sono vergognata tantissimo.',
              'Che figuraccia! Mi sono vergognato tantissimo.',
              'Che figuraccia! Non mi sono vergognata.',
            ],
            ['it-fare-una-figuraccia', 'it-vergognarsi'],
            { id: 'it.ex.ng685swgqrd1ho' },
          ),
          question(
            'it.ex.sj2t2mkxaddwih',
            FIGURACCIA,
            '¿Por qué hizo el ridículo Marta?',
            'Saludó a su nuevo jefe como si fuera un amigo llamado Marco',
            [
              'Llegó tarde a la cena',
              'Olvidó la cartera en el restaurante',
              'Se equivocó de restaurante',
            ],
            ['it-fare-una-figuraccia'],
            'Marta escribe: «ho detto: “Ciao Marco, come stai?”. Purtroppo non era Marco: era il nuovo capo!».',
          ),
          question(
            'it.ex.i8t9v0e1am59pg',
            FIGURACCIA,
            '¿Cómo reaccionó el jefe?',
            'Se rio y dijo que no había problema',
            ['Se enojó mucho', 'Se fue del restaurante', 'No dijo nada'],
            ['it-vergognarsi', 'it-ridere'],
            'Marta cuenta: «Mi sono vergognata tantissimo, ma lui ha riso e ha detto: “Non c’è problema”».',
          ),
          ex.translateWrite(
            'Me equivoqué de calle y llegué tarde.',
            'Ho sbagliato strada e sono arrivato tardi.',
            ['it-sbagliare'],
            {
              id: 'it.ex.o91cbcued9t8sb',
              acceptedAnswers: [
                'Ho sbagliato strada e sono arrivata tardi.',
                'Ho sbagliato strada e sono arrivato in ritardo.',
                'Ho sbagliato strada e sono arrivata in ritardo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Hai mai fatto una figuraccia?',
            'Responde con «Sì, una volta…» o «No, mai».',
            'Sì, una volta ho fatto una figuraccia.',
            [
              'No, mai.',
              'Sì, una volta.',
              'Sì, ho fatto una figuraccia.',
              'No, non ho mai fatto una figuraccia.',
              'Sì, tante volte.',
              'Sì, più volte.',
              'Sì, ho fatto una figuraccia al lavoro.',
            ],
            ['it-fare-una-figuraccia'],
            { id: 'it.ex.6lwwxbjqs7epb1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Racconta un aneddoto',
        objective: 'Contar una anécdota completa combinando los tres tiempos del pasado.',
        intro: {
          explanation:
            'Una buena anécdota combina los tres tiempos: el imperfetto para la escena (era sabato, pioveva, c’era tanta gente), el passato prossimo para los hechos que hacen avanzar la historia (sono uscito, ho visto, mi sono accorto) y el trapassato para lo que había pasado antes (avevo dimenticato l’ombrello). Ordénala con appena, in quel momento, finalmente y alla fine, y termina con una reacción: che spavento!, che figuraccia!, abbiamo riso tutti.',
          examples: [
            {
              target:
                'Era sabato e pioveva. Appena sono uscito, mi sono accorto che avevo dimenticato l’ombrello.',
              base: 'Era sábado y llovía. En cuanto salí, me di cuenta de que había olvidado el paraguas.',
            },
            { target: 'Alla fine abbiamo riso tutti.', base: 'Al final todos nos reímos.' },
          ],
        },
        takeaways: [
          'Combinas imperfetto (escena), passato prossimo (hechos) y trapassato (lo de antes).',
          'Puedes contar una anécdota de principio a fin y terminar con una reacción.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['aneddoto', 'anécdota'],
              ['ridere', 'reír'],
              ['dimenticare', 'olvidar'],
              ['sbagliare', 'equivocarse'],
            ],
            ['it-aneddoto', 'it-ridere', 'it-dimenticare', 'it-sbagliare'],
            { id: 'it.ex.zibxc74lfyd32l' },
          ),
          ex.fillBlank(
            'Quando sono arrivata alla festa, tutti ___ già mangiato.',
            'Cuando llegué a la fiesta, todos ya habían comido.',
            'avevano',
            ['erano', 'hanno', 'avevo'],
            ['it-avevo-dimenticato'],
            {
              id: 'it.ex.1papwze94mpr2k',
              explanation:
                'Mangiare va con avere, y tutti es «ellos»: avevano mangiato (habían comido). Hanno es el presente del auxiliar.',
            },
          ),
          ex.fillBlank(
            'Ti ___ cosa mi è successo ieri?',
            '¿Te cuento lo que me pasó ayer?',
            'racconto',
            ['conto', 'parlo', 'ricordo'],
            ['it-raccontare'],
            {
              id: 'it.ex.7vyflvvlf6n19m',
              explanation:
                'Contar una historia es raccontare. Contare es contar números y parlare no lleva un objeto así.',
            },
          ),
          ex.listenChoice(
            'Alla fine abbiamo riso tutti.',
            [
              'Alla fine abbiamo mangiato tutti.',
              'Finalmente abbiamo riso tutti.',
              'Alla fine hanno riso tutti.',
            ],
            ['it-alla-fine', 'it-ridere'],
            { id: 'it.ex.dscv5qm0yr8c3t' },
          ),
          ex.orderWords(
            'In quel momento tutti hanno cominciato a ridere.',
            'En ese momento todos empezaron a reírse.',
            ['it-in-quel-momento', 'it-ridere'],
            { id: 'it.ex.94v36xhbl4sk3g' },
          ),
          question(
            'it.ex.weus059dl6ydvh',
            METRO,
            '¿De qué se dio cuenta Giulia después de tres paradas?',
            'De que había olvidado la cartera en casa',
            [
              'De que había tomado el metro equivocado',
              'De que había perdido el celular',
              'De que era domingo',
            ],
            ['it-mi-sono-accorto', 'it-avevo-dimenticato'],
            'Giulia cuenta: «Dopo tre fermate mi sono accorta che avevo dimenticato la borsa a casa».',
          ),
          question(
            'it.ex.ztzr3qhq4hd9sm',
            METRO,
            '¿Qué hizo Giulia por error al final?',
            'Subió al metro en la dirección equivocada',
            [
              'Bajó en la parada equivocada',
              'Volvió a olvidar la cartera',
              'Tomó un taxi muy caro',
            ],
            ['it-per-sbaglio', 'it-in-quel-momento'],
            'Giulia dice: «poi, per sbaglio, sono salita sulla metro nella direzione sbagliata!».',
          ),
          question(
            'it.ex.dzl81yadyzzm42',
            MATRIMONIO,
            '¿Cómo fue el día de la boda al final?',
            'Inolvidable',
            ['Terrible', 'Muy aburrido', 'Corto y tranquilo'],
            ['it-alla-fine'],
            'Anna termina: «Alla fine è stata una giornata indimenticabile».',
          ),
          ex.translateWrite(
            'Te cuento una historia: ayer hice el ridículo en el trabajo.',
            'Ti racconto una storia: ieri ho fatto una figuraccia al lavoro.',
            ['it-raccontare', 'it-fare-una-figuraccia'],
            {
              id: 'it.ex.3l7g7pd6lhsq48',
              acceptedAnswers: [
                'Ti racconto una storia: ieri al lavoro ho fatto una figuraccia.',
                'Ti racconto una storia, ieri ho fatto una figuraccia al lavoro.',
                'Ti racconto una storia: ieri ho fatto una figuraccia a lavoro.',
                'Ti racconto una storia: ieri ho fatto una figuraccia in ufficio.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa avevi dimenticato?',
            'Di que habías olvidado las llaves (Avevo dimenticato…).',
            'Avevo dimenticato le chiavi.',
            [
              'Avevo dimenticato le chiavi a casa.',
              'Le chiavi.',
              'Avevo dimenticato le mie chiavi.',
            ],
            ['it-avevo-dimenticato'],
            { id: 'it.ex.4pxofygdiffjmj' },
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
export const IT_B1_U03_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.aneddoto',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u03-l05',
    title: 'Una anécdota divertida',
    instructions:
      'Cuenta una anécdota divertida o un susto (real o inventado). Di qué había pasado antes con el trapassato (avevo dimenticato, ero già uscito), cuenta los hechos en passato prossimo y ordena el relato con conectores (appena, in quel momento, alla fine…).',
    prompts: ['Cosa ti è successo?', 'Cosa avevi dimenticato?'],
    requirements: [
      {
        id: 'pluperfect',
        label: 'Usas el trapassato prossimo (avevo dimenticato, ero già uscito…)',
        kind: 'pattern',
        patterns: [
          [
            'avevo|aveva|avevamo|avevano|ero|era|eravamo|erano',
            'dimenticato|dimenticata|dimenticati|chiuso|perso|lasciato|preso|fatto|visto|mangiato|detto|uscito|uscita|usciti|partito|partita|partiti|arrivato|arrivata|arrivati|già',
          ],
        ],
      },
      {
        id: 'events',
        label: 'Cuentas los hechos en passato prossimo (sono arrivato, ho visto…)',
        kind: 'pattern',
        patterns: [
          [
            'ho|ha|abbiamo|hanno',
            'fatto|preso|detto|visto|chiamato|riso|trovato|perso|cominciato|sbagliato|mandato',
          ],
          [
            'sono|è|siamo',
            'arrivato|arrivata|arrivati|tornato|tornata|uscito|uscita|andato|andata|accorto|accorta',
          ],
        ],
      },
      {
        id: 'connector',
        label: 'Usas un conector (appena, in quel momento, finalmente, alla fine…)',
        kind: 'pattern',
        patterns: [
          ['in', 'quel', 'momento'],
          ['finalmente'],
          ['alla', 'fine'],
          ['appena'],
          ["all'improvviso"],
        ],
      },
      ...common(5),
    ],
    model:
      'L’anno scorso sono andata a Roma per un colloquio di lavoro. Appena sono arrivata alla stazione, mi sono accorta che avevo dimenticato i documenti a casa! In quel momento ho preso un grande spavento. Per fortuna ho chiamato mia sorella e lei mi ha mandato tutto per email. Al colloquio, per sbaglio, ho chiamato il capo «Marco»: che figuraccia! Alla fine abbiamo riso tutti e adesso lavoro a Roma.',
    checklist: [
      'Uso el trapassato (avevo dimenticato, ero già uscito) para lo que pasó antes.',
      'Cuento los hechos en passato prossimo y la escena en imperfetto.',
      'Ordeno el relato con appena, in quel momento y alla fine, y termino con una reacción.',
    ],
  },
];
