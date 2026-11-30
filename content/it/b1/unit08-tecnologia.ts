import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U8 «Tecnología y comunicación» (docs/IT_B1.md §3): describir apps y aparatos con los
 * pronombres relativos (che; cui después de preposición: con cui, in cui, di cui; quello che = lo que),
 * pedir ayuda técnica y hablar de las redes sociales, y los pronombres combinados (te lo mando, glielo
 * dico, me lo spieghi?).
 * Contrastes con el español: cui no cambia con el género ni el número (con el que / con la que / con
 * quienes = con cui); el indirecto va antes del directo y cambia la i por e (mi lo → me lo, ti la → te la);
 * gli / le + lo forman una sola palabra (glielo = «se lo»); con el infinitivo se pegan al final
 * (mandartelo). Falsos amigos cercanos: salvare = guardar un archivo (además de «salvar»); il
 * collegamento = el enlace (no «colegio»); l’allegato = el archivo adjunto (no «alegre»).
 * Cultura: la videollamada del domingo con la abuela y la tía que vive en Londres, la assistenza
 * tecnica por teléfono con Lei, la pelea de hermanos por el celular en la cena.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RECENSIONE = reading(
  'it.stim.b1-u8-recensione',
  'post',
  'Giorgia escribe una reseña de Parlami, una app para aprender idiomas.',
  [
    'Uso Parlami da sei mesi ed è l’app che preferisco per imparare l’inglese.',
    'Quello che mi piace di più sono le lezioni brevi: dieci minuti al giorno.',
    'Puoi salvare le lezioni e studiare anche sul computer.',
    'Gli utenti sono tanti e molto gentili: puoi parlare con persone di tutto il mondo.',
    'Unico problema: ogni volta devi scrivere la password.',
    'Comunque la consiglio a tutti: quattro stelle!',
  ],
  { title: 'Un’app per le lingue', from: 'Giorgia' },
);

const FRATELLI = dialogue(
  'it.stim.b1-u8-fratelli',
  'En Napoli, dos hermanos, Sofia y Tommaso, discuten sobre las redes sociales durante la cena.',
  [
    ['Sofia', 'Tommaso, sei sempre sui social! Anche a cena guardi il cellulare.'],
    ['Tommaso', 'Marco ha pubblicato le foto della festa di ieri. Guarda!'],
    ['Sofia', 'La festa in cui ho conosciuto Gianni? Fammi vedere!'],
    ['Tommaso', 'Ecco. Ma non condividere queste foto: sono private.'],
    ['Sofia', 'Tranquillo, io non pubblico mai niente. Scrivo solo qualche commento.'],
    ['Tommaso', 'Il ragazzo con cui esci ha scritto un commento sotto la tua foto.'],
    ['Sofia', 'Davvero? Cosa ha scritto?'],
    ['Tommaso', '«Bellissima!» Vedi? Anche tu sei sempre sui social!'],
  ],
  IT_B1_RATE,
);

const ASSISTENZA = dialogue(
  'it.stim.b1-u8-assistenza',
  'Silvia llama a la asistencia técnica porque su celular funciona mal.',
  [
    ['Operatore', 'Buongiorno, assistenza tecnica. Come posso aiutarla?'],
    ['Silvia', 'Buongiorno. Il mio cellulare è molto lento.'],
    ['Operatore', 'Ha aggiornato le app?'],
    ['Silvia', 'No, non ancora. Devo aggiornare anche quelle che non uso?'],
    ['Operatore', 'Quelle che non usa, le può eliminare. È quello che consiglio sempre.'],
    ['Silvia', 'E le mie foto? Non voglio perderle.'],
    ['Operatore', 'Prima le salvi sul computer. Poi aggiorni tutto e il telefono sarà più veloce.'],
    ['Silvia', 'Perfetto, grazie mille!'],
  ],
  IT_B1_RATE,
);

const VIDEOCHIAMATA = reading(
  'it.stim.b1-u8-videochiamata',
  'message',
  'Elena le escribe a su abuela cómo hacer la videollamada del domingo.',
  [
    'Ciao nonna! Domenica facciamo la videochiamata con la zia Laura da Londra.',
    'Ti ho mandato una mail con il collegamento e un allegato.',
    'Il collegamento è quello in cui c’è scritto «Entra»: lo tocchi alle cinque e aspetti un minuto.',
    'Nell’allegato c’è una foto: guarda come si fa.',
    'Se non funziona, chiama la mamma: glielo dico oggi.',
    'Ti voglio bene! Elena',
  ],
  { from: 'Elena', to: 'Nonna' },
);

export const IT_B1_U08: ItUnitDef = {
  names: [
    'Giorgia',
    'Parlami',
    'Sofia',
    'Tommaso',
    'Marco',
    'Gianni',
    'Silvia',
    'Operatore',
    'Elena',
    'Laura',
    'Londra',
    'Napoli',
    'Paolo',
    'Giulia',
    'Nonna',
    'Entra',
  ],
  support: [
    'lezioni',
    'brevi',
    'stelle',
    'sui',
    'pubblicato',
    'foto',
    'vedere',
    'privata',
    'tranquillo',
    'pubblico',
    'ragazzo',
    'esci',
    'assistenza',
    'tecnica',
    'lento',
    'aggiornato',
    'uso',
    'perderle',
    'salvi',
    'aggiorni',
    'veloce',
    'tocchi',
    'aspetti',
    'nell',
    'salvato',
    'pubblichi',
    'condiviso',
    'gliela',
    'spieghi',
    'spiego',
    'li',
    'usi',
    'condividi',
    'condivido',
    'mie',
  ],
  unit: {
    position: 8,
    title: 'Tecnología y comunicación',
    titleEn: 'Tecnologia e comunicazione',
    description:
      'Describe apps y aparatos con los relativos (che, quello che, con cui, in cui, di cui), habla de las redes sociales, pide ayuda técnica y usa los pronombres combinados (te lo mando, glielo dico).',
    emoji: '📱',
    objective:
      'Puedes describir apps y aparatos, pedir ayuda técnica y hablar de las redes sociales.',
    grammar: {
      title: 'Relativos: che, quello che y cui · pronombres combinados',
      explanation:
        'Che es el relativo de siempre: sirve para personas y cosas, como sujeto o como objeto (l’app che uso, l’amico che mi scrive). Quello che (o ciò che) es «lo que»: quello che mi piace è… Después de una preposición, che se convierte en cui, que no cambia nunca: la persona con cui parlo (con la que / con quien hablo), la città in cui abito (en la que vivo; también dove), l’app di cui ti ho parlato (de la que te hablé). Cuando un verbo lleva dos pronombres, el indirecto va primero y cambia la i por e: mi + lo → me lo, ti + la → te la, ci + li → ce li: il documento? Te lo mando stasera. Con gli o le (a él, a ella, a usted) se forma una sola palabra, glielo / gliela / glieli, que es el «se lo» del español: glielo dico (se lo digo). Con el infinitivo los pronombres se pegan al final: posso mandartelo.',
      examples: [
        {
          target: 'È l’app di cui ti ho parlato.',
          base: 'Es la app de la que te hablé.',
        },
        {
          target: 'Il collegamento? Te lo mando subito.',
          base: '¿El enlace? Te lo envío enseguida.',
        },
        { target: 'Il problema? Glielo dico domani.', base: '¿El problema? Se lo digo mañana.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U8), sin revisión nativa. Revisar: (1) «collegamento» como palabra para «enlace»: en el uso real domina «link»; se acepta link en las respuestas, pero ¿conviene enseñar link como palabra principal? (2) «i social» por «las redes sociales» (también «i social network», «le reti sociali»). (3) «Te lo mando» traducido «te lo envío» para evitar el cognado exacto «te lo mando», que también es correcto en español. (4) «Tranquillo» de Sofia a su hermano y «Fammi vedere!»: ¿naturales en Napoli? (5) «Quelle che non usa, le può eliminare» con Lei del operador. (6) «Il collegamento è quello in cui c’è scritto “Entra”» y «lo tocchi alle cinque»: instrucciones a una abuela con tu; ¿mejor «clicca»? (7) «Glielo dico oggi» referido a la mamma (glielo = a ella). (8) «Password» femenino (la password).',
    },
    words: [
      w(
        'it-quello-che',
        'quello che',
        'lo que',
        'Quello che mi piace di più è il prezzo.',
        'Lo que más me gusta es el precio.',
        ['relative-pronouns'],
        { acceptedTexts: ['ciò che'], acceptedTranslations: ['aquello que'] },
      ),
      w(
        'it-con-cui',
        'con cui',
        'con el que',
        'Questa è la persona con cui parlo ogni giorno.',
        'Esta es la persona con la que hablo todos los días.',
        ['relative-pronouns'],
        { acceptedTranslations: ['con la que', 'con quien', 'con los que', 'con las que'] },
      ),
      w(
        'it-in-cui',
        'in cui',
        'en el que',
        'La città in cui abito è piccola.',
        'La ciudad en la que vivo es pequeña.',
        ['relative-pronouns'],
        { acceptedTranslations: ['en la que', 'donde', 'en los que', 'en las que'] },
      ),
      w(
        'it-di-cui',
        'di cui',
        'del que',
        'È l’app di cui ti ho parlato.',
        'Es la app de la que te hablé.',
        ['relative-pronouns'],
        { acceptedTranslations: ['de la que', 'de quien', 'de los que', 'de las que'] },
      ),
      w(
        'it-utente',
        'utente',
        'usuario',
        'Gli utenti di questa app sono molto gentili.',
        'Los usuarios de esta app son muy amables.',
        ['technology'],
        { acceptedTranslations: ['el usuario', 'usuaria'], emoji: '👤' },
      ),
      w(
        'it-i-social',
        'i social',
        'las redes sociales',
        'Tommaso è sempre sui social.',
        'Tommaso está siempre en las redes sociales.',
        ['technology'],
        { acceptedTranslations: ['las redes', 'redes sociales'], emoji: '🌐' },
      ),
      w(
        'it-pubblicare',
        'pubblicare',
        'publicar',
        'Non mi piace pubblicare foto sui social.',
        'No me gusta publicar fotos en las redes sociales.',
        ['technology'],
        { emoji: '📤' },
      ),
      w(
        'it-condividere',
        'condividere',
        'compartir',
        'Non condividere queste foto, per favore.',
        'No compartas estas fotos, por favor.',
        ['technology'],
        { emoji: '🔁' },
      ),
      w(
        'it-allegato',
        'allegato',
        'archivo adjunto',
        'Ti mando il documento in allegato.',
        'Te envío el documento como archivo adjunto.',
        ['technology'],
        { acceptedTranslations: ['adjunto', 'el archivo adjunto'], emoji: '📎' },
      ),
      w(
        'it-aggiornare',
        'aggiornare',
        'actualizar',
        'Devi aggiornare l’app: è vecchia.',
        'Tienes que actualizar la app: está vieja.',
        ['technology'],
        { emoji: '🔄' },
      ),
      w(
        'it-eliminare',
        'eliminare',
        'borrar',
        'Posso eliminare le app che non uso.',
        'Puedo borrar las apps que no uso.',
        ['technology'],
        { acceptedTranslations: ['eliminar'], emoji: '🗑️' },
      ),
      w(
        'it-collegamento',
        'collegamento',
        'enlace',
        'Ti ho mandato il collegamento per la videochiamata.',
        'Te mandé el enlace para la videollamada.',
        ['technology'],
        { acceptedTranslations: ['el enlace', 'link', 'vínculo'], emoji: '🔗' },
      ),
      w(
        'it-commento',
        'commento',
        'comentario',
        'Ho scritto un commento sotto la tua foto.',
        'Yo escribí un comentario debajo de tu foto.',
        ['technology'],
        { acceptedTranslations: ['el comentario'], emoji: '💬' },
      ),
      w(
        'it-salvare',
        'salvare',
        'guardar',
        'Prima di aggiornare, devi salvare le foto.',
        'Antes de actualizar, tienes que guardar las fotos.',
        ['technology'],
        { acceptedTranslations: ['guardar (un archivo)', 'salvar'], emoji: '💾' },
      ),
      w(
        'it-password',
        'password',
        'contraseña',
        'Ho dimenticato la password.',
        'Olvidé la contraseña.',
        ['technology'],
        { acceptedTranslations: ['la contraseña', 'clave'], emoji: '🔑' },
      ),
      w(
        'it-te-lo-mando',
        'te lo mando',
        'te lo envío',
        'Il documento? Te lo mando stasera.',
        '¿El documento? Te lo envío esta noche.',
        ['pronouns'],
        { acceptedTexts: ['te la mando'] },
      ),
      w(
        'it-glielo-dico',
        'glielo dico',
        'se lo digo',
        'Il problema? Glielo dico domani.',
        '¿El problema? Se lo digo mañana.',
        ['pronouns'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Quello che preferisco',
        objective: 'Describir apps y aparatos con che y quello che.',
        intro: {
          explanation:
            'Che es el relativo más común y sirve para personas y cosas: l’app che uso, l’amico che mi scrive. Nunca se omite, igual que en español. Quello che (o ciò che, más formal) es «lo que»: quello che mi piace di più è il prezzo. L’utente es el usuario de una app o de internet (gli utenti). Salvare es «guardar» un archivo, una foto o una contraseña (también significa «salvar»). La password, femenina, es la contraseña.',
          examples: [
            {
              target: 'Quello che preferisco è il caffè italiano.',
              base: 'Lo que prefiero es el café italiano.',
            },
            {
              target: 'Ho salvato la password sul cellulare.',
              base: 'Guardé la contraseña en el celular.',
            },
          ],
        },
        takeaways: [
          'Describes lo que usas con che y dices lo que te gusta con quello che.',
          'Hablas de utenti, password y de salvare un archivo.',
        ],
        exercises: [
          ex.translationChoice(
            'quello che',
            'lo que',
            ['el que viene', 'aquel', 'eso mismo'],
            ['it-quello-che'],
            { id: 'it.ex.2aczfmomrp1dbp' },
          ),
          ex.translationChoice(
            'salvare',
            'guardar',
            ['saludar', 'borrar', 'salir'],
            ['it-salvare'],
            { id: 'it.ex.lku3y9vf5m96ol' },
          ),
          ex.fillBlank(
            'Gli ___ di questa app sono di tutto il mondo.',
            'Los usuarios de esta app son de todo el mundo.',
            'utenti',
            ['treni', 'orologi', 'biglietti'],
            ['it-utente'],
            {
              id: 'it.ex.d4p4izv51adot7',
              skill: 'vocabulary',
              explanation:
                'L’utente es el usuario; el plural de las palabras en -e termina en -i: gli utenti.',
            },
          ),
          ex.fillBlank(
            'Quello ___ mi piace di più è il prezzo.',
            'Lo que más me gusta es el precio.',
            'che',
            ['dove', 'chi', 'come'],
            ['it-quello-che'],
            {
              id: 'it.ex.rqgmfwncfkd8yv',
              explanation:
                'Quello che es «lo que». Chi es «quien», dove es «donde» y come es «como».',
            },
          ),
          ex.listenChoice(
            'Hai salvato la password?',
            ['Hai scritto la password?', 'Hai salvato la foto?', 'Ho salvato la password.'],
            ['it-salvare', 'it-password'],
            { id: 'it.ex.3kirr57wpj0jy4' },
          ),
          ex.orderWords(
            'Quello che preferisco è il caffè italiano.',
            'Lo que prefiero es el café italiano.',
            ['it-quello-che'],
            { id: 'it.ex.dy1qm2jgtz0zux' },
          ),
          question(
            'it.ex.hn54xs4m1wmied',
            RECENSIONE,
            '¿Qué es lo que más le gusta a Giorgia de la app?',
            'Las lecciones cortas, de diez minutos al día',
            ['Los precios bajos', 'Las videollamadas con profesores', 'Los juegos para niños'],
            ['it-quello-che'],
            'Giorgia escribe: «Quello che mi piace di più sono le lezioni brevi: dieci minuti al giorno».',
          ),
          question(
            'it.ex.3dxo6uvi5elg7y',
            RECENSIONE,
            '¿Cuál es el único problema de la app?',
            'Hay que escribir la contraseña cada vez',
            ['Es cara', 'Tiene pocos usuarios', 'No se puede usar en la computadora'],
            ['it-password', 'it-salvare'],
            'Escribe: «Unico problema: ogni volta devi scrivere la password». Y en la computadora sí se puede: «Puoi salvare le lezioni e studiare anche sul computer».',
          ),
          ex.translateWrite(
            'Guardé la contraseña en el celular.',
            'Ho salvato la password sul cellulare.',
            ['it-salvare', 'it-password'],
            {
              id: 'it.ex.n4zxjsq96ff8fa',
              acceptedAnswers: ['Ho salvato la password nel cellulare.'],
            },
          ),
          ex.shortAnswer(
            'Che cosa ti piace del tuo cellulare?',
            'Responde con «Quello che mi piace è…».',
            'Quello che mi piace è la batteria.',
            [
              'Quello che mi piace di più è la batteria.',
              'Quello che mi piace è il prezzo.',
              'Quello che mi piace di più è il prezzo.',
              'Quello che mi piace sono le app.',
              'Quello che mi piace è che è veloce.',
              'Ciò che mi piace è la batteria.',
            ],
            ['it-quello-che'],
            { id: 'it.ex.5cy2jrvldhnggb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Con cui, in cui, di cui',
        objective: 'Unir frases con preposición + cui y hablar de las redes sociales.',
        intro: {
          explanation:
            'Después de una preposición, che se convierte en cui: la persona con cui parlo (con la que hablo, con quien hablo), la città in cui abito (la ciudad en la que vivo; también se dice dove), l’app di cui ti ho parlato (la app de la que te hablé). Cui no cambia nunca: sirve para masculino, femenino, singular y plural, así que no tienes que elegir entre «el que», «la que» o «los que». I social son las redes sociales: sono sempre sui social. Pubblicare es publicar: ho pubblicato una foto.',
          examples: [
            {
              target: 'La città in cui abito è piccola.',
              base: 'La ciudad en la que vivo es pequeña.',
            },
            { target: 'È l’app di cui ti ho parlato.', base: 'Es la app de la que te hablé.' },
          ],
        },
        takeaways: [
          'Usas con cui, in cui y di cui, que no cambian con el género ni el número.',
          'Hablas de los social y de lo que publicas.',
        ],
        exercises: [
          ex.translationChoice(
            'di cui',
            'del que',
            ['con el que', 'en el que', 'para el que'],
            ['it-di-cui'],
            { id: 'it.ex.vl4tkitmrgnuri' },
          ),
          ex.matchPairs(
            [
              ['con cui', 'con el que'],
              ['in cui', 'en el que'],
              ['di cui', 'del que'],
              ['i social', 'las redes sociales'],
            ],
            ['it-con-cui', 'it-in-cui', 'it-di-cui', 'it-i-social'],
            { id: 'it.ex.1927havzwm4xp1' },
          ),
          ex.fillBlank(
            'La città in ___ abito è piccola.',
            'La ciudad en la que vivo es pequeña.',
            'cui',
            ['che', 'dove', 'quale'],
            ['it-in-cui'],
            {
              id: 'it.ex.in7a05hrzgieg6',
              explanation:
                'Después de una preposición (in) va cui: in cui. También se puede decir «la città dove abito», pero sin in.',
            },
          ),
          ex.fillBlank(
            'L’amico con ___ studio si chiama Luca.',
            'El amigo con el que estudio se llama Luca.',
            'cui',
            ['che', 'chi', 'quale'],
            ['it-con-cui'],
            {
              id: 'it.ex.vk0188lnly15xk',
              explanation:
                'Con + relativo = con cui, para personas y cosas. Che nunca va después de una preposición.',
            },
          ),
          ex.fillBlank(
            'È il film ___ ti ho parlato.',
            'Es la película de la que te hablé.',
            'di cui',
            ['che', 'in cui', 'con cui'],
            ['it-di-cui'],
            {
              id: 'it.ex.gsfpx0yoh7h3pm',
              explanation:
                'Se dice parlare di qualcosa, así que el relativo es di cui: il film di cui ti ho parlato.',
            },
          ),
          ex.listenChoice(
            'Marco ha pubblicato le foto sui social.',
            [
              'Marco ha mandato le foto sui social.',
              'Marco ha pubblicato le foto della festa.',
              'Marco non ha pubblicato le foto.',
            ],
            ['it-pubblicare', 'it-i-social'],
            { id: 'it.ex.7gok7gnwll4mlc' },
          ),
          ex.orderWords(
            'Questa è la persona con cui parlo ogni giorno.',
            'Esta es la persona con la que hablo todos los días.',
            ['it-con-cui'],
            { id: 'it.ex.86s4p4fp4xslug' },
          ),
          question(
            'it.ex.09wyms3qulo54x',
            RECENSIONE,
            '¿Con quién se puede hablar en la app, según Giorgia?',
            'Con personas de todo el mundo',
            ['Solo con profesores', 'Con sus amigos de la escuela', 'Con nadie: no tiene chat'],
            ['it-utente'],
            'Giorgia escribe: «Gli utenti sono tanti e molto gentili: puoi parlare con persone di tutto il mondo».',
          ),
          ex.translateWrite(
            'Es la ciudad en la que vivo.',
            'È la città in cui abito.',
            ['it-in-cui'],
            {
              id: 'it.ex.8fwtlksn0pcm0r',
              acceptedAnswers: [
                'È la città in cui vivo.',
                'È la città dove abito.',
                'È la città dove vivo.',
              ],
            },
          ),
          ex.shortAnswer(
            'Pubblichi spesso foto sui social?',
            'Responde con «Sì, pubblico…» o «No, non pubblico…».',
            'No, non pubblico mai foto.',
            [
              'Sì, pubblico spesso foto.',
              'Sì, pubblico foto ogni giorno.',
              'Sì, qualche volta.',
              'No, mai.',
              'No, non pubblico mai niente.',
              'No, non pubblico foto.',
            ],
            ['it-pubblicare', 'it-i-social'],
            { id: 'it.ex.fqp0u6v4eq2uot' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Condividere e commentare',
        objective: 'Hablar de lo que compartes y comentas, y de enlaces y archivos.',
        intro: {
          explanation:
            'Condividere es compartir: una foto, un enlace o también un apartamento. Para prohibir con tu, el italiano usa non + infinitivo: non condividere queste foto (no compartas estas fotos). Il commento es el comentario: scrivere un commento. Il collegamento es el enlace (muchos dicen también il link) y l’allegato es el archivo adjunto: ti mando il documento in allegato. Ojo: no tienen nada que ver con «colegio» ni con «alegre».',
          examples: [
            {
              target: 'Ti ho mandato il collegamento per la riunione.',
              base: 'Te mandé el enlace para la reunión.',
            },
            {
              target: 'Ho condiviso la foto con i miei amici.',
              base: 'Compartí la foto con mis amigos.',
            },
          ],
        },
        takeaways: [
          'Hablas de condividere, del commento, del collegamento y del allegato.',
          'Prohíbes algo con non + infinitivo: non condividere.',
        ],
        exercises: [
          ex.translationChoice(
            'allegato',
            'archivo adjunto',
            ['alegría', 'mensaje', 'carpeta'],
            ['it-allegato'],
            { id: 'it.ex.w9j5praag89iwo' },
          ),
          ex.translationChoice(
            'collegamento',
            'enlace',
            ['colegio', 'compañero', 'cable'],
            ['it-collegamento'],
            { id: 'it.ex.2lib8im2yfgcq0' },
          ),
          ex.fillBlank(
            'Ti mando il documento in ___.',
            'Te envío el documento como archivo adjunto.',
            'allegato',
            ['commento', 'utente', 'password'],
            ['it-allegato'],
            {
              id: 'it.ex.qmgzwe7o4cm0iz',
              skill: 'vocabulary',
              explanation: 'In allegato es «como archivo adjunto», típico de los correos.',
            },
          ),
          ex.fillBlank(
            'Non ___ queste foto: sono private.',
            'No compartas estas fotos: son privadas.',
            'condividere',
            ['condivido', 'condividi', 'condiviso'],
            ['it-condividere'],
            {
              id: 'it.ex.pgwa3wt5cq1x50',
              explanation:
                'El imperativo negativo con tu es non + infinitivo: non condividere (no compartas).',
            },
          ),
          ex.listenChoice(
            'Ho lasciato un commento sotto la foto.',
            [
              'Ho letto un commento sotto la foto.',
              'Ho lasciato un messaggio sotto la foto.',
              'Hai lasciato un commento sotto la foto.',
            ],
            ['it-commento'],
            { id: 'it.ex.4iy83o54wiln50' },
          ),
          question(
            'it.ex.yz1a46kxqq2n5p',
            FRATELLI,
            '¿Qué le critica Sofia a Tommaso?',
            'Que siempre está en las redes, incluso durante la cena',
            ['Que no le presta el celular', 'Que publica fotos de ella', 'Que no fue a la fiesta'],
            ['it-i-social'],
            'Sofia dice: «Tommaso, sei sempre sui social! Anche a cena guardi il cellulare».',
          ),
          question(
            'it.ex.pdfp18n9x5hqgs',
            FRATELLI,
            '¿Qué le pide Tommaso a Sofia?',
            'Que no comparta las fotos porque son privadas',
            ['Que publique las fotos', 'Que escriba un comentario', 'Que le mande el enlace'],
            ['it-condividere', 'it-in-cui'],
            'Tommaso dice: «Ma non condividere queste foto: sono private».',
          ),
          question(
            'it.ex.puot48yxp0yf9q',
            FRATELLI,
            '¿Qué hizo el chico con el que sale Sofia?',
            'Escribió un comentario debajo de su foto',
            ['Publicó las fotos de la fiesta', 'La llamó por teléfono', 'Compartió un enlace'],
            ['it-commento', 'it-con-cui', 'it-pubblicare'],
            'Tommaso dice: «Il ragazzo con cui esci ha scritto un commento sotto la tua foto». Las fotos las publicó Marco.',
          ),
          ex.translateWrite(
            'Compartí el enlace con mis amigos.',
            'Ho condiviso il collegamento con i miei amici.',
            ['it-condividere', 'it-collegamento'],
            {
              id: 'it.ex.l9a62znw0er3l9',
              acceptedAnswers: [
                'Ho condiviso il link con i miei amici.',
                'Ho condiviso il collegamento con gli amici.',
              ],
            },
          ),
          ex.shortAnswer(
            'Scrivi spesso commenti sui social?',
            'Responde con «Sì, scrivo…» o «No, non scrivo…».',
            'No, non scrivo mai commenti.',
            [
              'Sì, scrivo spesso commenti.',
              'Sì, scrivo commenti ogni giorno.',
              'Sì, qualche volta.',
              'No, mai.',
              'No, non scrivo commenti.',
            ],
            ['it-commento'],
            { id: 'it.ex.ede2jb8elxqw3u' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Te lo mando',
        objective: 'Usar los pronombres combinados: te lo, me lo, glielo.',
        intro: {
          explanation:
            'Cuando un verbo lleva dos pronombres, el indirecto va primero y cambia la i por e: mi + lo → me lo, ti + la → te la, ci + li → ce li. Il documento? Te lo mando stasera. Con gli o le (a él, a ella o a usted) los dos se unen en una sola palabra: glielo, gliela, glieli, gliele. Es el «se lo» del español: glielo dico (se lo digo). Con el infinitivo se pegan al final: posso mandartelo. Aggiornare es actualizar una app o un programa y eliminare es borrar.',
          examples: [
            {
              target: 'Il collegamento? Te lo mando subito.',
              base: '¿El enlace? Te lo envío enseguida.',
            },
            {
              target: 'Il problema? Glielo dico domani.',
              base: '¿El problema? Se lo digo mañana.',
            },
          ],
        },
        takeaways: [
          'Combinas pronombres: te lo, me la, glielo (= se lo).',
          'Hablas de aggiornare y eliminare apps.',
        ],
        exercises: [
          ex.translationChoice(
            'glielo dico',
            'se lo digo',
            ['te lo digo', 'le digo', 'me lo dice'],
            ['it-glielo-dico'],
            { id: 'it.ex.0aykxkdrudlzah' },
          ),
          ex.fillBlank(
            'Il documento? ___ mando stasera.',
            '¿El documento? Te lo envío esta noche.',
            'Te lo',
            ['Ti lo', 'Te la', 'Lo te'],
            ['it-te-lo-mando'],
            {
              id: 'it.ex.gfslsn3uotscja',
              explanation:
                'El indirecto va primero y ti cambia a te: te lo. Documento es masculino, así que lo, no la.',
            },
          ),
          ex.fillBlank(
            'La password? ___ dico io a Marco.',
            '¿La contraseña? Se la digo yo a Marco.',
            'Gliela',
            ['Glielo', 'Le la', 'Gli la'],
            ['it-glielo-dico'],
            {
              id: 'it.ex.0xf3gwbrxwdde0',
              explanation:
                'A Marco = gli; la password = la. Juntos forman una sola palabra: gliela (se la). Glielo sería para una cosa masculina.',
            },
          ),
          ex.fillBlank(
            'Devi ___ l’app: è vecchia.',
            'Tienes que actualizar la app: está vieja.',
            'aggiornare',
            ['condividere', 'salvare', 'pubblicare'],
            ['it-aggiornare'],
            {
              id: 'it.ex.dlnirnffwk5roz',
              skill: 'vocabulary',
              explanation: 'Aggiornare es actualizar: una app vieja se actualiza.',
            },
          ),
          ex.listenChoice(
            'Te lo mando domani.',
            ['Te la mando domani.', 'Me lo mandi domani.', 'Glielo mando domani.'],
            ['it-te-lo-mando'],
            { id: 'it.ex.mt9o0v42zm8d1p' },
          ),
          question(
            'it.ex.uulqobmc8tse46',
            ASSISTENZA,
            '¿Qué le pregunta primero el técnico a Silvia?',
            'Si actualizó las apps',
            ['Si guardó las fotos', 'Si borró las apps', 'Si tiene otro celular'],
            ['it-aggiornare'],
            'El técnico pregunta: «Ha aggiornato le app?». Usa Lei, como en toda llamada formal.',
          ),
          question(
            'it.ex.vg8wn70zvgkk2y',
            ASSISTENZA,
            '¿Qué puede hacer Silvia con las apps que no usa?',
            'Borrarlas',
            ['Actualizarlas primero', 'Guardarlas en la computadora', 'Compartirlas'],
            ['it-eliminare', 'it-quello-che'],
            'El técnico dice: «Quelle che non usa, le può eliminare. È quello che consiglio sempre».',
          ),
          question(
            'it.ex.2y5b5td662zaqb',
            VIDEOCHIAMATA,
            '¿Cuándo tiene que tocar el enlace la abuela?',
            'A las cinco, el domingo',
            ['A las cinco, el sábado', 'Cuando la llame la mamá', 'Cuando llegue el correo'],
            ['it-collegamento', 'it-in-cui'],
            'Elena escribe: «Domenica facciamo la videochiamata…» y «lo tocchi alle cinque e aspetti un minuto».',
          ),
          ex.translateWrite(
            '¿Las fotos? Te las envío esta noche.',
            'Le foto? Te le mando stasera.',
            ['it-te-lo-mando'],
            { id: 'it.ex.eov1egyyhoel9n', acceptedAnswers: ['Le foto? Te le mando questa sera.'] },
          ),
          ex.shortAnswer(
            'Hai detto a Paolo della festa?',
            'Responde que todavía no, pero que se lo dices hoy (Non ancora, ma glielo dico…).',
            'Non ancora, ma glielo dico oggi.',
            [
              'No, ma glielo dico oggi.',
              'Non ancora, glielo dico oggi.',
              'Non ancora, ma glielo dico stasera.',
              'Non ancora, ma glielo dico domani.',
              'No, glielo dico oggi.',
            ],
            ['it-glielo-dico'],
            { id: 'it.ex.9ugqa8db3g9g8t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Me lo spieghi?',
        objective: 'Pedir ayuda técnica y hablar de la tecnología en tu vida.',
        intro: {
          explanation:
            'Para pedir ayuda con la tecnología: non so come si fa (no sé cómo se hace), me lo spieghi? (¿me lo explicas?), me lo mandi? (¿me lo mandas?). Y para ofrecerla: te lo spiego io, te lo mando subito. Para describir, combina los relativos: è l’app con cui parlo con la nonna, quello che non mi piace è la batteria. Recuerda: aggiornare (actualizar), eliminare (borrar), salvare (guardar).',
          examples: [
            {
              target: 'Non so come si fa: me lo spieghi?',
              base: 'No sé cómo se hace: ¿me lo explicas?',
            },
            {
              target: 'È l’app con cui parlo con la nonna.',
              base: 'Es la app con la que hablo con la abuela.',
            },
          ],
        },
        takeaways: [
          'Pides ayuda con me lo spieghi? y ofreces ayuda con te lo mando.',
          'Describes la tecnología que usas con che, quello che y cui.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['allegato', 'archivo adjunto'],
              ['collegamento', 'enlace'],
              ['utente', 'usuario'],
              ['commento', 'comentario'],
            ],
            ['it-allegato', 'it-collegamento', 'it-utente', 'it-commento'],
            { id: 'it.ex.9cil5wexg4gf20' },
          ),
          ex.translationChoice(
            'aggiornare',
            'actualizar',
            ['agregar', 'ahorrar', 'apagar'],
            ['it-aggiornare'],
            { id: 'it.ex.9qorx94mt5brpj' },
          ),
          ex.fillBlank(
            'Mi mandi la foto? — Sì, ___ mando subito.',
            '¿Me mandas la foto? — Sí, te la envío enseguida.',
            'te la',
            ['te lo', 'me la', 'gliela'],
            ['it-te-lo-mando'],
            {
              id: 'it.ex.jublbtxg6xe2jn',
              explanation:
                'A ti = te; la foto = la (femenino): te la mando. Gliela sería «se la», a él o a ella.',
            },
          ),
          ex.listenChoice(
            'Non so come si fa: me lo spieghi?',
            [
              'Non so come si fa: te lo spiego?',
              'So come si fa: te lo spiego.',
              'Non so dove si fa: me lo spieghi?',
            ],
            ['it-te-lo-mando'],
            { id: 'it.ex.m14zp3r38hby4x' },
          ),
          question(
            'it.ex.25wu5p7j5pwqim',
            VIDEOCHIAMATA,
            '¿Qué tiene que hacer la abuela si la videollamada no funciona?',
            'Llamar a la mamá de Elena',
            ['Escribirle a la tía Laura', 'Actualizar el celular', 'Borrar el correo'],
            ['it-glielo-dico'],
            'Elena escribe: «Se non funziona, chiama la mamma: glielo dico oggi». Glielo = se lo (a la mamá).',
          ),
          question(
            'it.ex.0n3e8gxn8flmn1',
            VIDEOCHIAMATA,
            '¿Qué hay en el archivo adjunto?',
            'Una foto que muestra cómo se hace',
            ['El enlace de la videollamada', 'Una carta de la tía Laura', 'La contraseña'],
            ['it-allegato'],
            'Elena escribe: «Nell’allegato c’è una foto: guarda come si fa». El enlace está en la mail, no en el adjunto.',
          ),
          question(
            'it.ex.ni9jg9g7nvw8gy',
            ASSISTENZA,
            '¿Qué tiene que hacer Silvia antes de actualizar todo?',
            'Guardar sus fotos en la computadora',
            ['Borrar sus fotos', 'Comprar otro celular', 'Llamar otra vez al técnico'],
            ['it-salvare'],
            'El técnico dice: «Prima le salvi sul computer. Poi aggiorni tutto».',
          ),
          ex.translateWrite(
            'Es la app con la que hablo con mi abuela.',
            'È l’app con cui parlo con mia nonna.',
            ['it-con-cui'],
            {
              id: 'it.ex.plbgutoghko1lc',
              acceptedAnswers: [
                "È l'app con cui parlo con mia nonna.",
                'È l’app con cui parlo con la nonna.',
                "È l'app con cui parlo con la nonna.",
                'È l’app con cui parlo con la mia nonna.',
              ],
            },
          ),
          ex.shortAnswer(
            'Usi molto i social?',
            'Responde cuánto los usas y qué haces (Sì, li uso…, No, non li uso…).',
            'Sì, li uso ogni giorno, ma pubblico poco.',
            [
              'Sì, li uso ogni giorno.',
              'Sì, li uso molto.',
              'No, non li uso molto.',
              'No, non uso i social.',
              'Li uso poco.',
              'Sì, ma non pubblico niente.',
            ],
            ['it-i-social'],
            { id: 'it.ex.mubv7hfpnsjw2k' },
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

/** Tareas de escritura de la unidad (docs/IT_B1.md): una guiada y la libre del bloque U5–U8. */
export const IT_B1_U08_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.app',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u08-l05',
    title: 'Recomienda una app',
    instructions:
      'Escríbele a un amigo para recomendarle una app que usas. Explica para qué sirve y qué te gusta (quello che mi piace…), usa al menos un relativo con preposición (con cui, in cui, di cui) y ofrécele algo con un pronombre combinado (te lo mando…).',
    prompts: ['Qual è l’app che usi di più?', 'Che cosa ti piace di questa app?'],
    requirements: [
      {
        id: 'relative',
        label: 'Usas un relativo (con cui, in cui, di cui o quello che)',
        kind: 'pattern',
        patterns: [
          ['con|in|di', 'cui'],
          ['quello', 'che'],
        ],
      },
      {
        id: 'pronouns',
        label: 'Usas un pronombre combinado (te lo, me lo, glielo…)',
        kind: 'pattern',
        patterns: [['te|me|ce', 'lo|la|li|le'], ['glielo|gliela|glieli|gliele']],
      },
      ...common(5),
    ],
    model:
      'Ciao Giulia! Ti consiglio un’app per imparare le lingue: si chiama Parlami. È l’app con cui studio inglese ogni giorno, anche in autobus. Quello che mi piace di più sono le lezioni brevi. Gli utenti sono molto gentili e puoi parlare con persone di tutto il mondo. Se vuoi, ti mando il collegamento: te lo mando stasera. A presto!',
    checklist: [
      'Explico qué es la app y uso che, quello che o un relativo con cui.',
      'Ofrezco algo con un pronombre combinado (te lo mando, glielo dico).',
      'Uso vocabulario de la tecnología: utenti, collegamento, salvare, aggiornare.',
    ],
  },
  {
    ...base,
    id: 'it.b1.wt.libera-tecnologia',
    kind: 'free',
    codes: [],
    lesson: 'it-b1-u08-final',
    block: 1,
    title: 'Escritura libre: la tecnología en tu vida',
    instructions:
      'Escribe sobre el lugar que tiene la tecnología en tu vida: qué aparatos y apps usas, cómo hablas con tu familia y tus amigos, qué publicas o compartes en las redes y qué te preocupa. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista.',
    prompts: [
      'Quali app usi ogni giorno?',
      'Come parli con la tua famiglia e con i tuoi amici?',
      'Che cosa ti preoccupa dei social?',
    ],
    requirements: [
      {
        id: 'relative',
        label:
          'Sugerencia: describe con che, quello che o cui (l’app che uso, la persona con cui…)',
        kind: 'pattern',
        patterns: [['quello', 'che'], ['cui'], ['app|cellulare|computer|social|persone', 'che']],
        optional: true,
      },
      {
        id: 'opinion',
        label:
          'Sugerencia: reacciona o da tu opinión (mi preoccupa che…, sono contento che…, secondo me…)',
        kind: 'pattern',
        patterns: [
          ['preoccupa|dispiace', 'che'],
          ['contento|contenta', 'che'],
          ['secondo', 'me'],
        ],
        optional: true,
      },
      {
        id: 'words',
        label: 'Sugerencia: unas 80 palabras',
        kind: 'min_words',
        min: 80,
        optional: true,
      },
    ],
    model:
      'Uso il cellulare tutto il giorno. Quello che uso di più sono i social e un’app con cui parlo con la mia famiglia. Ogni domenica faccio una videochiamata con i miei nonni in Sicilia. Uso anche il computer per il lavoro: devo salvare tutti i documenti e condivido i collegamenti con i colleghi. Mi piace pubblicare le foto dei miei viaggi, ma non pubblico tutto. Quello che mi preoccupa è il tempo: secondo me sto troppo al cellulare, e più lo uso, meno dormo. Per questo la sera non lo guardo dopo le dieci.',
    checklist: [
      'Uso che, quello che y cui para unir mis ideas.',
      'Hablo de lo que publico y comparto (pubblicare, condividere, i social).',
      'Doy mi opinión o digo qué me preocupa (secondo me…, quello che mi preoccupa…).',
    ],
  },
];
