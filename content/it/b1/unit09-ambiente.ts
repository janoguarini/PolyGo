import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U9 «Medio ambiente y sociedad» (docs/IT_B1.md §3): hablar de problemas del medio
 * ambiente y de la comunidad con el si impersonal y pasivo (si ricicla, si vendono, si mette), la voz
 * pasiva con essere + participio (è stato costruito, è stata costruita) y la opinión con penso che /
 * credo che / non credo che + congiuntivo (sia, faccia, possa, debba).
 * Contraste con el español: en italiano «penso che» lleva congiuntivo también en afirmativo (penso che
 * sia importante = creo que es importante); en español sólo la negación lleva subjuntivo (no creo que
 * sea). El si pasivo concuerda con lo que sigue, como el «se» español (si vende frutta / si vendono
 * mele = se vende fruta / se venden manzanas). Falsos amigos: ambiente es «medio ambiente» (y también
 * «ambiente» como lugar); rifiuti no son «refugios» sino residuos, basura.
 * Cultura: la raccolta differenziata con contenedores de colores (cambian de una ciudad a otra), el
 * Comune como responsable de la recolección, el mercado de Porta Palazzo en Turín, el voluntariado en
 * los bosques de los Apeninos (Monte Cucco, Umbría).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'it.stim.b1-u9-radio',
  'En un programa de radio de Nápoles, Giulia le pregunta a Antonio cómo funciona la separación de residuos.',
  [
    [
      'Giulia',
      'Buongiorno! Oggi parliamo di raccolta differenziata. Antonio, come si fa a Napoli?',
    ],
    [
      'Antonio',
      'È semplice: la carta si mette nel bidone blu, la plastica nel bidone giallo e il vetro nel bidone verde.',
    ],
    ['Giulia', 'E gli altri rifiuti?'],
    ['Antonio', 'Gli altri rifiuti si portano fuori il lunedì e il giovedì sera.'],
    ['Giulia', 'Secondo lei, a Napoli si ricicla abbastanza?'],
    [
      'Antonio',
      'Penso che la situazione sia migliorata molto. Dieci anni fa c’erano rifiuti per strada.',
    ],
    ['Giulia', 'E adesso?'],
    [
      'Antonio',
      'Adesso si ricicla più della metà dei rifiuti. Ma non credo che basti: bisogna anche sprecare meno.',
    ],
  ],
  IT_B1_RATE,
);

const BOSCO = reading(
  'it.stim.b1-u9-bosco',
  'notice',
  'Un cartel en un pueblo de Umbría invita a una jornada de voluntariado.',
  [
    'Sabato 12 aprile: giornata di volontariato nel bosco di Monte Cucco.',
    'Ci vediamo alle nove davanti alla stazione di Sigillo.',
    'Si raccolgono la plastica e gli altri rifiuti che si trovano nel bosco.',
    'I guanti e i sacchi sono offerti dal Comune.',
    'Non serve esperienza: basta avere voglia di proteggere la natura.',
    'Portate acqua e scarpe comode.',
    'Alle tredici, pranzo insieme per tutti i volontari!',
  ],
  { title: 'Puliamo il bosco!' },
);

const VICINI = dialogue(
  'it.stim.b1-u9-vicini',
  'En Bari, dos vecinos, Rosa y Michele, hablan del tráfico del centro.',
  [
    ['Rosa', 'Michele, hai visto quanto traffico c’è in centro la mattina?'],
    ['Michele', 'Sì, è terribile. L’aria è sempre più inquinata.'],
    ['Rosa', 'Secondo me il Comune dovrebbe chiudere il centro alle macchine.'],
    ['Michele', 'Non credo che sia una buona idea: per i negozi è un problema.'],
    [
      'Rosa',
      'Ma penso che la gente vada di più a piedi o in bicicletta, se le strade sono tranquille.',
    ],
    ['Michele', 'Hai ragione. A Bologna lo fanno già e funziona.'],
    ['Rosa', 'Allora scriviamo al Comune insieme?'],
    ['Michele', 'D’accordo, ma prima parliamo con gli altri vicini.'],
  ],
  IT_B1_RATE,
);

const MERCATO = reading(
  'it.stim.b1-u9-mercato',
  'post',
  'Una página de noticias de Turín publica una nota sobre un puesto del mercado.',
  [
    'Al mercato di Porta Palazzo, a Torino, c’è un banco diverso dagli altri.',
    'Qui non si usa la plastica: frutta, pasta e riso si vendono senza sacchetti.',
    'I clienti portano da casa le loro borse.',
    'L’idea è di Chiara, una ragazza di 28 anni.',
    'Il banco è stato aperto due anni fa e adesso ha moltissimi clienti.',
    '«Penso che ognuno possa fare qualcosa per l’ambiente», dice Chiara.',
  ],
  { title: 'La spesa senza plastica' },
);

export const IT_B1_U09: ItUnitDef = {
  names: [
    'Giulia',
    'Antonio',
    'Napoli',
    'Monte Cucco',
    'Sigillo',
    'Rosa',
    'Michele',
    'Bari',
    'Bologna',
    'Torino',
    'Porta Palazzo',
    'Chiara',
  ],
  support: [
    'aria',
    'inquinato',
    'comune',
    'dovrebbe',
    'chiudere',
    'scriviamo',
    'parliamo',
    'bidone',
    'mettono',
    'vendono',
    'vende',
    'vendi',
    'ricicla',
    'metà',
    'spreca',
    'semplice',
    'vetro',
    'verde',
    'portano',
    'fuori',
    'abbastanza',
    'situazione',
    'migliorato',
    'basti',
    'inquinano',
    'inquina',
    'ponte',
    'dagli',
    'sacchetto',
    'ragazza',
    'ognuno',
    'associazione',
    'puliamo',
    'raccolgono',
    'trovano',
    'guanto',
    'sacco',
    'offerto',
    'serve',
    'portate',
    'tredici',
    'volontario',
    'possano',
  ],
  unit: {
    position: 9,
    title: 'Medio ambiente y sociedad',
    titleEn: 'Ambiente e società',
    description:
      'Habla del medio ambiente y de tu comunidad: qué se hace con el si impersonal (si ricicla, si vendono), qué fue construido con la voz pasiva y qué piensas con penso che + congiuntivo.',
    emoji: '♻️',
    objective:
      'Puedes hablar de problemas del medio ambiente y de tu comunidad, explicar qué se hace para resolverlos y dar una opinión matizada.',
    grammar: {
      title: 'Si impersonal y pasivo · voz pasiva · penso che / non credo che + congiuntivo',
      explanation:
        'El si impersonal funciona como el «se» del español: si ricicla molto (se recicla mucho). Con un sustantivo, el verbo concuerda con él: si vende frutta (se vende fruta), si vendono le mele (se venden manzanas). La voz pasiva se forma con essere + participio, y el participio concuerda con el sujeto: il ponte è stato costruito (el puente fue construido), la scuola è stata costruita, i parchi sono stati costruiti. Quien hace la acción va con da: è stata costruita dal Comune (por el municipio). En italiano el passato prossimo de la pasiva (è stato costruito) corresponde al «fue construido» del español. Para opinar, penso che y credo che llevan congiuntivo incluso en afirmativo: penso che sia importante (creo que es importante), credo che tu abbia ragione (creo que tienes razón). Es una diferencia clave con el español, donde «creo que» va con indicativo y sólo «no creo que» lleva subjuntivo: non credo che sia vero (no creo que sea verdad). Formas frecuentes del congiuntivo presente: sia (essere), abbia (avere), faccia (fare), vada (andare), possa (potere), debba (dovere). Si la opinión es tuya y el sujeto es el mismo, se usa di + infinitivo: penso di andare.',
      examples: [
        { target: 'In Italia si ricicla molto.', base: 'En Italia se recicla mucho.' },
        {
          target: 'Penso che la raccolta differenziata sia importante.',
          base: 'Creo que la separación de residuos es importante.',
        },
        {
          target: 'Il ponte è stato costruito nel 1950.',
          base: 'El puente fue construido en 1950.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U9), con apoyo en español neutro; sin revisión nativa. Revisar: (1) «penso che sia» como forma enseñada: en el habla se oye «penso che è»; se marca incorrecto en fill_blank y conviene confirmar que la explicación no es demasiado tajante. (2) Los colores de los contenedores (carta blu, plastica gialla, vetro verde) cambian de un Comune a otro: el texto sólo dice cómo es «a Napoli»; confirmar que es verosímil. (3) «Gli altri rifiuti si portano fuori il lunedì e il giovedì sera»: ¿natural? (también «l’indifferenziata»). (4) «Rifiuti» se traduce «residuos» y se acepta «basura»; «raccolta differenziata» como «separación de residuos» (también «reciclaje», «recolección selectiva»). (5) «Il Comune dovrebbe chiudere il centro alle macchine» (cerrar el centro a los autos): ¿preposición natural? (6) Cartel: «Portate acqua» con voi, adecuado para un cartel; «Sigillo» y «Monte Cucco» son lugares reales de Umbría. (7) «Il banco è stato aperto» en vez de «ha aperto»: confirmar que la pasiva suena natural en una nota de prensa.',
    },
    words: [
      w(
        'it-ambiente',
        'ambiente',
        'medio ambiente',
        'Dobbiamo proteggere l’ambiente.',
        'Tenemos que proteger el medio ambiente.',
        ['environment'],
        { acceptedTranslations: ['el medio ambiente'], emoji: '🌍' },
      ),
      w(
        'it-natura',
        'natura',
        'naturaleza',
        'La natura qui è bellissima.',
        'La naturaleza aquí es hermosísima.',
        ['environment', 'nature'],
        { acceptedTranslations: ['la naturaleza'], emoji: '🌿' },
      ),
      w(
        'it-riciclare',
        'riciclare',
        'reciclar',
        'È importante riciclare la plastica.',
        'Es importante reciclar el plástico.',
        ['environment', 'verbs'],
        { emoji: '♻️' },
      ),
      w(
        'it-rifiuti',
        'rifiuti',
        'residuos',
        'Ci sono troppi rifiuti per strada.',
        'Hay demasiada basura en la calle.',
        ['environment'],
        { acceptedTranslations: ['basura', 'los residuos', 'desechos'], emoji: '🗑️' },
      ),
      w(
        'it-raccolta-differenziata',
        'raccolta differenziata',
        'separación de residuos',
        'A Napoli la raccolta differenziata funziona bene.',
        'En Nápoles la separación de residuos funciona bien.',
        ['environment', 'culture'],
        {
          acceptedTranslations: [
            'reciclaje',
            'recolección selectiva',
            'la separación de residuos',
            'separación de basura',
          ],
        },
      ),
      w(
        'it-inquinamento',
        'inquinamento',
        'contaminación',
        'L’inquinamento dell’aria è un grande problema.',
        'La contaminación del aire es un gran problema.',
        ['environment'],
        { acceptedTranslations: ['la contaminación', 'polución'], emoji: '🏭' },
      ),
      w(
        'it-inquinare',
        'inquinare',
        'contaminar',
        'Le macchine inquinano l’aria.',
        'Los autos contaminan el aire.',
        ['environment', 'verbs'],
      ),
      w(
        'it-proteggere',
        'proteggere',
        'proteger',
        'Dobbiamo proteggere la natura.',
        'Tenemos que proteger la naturaleza.',
        ['environment', 'verbs'],
      ),
      w(
        'it-plastica',
        'plastica',
        'plástico',
        'Al mercato si vende la frutta senza plastica.',
        'En el mercado se vende la fruta sin plástico.',
        ['environment'],
        { acceptedTranslations: ['el plástico'] },
      ),
      w(
        'it-bosco',
        'bosco',
        'bosque',
        'Domenica andiamo nel bosco.',
        'El domingo vamos al bosque.',
        ['nature'],
        { acceptedTranslations: ['el bosque'], emoji: '🌲' },
      ),
      w(
        'it-cambiamento-climatico',
        'cambiamento climatico',
        'cambio climático',
        'Il cambiamento climatico è un problema di tutti.',
        'El cambio climático es un problema de todos.',
        ['environment'],
        { acceptedTranslations: ['el cambio climático'], emoji: '🌡️' },
      ),
      w(
        'it-sprecare',
        'sprecare',
        'desperdiciar',
        'Non bisogna sprecare l’acqua.',
        'No hay que desperdiciar el agua.',
        ['environment', 'verbs'],
        { acceptedTranslations: ['malgastar', 'derrochar'] },
      ),
      w(
        'it-volontariato',
        'volontariato',
        'voluntariado',
        'Il sabato faccio volontariato nel bosco.',
        'Los sábados hago voluntariado en el bosque.',
        ['society'],
        { acceptedTranslations: ['el voluntariado'], emoji: '🤝' },
      ),
      w(
        'it-comunita',
        'comunità',
        'comunidad',
        'Il nostro paese è una piccola comunità.',
        'Nuestro pueblo es una pequeña comunidad.',
        ['society'],
        { acceptedTranslations: ['la comunidad'] },
      ),
      w(
        'it-penso-che',
        'penso che',
        'creo que',
        'Penso che sia una buona idea.',
        'Creo que es una buena idea.',
        ['opinions', 'subjunctive'],
        { acceptedTranslations: ['pienso que'] },
      ),
      w(
        'it-non-credo-che',
        'non credo che',
        'no creo que',
        'Non credo che sia vero.',
        'No creo que sea verdad.',
        ['opinions', 'subjunctive'],
        { acceptedTranslations: ['no pienso que'] },
      ),
      w(
        'it-e-stato-costruito',
        'è stato costruito',
        'fue construido',
        'Il ponte è stato costruito nel 1950.',
        'El puente fue construido en 1950.',
        ['passive'],
        { acceptedTexts: ['è stata costruita'], acceptedTranslations: ['ha sido construido'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Proteggere la natura',
        objective: 'Nombrar los problemas del medio ambiente y decir qué hay que proteger.',
        intro: {
          explanation:
            'Ambiente es «medio ambiente»: proteggere l’ambiente (proteger el medio ambiente). La natura es la naturaleza y il bosco, el bosque. L’inquinamento es la contaminación (del aire, del mar, de los ríos). Para decir qué hay que hacer, usas dobbiamo + infinitivo (tenemos que) o bisogna + infinitivo (hay que): dobbiamo proteggere la natura, bisogna proteggere il bosco. Ojo: en italiano no se dice «medio»: l’ambiente ya es el medio ambiente.',
          examples: [
            {
              target: 'Dobbiamo proteggere l’ambiente.',
              base: 'Tenemos que proteger el medio ambiente.',
            },
            {
              target: 'L’inquinamento è un problema per la natura.',
              base: 'La contaminación es un problema para la naturaleza.',
            },
          ],
        },
        takeaways: [
          'Nombras el medio ambiente con ambiente, natura, bosco e inquinamento.',
          'Dices qué hay que hacer con dobbiamo o bisogna + infinitivo (proteggere).',
        ],
        exercises: [
          ex.translationChoice(
            'ambiente',
            'medio ambiente',
            ['ambulancia', 'barrio', 'aire'],
            ['it-ambiente'],
            { id: 'it.ex.vabkf0bv9axyjb' },
          ),
          ex.matchPairs(
            [
              ['ambiente', 'medio ambiente'],
              ['natura', 'naturaleza'],
              ['bosco', 'bosque'],
              ['proteggere', 'proteger'],
            ],
            ['it-ambiente', 'it-natura', 'it-bosco', 'it-proteggere'],
            { id: 'it.ex.xy7c6bs56t40gw' },
          ),
          ex.fillBlank(
            'Dobbiamo ___ la natura.',
            'Tenemos que proteger la naturaleza.',
            'proteggere',
            ['cucinare', 'ballare'],
            ['it-proteggere', 'it-natura'],
            {
              id: 'it.ex.zakoozfpcfnjop',
              skill: 'vocabulary',
              explanation:
                'Proteggere la natura es «proteger la naturaleza». Después de dobbiamo va el infinitivo.',
            },
          ),
          ex.fillBlank(
            'Nel ___ ci sono molti alberi.',
            'En el bosque hay muchos árboles.',
            'bosco',
            ['mare', 'cinema', 'ufficio'],
            ['it-bosco'],
            {
              id: 'it.ex.67v9rxet29kbxc',
              skill: 'vocabulary',
              explanation: 'Los árboles están en el bosco (bosque). Nel = in + il.',
            },
          ),
          ex.listenChoice(
            'Dobbiamo proteggere la natura.',
            [
              'Dobbiamo proteggere il bosco.',
              'Possiamo proteggere la natura.',
              'Dobbiamo guardare la natura.',
            ],
            ['it-proteggere', 'it-natura'],
            { id: 'it.ex.7t0y52xivsxdec' },
          ),
          ex.translationChoice(
            'inquinamento',
            'contaminación',
            ['inundación', 'basura', 'incendio'],
            ['it-inquinamento'],
            { id: 'it.ex.sgj63k3np6ki1c' },
          ),
          ex.orderWords(
            'L’inquinamento è un problema per l’ambiente.',
            'La contaminación es un problema para el medio ambiente.',
            ['it-inquinamento', 'it-ambiente'],
            { id: 'it.ex.znrrnuizb13qj1' },
          ),
          question(
            'it.ex.9v3gvm5ni7utsg',
            VICINI,
            '¿Qué problema ve Michele en el centro de Bari?',
            'El aire está cada vez más contaminado',
            [
              'No hay suficientes negocios',
              'Las calles están demasiado tranquilas',
              'No hay autobuses por la mañana',
            ],
            ['it-inquinamento', 'it-penso-che', 'it-non-credo-che'],
            'Rosa habla del tráfico y Michele responde: «Sì, è terribile. L’aria è sempre più inquinata».',
          ),
          ex.translateWrite(
            'Tenemos que proteger el medio ambiente.',
            'Dobbiamo proteggere l’ambiente.',
            ['it-proteggere', 'it-ambiente'],
            {
              id: 'it.ex.0nltt64i60mwwn',
              acceptedAnswers: [
                "Dobbiamo proteggere l'ambiente.",
                'Bisogna proteggere l’ambiente.',
                "Bisogna proteggere l'ambiente.",
                'Noi dobbiamo proteggere l’ambiente.',
                "Noi dobbiamo proteggere l'ambiente.",
              ],
            },
          ),
          ex.shortAnswer(
            'Ti piace la natura?',
            'Responde si te gusta la naturaleza (Sì, mi piace…).',
            'Sì, mi piace molto la natura.',
            [
              'Sì, mi piace la natura.',
              'Sì, mi piace molto.',
              'Sì, molto.',
              'Sì, mi piace.',
              'No, non mi piace la natura.',
              'No, non mi piace.',
            ],
            ['it-natura'],
            { id: 'it.ex.o4gdjjhp86dk0f' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Si ricicla la plastica',
        objective: 'Explicar qué se hace con los residuos usando el si impersonal y pasivo.',
        intro: {
          explanation:
            'Para decir qué se hace en general, el italiano usa si + verbo, como el «se» del español: a Napoli si ricicla molto (en Nápoles se recicla mucho). Si hay un sustantivo, el verbo concuerda con él: la plastica si mette nel bidone giallo (singular), frutta e pasta si vendono senza plastica (plural). La raccolta differenziata es la separación de los rifiuti (residuos, basura) en contenedores de colores: carta (papel), plastica, vetro (vidrio). Sprecare es desperdiciar: non bisogna sprecare l’acqua.',
          examples: [
            {
              target: 'La plastica si mette nel bidone giallo.',
              base: 'El plástico se pone en el contenedor amarillo.',
            },
            {
              target: 'Qui si vendono frutta e pasta senza plastica.',
              base: 'Aquí se venden fruta y pasta sin plástico.',
            },
          ],
        },
        takeaways: [
          'Explicas qué se hace con si + verbo (si ricicla, si mette, si vendono).',
          'Hablas de los residuos con rifiuti, plastica, riciclare, sprecare y raccolta differenziata.',
        ],
        exercises: [
          ex.translationChoice(
            'rifiuti',
            'residuos',
            ['refugios', 'regalos', 'ruidos'],
            ['it-rifiuti'],
            { id: 'it.ex.lyuk8ukcxkycus' },
          ),
          ex.matchPairs(
            [
              ['riciclare', 'reciclar'],
              ['rifiuti', 'residuos'],
              ['plastica', 'plástico'],
              ['sprecare', 'desperdiciar'],
            ],
            ['it-riciclare', 'it-rifiuti', 'it-plastica', 'it-sprecare'],
            { id: 'it.ex.c3syx4hvt1ik35' },
          ),
          ex.fillBlank(
            'La plastica si ___ nel bidone giallo.',
            'El plástico se pone en el contenedor amarillo.',
            'mette',
            ['mettono', 'metti'],
            ['it-plastica'],
            {
              id: 'it.ex.jolcjdb00nvqe2',
              explanation:
                'La plastica es singular, así que el verbo va en singular: si mette. Si mettono sería con un plural.',
            },
          ),
          ex.fillBlank(
            'Al mercato si ___ frutta e pasta senza plastica.',
            'En el mercado se venden fruta y pasta sin plástico.',
            'vendono',
            ['vende', 'vendi'],
            ['it-plastica'],
            {
              id: 'it.ex.q72gohw61goy44',
              explanation:
                'Con dos cosas (frutta e pasta), el si pasivo va en plural: si vendono, como «se venden» en español.',
            },
          ),
          ex.listenChoice(
            'Si ricicla più della metà dei rifiuti.',
            [
              'Si ricicla meno della metà dei rifiuti.',
              'Si ricicla più della metà della plastica.',
              'Si spreca più della metà dei rifiuti.',
            ],
            ['it-riciclare', 'it-rifiuti'],
            { id: 'it.ex.we9yc77ypz0fdw' },
          ),
          ex.orderWords(
            'Non bisogna sprecare l’acqua.',
            'No hay que desperdiciar el agua.',
            ['it-sprecare'],
            { id: 'it.ex.pw6zky66zgit06' },
          ),
          question(
            'it.ex.9lkzbmwkxr5fx8',
            RADIO,
            '¿Dónde va el vidrio en Nápoles?',
            'En el contenedor verde',
            ['En el contenedor azul', 'En el contenedor amarillo', 'Se saca los lunes'],
            ['it-raccolta-differenziata', 'it-plastica', 'it-rifiuti'],
            'Antonio explica: «la carta si mette nel bidone blu, la plastica nel bidone giallo e il vetro nel bidone verde».',
          ),
          question(
            'it.ex.5ac2pk5m0gkkn0',
            RADIO,
            '¿Qué cambió en Nápoles, según Antonio?',
            'Hace diez años había basura en la calle; ahora se recicla más de la mitad',
            [
              'Hace diez años se reciclaba más que ahora',
              'Ahora se tira todo en el mismo contenedor',
              'Ahora la basura se saca todos los días',
            ],
            ['it-riciclare', 'it-rifiuti', 'it-penso-che', 'it-non-credo-che', 'it-sprecare'],
            'Antonio dice: «Dieci anni fa c’erano rifiuti per strada» y «Adesso si ricicla più della metà dei rifiuti».',
          ),
          ex.translateWrite(
            'En mi casa se recicla todo.',
            'A casa mia si ricicla tutto.',
            ['it-riciclare'],
            {
              id: 'it.ex.czb0xqljbt7qgx',
              acceptedAnswers: [
                'Nella mia casa si ricicla tutto.',
                'A casa si ricicla tutto.',
                'In casa mia si ricicla tutto.',
                'A casa mia ricicliamo tutto.',
              ],
            },
          ),
          ex.shortAnswer(
            'Fai la raccolta differenziata?',
            'Responde si separas los residuos (Sì, faccio…).',
            'Sì, faccio la raccolta differenziata.',
            [
              'Sì, la faccio.',
              'Sì, faccio la raccolta differenziata ogni giorno.',
              'Sì, sempre.',
              'No, non faccio la raccolta differenziata.',
              'No, non la faccio.',
            ],
            ['it-raccolta-differenziata'],
            { id: 'it.ex.y10fvca9udob2i' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Penso che sia importante',
        objective:
          'Dar tu opinión sobre el medio ambiente con penso che y non credo che + congiuntivo.',
        intro: {
          explanation:
            'En italiano, penso che y credo che llevan congiuntivo aunque la frase sea afirmativa: penso che sia importante = «creo que es importante». En español sólo la negación lleva subjuntivo, y en italiano también: non credo che sia vero (no creo que sea verdad). Las formas más frecuentes son sia (essere), abbia (avere), faccia (fare), vada (andare), possa (potere) y debba (dovere); con loro: siano, abbiano, facciano, possano. Inquinare es contaminar: le macchine inquinano l’aria.',
          examples: [
            {
              target: 'Penso che la raccolta differenziata sia importante.',
              base: 'Creo que la separación de residuos es importante.',
            },
            {
              target: 'Non credo che il Comune faccia abbastanza.',
              base: 'No creo que el municipio haga lo suficiente.',
            },
          ],
        },
        takeaways: [
          'Das tu opinión con penso che + congiuntivo (sia, faccia, possa).',
          'Dices que no estás de acuerdo con non credo che + congiuntivo.',
        ],
        exercises: [
          ex.translationChoice(
            'penso che',
            'creo que',
            ['pienso en', 'sé que', 'dicen que'],
            ['it-penso-che'],
            { id: 'it.ex.w4w589c7lcflzd' },
          ),
          ex.translationChoice(
            'non credo che',
            'no creo que',
            ['no sé si', 'no digo que', 'no pienso en'],
            ['it-non-credo-che'],
            { id: 'it.ex.e6ocn4zwz9e7d6' },
          ),
          ex.fillBlank(
            'Penso che la raccolta differenziata ___ importante.',
            'Creo que la separación de residuos es importante.',
            'sia',
            ['era', 'sono'],
            ['it-penso-che', 'it-raccolta-differenziata'],
            {
              id: 'it.ex.i3zodoymogxmzs',
              explanation:
                'Penso che lleva congiuntivo: sia (de essere). En español decimos «creo que es», pero en italiano se dice penso che sia.',
            },
          ),
          ex.fillBlank(
            'Non credo che il Comune ___ abbastanza.',
            'No creo que el municipio haga lo suficiente.',
            'faccia',
            ['fa', 'fare'],
            ['it-non-credo-che'],
            {
              id: 'it.ex.m3s9vewqqhn01i',
              explanation:
                'Non credo che + congiuntivo: faccia (de fare), como «no creo que haga» en español.',
            },
          ),
          ex.fillBlank(
            'Le macchine ___ l’aria.',
            'Los autos contaminan el aire.',
            'inquinano',
            ['inquina', 'inquinare'],
            ['it-inquinare'],
            {
              id: 'it.ex.7fl50dx5bwt8qm',
              explanation:
                'Le macchine es plural (loro), así que el verbo es inquinano. Inquina es singular e inquinare, el infinitivo.',
            },
          ),
          ex.listenChoice(
            'Non credo che sia una buona idea.',
            [
              'Penso che sia una buona idea.',
              'Non credo che sia una bella idea.',
              'Non credo che sia la mia idea.',
            ],
            ['it-non-credo-che'],
            { id: 'it.ex.mqkvxrl5k7wlkz' },
          ),
          question(
            'it.ex.kfcf5ztdxh6gdf',
            VICINI,
            '¿Qué propone Rosa?',
            'Que el municipio cierre el centro a los autos',
            [
              'Que se construyan más estacionamientos',
              'Que los negocios abran más temprano',
              'Mudarse a Bolonia',
            ],
            ['it-inquinamento', 'it-penso-che'],
            'Rosa dice: «Secondo me il Comune dovrebbe chiudere il centro alle macchine».',
          ),
          question(
            'it.ex.41j2n6nrtdw4r6',
            VICINI,
            '¿Por qué no está de acuerdo Michele al principio?',
            'Porque cree que es un problema para los negocios',
            [
              'Porque no le gusta caminar',
              'Porque en Bolonia no funcionó',
              'Porque el aire no está contaminado',
            ],
            ['it-non-credo-che'],
            'Michele responde: «Non credo che sia una buona idea: per i negozi è un problema». Después cambia de idea: «Hai ragione».',
          ),
          ex.translateWrite(
            'No creo que sea una buena idea.',
            'Non credo che sia una buona idea.',
            ['it-non-credo-che'],
            {
              id: 'it.ex.29k1sr7vcn7oqi',
              acceptedAnswers: [
                'Non penso che sia una buona idea.',
                'Non credo sia una buona idea.',
                'Io non credo che sia una buona idea.',
              ],
            },
          ),
          ex.shortAnswer(
            'Secondo te, la tua città è pulita?',
            'Responde con tu opinión: Penso che sia… / Non credo che sia…',
            'Penso che sia abbastanza pulita.',
            [
              'Sì, penso che sia pulita.',
              'Penso che sia pulita.',
              'No, non credo che sia pulita.',
              'Non credo che sia pulita.',
              'Non penso che sia pulita.',
              'Penso di sì.',
              'Penso di no.',
            ],
            ['it-penso-che', 'it-non-credo-che'],
            { id: 'it.ex.oo1kwr9adfi7bi' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'È stato costruito',
        objective: 'Decir qué fue construido o hecho, y por quién, con la voz pasiva.',
        intro: {
          explanation:
            'La voz pasiva se forma con essere + participio: il ponte è stato costruito (el puente fue construido). El participio concuerda con el sujeto: la scuola è stata costruita, i parchi sono stati costruiti, le case sono state costruite. Quien hace la acción va con da (y sus formas dal, dalla): è stata costruita dal Comune (fue construida por el municipio). El italiano usa aquí el passato prossimo (è stato costruito) donde el español usa «fue construido». Il cambiamento climatico es el cambio climático.',
          examples: [
            {
              target: 'Il parco è stato costruito dieci anni fa.',
              base: 'El parque fue construido hace diez años.',
            },
            {
              target: 'La scuola è stata costruita dal Comune.',
              base: 'La escuela fue construida por el municipio.',
            },
          ],
        },
        takeaways: [
          'Usas la voz pasiva con essere + participio (è stato costruito, è stata costruita).',
          'Hablas del cambiamento climatico y de lo que hace la comunidad.',
        ],
        exercises: [
          ex.translationChoice(
            'è stato costruito',
            'fue construido',
            ['está construyendo', 'fue destruido', 'va a construir'],
            ['it-e-stato-costruito'],
            { id: 'it.ex.uuwo2nhdw7nyut' },
          ),
          ex.translationChoice(
            'cambiamento climatico',
            'cambio climático',
            ['cambio de planes', 'estación del año', 'pronóstico del tiempo'],
            ['it-cambiamento-climatico'],
            { id: 'it.ex.l33o50767skfpo' },
          ),
          ex.fillBlank(
            'Il ponte è stato ___ nel 1950.',
            'El puente fue construido en 1950.',
            'costruito',
            ['costruita', 'costruiti'],
            ['it-e-stato-costruito'],
            {
              id: 'it.ex.6hmcdb60kn1sxh',
              explanation:
                'Il ponte es masculino singular, así que el participio es costruito. Costruita sería para un femenino (la scuola) y costruiti para un plural.',
            },
          ),
          ex.fillBlank(
            'La scuola è ___ costruita dal Comune.',
            'La escuela fue construida por el municipio.',
            'stata',
            ['stato', 'stati'],
            ['it-e-stato-costruito'],
            {
              id: 'it.ex.9vrdofn6rpy188',
              explanation:
                'La scuola es femenino, así que también stato concuerda: è stata costruita.',
            },
          ),
          ex.listenChoice(
            'Il cambiamento climatico è un problema di tutti.',
            [
              'Il cambiamento climatico è un problema di oggi.',
              'L’inquinamento è un problema di tutti.',
              'Il cambiamento climatico non è un problema.',
            ],
            ['it-cambiamento-climatico'],
            { id: 'it.ex.lcwqunbb49i09r' },
          ),
          ex.orderWords(
            'Il parco è stato costruito dieci anni fa.',
            'El parque fue construido hace diez años.',
            ['it-e-stato-costruito'],
            { id: 'it.ex.lssa5z4gvfmq8c' },
          ),
          ex.matchPairs(
            [
              ['è stato costruito', 'fue construido'],
              ['cambiamento climatico', 'cambio climático'],
              ['inquinare', 'contaminar'],
              ['sprecare', 'desperdiciar'],
            ],
            ['it-e-stato-costruito', 'it-cambiamento-climatico', 'it-inquinare', 'it-sprecare'],
            { id: 'it.ex.ir5w565bh2m9mz' },
          ),
          question(
            'it.ex.xdv1dmudg60247',
            MERCATO,
            '¿Cuándo abrió el puesto de Chiara?',
            'Hace dos años',
            ['Hace diez años', 'El mes pasado', 'Cuando Chiara tenía veinte años'],
            ['it-e-stato-costruito', 'it-plastica', 'it-penso-che', 'it-ambiente'],
            'La nota dice: «Il banco è stato aperto due anni fa». Es la voz pasiva: è stato + participio.',
          ),
          ex.translateWrite(
            'El parque fue construido en 1990.',
            'Il parco è stato costruito nel 1990.',
            ['it-e-stato-costruito'],
            {
              id: 'it.ex.i37ieqtyxi0ru7',
              acceptedAnswers: ['Nel 1990 il parco è stato costruito.'],
            },
          ),
          ex.shortAnswer(
            'Secondo te, il cambiamento climatico è un problema?',
            'Responde con tu opinión: Sì, penso che sia… / No, non credo che sia…',
            'Sì, penso che sia un grande problema.',
            [
              'Sì, penso che sia un problema.',
              'Penso che sia un grande problema.',
              'Penso che sia un problema.',
              'Sì, è un grande problema.',
              'Sì, è un problema.',
              'No, non credo che sia un problema.',
              'Non credo che sia un problema.',
            ],
            ['it-cambiamento-climatico', 'it-penso-che'],
            { id: 'it.ex.dza3sy9xn7l2f0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Volontariato e comunità',
        objective:
          'Hablar de lo que hace tu comunidad por el medio ambiente y proponer soluciones.',
        intro: {
          explanation:
            'Fare volontariato es hacer voluntariado: il sabato faccio volontariato nel bosco. La comunità es la comunidad (termina en -tà con acento, como città, y no cambia en plural: le comunità). Ahora combinas todo: qué se hace (si ricicla, si raccolgono i rifiuti), qué fue hecho (è stato costruito) y qué piensas (penso che ognuno possa fare qualcosa). Possa es el congiuntivo de potere; con loro, possano: penso che tutti possano aiutare.',
          examples: [
            {
              target: 'Il sabato faccio volontariato nel bosco.',
              base: 'Los sábados hago voluntariado en el bosque.',
            },
            {
              target: 'Penso che tutti possano fare qualcosa per l’ambiente.',
              base: 'Creo que todos pueden hacer algo por el medio ambiente.',
            },
          ],
        },
        takeaways: [
          'Cuentas qué hace tu comunidad con volontariato, comunità y el si impersonal.',
          'Propones soluciones y das tu opinión con penso che + congiuntivo (possa, possano).',
        ],
        exercises: [
          ex.translationChoice(
            'volontariato',
            'voluntariado',
            ['voluntad', 'vacaciones', 'deporte'],
            ['it-volontariato'],
            { id: 'it.ex.0xg3a1jlytgxzw' },
          ),
          ex.translationChoice(
            'comunità',
            'comunidad',
            ['comodidad', 'compañía', 'comunicación'],
            ['it-comunita'],
            { id: 'it.ex.dgnxr0zxjosv2p' },
          ),
          ex.fillBlank(
            'Il sabato faccio ___ in un’associazione.',
            'Los sábados hago voluntariado en una asociación.',
            'volontariato',
            ['colazione', 'festa'],
            ['it-volontariato'],
            {
              id: 'it.ex.evy91jyj0kuhzj',
              skill: 'vocabulary',
              explanation: 'Fare volontariato es «hacer voluntariado», sin artículo.',
            },
          ),
          ex.fillBlank(
            'Il nostro paese è una piccola ___.',
            'Nuestro pueblo es una pequeña comunidad.',
            'comunità',
            ['plastica', 'natura'],
            ['it-comunita'],
            {
              id: 'it.ex.z5e570iy5aagd7',
              skill: 'vocabulary',
              explanation:
                'La comunità es la comunidad. Lleva acento al final, como città, y es igual en plural.',
            },
          ),
          ex.listenChoice(
            'Faccio volontariato nel bosco.',
            [
              'Faccio volontariato nel parco.',
              'Facciamo volontariato nel bosco.',
              'Faccio una passeggiata nel bosco.',
            ],
            ['it-volontariato', 'it-bosco'],
            { id: 'it.ex.oz12b3cepm2ecy' },
          ),
          question(
            'it.ex.d7gzad7fvmz2lr',
            BOSCO,
            '¿Qué se hace en la jornada de Monte Cucco?',
            'Se junta la basura que hay en el bosque',
            [
              'Se plantan árboles en la estación',
              'Se hace una carrera por el bosque',
              'Se vende comida para el municipio',
            ],
            [
              'it-volontariato',
              'it-bosco',
              'it-plastica',
              'it-rifiuti',
              'it-proteggere',
              'it-natura',
            ],
            'El cartel dice: «Si raccolgono la plastica e gli altri rifiuti che si trovano nel bosco».',
          ),
          question(
            'it.ex.fc07zzi3451qjx',
            BOSCO,
            '¿Qué hace falta para participar?',
            'Sólo ganas de proteger la naturaleza',
            ['Experiencia como voluntario', 'Guantes y bolsas propios', 'Pagar el almuerzo'],
            ['it-proteggere', 'it-natura', 'it-volontariato'],
            'El cartel dice: «Non serve esperienza: basta avere voglia di proteggere la natura». Los guantes y las bolsas los da el Comune.',
          ),
          question(
            'it.ex.nrv0yg08n5jwjt',
            MERCATO,
            '¿Qué piensa Chiara?',
            'Que cada persona puede hacer algo por el medio ambiente',
            [
              'Que el plástico no es un problema',
              'Que sólo el municipio puede cambiar las cosas',
              'Que el mercado es demasiado caro',
            ],
            ['it-penso-che', 'it-ambiente', 'it-comunita'],
            'Chiara dice: «Penso che ognuno possa fare qualcosa per l’ambiente». Possa es el congiuntivo de potere después de penso che.',
          ),
          ex.translateWrite(
            'Creo que todos pueden hacer algo por el medio ambiente.',
            'Penso che tutti possano fare qualcosa per l’ambiente.',
            ['it-penso-che', 'it-ambiente'],
            {
              id: 'it.ex.pq7uhkpvz2pqas',
              acceptedAnswers: [
                "Penso che tutti possano fare qualcosa per l'ambiente.",
                'Credo che tutti possano fare qualcosa per l’ambiente.',
                "Credo che tutti possano fare qualcosa per l'ambiente.",
                'Penso che ognuno possa fare qualcosa per l’ambiente.',
                "Penso che ognuno possa fare qualcosa per l'ambiente.",
              ],
            },
          ),
          ex.shortAnswer(
            'Hai mai fatto volontariato?',
            'Responde si alguna vez hiciste voluntariado (Sì, ho fatto… / No, non ho mai fatto…).',
            'Sì, ho fatto volontariato in un’associazione.',
            [
              "Sì, ho fatto volontariato in un'associazione.",
              'Sì, ho fatto volontariato.',
              'Sì, una volta.',
              'No, non ho mai fatto volontariato.',
              'No, mai.',
            ],
            ['it-volontariato'],
            { id: 'it.ex.qnd7xro3n0wkdy' },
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
export const IT_B1_U09_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.quartiere',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u09-l05',
    title: 'Tu barrio y el medio ambiente',
    instructions:
      'Escribe sobre tu barrio o tu ciudad y el medio ambiente (con datos reales o inventados): qué se hace con los residuos (si ricicla, si mette…), qué problemas hay y qué piensas que hay que cambiar (penso che / non credo che + congiuntivo).',
    prompts: ['Cosa si fa nel tuo quartiere per l’ambiente?', 'Secondo te, cosa bisogna cambiare?'],
    requirements: [
      {
        id: 'si',
        label: 'Usas si + verbo para decir qué se hace (si ricicla, si mette, si vendono…)',
        kind: 'pattern',
        patterns: [
          [
            'si',
            'ricicla|riciclano|usa|usano|vende|vendono|mette|mettono|fa|fanno|spreca|sprecano|raccolgono|portano|trova|trovano|può|deve',
          ],
        ],
      },
      {
        id: 'opinion',
        label: 'Das tu opinión con penso che / credo che / non credo che',
        kind: 'pattern',
        patterns: [['penso|credo|pensiamo', 'che']],
      },
      ...common(5),
    ],
    model:
      'Nel mio quartiere si ricicla abbastanza: la carta, la plastica e il vetro si mettono in bidoni diversi. Purtroppo c’è ancora molto traffico e l’aria è inquinata. Penso che sia importante chiudere il centro alle macchine. Non credo che sia difficile: a Bologna lo fanno già. Il sabato faccio volontariato e puliamo il parco con altri vicini.',
    checklist: [
      'Explico qué se hace con si + verbo (si ricicla, si mettono).',
      'Doy mi opinión con penso che / non credo che + congiuntivo (sia, faccia, possa).',
      'Propongo una solución para mi barrio.',
    ],
  },
];
