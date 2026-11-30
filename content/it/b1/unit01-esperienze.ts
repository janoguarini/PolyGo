import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U1 «Experiencias de vida» (docs/IT_B1.md §3): hablar de experiencias de vida con el
 * passato prossimo ampliado y sus participios irregulares más frecuentes (vissuto, aperto, messo, detto,
 * scelto, vinto, nato; chiuso y rotto se nombran en la gramática), ti è mai capitato di…?, non… mai,
 * già / non… ancora, più volte, per la prima volta y è la prima volta che + presente.
 * Contraste con el español: el passato prossimo es el pasado de todos los días y también va con fecha
 * (nel 2019 sono venuta = «en 2019 vine»), así que se traduce casi siempre con el pretérito («ho
 * vissuto» = «viví»; se acepta «he vivido»). «È la prima volta che vengo» usa el presente (en español
 * también «es la primera vez que vengo»). Conoscere no lleva «a» con personas (ho conosciuto Marco).
 * Mi ha sorpreso funciona como mi è piaciuto, pero con avere: mi hanno sorpreso i prezzi.
 * Cultura: el Erasmus en Bologna, los tortellini in brodo, la torre degli Asinelli, la pizza fritta de
 * Napoli y Pompei, las Dolomitas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'it.stim.b1-u1-radio',
  'En un programa de radio de Roma, Andrea entrevista a Chiara, una viajera de Bari.',
  [
    [
      'Andrea',
      'Oggi è con noi Chiara, una viaggiatrice di Bari. Chiara, in quanti paesi sei stata?',
    ],
    ['Chiara', 'In venti, più o meno. Sono stata in quasi tutta l’Europa e anche in Giappone.'],
    ['Andrea', 'Qual è stata l’esperienza più bella della tua vita?'],
    [
      'Chiara',
      'In Islanda ho visto l’aurora boreale. Non ho mai visto niente di così bello nella mia vita.',
    ],
    ['Andrea', 'E il cibo? Ti è mai capitato di mangiare qualcosa di strano?'],
    [
      'Chiara',
      'Sì, in Giappone ho mangiato il pesce crudo a colazione. Mi ha sorpreso, ma era buono!',
    ],
    ['Andrea', 'E in quale paese non sei ancora stata?'],
    ['Chiara', 'Non sono ancora stata in Argentina, ma ci vado l’anno prossimo.'],
  ],
  IT_B1_RATE,
);

const LISTA = reading(
  'it.stim.b1-u1-lista',
  'post',
  'Giulia cumple treinta años y escribe una publicación sobre su vida hasta ahora.',
  [
    'Sabato compio trent’anni! Ecco alcune cose che ho fatto.',
    'Ho vissuto in tre città: Torino, Bologna e Lecce.',
    'Ho scritto un libro di ricette, ma nessuno l’ha comprato!',
    'Ho fatto un viaggio da sola in Grecia ed è stato indimenticabile.',
    'Non ho mai detto di no a un’avventura.',
    'Sono sempre tornata a Lecce, perché lì c’è la mia famiglia.',
    'Non ho ancora imparato a guidare. E voi? Cosa avete fatto?',
  ],
  { title: 'Cose che ho fatto prima dei 30 anni', from: 'Giulia' },
);

const FESTA = dialogue(
  'it.stim.b1-u1-festa',
  'En una fiesta en Bologna, Matteo conoce a Lucía, una estudiante de Erasmus de Sevilla.',
  [
    ['Matteo', 'Ciao, sono Matteo. È la prima volta che vieni a Bologna?'],
    ['Lucía', 'No, sono venuta più volte. La prima volta è stata nel 2019, con la mia università.'],
    ['Matteo', 'Parli molto bene! Quante lingue parli?'],
    ['Lucía', 'Tre: spagnolo, inglese e italiano. L’italiano è la lingua che mi piace di più.'],
    ['Matteo', 'Hai già mangiato i tortellini in brodo?'],
    ['Lucía', 'Certo! Ma non sono ancora salita sulla torre degli Asinelli.'],
    ['Matteo', 'Io ci sono salito più volte. Se vuoi, domenica andiamo insieme.'],
    ['Lucía', 'Volentieri! Qui ho conosciuto persone molto simpatiche.'],
  ],
  IT_B1_RATE,
);

const EMAIL = reading(
  'it.stim.b1-u1-email',
  'email',
  'Sofia le escribe a su amiga Marta durante un viaje a Napoli.',
  [
    'Cara Marta,',
    'ti scrivo da Napoli. Questo viaggio è indimenticabile!',
    'Sono arrivata lunedì e martedì sono andata a Pompei con una guida.',
    'Mi ha sorpreso molto la pizza fritta: è buonissima.',
    'Ho già provato tre pizzerie diverse e domani ne provo un’altra.',
    'Tu sei stata qui nel 2022, vero? Cosa ti è piaciuto di più?',
    'Torno a Milano domenica. Un abbraccio!',
  ],
  { from: 'Sofia', to: 'Marta' },
);

export const IT_B1_U01: ItUnitDef = {
  names: [
    'Andrea',
    'Chiara',
    'Giulia',
    'Matteo',
    'Lucía',
    'Sofia',
    'Marta',
    'Marco',
    'Bari',
    'Roma',
    'Europa',
    'Giappone',
    'Islanda',
    'Argentina',
    'Torino',
    'Bologna',
    'Lecce',
    'Grecia',
    'Asinelli',
    'Napoli',
    'Pompei',
    'Milano',
    'Palermo',
    'Venezia',
    'Dolomiti',
    'Madrid',
    'Messico',
    'Erasmus',
  ],
  support: [
    'perdere',
    'capita',
    'capitare',
    'viaggiatrice',
    'quasi',
    'aurora',
    'boreale',
    'qualcosa',
    'strano',
    'crudo',
    'dico',
    'metti',
    'mette',
    'mettere',
    'apro',
    'apri',
    'aprire',
    'dei',
    'compio',
    'trent',
    'alcune',
    'avventura',
    'imparato',
    'guidare',
    'vengo',
    'fritta',
    'venuta',
    'tortellini',
    'brodo',
    'torre',
    'degli',
    'conosciuto',
    'vivo',
    'vive',
    'guida',
    'provato',
    'pizzerie',
    'diverse',
    'altra',
    'vero',
    'piaciuto',
    'realizzato',
    'realizzo',
    'realizza',
    'quest',
    'traffico',
  ],
  unit: {
    position: 1,
    title: 'Experiencias de vida',
    titleEn: 'Esperienze di vita',
    description:
      'Habla de tus experiencias de vida con el passato prossimo y sus participios irregulares (ho vissuto, ho detto, ho scelto), pregunta ti è mai capitato di…? y di cuándo fue la primera vez.',
    emoji: '🌍',
    objective:
      'Puedes hablar de tus experiencias de vida, preguntar a alguien si alguna vez hizo algo y contar cuándo pasó.',
    grammar: {
      title: 'Passato prossimo para experiencias · participios irregulares · mai, già, più volte',
      explanation:
        'El passato prossimo se forma con avere o essere en presente + el participio: ho visto, sei stata, abbiamo vinto. Muchos verbos frecuentes tienen participio irregular y conviene aprenderlo con ho: vivere → ho vissuto, aprire → ho aperto, mettere → ho messo, dire → ho detto, scegliere → ho scelto, vincere → ho vinto, chiudere → ho chiuso, rompere → ho rotto (ya conoces fatto, letto, scritto, preso, visto). Nascere va con essere: sono nato / sono nata. Para las experiencias: ti è mai capitato di…? (¿alguna vez te pasó…?), hai mai…? (¿alguna vez…?), non ho mai… (nunca…), già (ya), non… ancora (todavía no), più volte (varias veces), per la prima volta (por primera vez). Ojo con el orden: mai, già y ancora van entre el auxiliar y el participio (non ho mai visto, ho già provato, non sono ancora stata). Gran diferencia con el español: en italiano el passato prossimo sirve tanto para la experiencia sin fecha como para el pasado con fecha (nel 2019 sono venuta a Bologna = «en 2019 vine a Bolonia»), así que casi siempre lo traduces con el pretérito: ho vissuto = «viví», ho detto = «dije». Con «è la prima volta che» el italiano usa el presente: è la prima volta che vengo in Italia.',
      examples: [
        {
          target: 'Ti è mai capitato di perdere il treno?',
          base: '¿Alguna vez te pasó perder el tren?',
        },
        {
          target: 'Non ho mai visto niente di così bello.',
          base: 'Nunca vi nada tan lindo.',
        },
        {
          target: 'Sono stata a Roma più volte; la prima volta è stata nel 2019.',
          base: 'Estuve en Roma varias veces; la primera vez fue en 2019.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U1); sin revisión nativa. Revisar: (1) «Ti è mai capitato di mangiare qualcosa di strano?» y la respuesta corta «Sì, mi è capitato» como forma natural; se aceptan «Ti è mai successo…?» y «Hai mai…?». (2) Traducción de ho vissuto / ho detto / ho scelto con el pretérito («viví», «dije») y «he vivido» como aceptada. (3) «In quanti paesi sei stata?» (paese = país; en A2 se enseñó como «pueblo»): confirmar que no confunde. (4) «Ho fatto un viaggio da sola in Grecia ed è stato indimenticabile»: concordancia de stato con viaggio. (5) «Non sono ancora salita sulla torre degli Asinelli» y «Io ci sono salito più volte» (ci de lugar). (6) «Ne provo un’altra» (ne partitivo, ya visto en A2). (7) «Sabato compio trent’anni»: compiere sólo como apoyo. (8) realizzare un sogno: en italiano también «avverare un sogno»; no se enseña.',
    },
    words: [
      w(
        'it-esperienza',
        'esperienza',
        'experiencia',
        'Vivere in un altro paese è un’esperienza bellissima.',
        'Vivir en otro país es una experiencia hermosísima.',
        ['experiences'],
        { acceptedTranslations: ['la experiencia'], emoji: '🌟' },
      ),
      w(
        'it-per-la-prima-volta',
        'per la prima volta',
        'por primera vez',
        'Ieri ho mangiato la pizza fritta per la prima volta.',
        'Ayer comí pizza frita por primera vez.',
        ['experiences', 'frequency'],
      ),
      w(
        'it-piu-volte',
        'più volte',
        'varias veces',
        'Sono stata a Bologna più volte.',
        'Estuve en Bolonia varias veces.',
        ['experiences', 'frequency'],
        { acceptedTranslations: ['muchas veces'] },
      ),
      w(
        'it-ti-e-mai-capitato',
        'ti è mai capitato?',
        '¿alguna vez te pasó?',
        'Ti è mai capitato di perdere il treno?',
        '¿Alguna vez te pasó perder el tren?',
        ['experiences', 'questions'],
        { acceptedTranslations: ['¿alguna vez te ha pasado?', '¿te pasó alguna vez?'] },
      ),
      w(
        'it-nella-mia-vita',
        'nella mia vita',
        'en mi vida',
        'Non ho mai visto niente di così bello nella mia vita.',
        'Nunca vi nada tan lindo en mi vida.',
        ['experiences'],
      ),
      w(
        'it-ho-vissuto',
        'ho vissuto',
        'viví',
        'Ho vissuto a Torino per tre anni.',
        'Yo viví tres años en Turín.',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he vivido'] },
      ),
      w(
        'it-ho-aperto',
        'ho aperto',
        'abrí',
        'Ho aperto la finestra perché faceva caldo.',
        'Yo abrí la ventana porque hacía calor.',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he abierto'] },
      ),
      w(
        'it-ho-messo',
        'ho messo',
        'puse',
        'Dove hai messo le chiavi? — Le ho messe nella borsa.',
        '¿Dónde pusiste las llaves? — Las puse en la cartera.',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he puesto'] },
      ),
      w(
        'it-ho-detto',
        'ho detto',
        'dije',
        'Non ho mai detto questo.',
        'Nunca dije eso.',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he dicho'] },
      ),
      w(
        'it-ho-scelto',
        'ho scelto',
        'elegí',
        'Ho scelto Bologna per il mio Erasmus.',
        'Yo elegí Bolonia para mi Erasmus.',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he elegido', 'escogí'] },
      ),
      w(
        'it-ho-vinto',
        'ho vinto',
        'gané',
        'Ho vinto un viaggio a Venezia!',
        '¡Gané un viaje a Venecia!',
        ['past', 'irregular-participles'],
        { acceptedTranslations: ['he ganado'], emoji: '🏆' },
      ),
      w(
        'it-sono-nato',
        'sono nato',
        'nací',
        'Sono nato a Palermo nel 1998.',
        'Nací en Palermo en 1998.',
        ['past', 'personal-information'],
        { acceptedTexts: ['sono nata'], emoji: '👶' },
      ),
      w(
        'it-indimenticabile',
        'indimenticabile',
        'inolvidable',
        'È stato un viaggio indimenticabile.',
        'Fue un viaje inolvidable.',
        ['experiences', 'adjectives'],
      ),
      w(
        'it-lingua',
        'lingua',
        'idioma',
        'L’italiano è la lingua che mi piace di più.',
        'El italiano es el idioma que más me gusta.',
        ['languages'],
        { acceptedTranslations: ['lengua'], emoji: '🗣️' },
      ),
      w(
        'it-realizzare-un-sogno',
        'realizzare un sogno',
        'cumplir un sueño',
        'L’anno scorso ho realizzato un sogno: ho visto le Dolomiti.',
        'El año pasado cumplí un sueño: vi los Dolomitas.',
        ['dreams'],
        { acceptedTranslations: ['hacer realidad un sueño'] },
      ),
      w(
        'it-mi-ha-sorpreso',
        'mi ha sorpreso',
        'me sorprendió',
        'Mi ha sorpreso il traffico di Napoli.',
        'Me sorprendió el tráfico de Nápoles.',
        ['feelings'],
        { emoji: '😮' },
      ),
      w(
        'it-e-la-prima-volta-che',
        'è la prima volta che',
        'es la primera vez que',
        'È la prima volta che vengo in Italia.',
        'Es la primera vez que vengo a Italia.',
        ['experiences'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ti è mai capitato?',
        objective: 'Preguntar a alguien si alguna vez hizo algo y contar tus experiencias.',
        intro: {
          explanation:
            'Para preguntar por experiencias, el italiano usa el passato prossimo con mai (alguna vez): hai mai mangiato…? o, muy frecuente, ti è mai capitato di + infinitivo? (¿alguna vez te pasó…?). Capitare va con essere, como succedere: mi è capitato, ti è capitato. Para responder: sì, mi è capitato o no, non mi è mai capitato. En la negación, el italiano necesita non antes del verbo y mai entre el auxiliar y el participio: non ho mai visto (nunca vi). Como en español, la doble negación es correcta: non ho mai visto niente (nunca vi nada). Nella mia vita (en mi vida) da énfasis, y l’esperienza es femenina: un’esperienza bellissima.',
          examples: [
            {
              target: 'Ti è mai capitato di perdere il treno? — Sì, più volte!',
              base: '¿Alguna vez te pasó perder el tren? — ¡Sí, varias veces!',
            },
            {
              target: 'Non ho mai visto niente di così bello nella mia vita.',
              base: 'Nunca vi nada tan lindo en mi vida.',
            },
          ],
        },
        takeaways: [
          'Preguntas por experiencias con ti è mai capitato di…? y hai mai…?',
          'Dices nunca con non ho mai + participio y das énfasis con nella mia vita.',
        ],
        exercises: [
          ex.translationChoice(
            'ti è mai capitato?',
            '¿alguna vez te pasó?',
            ['¿qué te pasó?', '¿alguna vez te gustó?', '¿nunca te pasa?'],
            ['it-ti-e-mai-capitato'],
            { id: 'it.ex.wuuin06iqp20fk' },
          ),
          ex.matchPairs(
            [
              ['esperienza', 'experiencia'],
              ['nella mia vita', 'en mi vida'],
              ['ti è mai capitato?', '¿alguna vez te pasó?'],
              ['più volte', 'varias veces'],
            ],
            ['it-esperienza', 'it-nella-mia-vita', 'it-ti-e-mai-capitato', 'it-piu-volte'],
            { id: 'it.ex.7gerjpjqjc34oj' },
          ),
          ex.fillBlank(
            'Non ho ___ visto niente di così bello nella mia vita.',
            'Nunca vi nada tan lindo en mi vida.',
            'mai',
            ['già', 'ancora', 'sempre'],
            ['it-nella-mia-vita'],
            {
              id: 'it.ex.gp181xs842csdz',
              explanation:
                'Nunca es non… mai, y mai va entre el auxiliar y el participio: non ho mai visto. Già es «ya», ancora «todavía» y sempre «siempre».',
            },
          ),
          ex.fillBlank(
            'Ti è mai ___ di perdere il treno?',
            '¿Alguna vez te pasó perder el tren?',
            'capitato',
            ['capita', 'capitare', 'capitati'],
            ['it-ti-e-mai-capitato'],
            {
              id: 'it.ex.a8aznon7ntm970',
              explanation:
                'Capitare va con essere: ti è capitato. Capita es el presente y capitare el infinitivo; capitati sería plural.',
            },
          ),
          ex.listenChoice(
            'Non ho mai visto niente di così bello.',
            [
              'Non ho mai fatto niente di così bello.',
              'Non ho ancora visto niente di così bello.',
              'Non hai mai visto niente di così bello.',
            ],
            ['it-nella-mia-vita'],
            { id: 'it.ex.v9et03cxn7frmc' },
          ),
          ex.orderWords(
            'È stata l’esperienza più bella della mia vita.',
            'Fue la experiencia más linda de mi vida.',
            ['it-esperienza'],
            { id: 'it.ex.7pbrgos8f8lsqy' },
          ),
          question(
            'it.ex.1r9f7rf528dl68',
            RADIO,
            '¿En cuántos países estuvo Chiara?',
            'En unos veinte',
            ['En diez exactamente', 'Sólo en Italia y Japón', 'En unos treinta'],
            ['it-esperienza', 'it-mi-ha-sorpreso'],
            'Chiara responde «In venti, più o meno»: en casi toda Europa y también en Japón.',
          ),
          question(
            'it.ex.b0zwillddne0iq',
            RADIO,
            '¿Qué dice Chiara de la aurora boreal?',
            'Que nunca vio nada tan lindo en su vida',
            [
              'Que todavía no la vio',
              'Que la vio el año pasado con su familia',
              'Que no le gustó mucho',
            ],
            ['it-nella-mia-vita'],
            'Dice «In Islanda ho visto l’aurora boreale. Non ho mai visto niente di così bello nella mia vita».',
          ),
          ex.translateWrite(
            '¿Alguna vez te pasó perder el tren?',
            'Ti è mai capitato di perdere il treno?',
            ['it-ti-e-mai-capitato'],
            {
              id: 'it.ex.0qeugkgxledw2h',
              acceptedAnswers: [
                'Ti è mai successo di perdere il treno?',
                'Hai mai perso il treno?',
                'Ti è capitato mai di perdere il treno?',
              ],
            },
          ),
          ex.shortAnswer(
            'Ti è mai capitato di parlare italiano in Italia?',
            'Responde sobre ti con «Sì, mi è capitato…» o «No, non mi è mai capitato».',
            'Sì, mi è capitato.',
            [
              'No, non mi è mai capitato.',
              'Sì, mi è capitato più volte.',
              'Sì, mi è capitato una volta.',
              'No, mai.',
              'Non mi è mai capitato.',
              'Sì, più volte.',
            ],
            ['it-ti-e-mai-capitato'],
            { id: 'it.ex.8lel5de52woby6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ho detto, ho messo, ho scelto',
        objective: 'Usar los participios irregulares más frecuentes para contar lo que hiciste.',
        intro: {
          explanation:
            'Muchos verbos muy usados tienen el participio irregular, y conviene aprenderlo junto con ho: dire → ho detto, mettere → ho messo, aprire → ho aperto, scegliere → ho scelto, vincere → ho vinto. También chiudere → ho chiuso y rompere → ho rotto. Con avere el participio no cambia aunque el sujeto sea femenino o plural: lei ha scelto, abbiamo vinto. Sólo cambia si delante va un pronombre lo / la / li / le: le chiavi? Le ho messe nella borsa. En español los traduces casi siempre con el pretérito: ho detto = «dije», ho messo = «puse».',
          examples: [
            { target: 'Abbiamo vinto la partita!', base: '¡Ganamos el partido!' },
            { target: 'Dove hai messo le chiavi?', base: '¿Dónde pusiste las llaves?' },
          ],
        },
        takeaways: [
          'Usas los participios irregulares detto, messo, aperto, scelto y vinto.',
          'Sabes que con avere el participio no cambia: lei ha scelto, abbiamo vinto.',
        ],
        exercises: [
          ex.translationChoice(
            'ho scelto',
            'elegí',
            ['escribí', 'dije', 'gané'],
            ['it-ho-scelto'],
            { id: 'it.ex.sw2yjzi6x9o0su' },
          ),
          ex.matchPairs(
            [
              ['ho detto', 'dije'],
              ['ho messo', 'puse'],
              ['ho aperto', 'abrí'],
              ['ho vinto', 'gané'],
            ],
            ['it-ho-detto', 'it-ho-messo', 'it-ho-aperto', 'it-ho-vinto'],
            { id: 'it.ex.qcw5jonve6bf71' },
          ),
          ex.fillBlank(
            'L’ho già ___ a Marco: sabato non posso.',
            'Ya se lo dije a Marco: el sábado no puedo.',
            'detto',
            ['dice', 'dico', 'dire'],
            ['it-ho-detto'],
            {
              id: 'it.ex.wsdtbmk09ghyrc',
              explanation:
                'El participio de dire es irregular: detto. Dice y dico son presente, y dire es el infinitivo.',
            },
          ),
          ex.fillBlank(
            'Dove hai ___ le chiavi?',
            '¿Dónde pusiste las llaves?',
            'messo',
            ['metti', 'mette', 'mettere'],
            ['it-ho-messo'],
            {
              id: 'it.ex.w6lfwqysffiy6r',
              explanation:
                'El participio de mettere es messo: hai messo. Metti y mette son presente; mettere es el infinitivo.',
            },
          ),
          ex.fillBlank(
            'Ieri ho ___ la finestra perché faceva caldo.',
            'Ayer abrí la ventana porque hacía calor.',
            'aperto',
            ['apro', 'apri', 'aprire'],
            ['it-ho-aperto'],
            {
              id: 'it.ex.xqof3wdiybtegs',
              explanation:
                'Aprire tiene participio irregular: aperto (como en español «abierto»). Apro y apri son presente.',
            },
          ),
          ex.listenChoice(
            'Abbiamo vinto la partita!',
            ['Abbiamo visto la partita!', 'Hanno vinto la partita!', 'Abbiamo perso la partita!'],
            ['it-ho-vinto'],
            { id: 'it.ex.cmcb3y5e2ykqm8' },
          ),
          question(
            'it.ex.b0acn38564i17j',
            LISTA,
            '¿Qué escribió Giulia?',
            'Un libro de recetas que nadie compró',
            ['Una guía de viaje de Grecia', 'Una novela sobre Lecce', 'Un blog sobre su familia'],
            ['it-esperienza', 'it-ho-vissuto', 'it-indimenticabile'],
            'Giulia escribe «Ho scritto un libro di ricette, ma nessuno l’ha comprato!».',
          ),
          question(
            'it.ex.3rh7bd1zowr4kv',
            LISTA,
            '¿Qué dice Giulia que nunca hizo?',
            'Decirle que no a una aventura',
            ['Viajar sola', 'Volver a Lecce', 'Vivir en Turín'],
            ['it-ho-detto'],
            'Escribe «Non ho mai detto di no a un’avventura»: non ho mai detto = nunca dije.',
          ),
          ex.translateWrite('Nunca dije eso.', 'Non ho mai detto questo.', ['it-ho-detto'], {
            id: 'it.ex.rslt55eyx1zwf9',
            acceptedAnswers: [
              'Non l’ho mai detto.',
              "Non l'ho mai detto.",
              'Io non ho mai detto questo.',
              'Questo non l’ho mai detto.',
              "Questo non l'ho mai detto.",
            ],
          }),
          ex.shortAnswer(
            'Hai mai vinto qualcosa?',
            'Responde con «Sì, ho vinto…» o «No, non ho mai vinto niente».',
            'No, non ho mai vinto niente.',
            [
              'Non ho mai vinto niente.',
              'No, mai.',
              'Sì, ho vinto una partita.',
              'Sì, ho vinto un viaggio.',
              'Sì, ho vinto un libro.',
              'Sì, una volta.',
            ],
            ['it-ho-vinto'],
            { id: 'it.ex.fuot94raof8r1p' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Più volte, per la prima volta',
        objective: 'Decir cuántas veces hiciste algo y si es la primera vez.',
        intro: {
          explanation:
            'Para decir cuántas veces: una volta (una vez), due volte (dos veces), più volte (varias veces), per la prima volta (por primera vez). Volta es femenina: la prima volta. Con «è la prima volta che» el italiano usa el presente, como el español: è la prima volta che vengo a Bologna. Para hablar de idiomas se usa la lingua (la lengua, el idioma): parlo tre lingue. Ojo: conoscere no lleva «a» con personas, como en español: ho conosciuto Matteo (conocí a Matteo).',
          examples: [
            {
              target: 'È la prima volta che vengo a Bologna.',
              base: 'Es la primera vez que vengo a Bolonia.',
            },
            { target: 'Sono stata a Roma più volte.', base: 'Estuve en Roma varias veces.' },
          ],
        },
        takeaways: [
          'Dices cuántas veces con una volta, più volte y per la prima volta.',
          'Usas è la prima volta che + presente y hablas de idiomas con la lingua.',
        ],
        exercises: [
          ex.translationChoice('lingua', 'idioma', ['palabra', 'país', 'letra'], ['it-lingua'], {
            id: 'it.ex.4lgg891g7cg17f',
          }),
          ex.fillBlank(
            'Parlo tre ___: spagnolo, inglese e italiano.',
            'Hablo tres idiomas: español, inglés e italiano.',
            'lingue',
            ['volte', 'città', 'paesi'],
            ['it-lingua'],
            {
              id: 'it.ex.qiirt501xzv7an',
              skill: 'vocabulary',
              explanation:
                'Los idiomas son le lingue (plural de la lingua). Volte son «veces» y paesi «países».',
            },
          ),
          ex.fillBlank(
            'È la prima volta che ___ a Bologna.',
            'Es la primera vez que vengo a Bolonia.',
            'vengo',
            ['vieni', 'viene', 'venire'],
            ['it-e-la-prima-volta-che'],
            {
              id: 'it.ex.w3o5x1aj2hvlg3',
              explanation:
                'Después de è la prima volta che va el presente, y «yo vengo» es vengo. Vieni es tú y viene él / ella.',
            },
          ),
          ex.fillBlank(
            'Sono stata a Roma ___ volte.',
            'Estuve en Roma varias veces.',
            'più',
            ['molto', 'già', 'mai'],
            ['it-piu-volte'],
            {
              id: 'it.ex.higc1aqw7gk6ad',
              explanation:
                'Più volte es «varias veces». Molto no concuerda con volte (sería molte volte), y già / mai no indican cantidad.',
            },
          ),
          ex.listenChoice(
            'È la prima volta che vengo in Italia.',
            [
              'È la prima volta che vado in Italia.',
              'È la prima volta che vieni in Italia.',
              'Non è la prima volta che vengo in Italia.',
            ],
            ['it-e-la-prima-volta-che'],
            { id: 'it.ex.r7uq67to3qkjg8' },
          ),
          ex.orderWords(
            'Ho mangiato la pizza fritta per la prima volta.',
            'Comí pizza frita por primera vez.',
            ['it-per-la-prima-volta'],
            { id: 'it.ex.f4wregfd6ihter' },
          ),
          question(
            'it.ex.79028ltkkf45vd',
            FESTA,
            '¿Es la primera vez que Lucía va a Bolonia?',
            'No, fue varias veces',
            ['Sí, llegó esta semana', 'Sí, vino con su universidad', 'No, vive en Bolonia'],
            ['it-piu-volte', 'it-e-la-prima-volta-che'],
            'Lucía responde «No, sono venuta più volte. La prima volta è stata nel 2019, con la mia università».',
          ),
          question(
            'it.ex.08y1k6ogx6rbaz',
            FESTA,
            '¿Qué no hizo todavía Lucía en Bolonia?',
            'Subir a la torre degli Asinelli',
            ['Comer tortellini in brodo', 'Conocer gente simpática', 'Hablar italiano'],
            ['it-per-la-prima-volta'],
            'Dice que sí comió los tortellini («Certo!»), «ma non sono ancora salita sulla torre degli Asinelli».',
          ),
          ex.translateWrite(
            'Es la primera vez que vengo a Bolonia.',
            'È la prima volta che vengo a Bologna.',
            ['it-e-la-prima-volta-che'],
            {
              id: 'it.ex.04fpwwzs9e98r8',
              acceptedAnswers: ['Questa è la prima volta che vengo a Bologna.'],
            },
          ),
          ex.shortAnswer(
            'Quante lingue parli?',
            'Di cuántos idiomas hablas (Parlo… lingue).',
            'Parlo due lingue.',
            [
              'Parlo due lingue: spagnolo e italiano.',
              'Parlo tre lingue.',
              'Parlo quattro lingue.',
              'Parlo una lingua.',
              'Due lingue.',
              'Tre lingue.',
            ],
            ['it-lingua'],
            { id: 'it.ex.ja8ziuq2zuxukl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Sono nato nel…',
        objective: 'Contar cuándo pasó algo con el passato prossimo y decir qué te sorprendió.',
        intro: {
          explanation:
            'En italiano el passato prossimo también va con fecha, cuando en español usas el pretérito: sono nato nel 1998 (nací en 1998), nel 2019 ho vissuto a Torino (en 2019 viví en Turín). Para los años se dice nel: nel 1998, nel 2022. Nascere va con essere y concuerda: sono nato (él), sono nata (ella). Mi ha sorpreso (me sorprendió) funciona como mi è piaciuto: lo que sorprende es el sujeto, así que con plural es mi hanno sorpreso i prezzi. Indimenticabile no cambia en femenino: un viaggio indimenticabile, una vacanza indimenticabile.',
          examples: [
            {
              target: 'Sono nato a Palermo nel 1998.',
              base: 'Nací en Palermo en 1998.',
            },
            {
              target: 'Mi ha sorpreso molto la pizza fritta.',
              base: 'Me sorprendió mucho la pizza frita.',
            },
          ],
        },
        takeaways: [
          'Usas el passato prossimo también con fecha: sono nato nel 1998.',
          'Dices qué te sorprendió con mi ha sorpreso / mi hanno sorpreso.',
        ],
        exercises: [
          ex.translationChoice(
            'indimenticabile',
            'inolvidable',
            ['increíble', 'imperdonable', 'inevitable'],
            ['it-indimenticabile'],
            { id: 'it.ex.nzz0oho2coa515' },
          ),
          ex.translationChoice(
            'mi ha sorpreso',
            'me sorprendió',
            ['me gustó', 'me asustó', 'me acordé'],
            ['it-mi-ha-sorpreso'],
            { id: 'it.ex.uweo5wra89vfmd' },
          ),
          ex.fillBlank(
            'Sono ___ a Palermo nel 1998.',
            'Nací en Palermo en 1998.',
            'nato',
            ['stato', 'andato', 'tornato'],
            ['it-sono-nato'],
            {
              id: 'it.ex.ui2zl84rqyz63b',
              explanation:
                'Nacer es nascere y su participio es nato: sono nato. Sono stato es «estuve», sono andato «fui» y sono tornato «volví».',
            },
          ),
          ex.fillBlank(
            'Ho ___ a Torino per tre anni.',
            'Yo viví tres años en Turín.',
            'vissuto',
            ['vivo', 'vive', 'vivere'],
            ['it-ho-vissuto'],
            {
              id: 'it.ex.tiir81e33qkik9',
              explanation:
                'El participio de vivere es irregular: vissuto. Aunque digas cuánto tiempo, el italiano usa el passato prossimo: ho vissuto.',
            },
          ),
          ex.fillBlank(
            'Mi ___ sorpreso i prezzi di Venezia.',
            'Me sorprendieron los precios de Venecia.',
            'hanno',
            ['ha', 'sono', 'è'],
            ['it-mi-ha-sorpreso'],
            {
              id: 'it.ex.708nbzygu7epyn',
              explanation:
                'Sorprendere funciona como piacere: lo que sorprende es el sujeto. I prezzi es plural, así que el auxiliar es hanno.',
            },
          ),
          ex.listenChoice(
            'È stato un viaggio indimenticabile.',
            [
              'È stata una vacanza indimenticabile.',
              'Sarà un viaggio indimenticabile.',
              'È stato un viaggio bellissimo.',
            ],
            ['it-indimenticabile'],
            { id: 'it.ex.1wjk8syyuifmhb' },
          ),
          question(
            'it.ex.sbcx0cxt76ku9q',
            EMAIL,
            '¿Qué le sorprendió a Sofia?',
            'La pizza frita, que es buenísima',
            ['El precio del hotel', 'El clima de Nápoles', 'El tamaño de Pompeya'],
            ['it-mi-ha-sorpreso'],
            'Sofia escribe «Mi ha sorpreso molto la pizza fritta: è buonissima».',
          ),
          question(
            'it.ex.6c1g9fp3jm015w',
            EMAIL,
            '¿Cuándo fue Sofia a Pompeya?',
            'El martes',
            ['El lunes', 'El domingo', 'En 2022'],
            ['it-indimenticabile'],
            'Escribe «Sono arrivata lunedì e martedì sono andata a Pompei con una guida».',
          ),
          ex.translateWrite(
            'Nací en 1995 y viví diez años en Roma.',
            'Sono nato nel 1995 e ho vissuto dieci anni a Roma.',
            ['it-sono-nato', 'it-ho-vissuto'],
            {
              id: 'it.ex.74yl49c6h0wsy6',
              acceptedAnswers: [
                'Sono nata nel 1995 e ho vissuto dieci anni a Roma.',
                'Sono nato nel 1995 e ho vissuto a Roma dieci anni.',
                'Sono nata nel 1995 e ho vissuto a Roma dieci anni.',
                'Sono nato nel 1995 e ho vissuto a Roma per dieci anni.',
                'Sono nata nel 1995 e ho vissuto a Roma per dieci anni.',
                'Sono nato nel 1995 e ho vissuto per dieci anni a Roma.',
                'Sono nata nel 1995 e ho vissuto per dieci anni a Roma.',
              ],
            },
          ),
          ex.shortAnswer(
            'Dove sei nato?',
            'Di dónde naciste (Sono nato / nata a…).',
            'Sono nato a Madrid.',
            [
              'Sono nata a Madrid.',
              'Sono nato a Roma.',
              'Sono nata a Roma.',
              'Sono nato in Messico.',
              'Sono nata in Messico.',
              'Sono nato in Argentina.',
              'Sono nata in Argentina.',
            ],
            ['it-sono-nato'],
            { id: 'it.ex.1ef7ei2fnab0pn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Realizzare un sogno',
        objective:
          'Hablar de tus sueños y de las experiencias que te marcaron, combinando todo lo de la unidad.',
        intro: {
          explanation:
            'Il sogno es el sueño que imaginas (no el de dormir). Il mio sogno è + infinitivo cuenta lo que sueñas hacer: il mio sogno è vivere in Italia. Realizzare un sogno es «cumplir un sueño»: l’anno scorso ho realizzato un sogno. Ahora combinas todo: el passato prossimo para tus experiencias (non sono mai stato…, ho vissuto…, ho scelto…) y también para decir cuándo pasó (nel 2022 ho realizzato un sogno), con mai, già, più volte y per la prima volta.',
          examples: [
            { target: 'Il mio sogno è vivere in Italia.', base: 'Mi sueño es vivir en Italia.' },
            {
              target: 'L’anno scorso ho realizzato un sogno: ho visto le Dolomiti.',
              base: 'El año pasado cumplí un sueño: vi los Dolomitas.',
            },
          ],
        },
        takeaways: [
          'Hablas de tus sueños con il mio sogno è… y realizzare un sogno.',
          'Combinas el passato prossimo, mai, già y più volte para contar tu vida.',
        ],
        exercises: [
          ex.translationChoice(
            'realizzare un sogno',
            'cumplir un sueño',
            ['tener un sueño', 'dormir bien', 'olvidar un sueño'],
            ['it-realizzare-un-sogno'],
            { id: 'it.ex.idi6u4q7j4t3kp' },
          ),
          ex.matchPairs(
            [
              ['lingua', 'idioma'],
              ['indimenticabile', 'inolvidable'],
              ['ho scelto', 'elegí'],
              ['realizzare un sogno', 'cumplir un sueño'],
            ],
            ['it-lingua', 'it-indimenticabile', 'it-ho-scelto', 'it-realizzare-un-sogno'],
            { id: 'it.ex.z75oxh61p5o3jg' },
          ),
          ex.fillBlank(
            'Il mio ___ è vivere in Italia.',
            'Mi sueño es vivir en Italia.',
            'sogno',
            ['lingua', 'esperienza', 'viaggio'],
            ['it-realizzare-un-sogno'],
            {
              id: 'it.ex.9gxlfphuz4vllf',
              skill: 'vocabulary',
              explanation: 'Il mio sogno è + infinitivo: mi sueño es…',
            },
          ),
          ex.fillBlank(
            'L’anno scorso ho ___ un sogno: ho visto le Dolomiti.',
            'El año pasado cumplí un sueño: vi los Dolomitas.',
            'realizzato',
            ['realizzare', 'realizzo', 'realizza'],
            ['it-realizzare-un-sogno'],
            {
              id: 'it.ex.9yfys3s78g115i',
              explanation:
                'Después de ho va el participio: realizzato. L’anno scorso tiene fecha y el italiano igual usa el passato prossimo.',
            },
          ),
          ex.listenChoice(
            'Quest’anno voglio realizzare un sogno.',
            [
              'Quest’anno ho realizzato un sogno.',
              'L’anno scorso ho realizzato un sogno.',
              'Quest’anno voglio realizzare due sogni.',
            ],
            ['it-realizzare-un-sogno'],
            { id: 'it.ex.kjwu5zlkacw4da' },
          ),
          question(
            'it.ex.qizyiq6qk3q5av',
            RADIO,
            '¿En qué país no estuvo todavía Chiara?',
            'En Argentina, pero va a ir el año que viene',
            ['En Japón', 'En Islandia', 'En Italia'],
            ['it-ti-e-mai-capitato'],
            'Dice «Non sono ancora stata in Argentina, ma ci vado l’anno prossimo».',
          ),
          question(
            'it.ex.e34ehb5xcztzb8',
            EMAIL,
            '¿Qué le pregunta Sofia a Marta?',
            'Qué le gustó más cuando estuvo en Nápoles',
            ['Cuándo va a ir a Nápoles', 'Si alguna vez comió pizza frita', 'Dónde dormir'],
            ['it-mi-ha-sorpreso'],
            'Sofia escribe «Tu sei stata qui nel 2022, vero? Cosa ti è piaciuto di più?».',
          ),
          question(
            'it.ex.8l1gro1djqgo2c',
            FESTA,
            '¿Qué le propone Matteo a Lucía?',
            'Subir juntos a la torre el domingo',
            ['Comer tortellini el domingo', 'Visitar su universidad', 'Hablar español juntos'],
            ['it-piu-volte'],
            'Matteo dice «Io ci sono salito più volte. Se vuoi, domenica andiamo insieme», y Lucía responde «Volentieri!».',
          ),
          ex.translateWrite(
            'Nunca estuve en Japón, pero es mi sueño.',
            'Non sono mai stato in Giappone, ma è il mio sogno.',
            ['it-realizzare-un-sogno'],
            {
              id: 'it.ex.6v0l5zjl0mr7u3',
              acceptedAnswers: [
                'Non sono mai stata in Giappone, ma è il mio sogno.',
                'Non sono mai stato in Giappone ma è il mio sogno.',
                'Non sono mai stata in Giappone ma è il mio sogno.',
                'Non sono mai andato in Giappone, ma è il mio sogno.',
                'Non sono mai andata in Giappone, ma è il mio sogno.',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual è il tuo sogno?',
            'Di cuál es tu sueño (Il mio sogno è + infinitivo).',
            'Il mio sogno è vivere in Italia.',
            [
              'Il mio sogno è viaggiare.',
              'Il mio sogno è vedere il mare.',
              'Il mio sogno è parlare bene italiano.',
              'Il mio sogno è parlare italiano molto bene.',
              'Il mio sogno è andare in Giappone.',
              'Il mio sogno è vivere a Roma.',
            ],
            ['it-realizzare-un-sogno'],
            { id: 'it.ex.ll0bxt4ylkq74x' },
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

/** Participios de la unidad (y los del A2) tras avere o essere. */
const PARTICIPI =
  'vissuto|aperto|messo|detto|scelto|vinto|nato|nata|fatto|visto|letto|scritto|preso|chiuso|rotto|realizzato|stato|stata';

/** Tareas de escritura de la unidad (docs/IT_B1.md). */
export const IT_B1_U01_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.esperienza',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u01-l05',
    title: 'Una experiencia inolvidable',
    instructions:
      'Escribe sobre una experiencia inolvidable (real o inventada). Usa el passato prossimo con participios irregulares (ho vissuto, ho scelto, sono nato…), di si fue la primera vez o cuántas veces lo hiciste y qué te sorprendió.',
    prompts: ['Ti è mai capitato di realizzare un sogno?', 'Quando è stato e cosa ti ha sorpreso?'],
    requirements: [
      {
        id: 'perfect',
        label: 'Usas el passato prossimo (ho scelto, sono stata, ho visto…)',
        kind: 'pattern',
        patterns: [['ho|hai|ha|abbiamo|hanno|sono|sei|è|siamo', PARTICIPI]],
      },
      {
        id: 'times',
        label: 'Dices cuántas veces o si fue la primera (per la prima volta, più volte, mai…)',
        kind: 'pattern',
        patterns: [['prima', 'volta'], ['più', 'volte'], ['mai']],
      },
      ...common(5),
    ],
    model:
      'Il mio sogno è sempre stato andare sulle Dolomiti. Nel 2022 ho scelto di andare in montagna con mia sorella e ho realizzato il mio sogno. Sono stata in montagna per la prima volta nella mia vita. Mi ha sorpreso il freddo: a luglio! Non ho mai visto niente di così bello. È stata un’esperienza indimenticabile.',
    checklist: [
      'Uso el passato prossimo, también con fecha (nel 2022 ho scelto…).',
      'Uso participios irregulares: vissuto, scelto, detto, messo, vinto.',
      'Digo cómo me sentí: mi ha sorpreso, è stata indimenticabile.',
    ],
  },
];
