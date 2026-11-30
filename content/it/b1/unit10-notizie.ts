import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U10 «Noticias y medios» (docs/IT_B1.md §3): contar una noticia y transmitir lo que dijo,
 * contó o preguntó otra persona con el discurso indirecto: ha detto / ha spiegato / ha raccontato che +
 * cambio de tiempo (è → era, ho → avevo; el futuro pasa a condizionale passato: arriverà → ha detto che
 * sarebbe arrivato, sólo como apoyo), mi ha chiesto se (pregunta de sí o no), mi ha chiesto di +
 * infinitivo (pedido) y secondo + fuente (secondo il giornale).
 * Contraste con el español: chiedere es a la vez «preguntar» y «pedir»; el pedido va con di + infinitivo
 * (mi ha chiesto di aspettare), donde el español usa «que» + subjuntivo (me pidió que esperara). El
 * futuro en el pasado es condizionale passato (sarebbe arrivato), no el condicional simple del español
 * (llegaría). Falsos amigos: giornale es el diario (periódico), no el «jornal» (sueldo); titolo es
 * también el titular de una noticia.
 * Cultura: el telegiornale de la noche (TG1, TG delle otto), los temporales de otoño en Liguria, la
 * riunione di condominio con el amministratore, los diarios nacionales y locales.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'it.stim.b1-u10-radio',
  'En un noticiero de radio, Paolo habla desde el estudio con Elena, una periodista que está en Génova.',
  [
    ['Paolo', 'Buonasera. Apriamo con il temporale che da ieri sera colpisce la Liguria.'],
    ['Elena', 'Sì, Paolo. Qui a Genova piove da ieri sera e alcune strade sono chiuse.'],
    ['Paolo', 'Ci sono problemi anche per i treni?'],
    ['Elena', 'Purtroppo sì. Secondo le Ferrovie, molti treni regionali sono in ritardo.'],
    ['Paolo', 'E per domani?'],
    ['Elena', 'Il sindaco ha spiegato che domani le scuole resteranno chiuse.'],
    ['Paolo', 'Il governo ha annunciato aiuti per le famiglie?'],
    ['Elena', 'Non ancora. Il ministro ha detto che arriverà a Genova domani mattina.'],
  ],
  IT_B1_RATE,
);

const TITOLI = reading(
  'it.stim.b1-u10-titoli',
  'notice',
  'La portada de un diario en línea muestra los titulares del día.',
  [
    'Alluvione in Romagna: il governo annuncia aiuti per le famiglie.',
    'Milano: da lunedì i biglietti dell’autobus costano di più.',
    'Calcio: il Napoli vince a Torino e resta primo.',
    'Meteo: secondo gli esperti, nel fine settimana arriva il caldo.',
    'Cultura: a Venezia apre una mostra su Tiziano.',
  ],
  { title: 'I titoli di oggi' },
);

const TESTIMONE = dialogue(
  'it.stim.b1-u10-testimone',
  'En Cagliari, el periodista Marco entrevista a Silvia, que vio caer un árbol en la calle.',
  [
    ['Marco', 'Signora, lei ha visto cosa è successo?'],
    [
      'Silvia',
      'Sì, ero alla fermata dell’autobus. All’improvviso un albero è caduto sulla strada.',
    ],
    ['Marco', 'C’erano persone vicino all’albero?'],
    ['Silvia', 'Per fortuna no. C’era solo una macchina, ma dentro non c’era nessuno.'],
    ['Marco', 'E poi cosa è accaduto?'],
    ['Silvia', 'Un signore ha chiamato i vigili del fuoco e sono arrivati dopo dieci minuti.'],
    ['Marco', 'La polizia le ha chiesto qualcosa?'],
    ['Silvia', 'Sì, mi ha chiesto se avevo visto tutto e mi ha chiesto di aspettare un po’.'],
  ],
  IT_B1_RATE,
);

const RIUNIONE = reading(
  'it.stim.b1-u10-riunione',
  'message',
  'Laura le escribe a su esposo para resumirle la reunión de vecinos del edificio.',
  [
    'Ciao Dario, ti racconto la riunione di condominio.',
    'L’amministratore ha detto che i lavori sul tetto cominciano a marzo.',
    'Ha spiegato che costano tremila euro per ogni appartamento.',
    'La signora Bruni ha chiesto se si può pagare in tre volte, e lui ha risposto di sì.',
    'Poi Giorgio ha raccontato che durante il temporale è entrata acqua nel suo garage.',
    'Alla fine mi hanno chiesto di scrivere a tutti i vicini. Lo faccio stasera!',
  ],
  { from: 'Laura', to: 'Dario' },
);

export const IT_B1_U10: ItUnitDef = {
  names: [
    'Paolo',
    'Elena',
    'Genova',
    'Liguria',
    'Ferrovie',
    'Romagna',
    'Milano',
    'Napoli',
    'Torino',
    'Venezia',
    'Tiziano',
    'Marco',
    'Silvia',
    'Cagliari',
    'Laura',
    'Dario',
    'Bruni',
    'Giorgio',
    'Anna',
    'Luca',
    'Sara',
  ],
  support: [
    'annuncia',
    'vince',
    'meteo',
    'esperto',
    'arriva',
    'cultura',
    'mostra',
    'sindaco',
    'spiegare',
    'spiega',
    'apriamo',
    'colpisce',
    'resteranno',
    'annunciato',
    'ministro',
    'arriverà',
    'dentro',
    'accaduto',
    'vigile',
    'fuoco',
    'aspettare',
    'volevo',
    'chiede',
    'accade',
    'forte',
    'garage',
    'condominio',
    'amministratore',
    'tetto',
    'cominciano',
    'tremila',
    'durante',
    'arrivo',
  ],
  unit: {
    position: 10,
    title: 'Noticias y medios',
    titleEn: 'Notizie e media',
    description:
      'Cuenta noticias y transmite lo que te dijeron, contaron o preguntaron con el discurso indirecto (ha spiegato che, mi ha chiesto se, mi ha chiesto di) y cita la fuente con secondo.',
    emoji: '📰',
    objective:
      'Puedes contar una noticia, transmitir lo que dijo o preguntó otra persona y hablar de los medios que consultas.',
    grammar: {
      title: 'Discurso indirecto · chiedere se / chiedere di · secondo',
      explanation:
        'Para contar lo que dijo otra persona usas ha detto che, ha spiegato che o ha raccontato che. Como en español, el tiempo se mueve hacia el pasado: «Sono stanco» → ha detto che era stanco (dijo que estaba cansado); «Ho perso il treno» → ha raccontato che aveva perso il treno. Si lo que dijo sigue siendo verdad, también se puede dejar el presente (ha detto che domani piove). El futuro pasa a condizionale passato: «Arriverò domani» → ha detto che sarebbe arrivato il giorno dopo; ojo, en español decimos «dijo que llegaría», pero en italiano se usa la forma compuesta. Chiedere significa «preguntar» y también «pedir». Para una pregunta de sí o no se usa se: mi ha chiesto se ero libero (me preguntó si estaba libre); con una palabra interrogativa, se mantiene: mi ha chiesto dove abitavo. Para un pedido se usa di + infinitivo: mi ha chiesto di aspettare (me pidió que esperara), mientras el español usa «que» + subjuntivo. Para citar la fuente: secondo il giornale (según el diario), secondo gli esperti.',
      examples: [
        {
          target: 'Il sindaco ha spiegato che le scuole erano chiuse.',
          base: 'El alcalde explicó que las escuelas estaban cerradas.',
        },
        {
          target: 'Mi ha chiesto se avevo visto tutto.',
          base: 'Me preguntó si había visto todo.',
        },
        {
          target: 'Secondo il telegiornale, domani piove.',
          base: 'Según el noticiero, mañana llueve.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U10), con apoyo en español neutro; sin revisión nativa. Revisar: (1) la concordancia de tiempos: se acepta «ha detto che è stanco» en las respuestas abiertas (presente que sigue siendo verdad), pero el fill_blank marca «era»; confirmar que no confunde. (2) «Il ministro ha detto che arriverà» (futuro mantenido en el discurso de una noticia de radio, frecuente en periodismo) frente a la regla escolar «sarebbe arrivato», que sólo se explica: ¿está bien mostrar las dos? (3) Titulares sin artículo y en presente (il governo annuncia, il Napoli vince): estilo periodístico, confirmar naturalidad. (4) «Accadere» como palabra: en el habla es más frecuente «succedere» (ya enseñado); se presenta como más formal o periodístico. (5) «Riunione di condominio», «amministratore» y «pagare in tre volte» (en tres cuotas): ¿naturales? (6) «Titolo» traducido «titular» (también «título»). (7) «I vigili del fuoco» (bomberos) sólo en el estímulo. (8) «Mi hanno chiesto di scrivere» con sujeto impersonal.',
    },
    words: [
      w(
        'it-notizia',
        'notizia',
        'noticia',
        'Ho letto una bella notizia sul giornale.',
        'Leí una buena noticia en el diario.',
        ['media'],
        { acceptedTranslations: ['la noticia'], emoji: '📰' },
      ),
      w(
        'it-giornale',
        'giornale',
        'diario (periódico)',
        'Mio nonno legge il giornale ogni mattina.',
        'Mi abuelo lee el diario todas las mañanas.',
        ['media'],
        { acceptedTranslations: ['diario', 'periódico', 'el diario', 'el periódico'], emoji: '🗞️' },
      ),
      w(
        'it-articolo',
        'articolo',
        'artículo',
        'Ho letto un articolo sul cambiamento climatico.',
        'Leí un artículo sobre el cambio climático.',
        ['media'],
        { acceptedTranslations: ['el artículo'] },
      ),
      w(
        'it-giornalista',
        'giornalista',
        'periodista',
        'La giornalista ha parlato con molte persone.',
        'La periodista habló con muchas personas.',
        ['media', 'jobs'],
        { acceptedTranslations: ['el periodista', 'la periodista'], emoji: '🎤' },
      ),
      w(
        'it-titolo',
        'titolo',
        'titular',
        'Il titolo dell’articolo è molto lungo.',
        'El titular del artículo es muy largo.',
        ['media'],
        { acceptedTranslations: ['título', 'el titular'] },
      ),
      w(
        'it-telegiornale',
        'telegiornale',
        'noticiero',
        'Ogni sera guardo il telegiornale delle otto.',
        'Todas las noches veo el noticiero de las ocho.',
        ['media', 'culture'],
        {
          acceptedTranslations: ['el noticiero', 'noticias de la tele', 'telediario'],
          emoji: '📺',
        },
      ),
      w(
        'it-ha-spiegato-che',
        'ha spiegato che',
        'explicó que',
        'Il sindaco ha spiegato che le scuole erano chiuse.',
        'El alcalde explicó que las escuelas estaban cerradas.',
        ['reported-speech'],
        { acceptedTranslations: ['ha explicado que'] },
      ),
      w(
        'it-ha-raccontato-che',
        'ha raccontato che',
        'contó que',
        'Sara ha raccontato che il viaggio era bellissimo.',
        'Sara contó que el viaje era hermosísimo.',
        ['reported-speech'],
        { acceptedTranslations: ['ha contado que'] },
      ),
      w(
        'it-mi-ha-chiesto-se',
        'mi ha chiesto se',
        'me preguntó si',
        'Luca mi ha chiesto se ero libero sabato.',
        'Luca me preguntó si estaba libre el sábado.',
        ['reported-speech'],
        { acceptedTranslations: ['me ha preguntado si'] },
      ),
      w(
        'it-mi-ha-chiesto-di',
        'mi ha chiesto di',
        'me pidió que',
        'Il capo mi ha chiesto di scrivere un’email.',
        'El jefe me pidió que escribiera un correo.',
        ['reported-speech'],
        { acceptedTranslations: ['me ha pedido que', 'me pidió'] },
      ),
      w(
        'it-secondo',
        'secondo',
        'según',
        'Secondo il telegiornale, domani piove.',
        'Según el noticiero, mañana llueve.',
        ['media', 'connectors'],
      ),
      w(
        'it-accadere',
        'accadere',
        'ocurrir',
        'Cosa è accaduto ieri sera?',
        '¿Qué ocurrió anoche?',
        ['news', 'verbs'],
        { acceptedTranslations: ['suceder', 'pasar'] },
      ),
      w(
        'it-annunciare',
        'annunciare',
        'anunciar',
        'Il governo ha annunciato aiuti per le famiglie.',
        'El gobierno anunció ayudas para las familias.',
        ['news', 'verbs'],
      ),
      w(
        'it-alluvione',
        'alluvione',
        'inundación',
        'Dopo l’alluvione molte famiglie sono fuori casa.',
        'Después de la inundación muchas familias están fuera de su casa.',
        ['news', 'weather'],
        { acceptedTranslations: ['la inundación'], emoji: '🌊' },
      ),
      w(
        'it-temporale',
        'temporale',
        'tormenta',
        'Ieri sera c’è stato un forte temporale.',
        'Anoche hubo una tormenta fuerte.',
        ['news', 'weather'],
        { acceptedTranslations: ['la tormenta', 'temporal'], emoji: '⛈️' },
      ),
      w(
        'it-governo',
        'governo',
        'gobierno',
        'Il governo ha annunciato nuove regole.',
        'El gobierno anunció nuevas reglas.',
        ['news', 'society'],
        { acceptedTranslations: ['el gobierno'], emoji: '🏛️' },
      ),
      w(
        'it-testimone',
        'testimone',
        'testigo',
        'La polizia ha parlato con un testimone.',
        'La policía habló con un testigo.',
        ['news'],
        { acceptedTranslations: ['el testigo', 'la testigo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Le notizie di oggi',
        objective:
          'Hablar de los medios que usas para informarte: el diario, el noticiero, los artículos.',
        intro: {
          explanation:
            'La notizia es la noticia (le notizie, en plural). Il giornale es el diario o periódico: ojo, no tiene nada que ver con el «jornal» (sueldo). Il telegiornale es el noticiero de la tele; en Italia muchas familias lo miran a la hora de la cena. Un articolo es un artículo, il titolo es el titular (y también el título de un libro) y il / la giornalista es el periodista o la periodista: la palabra termina en -a para los dos. Se dice leggere il giornale y guardare il telegiornale; las noticias se leen sul giornale o sul cellulare.',
          examples: [
            {
              target: 'Mio nonno legge il giornale ogni mattina.',
              base: 'Mi abuelo lee el diario todas las mañanas.',
            },
            {
              target: 'Ogni sera guardo il telegiornale delle otto.',
              base: 'Todas las noches veo el noticiero de las ocho.',
            },
          ],
        },
        takeaways: [
          'Nombras los medios con giornale, telegiornale, articolo, titolo y notizia.',
          'Dices dónde te informas: leggo il giornale, guardo il telegiornale, leggo le notizie sul cellulare.',
        ],
        exercises: [
          ex.translationChoice('notizia', 'noticia', ['noche', 'nota', 'novela'], ['it-notizia'], {
            id: 'it.ex.mgl0hg2qwctkeo',
          }),
          ex.matchPairs(
            [
              ['notizia', 'noticia'],
              ['giornale', 'diario (periódico)'],
              ['telegiornale', 'noticiero'],
              ['titolo', 'titular'],
            ],
            ['it-notizia', 'it-giornale', 'it-telegiornale', 'it-titolo'],
            { id: 'it.ex.4bwzurbmxukzty' },
          ),
          ex.fillBlank(
            'Ogni sera guardo il ___ delle otto.',
            'Todas las noches veo el noticiero de las ocho.',
            'telegiornale',
            ['libro', 'titolo'],
            ['it-telegiornale'],
            {
              id: 'it.ex.e5es30sdy5vn6u',
              skill: 'vocabulary',
              explanation:
                'Il telegiornale es el noticiero de la tele: se dice guardare il telegiornale. El diario, en cambio, se lee (leggere il giornale).',
            },
          ),
          ex.fillBlank(
            'Ho letto un ___ molto interessante sul giornale.',
            'Leí un artículo muy interesante en el diario.',
            'articolo',
            ['telegiornale', 'giornalista'],
            ['it-articolo', 'it-giornale'],
            {
              id: 'it.ex.gf72sfcw9qtqrw',
              skill: 'vocabulary',
              explanation:
                'En el diario se lee un articolo (artículo). Il telegiornale se mira en la tele y il giornalista es una persona.',
            },
          ),
          ex.listenChoice(
            'Ho letto la notizia sul giornale.',
            [
              'Ho letto la notizia sul cellulare.',
              'Ho sentito la notizia al telegiornale.',
              'Ho letto le notizie sul giornale.',
            ],
            ['it-notizia', 'it-giornale'],
            { id: 'it.ex.adtzcffo9ry69g' },
          ),
          ex.translationChoice(
            'giornalista',
            'periodista',
            ['jornalero', 'diario', 'abogado'],
            ['it-giornalista'],
            { id: 'it.ex.5h8lgg46ddgfpj' },
          ),
          question(
            'it.ex.gjmz2xoxckb36j',
            TITOLI,
            '¿Qué cambia en Milán desde el lunes?',
            'Los boletos del autobús cuestan más',
            [
              'Los autobuses son gratis',
              'Abre una exposición nueva',
              'Hay aguaceros todo el fin de semana',
            ],
            ['it-titolo', 'it-notizia'],
            'El titular dice: «Milano: da lunedì i biglietti dell’autobus costano di più».',
          ),
          question(
            'it.ex.tbreivu2ljx9py',
            TITOLI,
            '¿Qué dicen los expertos sobre el fin de semana?',
            'Que va a llegar el calor',
            ['Que va a llover mucho', 'Que va a nevar en Venecia', 'Que va a hacer frío'],
            ['it-titolo', 'it-secondo', 'it-alluvione', 'it-governo', 'it-annunciare'],
            'El titular dice: «Meteo: secondo gli esperti, nel fine settimana arriva il caldo».',
          ),
          ex.translateWrite(
            'Leo el diario todas las mañanas.',
            'Leggo il giornale ogni mattina.',
            ['it-giornale'],
            {
              id: 'it.ex.duq6ln8tbznqhe',
              acceptedAnswers: [
                'Ogni mattina leggo il giornale.',
                'Leggo il giornale tutte le mattine.',
                'Tutte le mattine leggo il giornale.',
                'Io leggo il giornale ogni mattina.',
              ],
            },
          ),
          ex.shortAnswer(
            'Dove leggi le notizie?',
            'Di dónde lees las noticias (sul giornale, sul cellulare…).',
            'Leggo le notizie sul cellulare.',
            [
              'Le leggo sul cellulare.',
              'Sul cellulare.',
              'Leggo le notizie sul giornale.',
              'Le leggo sul giornale.',
              'Sul giornale.',
              'Leggo le notizie sul portatile.',
              'Guardo il telegiornale.',
            ],
            ['it-notizia', 'it-giornale'],
            { id: 'it.ex.jcqpysw8298ygv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ha spiegato che…',
        objective:
          'Transmitir lo que dijo, explicó o contó otra persona y citar la fuente con secondo.',
        intro: {
          explanation:
            'Para contar lo que dijo alguien usas ha detto che, ha spiegato che (explicó que) o ha raccontato che (contó que). Como en español, el presente pasa a imperfetto: «Sono stanco» → Marco ha detto che era stanco (dijo que estaba cansado); «Il viaggio è bellissimo» → ha raccontato che il viaggio era bellissimo. Si la información sigue siendo verdad, el presente también es correcto: ha detto che domani piove. Secondo + fuente es «según»: secondo il giornale, secondo gli esperti, secondo Elena. Ya conoces secondo me (para mí): es la misma palabra.',
          examples: [
            {
              target: 'Marco ha detto che era stanco.',
              base: 'Marco dijo que estaba cansado.',
            },
            {
              target: 'Secondo il giornale, domani piove.',
              base: 'Según el diario, mañana llueve.',
            },
          ],
        },
        takeaways: [
          'Transmites lo que dijo alguien con ha detto / ha spiegato / ha raccontato che + imperfetto.',
          'Citas la fuente de una noticia con secondo (secondo il giornale).',
        ],
        exercises: [
          ex.translationChoice(
            'ha spiegato che',
            'explicó que',
            ['va a explicar que', 'preguntó si', 'esperó que'],
            ['it-ha-spiegato-che'],
            { id: 'it.ex.b8ci0kgjut9dcf' },
          ),
          ex.matchPairs(
            [
              ['ha spiegato che', 'explicó que'],
              ['ha raccontato che', 'contó que'],
              ['secondo', 'según'],
              ['notizia', 'noticia'],
            ],
            ['it-ha-spiegato-che', 'it-ha-raccontato-che', 'it-secondo', 'it-notizia'],
            { id: 'it.ex.uiczz83ux7fus6' },
          ),
          ex.fillBlank(
            'Marco ha detto che ___ stanco.',
            'Marco dijo que estaba cansado.',
            'era',
            ['sono', 'sei'],
            ['it-ha-spiegato-che'],
            {
              id: 'it.ex.qgiugljy93st4z',
              explanation:
                '«Sono stanco», dijo Marco. Al contarlo, el presente pasa a imperfetto y a la tercera persona: ha detto che era stanco, como «dijo que estaba cansado».',
            },
          ),
          ex.fillBlank(
            'Il sindaco ha ___ che domani le scuole sono chiuse.',
            'El alcalde explicó que mañana las escuelas están cerradas.',
            'spiegato',
            ['spiegare', 'spiega'],
            ['it-ha-spiegato-che'],
            {
              id: 'it.ex.1vohyv2u0gu2f1',
              explanation:
                'Después de ha va el participio: ha spiegato (explicó). Spiegare es el infinitivo y spiega, el presente.',
            },
          ),
          ex.fillBlank(
            '___ il giornale, domani piove.',
            'Según el diario, mañana llueve.',
            'Secondo',
            ['Dopo', 'Senza'],
            ['it-secondo', 'it-giornale'],
            {
              id: 'it.ex.vckopxsnjabww0',
              skill: 'vocabulary',
              explanation:
                'Secondo + fuente es «según»: secondo il giornale, secondo gli esperti. Es la misma palabra de secondo me.',
            },
          ),
          ex.listenChoice(
            'Ha raccontato che il viaggio era bellissimo.',
            [
              'Ha detto che il viaggio era bellissimo.',
              'Ha raccontato che il viaggio è bellissimo.',
              'Ha raccontato che la vacanza era bellissima.',
            ],
            ['it-ha-raccontato-che'],
            { id: 'it.ex.wp837py5a8jezo' },
          ),
          question(
            'it.ex.7j1jrlfneicr4c',
            RADIO,
            '¿Qué explicó el alcalde de Génova?',
            'Que mañana las escuelas van a estar cerradas',
            [
              'Que mañana no va a llover',
              'Que los trenes funcionan bien',
              'Que el ministro ya llegó',
            ],
            ['it-ha-spiegato-che', 'it-temporale', 'it-secondo', 'it-governo', 'it-annunciare'],
            'Elena dice: «Il sindaco ha spiegato che domani le scuole resteranno chiuse».',
          ),
          question(
            'it.ex.1x410ldwasfhtf',
            RADIO,
            '¿Qué pasa con los trenes, según la empresa de ferrocarriles?',
            'Muchos trenes regionales van con retraso',
            [
              'Todos los trenes están cancelados',
              'Los trenes son gratis por la tormenta',
              'Los trenes funcionan con normalidad',
            ],
            ['it-secondo', 'it-temporale'],
            'Elena dice: «Secondo le Ferrovie, molti treni regionali sono in ritardo».',
          ),
          ex.translateWrite(
            'Según el diario, mañana llueve.',
            'Secondo il giornale, domani piove.',
            ['it-secondo', 'it-giornale'],
            {
              id: 'it.ex.wr5yq20zdv2jxj',
              acceptedAnswers: [
                'Secondo il giornale domani piove.',
                'Secondo il giornale, domani pioverà.',
                'Secondo il giornale domani pioverà.',
              ],
            },
          ),
          ex.shortAnswer(
            '«Sono stanco», dice Marco. Cosa ha detto Marco?',
            'Cuenta lo que dijo Marco en estilo indirecto (Marco ha detto che…).',
            'Marco ha detto che era stanco.',
            ['Ha detto che era stanco.', 'Marco ha detto che è stanco.', 'Ha detto che è stanco.'],
            ['it-ha-spiegato-che'],
            { id: 'it.ex.wm9q3qqbo8k9j1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Mi ha chiesto se…',
        objective: 'Contar lo que te preguntaron o te pidieron con chiedere se y chiedere di.',
        intro: {
          explanation:
            'Chiedere significa «preguntar» y también «pedir». Si alguien te hizo una pregunta de sí o no, usas se: «Sei libero sabato?» → mi ha chiesto se ero libero sabato (me preguntó si estaba libre el sábado). Si te pidió algo, usas di + infinitivo: «Aspetta un po’!» → mi ha chiesto di aspettare un po’ (me pidió que esperara un poco). En español el pedido va con «que» + subjuntivo; en italiano, con di + infinitivo, mucho más simple. Il / la testimone es el testigo o la testigo de un hecho.',
          examples: [
            {
              target: 'Luca mi ha chiesto se ero libero sabato.',
              base: 'Luca me preguntó si estaba libre el sábado.',
            },
            {
              target: 'Il capo mi ha chiesto di scrivere un’email.',
              base: 'El jefe me pidió que escribiera un correo.',
            },
          ],
        },
        takeaways: [
          'Cuentas una pregunta con mi ha chiesto se + imperfetto.',
          'Cuentas un pedido con mi ha chiesto di + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'mi ha chiesto se',
            'me preguntó si',
            ['me pidió que', 'me dijo que', 'me contestó que'],
            ['it-mi-ha-chiesto-se'],
            { id: 'it.ex.pfa88vmvo4i46c' },
          ),
          ex.translationChoice(
            'mi ha chiesto di',
            'me pidió que',
            ['me preguntó si', 'me habló de', 'me contó que'],
            ['it-mi-ha-chiesto-di'],
            { id: 'it.ex.rj1l4vw1h4drf4' },
          ),
          ex.fillBlank(
            'Mi ha chiesto ___ avevo visto tutto.',
            'Me preguntó si había visto todo.',
            'se',
            ['di', 'per'],
            ['it-mi-ha-chiesto-se'],
            {
              id: 'it.ex.x5o3rck4jvb9ht',
              explanation:
                'Es una pregunta de sí o no («Ha visto tutto?»), así que va con se: mi ha chiesto se… Di va con un pedido + infinitivo.',
            },
          ),
          ex.fillBlank(
            'Il capo mi ha chiesto di ___ un’email.',
            'El jefe me pidió que escribiera un correo.',
            'scrivere',
            ['scrivo', 'scritto'],
            ['it-mi-ha-chiesto-di'],
            {
              id: 'it.ex.fdugjf0kgepn34',
              explanation:
                'Después de chiedere di va el infinitivo: mi ha chiesto di scrivere. En español decimos «que escribiera», con subjuntivo.',
            },
          ),
          ex.listenChoice(
            'Mi ha chiesto se ero libero sabato.',
            [
              'Mi ha chiesto se ero libero domenica.',
              'Mi ha detto che ero libero sabato.',
              'Ti ha chiesto se eri libero sabato.',
            ],
            ['it-mi-ha-chiesto-se'],
            { id: 'it.ex.xghaqi74tuiorf' },
          ),
          ex.translationChoice(
            'testimone',
            'testigo',
            ['testamento', 'turista', 'vecino'],
            ['it-testimone'],
            { id: 'it.ex.s6g21mvg4ca9cr' },
          ),
          question(
            'it.ex.p1vcdufybl5bov',
            TESTIMONE,
            '¿Qué vio Silvia desde la parada del autobús?',
            'Un árbol que cayó sobre la calle',
            [
              'Un choque entre dos autos',
              'Un autobús que se descompuso',
              'Un incendio en una casa',
            ],
            ['it-testimone', 'it-accadere', 'it-mi-ha-chiesto-se', 'it-mi-ha-chiesto-di'],
            'Silvia cuenta: «ero alla fermata dell’autobus. All’improvviso un albero è caduto sulla strada».',
          ),
          question(
            'it.ex.s7e48g7qpga0r8',
            TESTIMONE,
            '¿Qué le pidió la policía a Silvia?',
            'Que esperara un poco',
            ['Que llamara a los bomberos', 'Que moviera el auto', 'Que se fuera a su casa'],
            ['it-mi-ha-chiesto-di', 'it-mi-ha-chiesto-se'],
            'Silvia dice: «mi ha chiesto se avevo visto tutto e mi ha chiesto di aspettare un po’». Chiedere di + infinitivo es un pedido.',
          ),
          ex.translateWrite(
            'Me preguntó si quería un café.',
            'Mi ha chiesto se volevo un caffè.',
            ['it-mi-ha-chiesto-se'],
            {
              id: 'it.ex.aajuj76ibo44uz',
              acceptedAnswers: [
                'Lui mi ha chiesto se volevo un caffè.',
                'Lei mi ha chiesto se volevo un caffè.',
              ],
            },
          ),
          ex.shortAnswer(
            '«Puoi chiudere la finestra?», chiede Anna. Cosa ti ha chiesto Anna?',
            'Cuenta lo que te pidió Anna (Anna mi ha chiesto di…).',
            'Anna mi ha chiesto di chiudere la finestra.',
            ['Mi ha chiesto di chiudere la finestra.', 'Di chiudere la finestra.'],
            ['it-mi-ha-chiesto-di'],
            { id: 'it.ex.h2b7kwl1nrvdyr' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Cos’è accaduto?',
        objective: 'Contar una noticia: qué ocurrió, dónde y qué anunció el gobierno.',
        intro: {
          explanation:
            'Accadere es «ocurrir»: es más formal que succedere (que ya conoces) y se usa mucho en las noticias. Como succedere, va con essere: cosa è accaduto? (¿qué ocurrió?). Il temporale es la tormenta (con lluvia, truenos y viento) y l’alluvione, la inundación; las dos son masculino y femenino: il temporale, l’alluvione (la). Annunciare es anunciar: il governo ha annunciato aiuti (el gobierno anunció ayudas). Los titulares suelen ir en presente y sin artículo: «Alluvione in Romagna: il governo annuncia aiuti».',
          examples: [
            {
              target: 'Ieri sera c’è stato un forte temporale.',
              base: 'Anoche hubo una tormenta fuerte.',
            },
            {
              target: 'Il governo ha annunciato aiuti per le famiglie.',
              base: 'El gobierno anunció ayudas para las familias.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué ocurrió con accadere (è accaduto) y nombras temporale y alluvione.',
          'Dices qué anunció el governo con ha annunciato.',
        ],
        exercises: [
          ex.translationChoice(
            'alluvione',
            'inundación',
            ['incendio', 'sequía', 'terremoto'],
            ['it-alluvione'],
            { id: 'it.ex.9k3qzenjjivo2s' },
          ),
          ex.matchPairs(
            [
              ['temporale', 'tormenta'],
              ['alluvione', 'inundación'],
              ['governo', 'gobierno'],
              ['annunciare', 'anunciar'],
            ],
            ['it-temporale', 'it-alluvione', 'it-governo', 'it-annunciare'],
            { id: 'it.ex.7wncgqfiu05ao3' },
          ),
          ex.fillBlank(
            'Il ___ ha annunciato aiuti per le famiglie.',
            'El gobierno anunció ayudas para las familias.',
            'governo',
            ['temporale', 'titolo'],
            ['it-governo', 'it-annunciare'],
            {
              id: 'it.ex.mf76tjsvn7cket',
              skill: 'vocabulary',
              explanation:
                'Quien anuncia ayudas es il governo (el gobierno). Il temporale es una tormenta e il titolo, un titular.',
            },
          ),
          ex.fillBlank(
            'Cosa è ___ ieri sera?',
            '¿Qué ocurrió anoche?',
            'accaduto',
            ['accadere', 'accade'],
            ['it-accadere'],
            {
              id: 'it.ex.zhcodj2ouz7sm3',
              explanation:
                'Accadere va con essere, como succedere: è accaduto (ocurrió). Accadere es el infinitivo y accade, el presente.',
            },
          ),
          ex.listenChoice(
            'Ieri sera c’è stato un forte temporale.',
            [
              'Ieri sera c’è stata una forte alluvione.',
              'Stasera ci sarà un forte temporale.',
              'Ieri mattina c’è stato un forte temporale.',
            ],
            ['it-temporale'],
            { id: 'it.ex.2c060z04hl8ht3' },
          ),
          ex.orderWords(
            'Il governo ha annunciato aiuti per le famiglie.',
            'El gobierno anunció ayudas para las familias.',
            ['it-governo', 'it-annunciare'],
            { id: 'it.ex.nqzlbeco5oaloa' },
          ),
          question(
            'it.ex.jou21ymvtosxr8',
            TESTIMONE,
            '¿Había gente cerca del árbol?',
            'No, sólo un auto sin nadie adentro',
            [
              'Sí, un señor que esperaba el autobús',
              'Sí, unos niños que salían de la escuela',
              'No se sabe, Silvia no lo vio',
            ],
            ['it-accadere', 'it-testimone'],
            'Silvia dice: «Per fortuna no. C’era solo una macchina, ma dentro non c’era nessuno».',
          ),
          question(
            'it.ex.x40ojdvm08j7lq',
            RADIO,
            '¿Qué dijo el ministro?',
            'Que va a llegar a Génova mañana por la mañana',
            [
              'Que ya anunció ayudas para las familias',
              'Que las escuelas van a abrir mañana',
              'Que no va a ir a Génova',
            ],
            ['it-governo', 'it-annunciare', 'it-temporale'],
            'Paolo pregunta si el gobierno anunció ayudas y Elena responde: «Non ancora. Il ministro ha detto che arriverà a Genova domani mattina».',
          ),
          ex.translateWrite(
            'Ayer hubo una inundación en Liguria.',
            'Ieri c’è stata un’alluvione in Liguria.',
            ['it-alluvione'],
            {
              id: 'it.ex.wvfq5tbqlny4fv',
              acceptedAnswers: [
                "Ieri c'è stata un'alluvione in Liguria.",
                'In Liguria ieri c’è stata un’alluvione.',
                "In Liguria ieri c'è stata un'alluvione.",
              ],
            },
          ),
          ex.shortAnswer(
            'Hai mai visto un temporale molto forte?',
            'Responde si alguna vez viste una tormenta muy fuerte.',
            'Sì, ho visto un temporale molto forte.',
            [
              'Sì, una volta.',
              'Sì, l’anno scorso.',
              "Sì, l'anno scorso.",
              'No, mai.',
              'No, non ho mai visto un temporale molto forte.',
            ],
            ['it-temporale'],
            { id: 'it.ex.1sqvje3ddjb1le' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ti racconto la riunione',
        objective:
          'Resumir para otra persona lo que se dijo, se preguntó y se pidió en una reunión.',
        intro: {
          explanation:
            'Para resumir una conversación combinas todo: ha detto che / ha spiegato che (lo que alguien informó), ha raccontato che (lo que contó), ha chiesto se (lo que preguntó) y ha chiesto di + infinitivo (lo que pidió). El verbo de introducción va en passato prossimo y lo que se cuenta, en presente si sigue siendo verdad (i lavori cominciano a marzo) o en imperfetto o trapassato si es pasado (è entrata acqua, aveva visto). Con varias personas: mi hanno chiesto di scrivere (me pidieron que escribiera).',
          examples: [
            {
              target: 'L’amministratore ha detto che i lavori cominciano a marzo.',
              base: 'El administrador dijo que las obras empiezan en marzo.',
            },
            {
              target: 'Mi hanno chiesto di scrivere a tutti i vicini.',
              base: 'Me pidieron que les escribiera a todos los vecinos.',
            },
          ],
        },
        takeaways: [
          'Resumes una reunión con ha detto, ha spiegato, ha raccontato y ha chiesto.',
          'Eliges se para las preguntas y di + infinitivo para los pedidos.',
        ],
        exercises: [
          ex.translationChoice(
            'ha raccontato che',
            'contó que',
            ['contestó que', 'contaba con', 'preguntó si'],
            ['it-ha-raccontato-che'],
            { id: 'it.ex.r50o6qy3id2l94' },
          ),
          ex.matchPairs(
            [
              ['ha raccontato che', 'contó que'],
              ['mi ha chiesto di', 'me pidió que'],
              ['testimone', 'testigo'],
              ['titolo', 'titular'],
            ],
            ['it-ha-raccontato-che', 'it-mi-ha-chiesto-di', 'it-testimone', 'it-titolo'],
            { id: 'it.ex.o0fm3qeo1howt1' },
          ),
          ex.fillBlank(
            'Giorgio ha ___ che è entrata acqua nel garage.',
            'Giorgio contó que entró agua en el garaje.',
            'raccontato',
            ['raccontare', 'racconta'],
            ['it-ha-raccontato-che'],
            {
              id: 'it.ex.zagi40xg9bf5tk',
              explanation:
                'Después de ha va el participio: ha raccontato (contó). Raccontare es el infinitivo y racconta, el presente.',
            },
          ),
          ex.fillBlank(
            'La signora ha chiesto ___ si può pagare in tre volte.',
            'La señora preguntó si se puede pagar en tres cuotas.',
            'se',
            ['di', 'che'],
            ['it-mi-ha-chiesto-se'],
            {
              id: 'it.ex.efviccavtyhszn',
              explanation:
                'La señora hizo una pregunta de sí o no («Si può pagare in tre volte?»), así que va con se.',
            },
          ),
          ex.listenChoice(
            'Il giornalista ha parlato con un testimone.',
            [
              'Il giornalista ha parlato con due testimoni.',
              'La giornalista ha parlato con un testimone.',
              'Il giornalista ha scritto a un testimone.',
            ],
            ['it-giornalista', 'it-testimone'],
            { id: 'it.ex.77z4r49hc37lc2' },
          ),
          question(
            'it.ex.igf5fpz6e1wvwt',
            RIUNIONE,
            '¿Cuándo empiezan las obras en el techo?',
            'En marzo',
            ['En tres meses', 'Durante la próxima tormenta', 'Esta noche'],
            ['it-ha-spiegato-che', 'it-ha-raccontato-che', 'it-temporale'],
            'Laura escribe: «L’amministratore ha detto che i lavori sul tetto cominciano a marzo».',
          ),
          question(
            'it.ex.hpyy381o24p72x',
            RIUNIONE,
            '¿Qué preguntó la señora Bruni?',
            'Si se puede pagar en tres cuotas',
            [
              'Cuánto cuestan las obras',
              'Si entró agua en su garaje',
              'Quién va a escribir a los vecinos',
            ],
            ['it-mi-ha-chiesto-se', 'it-mi-ha-chiesto-di'],
            'Laura escribe: «La signora Bruni ha chiesto se si può pagare in tre volte, e lui ha risposto di sì».',
          ),
          question(
            'it.ex.m4a94q5ybnbne0',
            RIUNIONE,
            '¿Qué le pidieron a Laura?',
            'Que les escribiera a todos los vecinos',
            ['Que pagara las obras', 'Que hablara con Giorgio', 'Que fuera a la próxima reunión'],
            ['it-mi-ha-chiesto-di'],
            'Laura escribe: «Alla fine mi hanno chiesto di scrivere a tutti i vicini».',
          ),
          ex.translateWrite(
            'El periodista contó que la tormenta fue muy fuerte.',
            'Il giornalista ha raccontato che il temporale è stato molto forte.',
            ['it-ha-raccontato-che', 'it-giornalista', 'it-temporale'],
            {
              id: 'it.ex.c2me7wtp64ifsx',
              acceptedAnswers: [
                'Il giornalista ha raccontato che il temporale era molto forte.',
                'La giornalista ha raccontato che il temporale è stato molto forte.',
                'La giornalista ha raccontato che il temporale era molto forte.',
              ],
            },
          ),
          ex.shortAnswer(
            '«Domani arrivo alle otto», dice Luca. Cosa ha detto Luca?',
            'Cuenta lo que dijo Luca en estilo indirecto (Luca ha detto che…).',
            'Luca ha detto che domani arriva alle otto.',
            [
              'Ha detto che domani arriva alle otto.',
              'Luca ha detto che domani arrivava alle otto.',
              'Ha detto che domani arrivava alle otto.',
            ],
            ['it-ha-spiegato-che'],
            { id: 'it.ex.8qbdl9e5jqs4p8' },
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
export const IT_B1_U10_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.racconto',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u10-l05',
    title: 'Lo que te contaron',
    instructions:
      'Cuenta una conversación reciente con un amigo o una amiga (real o inventada): qué te contó o te explicó (ha detto che, ha raccontato che + imperfetto), qué te preguntó (mi ha chiesto se) y qué te pidió (mi ha chiesto di + infinitivo).',
    prompts: ['Chi ti ha raccontato una notizia?', 'Cosa ti ha detto? Cosa ti ha chiesto?'],
    requirements: [
      {
        id: 'reported',
        label: 'Cuentas lo que dijo con ha detto / ha spiegato / ha raccontato che',
        kind: 'pattern',
        patterns: [['ha|hanno', 'detto|spiegato|raccontato', 'che']],
      },
      {
        id: 'asked',
        label: 'Cuentas una pregunta o un pedido con chiesto se / chiesto di',
        kind: 'pattern',
        patterns: [['chiesto', 'se|di']],
      },
      ...common(5),
    ],
    model:
      'Ieri ho parlato con la mia amica Sara. Mi ha raccontato che il suo capo le ha offerto un nuovo lavoro a Milano. Ha detto che era molto contenta, ma anche un po’ stanca della sua città. Mi ha chiesto se volevo andare con lei a Milano sabato. Mi ha chiesto anche di scrivere un’email al suo capo. Le ho detto di sì!',
    checklist: [
      'Uso ha detto / ha raccontato che y paso el presente a imperfetto (era, aveva).',
      'Cuento las preguntas con mi ha chiesto se y los pedidos con mi ha chiesto di + infinitivo.',
      'Digo quién me lo contó y cuándo.',
    ],
  },
];
