import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U2 «Hábitos y pasatiempos» (docs/IT_B1.md §3): verbos con preposición + infinitivo
 * (cominciare a, continuare a, smettere di, tornare a, imparare a), da quanto tempo? + presente (studio
 * italiano da due anni), ci vuole / ci vogliono + tiempo y los reflexivos del tiempo libre (allenarsi,
 * rilassarsi, annoiarsi, iscriversi). Stare per + infinitivo se nombra en la gramática.
 * Contraste con el español: «llevo dos años estudiando» se dice con presente + da (studio da due anni);
 * «dejar de» es smettere di y «volver a» es tornare a (sono tornato a suonare); «se necesita / se
 * tarda» es ci vuole con singular y ci vogliono con plural (ci vogliono due ore). Los reflexivos van
 * con essere en el pasado (mi sono iscritta).
 * Cultura: el parco del Valentino de Torino, la maratón de Roma, los centros culturales con cursos para
 * adultos, la pallavolo (vóley), muy popular en Italia.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PALESTRA = dialogue(
  'it.stim.b1-u2-palestra',
  'Dos amigos de Torino, Davide y Elena, hablan del gimnasio.',
  [
    ['Davide', 'Elena, da quanto tempo vai in palestra?'],
    ['Elena', 'Da sei mesi. Ho cominciato a gennaio e adesso mi alleno tre volte a settimana.'],
    ['Davide', 'Io ho smesso di andarci l’anno scorso. Mi annoiavo troppo.'],
    ['Elena', 'Perché non provi a nuotare? In piscina mi rilasso moltissimo.'],
    ['Davide', 'Non so nuotare bene… Ci vuole molto tempo per imparare?'],
    ['Elena', 'No, ci vogliono due o tre mesi. Puoi iscriverti a un corso la sera.'],
    ['Davide', 'Va bene, ci provo! Ma continuo a correre la domenica al parco del Valentino.'],
    ['Elena', 'Bravo! Così non smetti di fare sport.'],
  ],
  IT_B1_RATE,
);

const CENTRO = reading(
  'it.stim.b1-u2-centro',
  'notice',
  'Cartel de un centro cultural de Perugia con los cursos del año.',
  [
    'Corsi per adulti da ottobre a maggio.',
    'Pittura: impara a dipingere con i colori a olio. Il lunedì dalle 18 alle 20.',
    'Nuoto: corsi per tutti nella piscina comunale, il mercoledì e il venerdì.',
    'Teatro: cerchiamo persone per una nuova squadra di attori. Non ci vuole esperienza!',
    'Per iscriversi basta venire in segreteria a settembre.',
    'Il primo incontro è gratis.',
  ],
  { title: 'Centro culturale San Pietro – Perugia' },
);

const MARATONA = dialogue(
  'it.stim.b1-u2-maratona',
  'Un periodista entrevista a Valentina antes de la maratón de Roma.',
  [
    ['Giornalista', 'Valentina, da quanto tempo corri?'],
    ['Valentina', 'Corro da dieci anni. Ho cominciato a correre dopo l’università.'],
    ['Giornalista', 'Quante ore ti ci vogliono per finire la maratona?'],
    ['Valentina', 'Quasi quattro ore. Non sono velocissima!'],
    ['Giornalista', 'Ti alleni ogni giorno?'],
    [
      'Valentina',
      'No, mi alleno quattro volte a settimana. Il lunedì nuoto e il venerdì mi riposo.',
    ],
    ['Giornalista', 'E non ti annoi mai?'],
    [
      'Valentina',
      'Mai! Correre è la mia abitudine preferita: continuo a farlo anche quando piove.',
    ],
  ],
  IT_B1_RATE,
);

const FORUM = reading(
  'it.stim.b1-u2-forum',
  'post',
  'En un foro, varias personas cuentan qué pasatiempo empezaron este año.',
  [
    'Paolo: Ho cominciato a dipingere a marzo. Dipingo il fine settimana e mi rilasso moltissimo.',
    'Anna: Io mi sono iscritta a una squadra di pallavolo. Ci alleniamo il martedì e il giovedì.',
    'Luca: Ho smesso di guardare la TV la sera: adesso leggo un libro prima di dormire.',
    'Marta: Continuo a fare yoga, ma ho cominciato anche a cucinare dolci. Ci vuole pazienza!',
    'Giorgio: Sono tornato a suonare la chitarra dopo vent’anni!',
  ],
  { title: 'Che passatempo hai cominciato quest’anno?' },
);

export const IT_B1_U02: ItUnitDef = {
  names: [
    'Davide',
    'Elena',
    'Valentina',
    'Giornalista',
    'Paolo',
    'Anna',
    'Luca',
    'Marta',
    'Giorgio',
    'Sara',
    'Torino',
    'Valentino',
    'Perugia',
    'San Pietro',
    'Roma',
    'TV',
  ],
  support: [
    'alleno',
    'alleni',
    'alleniamo',
    'andarci',
    'annoiavo',
    'annoio',
    'annoi',
    'rilasso',
    'moltissimo',
    'so',
    'iscriverti',
    'iscritta',
    'iscrivo',
    'iscrivere',
    'parco',
    'bravo',
    'smetti',
    'corri',
    'corro',
    'correndo',
    'maratona',
    'velocissima',
    'nuoto',
    'preferita',
    'farlo',
    'marzo',
    'dipingo',
    'pallavolo',
    'pazienza',
    'suonare',
    'chitarra',
    'fumare',
    'rilassarti',
    'rilassarmi',
    'culturale',
    'adulti',
    'ottobre',
    'pittura',
    'impara',
    'olio',
    'comunale',
    'teatro',
    'cerchiamo',
    'attori',
    'basta',
    'segreteria',
    'settembre',
    'incontro',
    'gratis',
    'gioco',
    'arrivare',
  ],
  unit: {
    position: 2,
    title: 'Hábitos y pasatiempos',
    titleEn: 'Abitudini e passatempi',
    description:
      'Habla de tus costumbres y pasatiempos, di desde cuándo haces algo (da quanto tempo?), qué empezaste o dejaste de hacer (ho cominciato a, ho smesso di) y cuánto tiempo se necesita (ci vuole, ci vogliono).',
    emoji: '🎨',
    objective:
      'Puedes hablar de tus costumbres y pasatiempos, decir desde cuándo haces algo y qué dejaste o empezaste a hacer.',
    grammar: {
      title: 'Verbo + a / di + infinitivo · da + presente · ci vuole / ci vogliono',
      explanation:
        'Muchos verbos van con una preposición antes del infinitivo, y conviene aprenderlos juntos: cominciare a (empezar a), continuare a (seguir + gerundio: continuo a correre = sigo corriendo), imparare a (aprender a), tornare a (volver a: sono tornato a suonare), pero smettere di (dejar de: ho smesso di fumare). Para decir desde cuándo haces algo que todavía sigue, el italiano usa el presente + da, donde el español usa «llevar» o «hace… que»: studio italiano da due anni (llevo dos años estudiando italiano), da quanto tempo corri? (¿desde hace cuánto corres?). Si ya terminó, va el passato prossimo + per o fa: ho corso per due anni, ho smesso due anni fa. Ci vuole / ci vogliono expresan el tiempo o lo que hace falta: ci vuole un’ora (se tarda una hora), ci vogliono due mesi (se necesitan dos meses); el verbo concuerda con lo que se necesita. Stare per + infinitivo es «estar a punto de»: sto per uscire. Los reflexivos del tiempo libre (allenarsi, rilassarsi, annoiarsi, iscriversi) llevan el pronombre (mi alleno, ti annoi) y en pasado van con essere: mi sono iscritta.',
      examples: [
        {
          target: 'Studio italiano da due anni.',
          base: 'Llevo dos años estudiando italiano.',
        },
        { target: 'Ho smesso di fumare a gennaio.', base: 'Dejé de fumar en enero.' },
        {
          target: 'Per imparare a nuotare ci vogliono due o tre mesi.',
          base: 'Para aprender a nadar se necesitan dos o tres meses.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U2); sin revisión nativa. Revisar: (1) «continuo a» traducido «sigo (+ gerundio)»: el italiano también dice «continuo a correre» = «sigo corriendo»; se acepta «continúo». (2) «Quante ore ti ci vogliono per finire la maratona?» (ti ci + vogliono): natural pero tal vez difícil; alternativa «Quante ore ci vogliono…?». (3) «da quanto tempo?» traducido «¿desde hace cuánto?»; se acepta «¿hace cuánto tiempo?». (4) «Ho smesso di andarci» (ci de lugar pegado al infinitivo). (5) «Mi sono iscritta a una squadra di pallavolo»: confirmar «squadra» también para teatro (en el cartel, «squadra di attori» tal vez suene raro: alternativa «compagnia»). (6) «Per iscriversi basta venire in segreteria» (basta + infinitivo). (7) dipingere también «pintar» paredes; pittura = pintura (arte). (8) fumare se enseña en U7; aquí sólo en el ejemplo de la gramática.',
    },
    words: [
      w(
        'it-passatempo',
        'passatempo',
        'pasatiempo',
        'Il mio passatempo preferito è dipingere.',
        'Mi pasatiempo favorito es pintar.',
        ['hobbies'],
        { acceptedTranslations: ['hobby', 'el pasatiempo'], emoji: '🎨' },
      ),
      w(
        'it-ho-cominciato-a',
        'ho cominciato a',
        'empecé a',
        'Ho cominciato a correre dopo l’università.',
        'Empecé a correr después de la universidad.',
        ['hobbies', 'verbs-with-prepositions'],
        { acceptedTranslations: ['comencé a'] },
      ),
      w(
        'it-ho-smesso-di',
        'ho smesso di',
        'dejé de',
        'Ho smesso di guardare la TV la sera.',
        'Dejé de mirar la tele a la noche.',
        ['hobbies', 'verbs-with-prepositions'],
      ),
      w(
        'it-continuo-a',
        'continuo a',
        'sigo (+ gerundio)',
        'Continuo a correre anche quando piove.',
        'Sigo corriendo aunque llueva.',
        ['hobbies', 'verbs-with-prepositions'],
        { acceptedTranslations: ['sigo', 'continúo'] },
      ),
      w(
        'it-da-quanto-tempo',
        'da quanto tempo?',
        '¿desde hace cuánto?',
        'Da quanto tempo studi italiano?',
        '¿Desde hace cuánto estudias italiano?',
        ['time', 'questions'],
        { acceptedTranslations: ['¿hace cuánto tiempo?', '¿desde cuándo?'] },
      ),
      w(
        'it-ci-vuole',
        'ci vuole',
        'se necesita (se tarda)',
        'Ci vuole un’ora per arrivare a Torino.',
        'Se tarda una hora en llegar a Turín.',
        ['time'],
        { acceptedTranslations: ['se necesita', 'se tarda', 'hace falta'] },
      ),
      w(
        'it-ci-vogliono',
        'ci vogliono',
        'se necesitan',
        'Ci vogliono due mesi per imparare a nuotare.',
        'Se necesitan dos meses para aprender a nadar.',
        ['time'],
        { acceptedTranslations: ['hacen falta'] },
      ),
      w(
        'it-allenarsi',
        'allenarsi',
        'entrenar',
        'Mi alleno tre volte a settimana.',
        'Entreno tres veces por semana.',
        ['sports', 'reflexive'],
        { acceptedTranslations: ['entrenarse'], emoji: '🏋️' },
      ),
      w(
        'it-palestra',
        'palestra',
        'gimnasio',
        'Vado in palestra dopo il lavoro.',
        'Voy al gimnasio después del trabajo.',
        ['sports', 'places'],
        { acceptedTranslations: ['el gimnasio'] },
      ),
      w(
        'it-correre',
        'correre',
        'correr',
        'La domenica vado a correre al parco.',
        'Los domingos voy a correr al parque.',
        ['sports'],
        { emoji: '🏃' },
      ),
      w(
        'it-nuotare',
        'nuotare',
        'nadar',
        'D’estate mi piace nuotare al mare.',
        'En verano me gusta nadar en el mar.',
        ['sports'],
        { emoji: '🏊' },
      ),
      w(
        'it-dipingere',
        'dipingere',
        'pintar',
        'Ho cominciato a dipingere a marzo.',
        'Empecé a pintar en marzo.',
        ['hobbies'],
        { emoji: '🖌️' },
      ),
      w(
        'it-abitudine',
        'abitudine',
        'costumbre',
        'Correre la mattina è una buona abitudine.',
        'Correr a la mañana es una buena costumbre.',
        ['hobbies'],
        { acceptedTranslations: ['hábito', 'la costumbre'] },
      ),
      w(
        'it-annoiarsi',
        'annoiarsi',
        'aburrirse',
        'In palestra mi annoio troppo.',
        'En el gimnasio me aburro demasiado.',
        ['feelings', 'reflexive'],
        { emoji: '🥱' },
      ),
      w(
        'it-rilassarsi',
        'rilassarsi',
        'relajarse',
        'Quando dipingo mi rilasso moltissimo.',
        'Cuando pinto me relajo muchísimo.',
        ['feelings', 'reflexive'],
        { emoji: '😌' },
      ),
      w(
        'it-squadra',
        'squadra',
        'equipo',
        'Gioco in una squadra di pallavolo.',
        'Juego en un equipo de vóley.',
        ['sports'],
        { acceptedTranslations: ['el equipo'] },
      ),
      w(
        'it-iscriversi',
        'iscriversi',
        'inscribirse',
        'Mi sono iscritta a un corso di nuoto.',
        'Me inscribí en un curso de natación.',
        ['hobbies', 'reflexive'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Da quanto tempo?',
        objective: 'Preguntar y decir desde cuándo haces algo y hablar de tus pasatiempos.',
        intro: {
          explanation:
            'Para algo que empezó en el pasado y sigue, el italiano usa el presente + da: studio italiano da due anni (llevo dos años estudiando italiano), vado in palestra da sei mesi. La pregunta es da quanto tempo? + presente: da quanto tempo corri? (¿desde hace cuánto corres?). No digas «ho studiato da due anni»: si la acción sigue, va el presente. Il passatempo es el pasatiempo y l’abitudine la costumbre o el hábito (es femenina: una buona abitudine, le abitudini).',
          examples: [
            {
              target: 'Da quanto tempo vai in palestra? — Da sei mesi.',
              base: '¿Desde hace cuánto vas al gimnasio? — Desde hace seis meses.',
            },
            {
              target: 'Il mio passatempo preferito è correre.',
              base: 'Mi pasatiempo favorito es correr.',
            },
          ],
        },
        takeaways: [
          'Preguntas da quanto tempo…? y respondes con el presente + da (corro da dieci anni).',
          'Hablas de tus pasatiempos y costumbres con il passatempo y l’abitudine.',
        ],
        exercises: [
          ex.translationChoice(
            'da quanto tempo?',
            '¿desde hace cuánto?',
            ['¿cuánto cuesta?', '¿a qué hora?', '¿cuántas veces?'],
            ['it-da-quanto-tempo'],
            { id: 'it.ex.16yhv85zmsh5wz' },
          ),
          ex.matchPairs(
            [
              ['passatempo', 'pasatiempo'],
              ['abitudine', 'costumbre'],
              ['palestra', 'gimnasio'],
              ['da quanto tempo?', '¿desde hace cuánto?'],
            ],
            ['it-passatempo', 'it-abitudine', 'it-palestra', 'it-da-quanto-tempo'],
            { id: 'it.ex.en646lfqgpf3hk' },
          ),
          ex.fillBlank(
            'Studio italiano ___ due anni.',
            'Llevo dos años estudiando italiano.',
            'da',
            ['fa', 'per', 'tra'],
            ['it-da-quanto-tempo'],
            {
              id: 'it.ex.qkmigqr0woi1fr',
              explanation:
                'Si la acción sigue, presente + da: studio da due anni. Fa es «hace» para algo terminado (due anni fa) y tra es «dentro de».',
            },
          ),
          ex.fillBlank(
            'Da quanto tempo ___ in palestra?',
            '¿Desde hace cuánto vas al gimnasio?',
            'vai',
            ['sei andato', 'vado', 'andiamo'],
            ['it-da-quanto-tempo', 'it-palestra'],
            {
              id: 'it.ex.4hjjjwgepzr01z',
              explanation:
                'Con da quanto tempo? se pregunta por algo que sigue, así que va el presente con tú: vai. Sei andato habla de algo terminado; vado es yo y andiamo nosotros.',
            },
          ),
          ex.listenChoice(
            'Vado in palestra da sei mesi.',
            [
              'Vado in palestra da tre mesi.',
              'Sono andato in palestra sei mesi fa.',
              'Vado in piscina da sei mesi.',
            ],
            ['it-palestra'],
            { id: 'it.ex.oho5qeo0hvleke' },
          ),
          ex.orderWords(
            'Correre la mattina è una buona abitudine.',
            'Correr a la mañana es una buena costumbre.',
            ['it-abitudine'],
            { id: 'it.ex.i8hvh07sm38gge' },
          ),
          question(
            'it.ex.arnix9l0tfqgf2',
            PALESTRA,
            '¿Desde hace cuánto va Elena al gimnasio?',
            'Desde hace seis meses',
            ['Desde hace un año', 'Desde hace tres meses', 'Ya no va'],
            [
              'it-da-quanto-tempo',
              'it-palestra',
              'it-ho-cominciato-a',
              'it-allenarsi',
              'it-ho-smesso-di',
              'it-annoiarsi',
              'it-nuotare',
              'it-rilassarsi',
              'it-ci-vuole',
              'it-ci-vogliono',
              'it-iscriversi',
              'it-continuo-a',
              'it-correre',
            ],
            'Elena responde «Da sei mesi. Ho cominciato a gennaio».',
          ),
          question(
            'it.ex.9ct85jvwaxp666',
            MARATONA,
            '¿Desde hace cuánto corre Valentina?',
            'Desde hace diez años, después de la universidad',
            ['Desde hace dos años', 'Desde que era niña', 'Empezó este año'],
            [
              'it-da-quanto-tempo',
              'it-abitudine',
              'it-ho-cominciato-a',
              'it-correre',
              'it-allenarsi',
              'it-nuotare',
              'it-annoiarsi',
              'it-continuo-a',
              'it-ci-vogliono',
            ],
            'Valentina dice «Corro da dieci anni. Ho cominciato a correre dopo l’università».',
          ),
          ex.translateWrite(
            'Llevo dos años estudiando italiano.',
            'Studio italiano da due anni.',
            ['it-da-quanto-tempo'],
            {
              id: 'it.ex.tg17q8fn0cwb37',
              acceptedAnswers: [
                'Studio l’italiano da due anni.',
                "Studio l'italiano da due anni.",
                'Sto studiando italiano da due anni.',
                'Da due anni studio italiano.',
              ],
            },
          ),
          ex.shortAnswer(
            'Da quanto tempo studi italiano?',
            'Di desde hace cuánto estudias italiano (Studio italiano da…).',
            'Studio italiano da un anno.',
            [
              'Studio italiano da due anni.',
              'Studio italiano da sei mesi.',
              'Studio italiano da tre mesi.',
              'Da un anno.',
              'Da due anni.',
              'Da sei mesi.',
            ],
            ['it-da-quanto-tempo'],
            { id: 'it.ex.55vw98szpdoyth' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ho cominciato a, ho smesso di',
        objective: 'Decir qué empezaste, dejaste, sigues o volviste a hacer.',
        intro: {
          explanation:
            'Estos verbos llevan preposición antes del infinitivo: cominciare a (empezar a), continuare a (seguir haciendo: continuo a correre = sigo corriendo), tornare a (volver a: sono tornato a suonare), pero smettere di (dejar de: ho smesso di guardare la TV). En pasado, cominciare y smettere van con avere: ho cominciato, ho smesso (participio irregular de smettere, como messo). Ojo: el español «seguir» + gerundio en italiano es continuare a + infinitivo, no «seguo correndo».',
          examples: [
            {
              target: 'Ho smesso di guardare la TV la sera.',
              base: 'Dejé de mirar la tele a la noche.',
            },
            {
              target: 'Continuo a correre anche quando piove.',
              base: 'Sigo corriendo aunque llueva.',
            },
          ],
        },
        takeaways: [
          'Dices qué empezaste o dejaste con ho cominciato a y ho smesso di + infinitivo.',
          'Usas continuo a + infinitivo para «sigo + gerundio» y tornare a para «volver a».',
        ],
        exercises: [
          ex.translationChoice(
            'ho smesso di',
            'dejé de',
            ['empecé a', 'volví a', 'traté de'],
            ['it-ho-smesso-di'],
            { id: 'it.ex.it39aetop8n5be' },
          ),
          ex.matchPairs(
            [
              ['ho cominciato a', 'empecé a'],
              ['ho smesso di', 'dejé de'],
              ['continuo a', 'sigo (+ gerundio)'],
              ['passatempo', 'pasatiempo'],
            ],
            ['it-ho-cominciato-a', 'it-ho-smesso-di', 'it-continuo-a', 'it-passatempo'],
            { id: 'it.ex.6syqq5ij41ftrd' },
          ),
          ex.fillBlank(
            'Ho smesso ___ guardare la TV la sera.',
            'Dejé de mirar la tele a la noche.',
            'di',
            ['a', 'da', 'per'],
            ['it-ho-smesso-di'],
            {
              id: 'it.ex.q8mtyy0u7omotj',
              explanation:
                'Smettere va con di: ho smesso di guardare. Cominciare y continuare van con a.',
            },
          ),
          ex.fillBlank(
            'Ho cominciato ___ dipingere a marzo.',
            'Empecé a pintar en marzo.',
            'a',
            ['di', 'da', 'per'],
            ['it-ho-cominciato-a'],
            {
              id: 'it.ex.kjlrqeompywsbr',
              explanation: 'Cominciare va con a, como en español: ho cominciato a dipingere.',
            },
          ),
          ex.fillBlank(
            'Continuo a ___ anche quando piove.',
            'Sigo corriendo aunque llueva.',
            'correre',
            ['corro', 'correndo', 'corso'],
            ['it-continuo-a'],
            {
              id: 'it.ex.nysklao8yqn7b1',
              explanation:
                'Después de continuare a va el infinitivo: continuo a correre. El español usa el gerundio (sigo corriendo), el italiano no.',
            },
          ),
          ex.listenChoice(
            'Ho smesso di fumare l’anno scorso.',
            [
              'Ho cominciato a fumare l’anno scorso.',
              'Ho smesso di fumare due anni fa.',
              'Ho smesso di correre l’anno scorso.',
            ],
            ['it-ho-smesso-di'],
            { id: 'it.ex.3bp4zpg6enz588' },
          ),
          question(
            'it.ex.rc7xgxga8eczik',
            FORUM,
            '¿Qué dejó de hacer Luca?',
            'Mirar la tele a la noche',
            ['Leer antes de dormir', 'Tocar la guitarra', 'Ir al gimnasio'],
            ['it-ho-smesso-di'],
            'Luca escribe «Ho smesso di guardare la TV la sera: adesso leggo un libro prima di dormire».',
          ),
          question(
            'it.ex.zcbm51uk81qji9',
            FORUM,
            '¿Qué volvió a hacer Giorgio?',
            'Tocar la guitarra, después de veinte años',
            ['Pintar', 'Jugar al vóley', 'Cocinar postres'],
            [
              'it-ho-cominciato-a',
              'it-passatempo',
              'it-dipingere',
              'it-rilassarsi',
              'it-iscriversi',
              'it-squadra',
              'it-allenarsi',
              'it-ci-vuole',
              'it-continuo-a',
            ],
            'Giorgio escribe «Sono tornato a suonare la chitarra dopo vent’anni!»: tornare a = volver a.',
          ),
          ex.translateWrite(
            'Dejé de mirar la tele a la noche.',
            'Ho smesso di guardare la TV la sera.',
            ['it-ho-smesso-di'],
            {
              id: 'it.ex.qgh5wybavwmsqq',
              acceptedAnswers: [
                'Ho smesso di guardare la tv la sera.',
                'La sera ho smesso di guardare la TV.',
                'Ho smesso di guardare la televisione la sera.',
              ],
            },
          ),
          ex.shortAnswer(
            'Che cosa hai cominciato a fare quest’anno?',
            'Di qué empezaste a hacer este año (Ho cominciato a + infinitivo).',
            'Ho cominciato a studiare italiano.',
            [
              'Ho cominciato a correre.',
              'Ho cominciato a nuotare.',
              'Ho cominciato a dipingere.',
              'Ho cominciato a cucinare.',
              'Ho cominciato a studiare l’italiano.',
              'Ho cominciato ad andare in palestra.',
            ],
            ['it-ho-cominciato-a'],
            { id: 'it.ex.d1hwe3navyl2ll' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Mi alleno, mi rilasso',
        objective:
          'Hablar del gimnasio y de cómo te sientes en tu tiempo libre con verbos reflexivos.',
        intro: {
          explanation:
            'Muchos verbos del tiempo libre son reflexivos y llevan mi, ti, si, ci, vi, si: allenarsi (entrenar: mi alleno), rilassarsi (relajarse: mi rilasso), annoiarsi (aburrirse: ti annoi?), iscriversi (inscribirse: mi iscrivo a un corso). Ojo: el italiano dice iscriversi a un corso (con a), el español «en un curso». En el passato prossimo van con essere y el participio concuerda: mi sono iscritta (ella), ci siamo allenati. Con un infinitivo, el pronombre se pega al final: puoi iscriverti, devo allenarmi. La palestra es el gimnasio (¡no la «palestra» de los debates!).',
          examples: [
            {
              target: 'Mi alleno in palestra tre volte a settimana.',
              base: 'Entreno en el gimnasio tres veces por semana.',
            },
            {
              target: 'Mi sono iscritta a un corso di nuoto.',
              base: 'Me inscribí en un curso de natación.',
            },
          ],
        },
        takeaways: [
          'Usas los reflexivos allenarsi, rilassarsi, annoiarsi e iscriversi con mi, ti, si…',
          'Dices mi sono iscritto / iscritta a… en el pasado, con essere.',
        ],
        exercises: [
          ex.translationChoice(
            'annoiarsi',
            'aburrirse',
            ['enojarse', 'cansarse', 'divertirse'],
            ['it-annoiarsi'],
            { id: 'it.ex.c02qw8b2daoskv' },
          ),
          ex.matchPairs(
            [
              ['allenarsi', 'entrenar'],
              ['rilassarsi', 'relajarse'],
              ['annoiarsi', 'aburrirse'],
              ['iscriversi', 'inscribirse'],
            ],
            ['it-allenarsi', 'it-rilassarsi', 'it-annoiarsi', 'it-iscriversi'],
            { id: 'it.ex.j9tupevxng3370' },
          ),
          ex.fillBlank(
            '___ alleno tre volte a settimana.',
            'Entreno tres veces por semana.',
            'Mi',
            ['Ti', 'Si', 'Ci'],
            ['it-allenarsi'],
            {
              id: 'it.ex.i6r43j1ojjtqqr',
              explanation:
                'Con io, el pronombre reflexivo es mi: mi alleno. Ti es tú, si él / ella y ci nosotros.',
            },
          ),
          ex.fillBlank(
            'Mi sono ___ a un corso di nuoto.',
            'Me inscribí en un curso de natación.',
            'iscritta',
            ['iscrivo', 'iscrivere', 'scritto'],
            ['it-iscriversi'],
            {
              id: 'it.ex.o0avo7vcpqzmyc',
              explanation:
                'Iscriversi va con essere en el passato prossimo y el participio concuerda: mi sono iscritta (ella) o iscritto (él).',
            },
          ),
          ex.listenChoice(
            'Quando dipingo mi rilasso moltissimo.',
            [
              'Quando dipingo mi annoio moltissimo.',
              'Quando nuoto mi rilasso moltissimo.',
              'Quando dipingo mi rilasso molto poco.',
            ],
            ['it-rilassarsi'],
            { id: 'it.ex.6s5ks8ocwsh7cl' },
          ),
          ex.orderWords(
            'In palestra mi annoio troppo.',
            'En el gimnasio me aburro demasiado.',
            ['it-annoiarsi', 'it-palestra'],
            { id: 'it.ex.h6owmqbbrmmpbl' },
          ),
          question(
            'it.ex.2z16uf1v1lezt4',
            PALESTRA,
            '¿Qué le recomienda Elena a Davide?',
            'Nadar e inscribirse a un curso a la noche',
            ['Correr en el parque', 'Volver al gimnasio', 'Jugar en un equipo'],
            ['it-iscriversi', 'it-rilassarsi', 'it-nuotare'],
            'Elena dice «Perché non provi a nuotare? In piscina mi rilasso moltissimo» y «Puoi iscriverti a un corso la sera».',
          ),
          ex.translateWrite(
            'Me inscribí en un curso de natación.',
            'Mi sono iscritta a un corso di nuoto.',
            ['it-iscriversi'],
            {
              id: 'it.ex.ac90u799kdynhr',
              acceptedAnswers: [
                'Mi sono iscritto a un corso di nuoto.',
                'Io mi sono iscritta a un corso di nuoto.',
                'Io mi sono iscritto a un corso di nuoto.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa fai per rilassarti?',
            'Di qué haces para relajarte (Per rilassarmi…).',
            'Per rilassarmi leggo un libro.',
            [
              'Per rilassarmi vado a correre.',
              'Per rilassarmi nuoto.',
              'Per rilassarmi dipingo.',
              'Per rilassarmi ascolto musica.',
              'Leggo un libro.',
              'Vado in palestra.',
            ],
            ['it-rilassarsi'],
            { id: 'it.ex.23ttsft8e8kq25' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Correre, nuotare, dipingere',
        objective: 'Hablar de deportes y actividades, de tu equipo y de cuándo las haces.',
        intro: {
          explanation:
            'Correre (correr), nuotare (nadar) y dipingere (pintar) son verbos de pasatiempo muy frecuentes. Dipingere es irregular en el participio: ho dipinto. Con correre se dice andare a correre (ir a correr). Con los días, el artículo indica costumbre: il lunedì nuoto (los lunes nado); sin artículo, un día concreto: lunedì nuoto (este lunes nado). La squadra es el equipo: gioco in una squadra di pallavolo, la mia squadra ha vinto. Para preguntar por la frecuencia: quante volte a settimana? (¿cuántas veces por semana?).',
          examples: [
            {
              target: 'Il lunedì nuoto e il venerdì mi riposo.',
              base: 'Los lunes nado y los viernes descanso.',
            },
            {
              target: 'Gioco in una squadra di pallavolo.',
              base: 'Juego en un equipo de vóley.',
            },
          ],
        },
        takeaways: [
          'Hablas de deportes y pasatiempos con correre, nuotare y dipingere.',
          'Usas il lunedì, il venerdì… para las costumbres y la squadra para tu equipo.',
        ],
        exercises: [
          ex.translationChoice(
            'dipingere',
            'pintar',
            ['dibujar en la computadora', 'escribir', 'cantar'],
            ['it-dipingere'],
            { id: 'it.ex.0vuzkqmee9hxt8' },
          ),
          ex.matchPairs(
            [
              ['correre', 'correr'],
              ['nuotare', 'nadar'],
              ['dipingere', 'pintar'],
              ['squadra', 'equipo'],
            ],
            ['it-correre', 'it-nuotare', 'it-dipingere', 'it-squadra'],
            { id: 'it.ex.jtgm26wf6p7q97' },
          ),
          ex.fillBlank(
            '___ lunedì nuoto e il venerdì mi riposo.',
            'Los lunes nado y los viernes descanso.',
            'Il',
            ['Al', 'Nel', 'Del'],
            ['it-nuotare'],
            {
              id: 'it.ex.vu3ae1waehltu7',
              explanation:
                'Para una costumbre, el día va con artículo: il lunedì (los lunes). Al, nel y del no se usan aquí.',
            },
          ),
          ex.fillBlank(
            'Gioco in una ___ di pallavolo.',
            'Juego en un equipo de vóley.',
            'squadra',
            ['palestra', 'abitudine', 'piscina'],
            ['it-squadra'],
            {
              id: 'it.ex.0tbzf1ceieovgc',
              skill: 'vocabulary',
              explanation:
                'El equipo es la squadra. La palestra es el gimnasio y la piscina, la piscina.',
            },
          ),
          ex.listenChoice(
            'La domenica vado a correre al parco.',
            [
              'La domenica vado a nuotare al mare.',
              'Domenica sono andato a correre al parco.',
              'Il sabato vado a correre al parco.',
            ],
            ['it-correre'],
            { id: 'it.ex.ct9fh8sefz5o8x' },
          ),
          question(
            'it.ex.ubo64oufizr1wa',
            CENTRO,
            '¿Qué día es el curso de pintura?',
            'Los lunes, de 18 a 20',
            ['Los miércoles y los viernes', 'Los sábados a la mañana', 'Todos los días'],
            ['it-dipingere'],
            'El cartel dice «Pittura: impara a dipingere con i colori a olio. Il lunedì dalle 18 alle 20».',
          ),
          question(
            'it.ex.b9kf0os7sebja0',
            CENTRO,
            '¿Qué dice el cartel del curso de teatro?',
            'Que no hace falta experiencia',
            ['Que es sólo para niños', 'Que es en la piscina', 'Que cuesta mucho'],
            ['it-squadra', 'it-ci-vuole'],
            'Dice «cerchiamo persone per una nuova squadra di attori. Non ci vuole esperienza!».',
          ),
          question(
            'it.ex.4jcxokpidx34g8',
            FORUM,
            '¿Qué hace Anna este año?',
            'Juega en un equipo de vóley y entrena dos veces por semana',
            ['Pinta los fines de semana', 'Hace yoga', 'Cocina postres'],
            ['it-squadra', 'it-iscriversi', 'it-allenarsi'],
            'Anna escribe «Io mi sono iscritta a una squadra di pallavolo. Ci alleniamo il martedì e il giovedì».',
          ),
          ex.translateWrite(
            'Los lunes nado y los viernes descanso.',
            'Il lunedì nuoto e il venerdì mi riposo.',
            ['it-nuotare'],
            {
              id: 'it.ex.3t0uci912q1a6z',
              acceptedAnswers: [
                'Il lunedì nuoto, il venerdì mi riposo.',
                'Il lunedì vado a nuotare e il venerdì mi riposo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Quale sport ti piace di più?',
            'Di qué deporte te gusta más (Mi piace di più + infinitivo).',
            'Mi piace di più nuotare.',
            [
              'Mi piace di più correre.',
              'Mi piace di più il calcio.',
              'Nuotare.',
              'Correre.',
              'Il calcio.',
              'Mi piace nuotare.',
              'Mi piace correre.',
            ],
            ['it-nuotare', 'it-correre'],
            { id: 'it.ex.jsk3xlikpesmvt' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Ci vuole tempo',
        objective: 'Decir cuánto tiempo o qué se necesita para hacer algo y contar tus costumbres.',
        intro: {
          explanation:
            'Ci vuole y ci vogliono dicen el tiempo o lo que se necesita: ci vuole un’ora (se tarda una hora), ci vuole pazienza (hace falta paciencia), ci vogliono due mesi (se necesitan dos meses). El verbo concuerda con lo que se necesita: singular → ci vuole, plural → ci vogliono. Para decir a quién, se agrega el pronombre: mi ci vuole un’ora, ti ci vogliono quattro ore. Ahora combinas todo: da + presente para lo que sigue, ho cominciato a / ho smesso di para los cambios y continuo a para lo que no cambió.',
          examples: [
            {
              target: 'Ci vuole un’ora per arrivare a Torino.',
              base: 'Se tarda una hora en llegar a Turín.',
            },
            {
              target: 'Ci vogliono due mesi per imparare a nuotare.',
              base: 'Se necesitan dos meses para aprender a nadar.',
            },
          ],
        },
        takeaways: [
          'Dices cuánto tiempo o qué se necesita con ci vuole (singular) y ci vogliono (plural).',
          'Combinas da + presente, ho cominciato a, ho smesso di y continuo a para hablar de tus costumbres.',
        ],
        exercises: [
          ex.translationChoice(
            'ci vogliono',
            'se necesitan',
            ['nos quieren', 'queremos', 'nos vemos'],
            ['it-ci-vogliono'],
            { id: 'it.ex.mpll2lyn2buwkg' },
          ),
          ex.fillBlank(
            'Per imparare a nuotare ci ___ due mesi.',
            'Para aprender a nadar se necesitan dos meses.',
            'vogliono',
            ['vuole', 'voglio', 'vuoi'],
            ['it-ci-vogliono'],
            {
              id: 'it.ex.2i0ql9swspsqvo',
              explanation:
                'Due mesi es plural, así que es ci vogliono. Con singular sería ci vuole (ci vuole un mese).',
            },
          ),
          ex.fillBlank(
            'Ci ___ un’ora per arrivare a Torino.',
            'Se tarda una hora en llegar a Turín.',
            'vuole',
            ['vogliono', 'voglio', 'vuoi'],
            ['it-ci-vuole'],
            {
              id: 'it.ex.z1fe3ffs4etrio',
              explanation: 'Un’ora es singular: ci vuole. Voglio y vuoi son «quiero» y «quieres».',
            },
          ),
          ex.fillBlank(
            'Per dipingere ___ pazienza.',
            'Para pintar hace falta paciencia.',
            'ci vuole',
            ['ci vogliono', 'vuole', 'ci vado'],
            ['it-ci-vuole', 'it-dipingere'],
            {
              id: 'it.ex.yn3jlzcr5ze40e',
              explanation:
                'Pazienza es singular, así que es ci vuole. Sin ci, vuole significa «quiere».',
            },
          ),
          ex.listenChoice(
            'Ci vogliono quattro ore per finire la maratona.',
            [
              'Ci vuole un’ora per finire la maratona.',
              'Ci vogliono quattro ore per arrivare a Roma.',
              'Ci vogliono tre ore per finire la maratona.',
            ],
            ['it-ci-vogliono'],
            { id: 'it.ex.z29n8boxskf3qe' },
          ),
          question(
            'it.ex.0dxnzyiv6xizt5',
            MARATONA,
            '¿Cuánto tarda Valentina en terminar la maratón?',
            'Casi cuatro horas',
            ['Dos horas', 'Más de cinco horas', 'Una hora'],
            ['it-ci-vogliono'],
            'El periodista pregunta «Quante ore ti ci vogliono…?» y Valentina responde «Quasi quattro ore».',
          ),
          question(
            'it.ex.2bgjto5435a6er',
            MARATONA,
            '¿Qué hace Valentina cuando llueve?',
            'Sigue corriendo igual',
            ['Va al gimnasio', 'Descansa', 'Nada en la piscina'],
            ['it-continuo-a', 'it-allenarsi', 'it-annoiarsi'],
            'Dice «Correre è la mia abitudine preferita: continuo a farlo anche quando piove».',
          ),
          question(
            'it.ex.jaq7il5wbk141q',
            PALESTRA,
            '¿Cuánto tiempo se necesita para aprender a nadar, según Elena?',
            'Dos o tres meses',
            ['Un año', 'Una semana', 'Seis meses'],
            ['it-ci-vogliono', 'it-ci-vuole', 'it-continuo-a', 'it-correre'],
            'Davide pregunta «Ci vuole molto tempo per imparare?» y Elena responde «No, ci vogliono due o tre mesi».',
          ),
          ex.translateWrite(
            'Se necesitan dos meses para aprender a nadar.',
            'Ci vogliono due mesi per imparare a nuotare.',
            ['it-ci-vogliono', 'it-nuotare'],
            {
              id: 'it.ex.03pjj3snfuu2vb',
              acceptedAnswers: ['Per imparare a nuotare ci vogliono due mesi.'],
            },
          ),
          ex.shortAnswer(
            'Quanto tempo ci vuole per arrivare a casa tua dal lavoro?',
            'Di cuánto tardas (Ci vuole… / Ci vogliono…).',
            'Ci vuole mezz’ora.',
            [
              "Ci vuole mezz'ora.",
              'Ci vuole un’ora.',
              "Ci vuole un'ora.",
              'Ci vogliono dieci minuti.',
              'Ci vogliono venti minuti.',
              'Ci vogliono due ore.',
            ],
            ['it-ci-vuole', 'it-ci-vogliono'],
            { id: 'it.ex.3xjf8o5tw6pv1a' },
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
export const IT_B1_U02_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.passatempo',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u02-l05',
    title: 'Mi pasatiempo',
    instructions:
      'Escribe sobre tu pasatiempo favorito (real o inventado): desde cuándo lo haces (da + tiempo), cómo empezaste, cada cuánto lo haces y cuánto tiempo o qué se necesita (ci vuole / ci vogliono).',
    prompts: ['Qual è il tuo passatempo preferito?', 'Da quanto tempo lo fai?'],
    requirements: [
      {
        id: 'since',
        label: 'Dices desde cuándo con da + tiempo (da due anni, da sei mesi…)',
        kind: 'pattern',
        patterns: [
          ['da', '<NUMBER>'],
          ['da', 'un|una|due|tre|quattro|cinque|sei|dieci|molto'],
        ],
      },
      {
        id: 'change',
        label: 'Usas cominciare a, smettere di o continuare a',
        kind: 'pattern',
        patterns: [
          ['cominciato|cominciata', 'a|ad'],
          ['smesso', 'di'],
          ['continuo', 'a|ad'],
        ],
      },
      {
        id: 'need',
        label: 'Dices qué se necesita con ci vuole o ci vogliono',
        kind: 'pattern',
        patterns: [['ci', 'vuole|vogliono']],
      },
      ...common(5),
    ],
    model:
      'Il mio passatempo preferito è nuotare. Nuoto da tre anni. Ho cominciato a nuotare dopo l’università, perché in palestra mi annoiavo. Adesso vado in piscina il martedì e il giovedì e mi rilasso moltissimo. Per nuotare bene ci vuole pazienza. Continuo a farlo anche d’inverno!',
    checklist: [
      'Uso da + tiempo con el presente para lo que todavía hago.',
      'Uso cominciare a, smettere di o continuare a + infinitivo.',
      'Digo qué se necesita con ci vuole / ci vogliono.',
    ],
  },
];
