import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U4 «Planes y metas» (docs/IT_B1.md §3): hablar de metas y planes con el futuro semplice
 * ampliado (avrò, potrò, dovrò, saprò, vivrò; repaso andrò, farò, sarà, verrò), quando / appena +
 * futuro, el futuro anteriore como fórmula (quando avrò finito), entro + fecha, tra + tiempo (repaso),
 * spero di / ho intenzione di + infinitivo, riuscire a, risparmiare, trasferirsi, cambiare vita.
 * Contraste con el español: después de quando y appena el italiano usa el futuro, no el subjuntivo
 * (quando avrò tempo = cuando tenga tiempo; quando avrò finito = cuando haya terminado); spero di +
 * infinitivo con el mismo sujeto (espero encontrar); entro = «para, a más tardar» (no «entro» de
 * entrar); trasferirsi = mudarse a otra ciudad (cambiare casa / traslocare dentro de la misma ciudad);
 * cambiare vita sin artículo (cambiar de vida).
 * Cultura: la maturità y el test de ingreso a medicina, una mudanza de Firenze a Trieste (los alquileres),
 * propósitos de año nuevo, un restaurante soñado en Bologna.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SOGNI = reading(
  'it.stim.b1-u4-sogni',
  'post',
  'Giorgia, una chica de Bologna, publica sus planes para los próximos años.',
  [
    'Oggi ho venticinque anni e ho tanti progetti.',
    'Il mio obiettivo più grande è aprire un piccolo ristorante a Bologna.',
    'Prima farò un corso di cucina e lavorerò come cuoca in una trattoria.',
    'Spero di imparare tanto e di conoscere persone nuove.',
    'In futuro mi piacerebbe anche scrivere un libro di ricette.',
    'Un giorno, chissà, sarà il ristorante più famoso della città!',
  ],
  { title: 'Tra cinque anni…', from: 'Giorgia' },
);

const PROPOSITI = reading(
  'it.stim.b1-u4-propositi',
  'post',
  'Tommaso escribe sus propósitos para el año nuevo.',
  [
    'Il nuovo anno sarà diverso! Ecco i miei propositi.',
    'Andrò in palestra tre volte a settimana.',
    'Studierò il tedesco ogni sera: a dicembre saprò parlare con i miei colleghi di Monaco.',
    'Non dovrò più lavorare il sabato, perché avrò un nuovo orario.',
    'Con lo stipendio nuovo potrò fare un bel viaggio in Giappone.',
    'E vivrò da solo per la prima volta!',
  ],
  { title: 'I miei propositi', from: 'Tommaso' },
);

const ORIENTAMENTO = dialogue(
  'it.stim.b1-u4-orientamento',
  'En un liceo de Verona, la orientadora Elena habla con Matteo, que termina la escuela.',
  [
    ['Elena', 'Allora, Matteo, a giugno avrai la maturità. Hai già un’idea per il futuro?'],
    ['Matteo', 'Sì, vorrei studiare medicina a Padova, ma ho un po’ di paura.'],
    ['Elena', 'È normale. Prima dovrai fare un test, entro la fine di settembre.'],
    ['Matteo', 'E se va male?'],
    ['Elena', 'Quando avrai i risultati, sceglieremo insieme un’altra strada.'],
    ['Matteo', 'Va bene. Quando avrò finito l’università, vorrei lavorare in un ospedale grande.'],
    ['Elena', 'Ottimo obiettivo! E questa estate cosa farai?'],
    ['Matteo', 'Lavorerò al bar di mio zio. Così avrò un po’ di soldi per Padova.'],
  ],
  IT_B1_RATE,
);

const TRASLOCO = dialogue(
  'it.stim.b1-u4-trasloco',
  'En Firenze, Sara le cuenta una novedad a su pareja, Paolo.',
  [
    ['Sara', 'Paolo, ho parlato con la scuola di Trieste: mi danno il posto!'],
    ['Paolo', 'Fantastico! Allora ci trasferiamo davvero?'],
    ['Sara', 'Sì, ho intenzione di accettare. Cambiare vita mi fa un po’ paura, ma sono felice.'],
    ['Paolo', 'Anch’io. Però dovremo trovare un appartamento entro marzo.'],
    ['Sara', 'A Trieste gli affitti sono più bassi che a Firenze. Riusciremo a risparmiare.'],
    ['Paolo', 'E quando avremo un po’ di soldi, compreremo una barca!'],
    ['Sara', 'Una barca? Prima riusciamo a trasferirci, poi vediamo!'],
  ],
  IT_B1_RATE,
);

export const IT_B1_U04: ItUnitDef = {
  names: [
    'Giorgia',
    'Bologna',
    'Tommaso',
    'Monaco',
    'Giappone',
    'Elena',
    'Matteo',
    'Padova',
    'Verona',
    'Sara',
    'Paolo',
    'Trieste',
    'Firenze',
    'Sicilia',
    'Roma',
    'Lecce',
    'Milano',
    'Europa',
  ],
  support: [
    'lavorerò',
    'conoscere',
    'scrivere',
    'famoso',
    'diverso',
    'propositi',
    'studierò',
    'tedesco',
    'bel',
    'solo',
    'avrai',
    'giugno',
    'maturità',
    'dovrai',
    'test',
    'risultato',
    'sceglieremo',
    'ottimo',
    'soldi',
    'danno',
    'posto',
    'fantastico',
    'trasferiamo',
    'accettare',
    'però',
    'dovremo',
    'appartamento',
    'affitti',
    'riusciremo',
    'avremo',
    'compreremo',
    'barca',
    'riusciamo',
    'trasferirci',
    'trovare',
    'chiamerò',
    'arriverò',
    'scriverò',
    'finisco',
    'finirò',
    'viaggerò',
    'riesco',
    'riesci',
    'riuscito',
    'risparmio',
    'risparmiato',
    'trasferiti',
    'trasferirmi',
    'trasferirò',
    'riuscirò',
    'cambierò',
    'parlerò',
    'vivrai',
    'saprai',
    'normale',
    'risparmiamo',
  ],
  unit: {
    position: 4,
    title: 'Planes y metas',
    titleEn: 'Progetti e obiettivi',
    description:
      'Habla de tus metas con el futuro (avrò, potrò, dovrò, saprò, vivrò), di qué harás cuando algo pase (quando avrò tempo…, quando avrò finito…) y para cuándo (entro, tra).',
    emoji: '🎯',
    objective:
      'Puedes hablar de tus metas y planes a futuro, decir qué harás cuando algo pase y para cuándo.',
    grammar: {
      title: 'Futuro semplice (avrò, potrò, dovrò) · quando / appena + futuro · entro',
      explanation:
        'El futuro semplice se forma con las terminaciones -ò, -ai, -à, -emo, -ete, -anno sobre el infinitivo: lavorare → lavorerò (la a de -are pasa a e), scrivere → scriverò, finire → finirò. Varios verbos muy frecuentes pierden la vocal: avere → avrò, potere → potrò, dovere → dovrò, sapere → saprò, vivere → vivrò, andare → andrò; y otros cambian más: essere → sarò, fare → farò, venire → verrò. La gran diferencia con el español está después de quando y appena: si hablas del futuro, el italiano usa el futuro, nunca el subjuntivo. Quando avrò tempo, ti chiamerò = «cuando tenga tiempo, te llamaré»; appena arriverò, ti scrivo = «en cuanto llegue…». Si una acción termina antes que la otra, se usa el futuro anteriore (avrò / sarò + participio): quando avrò finito l’università, cercherò lavoro (cuando haya terminado…). En la conversación también se oye el presente (quando finisco, ti chiamo). Para los plazos: entro + fecha = «para, a más tardar» (entro venerdì, entro marzo) y tra + tiempo = «dentro de» (tra due anni). Para las intenciones: spero di + infinitivo (espero + infinitivo, mismo sujeto), ho intenzione di (tengo la intención de) y riuscire a (lograr).',
      examples: [
        {
          target: 'Quando avrò tempo, verrò a Trieste.',
          base: 'Cuando tenga tiempo, iré a Trieste.',
        },
        {
          target: 'Entro marzo dovrò trovare un appartamento.',
          base: 'Para marzo tendré que encontrar un apartamento.',
        },
        {
          target: 'Spero di riuscire a risparmiare.',
          base: 'Espero lograr ahorrar.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U4), apoyo en español neutro con tú; sin revisión nativa. Revisar: (1) «quando avrò finito» enseñado como fórmula del futuro anteriore, traducido «cuando haya terminado»; se acepta el presente coloquial sólo en la explicación. (2) «Entro» traducido como «para (antes de)»: confirmar «entro la fine di settembre» y «entro marzo». (3) «Trasferirsi» = mudarse a otra ciudad o país; para mudarse de casa se nombran «traslocare» / «cambiare casa» sólo en la explicación. (4) «Ho intenzione di» = «tengo la intención de» (en español también «pienso + infinitivo», aceptado). (5) La maturità y el test de medicina en Padova: confirmar que el test de ingreso se hace en septiembre (cambió en los últimos años; se dice «un test» sin fecha exacta del calendario oficial). (6) «Dovrò» traducido «tendré que» (se acepta «deberé»). (7) Distractores de fill_blank: «Domani dovrei / dovresti / devi lavorare» son correctos en otros contextos; la traducción fija la respuesta. (8) «Un bel viaggio in Giappone» y «vivrò da solo» en PROPOSITI. (9) «Gli affitti sono più bassi che a Firenze»: comparación con «che» delante de complemento de lugar.',
    },
    words: [
      w(
        'it-obiettivo',
        'obiettivo',
        'objetivo',
        'Il mio obiettivo è parlare bene l’italiano.',
        'Mi objetivo es hablar bien italiano.',
        ['plans'],
        { acceptedTranslations: ['el objetivo'], emoji: '🎯' },
      ),
      w(
        'it-progetto',
        'progetto',
        'proyecto',
        'Abbiamo un nuovo progetto al lavoro.',
        'Tenemos un nuevo proyecto en el trabajo.',
        ['plans', 'work'],
        { acceptedTranslations: ['plan', 'el proyecto'] },
      ),
      w(
        'it-riuscire-a',
        'riuscire a',
        'lograr',
        'Non riesco a dormire.',
        'No logro dormir.',
        ['plans', 'verbs'],
        { acceptedTranslations: ['conseguir'] },
      ),
      w(
        'it-risparmiare',
        'risparmiare',
        'ahorrar',
        'Voglio risparmiare per un viaggio.',
        'Quiero ahorrar para un viaje.',
        ['money', 'verbs'],
        { emoji: '🐷' },
      ),
      w(
        'it-trasferirsi',
        'trasferirsi',
        'mudarse',
        'È difficile trasferirsi in un altro paese.',
        'Es difícil mudarse a otro país.',
        ['plans', 'verbs'],
        { acceptedTranslations: ['mudarse (de ciudad)', 'irse a vivir'], emoji: '📦' },
      ),
      w(
        'it-avro',
        'avrò',
        'tendré',
        'A dicembre avrò più tempo.',
        'En diciembre tendré más tiempo.',
        ['future'],
      ),
      w(
        'it-potro',
        'potrò',
        'podré',
        'Domani potrò venire alla festa.',
        'Mañana podré ir a la fiesta.',
        ['future'],
      ),
      w(
        'it-dovro',
        'dovrò',
        'tendré que',
        'Sabato dovrò lavorare.',
        'El sábado tendré que trabajar.',
        ['future'],
        { acceptedTranslations: ['deberé'] },
      ),
      w('it-sapro', 'saprò', 'sabré', 'Domani saprò il risultato.', 'Mañana sabré el resultado.', [
        'future',
      ]),
      w(
        'it-vivro',
        'vivrò',
        'viviré',
        'Un giorno vivrò al mare.',
        'Algún día viviré junto al mar.',
        ['future'],
      ),
      w(
        'it-quando-avro-finito',
        'quando avrò finito',
        'cuando haya terminado',
        'Quando avrò finito, ti chiamerò.',
        'Cuando haya terminado, te llamaré.',
        ['future'],
        { acceptedTranslations: ['cuando termine', 'cuando haya acabado'] },
      ),
      w(
        'it-entro',
        'entro',
        'para (antes de)',
        'Devo finire il progetto entro venerdì.',
        'Tengo que terminar el proyecto para el viernes.',
        ['time'],
        { acceptedTranslations: ['a más tardar', 'antes de'] },
      ),
      w(
        'it-un-giorno',
        'un giorno',
        'algún día',
        'Un giorno andrò in Giappone.',
        'Algún día iré a Japón.',
        ['time', 'plans'],
      ),
      w(
        'it-in-futuro',
        'in futuro',
        'en el futuro',
        'In futuro vorrei vivere in campagna.',
        'En el futuro quisiera vivir en el campo.',
        ['time', 'plans'],
        { acceptedTranslations: ['más adelante'] },
      ),
      w(
        'it-spero-di',
        'spero di',
        'espero (+ infinitivo)',
        'Spero di trovare un buon lavoro.',
        'Espero encontrar un buen trabajo.',
        ['plans', 'wishes'],
        { acceptedTranslations: ['espero'] },
      ),
      w(
        'it-ho-intenzione-di',
        'ho intenzione di',
        'tengo la intención de',
        'Ho intenzione di studiare medicina.',
        'Tengo la intención de estudiar medicina.',
        ['plans'],
        { acceptedTranslations: ['pienso', 'tengo intención de'] },
      ),
      w(
        'it-cambiare-vita',
        'cambiare vita',
        'cambiar de vida',
        'Voglio cambiare vita e vivere al mare.',
        'Quiero cambiar de vida y vivir junto al mar.',
        ['plans'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Obiettivi e progetti',
        objective: 'Hablar de tus metas y de lo que esperas hacer algún día.',
        intro: {
          explanation:
            'Para hablar de metas: l’obiettivo (el objetivo; ojo, con una sola b y doble t) y il progetto (el proyecto). Spero di + infinitivo es «espero + infinitivo» cuando el sujeto es el mismo: spero di trovare lavoro (espero encontrar trabajo). Un giorno es «algún día» e in futuro, «en el futuro». Repasa el futuro que ya conoces (andrò, farò, sarà, verrò): los verbos en -are cambian la a por e (lavorare → lavorerò) y los otros conservan la vocal del infinitivo (scrivere → scriverò).',
          examples: [
            {
              target: 'Il mio obiettivo è parlare bene l’italiano.',
              base: 'Mi objetivo es hablar bien italiano.',
            },
            { target: 'Un giorno andrò in Giappone.', base: 'Algún día iré a Japón.' },
          ],
        },
        takeaways: [
          'Hablas de tus metas con il mio obiettivo è… y spero di + infinitivo.',
          'Sitúas tus planes con un giorno e in futuro.',
        ],
        exercises: [
          ex.translationChoice(
            'obiettivo',
            'objetivo',
            ['objeto', 'opinión', 'trabajo'],
            ['it-obiettivo'],
            { id: 'it.ex.357p29wn5wqdta' },
          ),
          ex.matchPairs(
            [
              ['progetto', 'proyecto'],
              ['un giorno', 'algún día'],
              ['in futuro', 'en el futuro'],
              ['obiettivo', 'objetivo'],
            ],
            ['it-progetto', 'it-un-giorno', 'it-in-futuro', 'it-obiettivo'],
            { id: 'it.ex.0b9ke0nrpq7ai8' },
          ),
          ex.fillBlank(
            'Spero ___ trovare un lavoro a Milano.',
            'Espero encontrar un trabajo en Milán.',
            'di',
            ['a', 'che', 'per'],
            ['it-spero-di'],
            {
              id: 'it.ex.skmawfpuoqhevc',
              explanation:
                'Sperare + infinitivo lleva di: spero di trovare. Spero che va con otro sujeto y otro tiempo (U5).',
            },
          ),
          ex.fillBlank(
            'Un ___ andrò in Giappone.',
            'Algún día iré a Japón.',
            'giorno',
            ['volta', 'tempo', 'ora'],
            ['it-un-giorno'],
            {
              id: 'it.ex.g6kgt22o3zg6i6',
              skill: 'vocabulary',
              explanation: 'Un giorno = algún día. Una volta es «una vez» o «antes».',
            },
          ),
          ex.fillBlank(
            'In ___ vorrei vivere in campagna.',
            'En el futuro quisiera vivir en el campo.',
            'futuro',
            ['prossimo', 'dopo', 'domani'],
            ['it-in-futuro'],
            {
              id: 'it.ex.yoopdszoxzd8dq',
              skill: 'vocabulary',
              explanation: 'In futuro, sin artículo, es «en el futuro».',
            },
          ),
          ex.listenChoice(
            'Il mio obiettivo è parlare bene l’italiano.',
            [
              'Il mio progetto è parlare bene l’italiano.',
              'Il mio obiettivo è studiare l’italiano.',
              'Il tuo obiettivo è parlare bene l’italiano.',
            ],
            ['it-obiettivo'],
            { id: 'it.ex.zdl86qm5kjijjs' },
          ),
          question(
            'it.ex.tjiv56xu09u5te',
            SOGNI,
            '¿Cuál es el objetivo más grande de Giorgia?',
            'Abrir un pequeño restaurante en Bolonia',
            [
              'Trabajar en una trattoria toda la vida',
              'Ser profesora de cocina',
              'Vivir en el extranjero',
            ],
            ['it-obiettivo', 'it-progetto'],
            'Giorgia escribe: «Il mio obiettivo più grande è aprire un piccolo ristorante a Bologna».',
          ),
          question(
            'it.ex.8tauvd7cuj93gh',
            SOGNI,
            '¿Qué hará primero Giorgia?',
            'Un curso de cocina y trabajará como cocinera en una trattoria',
            [
              'Escribirá un libro de recetas',
              'Abrirá el restaurante enseguida',
              'Estudiará en la universidad',
            ],
            ['it-spero-di', 'it-in-futuro'],
            'Giorgia cuenta: «Prima farò un corso di cucina e lavorerò come cuoca in una trattoria».',
          ),
          ex.translateWrite(
            'Espero encontrar un trabajo en Italia.',
            'Spero di trovare un lavoro in Italia.',
            ['it-spero-di'],
            {
              id: 'it.ex.w1588hjxz2t5lo',
              acceptedAnswers: [
                'Spero di trovare lavoro in Italia.',
                'Spero di trovare un lavoro in Italia!',
              ],
            },
          ),
          ex.shortAnswer(
            'Qual è il tuo obiettivo più grande?',
            'Responde con «Il mio obiettivo è…» + infinitivo.',
            'Il mio obiettivo è parlare bene l’italiano.',
            [
              "Il mio obiettivo è parlare bene l'italiano.",
              'Il mio obiettivo è viaggiare.',
              'Il mio obiettivo è vivere in Italia.',
              'Il mio obiettivo è cambiare lavoro.',
              'Il mio obiettivo è studiare medicina.',
              'Il mio obiettivo è parlare italiano.',
            ],
            ['it-obiettivo'],
            { id: 'it.ex.sueh4t1zq5s4qo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Avrò, potrò, dovrò',
        objective: 'Usar los futuros irregulares más frecuentes para hablar de tus planes.',
        intro: {
          explanation:
            'Algunos verbos muy frecuentes pierden la vocal en el futuro: avere → avrò, potere → potrò, dovere → dovrò, sapere → saprò, vivere → vivrò (como andare → andrò). Las terminaciones son las de siempre: avrò, avrai, avrà, avremo, avrete, avranno. Dovrò es «tendré que» y saprò, «sabré»; sapere + infinitivo es «saber hacer algo»: saprò parlare tedesco. Ojo con la tilde: avrò lleva acento escrito en la o final, como todas las formas de yo en el futuro.',
          examples: [
            { target: 'A dicembre avrò più tempo.', base: 'En diciembre tendré más tiempo.' },
            { target: 'Sabato dovrò lavorare.', base: 'El sábado tendré que trabajar.' },
          ],
        },
        takeaways: [
          'Usas los futuros irregulares avrò, potrò, dovrò, saprò y vivrò.',
          'Dices lo que tendrás que hacer con dovrò y lo que sabrás hacer con saprò + infinitivo.',
        ],
        exercises: [
          ex.translationChoice(
            'dovrò',
            'tendré que',
            ['debería', 'tuve que', 'tengo que'],
            ['it-dovro'],
            { id: 'it.ex.jt0poy842jiid2' },
          ),
          ex.matchPairs(
            [
              ['avrò', 'tendré'],
              ['potrò', 'podré'],
              ['saprò', 'sabré'],
              ['vivrò', 'viviré'],
            ],
            ['it-avro', 'it-potro', 'it-sapro', 'it-vivro'],
            { id: 'it.ex.8nwfc5veijj03x' },
          ),
          ex.fillBlank(
            'Tra un anno ___ parlare bene il tedesco.',
            'Dentro de un año sabré hablar bien alemán.',
            'saprò',
            ['potrò', 'vivrò', 'avrò'],
            ['it-sapro'],
            {
              id: 'it.ex.qfa4eaxnzfoggb',
              explanation:
                'Saber hacer algo es sapere + infinitivo: saprò parlare (sabré hablar). Potrò es «podré».',
            },
          ),
          ex.fillBlank(
            'Domani ___ lavorare fino alle otto.',
            'Mañana tendré que trabajar hasta las ocho.',
            'dovrò',
            ['dovrei', 'dovresti', 'devi'],
            ['it-dovro'],
            {
              id: 'it.ex.fjrqf1pfyhc208',
              explanation:
                'Tendré que = dovrò (futuro). Dovrei es «debería» y dovresti, «deberías».',
            },
          ),
          ex.fillBlank(
            'Con il nuovo stipendio ___ comprare una macchina.',
            'Con el nuevo sueldo podré comprar un auto.',
            'potrò',
            ['potrei', 'può', 'puoi'],
            ['it-potro'],
            {
              id: 'it.ex.2ut8tclaqxqbi0',
              explanation:
                'Podré = potrò: futuro de potere sin la e del infinitivo. Potrei es «podría».',
            },
          ),
          ex.listenChoice(
            'A dicembre avrò più tempo.',
            [
              'A dicembre avevo più tempo.',
              'A dicembre avrò meno tempo.',
              'A maggio avrò più tempo.',
            ],
            ['it-avro'],
            { id: 'it.ex.yftrttueq5lhi5' },
          ),
          question(
            'it.ex.lv9zo250kmqs8f',
            PROPOSITI,
            '¿Por qué Tommaso ya no tendrá que trabajar los sábados?',
            'Porque tendrá un horario nuevo',
            ['Porque va a renunciar', 'Porque se va a mudar a Japón', 'Porque irá al gimnasio'],
            ['it-dovro', 'it-avro'],
            'Tommaso escribe: «Non dovrò più lavorare il sabato, perché avrò un nuovo orario».',
          ),
          question(
            'it.ex.firvj9lol3jcq8',
            PROPOSITI,
            '¿Qué podrá hacer Tommaso con el sueldo nuevo?',
            'Un lindo viaje a Japón',
            ['Comprar un auto', 'Vivir con sus padres', 'Un curso de alemán en Múnich'],
            ['it-potro'],
            'Escribe: «Con lo stipendio nuovo potrò fare un bel viaggio in Giappone».',
          ),
          ex.translateWrite(
            'El año que viene viviré en Roma.',
            'L’anno prossimo vivrò a Roma.',
            ['it-vivro'],
            {
              id: 'it.ex.wki3ll8e3mmlcz',
              acceptedAnswers: [
                "L'anno prossimo vivrò a Roma.",
                'Il prossimo anno vivrò a Roma.',
                'Vivrò a Roma l’anno prossimo.',
                "Vivrò a Roma l'anno prossimo.",
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa saprai fare tra un anno?',
            'Responde con «Tra un anno saprò…» + infinitivo.',
            'Tra un anno saprò parlare italiano.',
            [
              'Saprò parlare italiano.',
              'Tra un anno saprò parlare bene italiano.',
              'Tra un anno saprò cucinare.',
              'Saprò cucinare.',
              'Tra un anno saprò nuotare.',
              'Tra un anno saprò ballare.',
            ],
            ['it-sapro'],
            { id: 'it.ex.1k1ykf9b7iz619' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Quando avrò tempo',
        objective: 'Decir qué harás cuando algo pase y para cuándo.',
        intro: {
          explanation:
            'Una gran diferencia con el español: después de quando y appena, si hablas del futuro, el italiano usa el futuro y no el subjuntivo. Quando avrò tempo, ti chiamerò = «cuando tenga tiempo, te llamaré»; appena arriverò, ti scriverò = «en cuanto llegue, te escribiré». Si una acción termina antes que la otra, se usa el futuro anteriore (avrò o sarò + participio): quando avrò finito l’università, cercherò lavoro (cuando haya terminado la universidad…). Entro + fecha es «para, a más tardar»: entro venerdì. Tra + tiempo (repaso) es «dentro de»: tra due settimane.',
          examples: [
            {
              target: 'Quando avrò tempo, ti chiamerò.',
              base: 'Cuando tenga tiempo, te llamaré.',
            },
            {
              target: 'Devo finire il progetto entro venerdì.',
              base: 'Tengo que terminar el proyecto para el viernes.',
            },
          ],
        },
        takeaways: [
          'Usas el futuro después de quando y appena: quando avrò tempo…',
          'Pones plazos con entro (entro venerdì) y dices quando avrò finito.',
        ],
        exercises: [
          ex.translationChoice(
            'entro',
            'para (antes de)',
            ['dentro de', 'entre', 'después de'],
            ['it-entro'],
            {
              id: 'it.ex.52szie9kny66xm',
              explanation:
                'Entro venerdì = para el viernes, a más tardar. «Dentro de dos días» es tra due giorni.',
            },
          ),
          ex.fillBlank(
            'Quando ___ tempo, andrò al mare.',
            'Cuando tenga tiempo, iré al mar.',
            'avrò',
            ['avevo', 'hai', 'avete'],
            ['it-avro'],
            {
              id: 'it.ex.r9ddxzbgvrk4ma',
              explanation:
                'Después de quando, para el futuro, el italiano usa el futuro: quando avrò tempo. En español, en cambio, va el subjuntivo (cuando tenga).',
            },
          ),
          ex.fillBlank(
            'Devo mandare il progetto ___ venerdì.',
            'Tengo que mandar el proyecto para el viernes.',
            'entro',
            ['tra', 'fa', 'da'],
            ['it-entro', 'it-progetto'],
            {
              id: 'it.ex.jkkiwpcwk6khk8',
              explanation:
                'Entro + fecha = para, a más tardar. Tra va con una cantidad de tiempo (tra due giorni) y fa mira al pasado.',
            },
          ),
          ex.fillBlank(
            'Quando avrò ___ l’università, cercherò lavoro.',
            'Cuando haya terminado la universidad, buscaré trabajo.',
            'finito',
            ['finire', 'finisco', 'finirò'],
            ['it-quando-avro-finito'],
            {
              id: 'it.ex.ppnzt4qec3s2ui',
              explanation:
                'El futuro anteriore es avrò + participio: avrò finito (habré terminado / haya terminado).',
            },
          ),
          ex.listenChoice(
            'Appena arriverò a Roma, ti chiamerò.',
            [
              'Quando arriverò a Roma, ti chiamerò.',
              'Appena arriverò a Roma, ti scriverò.',
              'Appena sono arrivato a Roma, ti ho chiamato.',
            ],
            ['it-avro'],
            { id: 'it.ex.u8v8db2lathvlp' },
          ),
          question(
            'it.ex.hoqmrzsnqlcxnk',
            ORIENTAMENTO,
            '¿Qué tendrá que hacer Matteo antes del final de septiembre?',
            'Un examen de ingreso (un test)',
            ['La maturità', 'Un viaje a Padua', 'Una entrevista en un hospital'],
            ['it-entro', 'it-dovro'],
            'Elena le dice: «Prima dovrai fare un test, entro la fine di settembre».',
          ),
          question(
            'it.ex.ssfpu25mprttgs',
            ORIENTAMENTO,
            '¿Qué quiere hacer Matteo cuando haya terminado la universidad?',
            'Trabajar en un hospital grande',
            ['Abrir una farmacia', 'Trabajar en el bar de su tío', 'Dar clases en la universidad'],
            ['it-quando-avro-finito'],
            'Matteo dice: «Quando avrò finito l’università, vorrei lavorare in un ospedale grande».',
          ),
          question(
            'it.ex.10rlhh6na95bkm',
            PROPOSITI,
            '¿Qué sabrá hacer Tommaso en diciembre?',
            'Hablar alemán con sus colegas de Múnich',
            ['Cocinar platos japoneses', 'Nadar muy bien', 'Hablar japonés'],
            ['it-sapro'],
            'Tommaso escribe: «Studierò il tedesco ogni sera: a dicembre saprò parlare con i miei colleghi di Monaco».',
          ),
          ex.translateWrite(
            'Cuando tenga dinero, viajaré a Sicilia.',
            'Quando avrò soldi, viaggerò in Sicilia.',
            ['it-avro'],
            {
              id: 'it.ex.ufc70evxvltopi',
              acceptedAnswers: [
                'Quando avrò i soldi, viaggerò in Sicilia.',
                'Quando avrò soldi, andrò in Sicilia.',
                'Quando avrò i soldi, andrò in Sicilia.',
                'Quando avrò soldi viaggerò in Sicilia.',
              ],
            },
          ),
          ex.shortAnswer(
            'Cosa farai quando avrai tempo?',
            'Responde con «Quando avrò tempo…» + futuro.',
            'Quando avrò tempo, andrò al mare.',
            [
              'Quando avrò tempo andrò al mare.',
              'Quando avrò tempo, viaggerò.',
              'Andrò al mare.',
              'Quando avrò tempo, farò un viaggio.',
              'Farò un viaggio.',
              'Quando avrò tempo, andrò in Italia.',
            ],
            ['it-avro'],
            { id: 'it.ex.2dnm166i7drc03' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Cambiare vita',
        objective: 'Hablar de grandes cambios: mudarte, ahorrar y lograr lo que quieres.',
        intro: {
          explanation:
            'Trasferirsi es «mudarse» a otra ciudad o país; es reflexivo y va con essere: mi sono trasferito a Trieste (para cambiar de casa en la misma ciudad se dice cambiare casa o traslocare). Riuscire a + infinitivo es «lograr, conseguir»: non riesco a dormire (no logro dormir); en futuro, riuscirò. Risparmiare es «ahorrar» (dinero o tiempo). Ho intenzione di + infinitivo es «tengo la intención de, pienso»: ho intenzione di cambiare vita. Ojo: cambiare vita va sin artículo y sin «de».',
          examples: [
            {
              target: 'L’anno prossimo mi trasferirò a Trieste.',
              base: 'El año que viene me mudaré a Trieste.',
            },
            {
              target: 'Ho intenzione di risparmiare per un viaggio.',
              base: 'Tengo la intención de ahorrar para un viaje.',
            },
          ],
        },
        takeaways: [
          'Hablas de cambios con trasferirsi, cambiare vita y ho intenzione di.',
          'Dices qué logras con riuscire a y cuánto ahorras con risparmiare.',
        ],
        exercises: [
          ex.translationChoice(
            'trasferirsi',
            'mudarse',
            ['transferir dinero', 'viajar', 'quedarse'],
            ['it-trasferirsi'],
            { id: 'it.ex.vhnl18vyjir9ij' },
          ),
          ex.matchPairs(
            [
              ['risparmiare', 'ahorrar'],
              ['cambiare vita', 'cambiar de vida'],
              ['ho intenzione di', 'tengo la intención de'],
              ['trasferirsi', 'mudarse'],
            ],
            ['it-risparmiare', 'it-cambiare-vita', 'it-ho-intenzione-di', 'it-trasferirsi'],
            { id: 'it.ex.lrlzkq57er5yq6' },
          ),
          ex.fillBlank(
            'Non ___ a dormire: domani ho un esame.',
            'No logro dormir: mañana tengo un examen.',
            'riesco',
            ['riuscire', 'riesci', 'riuscito'],
            ['it-riuscire-a'],
            {
              id: 'it.ex.l48qy8dob39gbm',
              explanation:
                'Riuscire es irregular en el presente: (io) riesco, (tu) riesci. Non riesco a dormire = no logro dormir.',
            },
          ),
          ex.fillBlank(
            'Ho ___ di cambiare lavoro.',
            'Tengo la intención de cambiar de trabajo.',
            'intenzione',
            ['tempo', 'fame', 'sete'],
            ['it-ho-intenzione-di'],
            {
              id: 'it.ex.huzdcarbv68dws',
              skill: 'vocabulary',
              explanation: 'Avere intenzione di + infinitivo = tener la intención de.',
            },
          ),
          ex.fillBlank(
            'Ogni mese ___ cento euro per le vacanze.',
            'Cada mes ahorro cien euros para las vacaciones.',
            'risparmio',
            ['risparmiare', 'risparmiato', 'risparmiamo'],
            ['it-risparmiare'],
            {
              id: 'it.ex.7ol6zmyk7rtmwn',
              explanation:
                'Con yo, el presente de risparmiare es risparmio. Risparmiamo es «ahorramos».',
            },
          ),
          ex.listenChoice(
            'Due anni fa ci siamo trasferiti a Bologna.',
            [
              'Due anni fa ci siamo sposati a Bologna.',
              'Tre anni fa ci siamo trasferiti a Bologna.',
              'Due anni fa si sono trasferiti a Bologna.',
            ],
            ['it-trasferirsi'],
            { id: 'it.ex.qenke6lp7jxwzj' },
          ),
          question(
            'it.ex.9mf4856fojtz5y',
            TRASLOCO,
            '¿Por qué Sara y Paolo se van a mudar a Trieste?',
            'Porque a Sara le dieron un puesto en una escuela de Trieste',
            [
              'Porque a Paolo le ofrecieron un trabajo',
              'Porque la familia de Sara vive allí',
              'Porque en Florencia perdieron el apartamento',
            ],
            ['it-trasferirsi', 'it-cambiare-vita', 'it-ho-intenzione-di'],
            'Sara dice: «ho parlato con la scuola di Trieste: mi danno il posto!… Sì, ho intenzione di accettare».',
          ),
          question(
            'it.ex.zebt7ix0ifnkkd',
            TRASLOCO,
            '¿Qué tienen que hacer antes de marzo?',
            'Encontrar un apartamento',
            ['Comprar un barco', 'Vender el auto', 'Aprender a nadar'],
            ['it-entro'],
            'Paolo dice: «dovremo trovare un appartamento entro marzo».',
          ),
          ex.translateWrite(
            'Tengo la intención de mudarme a Italia.',
            'Ho intenzione di trasferirmi in Italia.',
            ['it-ho-intenzione-di', 'it-trasferirsi'],
            {
              id: 'it.ex.ijhf6wzeb99wte',
              acceptedAnswers: [
                'Ho intenzione di andare a vivere in Italia.',
                'Ho intenzione di trasferirmi in Italia!',
              ],
            },
          ),
          ex.shortAnswer(
            'Riesci a risparmiare ogni mese?',
            'Responde con «Sì, riesco a risparmiare…» o «No, non riesco…».',
            'Sì, riesco a risparmiare un po’.',
            [
              "Sì, riesco a risparmiare un po'.",
              'Sì, riesco a risparmiare.',
              'No, non riesco a risparmiare.',
              'No, non riesco.',
              'Sì, riesco a risparmiare ogni mese.',
              'No, purtroppo no.',
            ],
            ['it-riuscire-a', 'it-risparmiare'],
            { id: 'it.ex.ua9b8e5sotmtbe' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Tra cinque anni',
        objective: 'Contar cómo imaginas tu vida en unos años combinando todo lo de la unidad.',
        intro: {
          explanation:
            'Para hablar de tu vida dentro de unos años, combina todo: tra cinque anni (dentro de cinco años) + futuro (vivrò, avrò, potrò), quando + futuro para las condiciones (quando avrò finito gli studi…), spero di y ho intenzione di para lo que deseas y planeas, riuscire a para lo que quieres lograr. Un giorno y in futuro sirven para lo más lejano.',
          examples: [
            {
              target: 'Tra cinque anni vivrò in un’altra città.',
              base: 'Dentro de cinco años viviré en otra ciudad.',
            },
            {
              target: 'Quando avrò finito gli studi, cambierò vita.',
              base: 'Cuando haya terminado los estudios, cambiaré de vida.',
            },
          ],
        },
        takeaways: [
          'Combinas tra + tiempo, el futuro y quando + futuro para hablar de tu vida.',
          'Puedes contar tus metas y lo que harás para lograrlas.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['avrò', 'tendré'],
              ['dovrò', 'tendré que'],
              ['entro', 'para (antes de)'],
              ['spero di', 'espero'],
            ],
            ['it-avro', 'it-dovro', 'it-entro', 'it-spero-di'],
            { id: 'it.ex.kis5fjow8dtutu' },
          ),
          ex.fillBlank(
            'Un giorno ___ a vivere in campagna.',
            'Algún día me iré a vivir al campo.',
            'andrò',
            ['andavo', 'andiamo', 'vanno'],
            ['it-un-giorno'],
            {
              id: 'it.ex.3rdnygs5lshzuk',
              explanation: 'Un giorno mira al futuro: andrò (iré). Andavo es «iba».',
            },
          ),
          ex.fillBlank(
            'Quando ___ in Italia, parlerò italiano ogni giorno.',
            'Cuando viva en Italia, hablaré italiano todos los días.',
            'vivrò',
            ['vivere', 'vissuto', 'vita'],
            ['it-vivro'],
            {
              id: 'it.ex.fm7022wur6qoup',
              explanation:
                'Después de quando, para el futuro, va el futuro: quando vivrò (en español, cuando viva).',
            },
          ),
          ex.listenChoice(
            'Tra cinque anni spero di avere una famiglia.',
            [
              'Tra cinque anni spero di avere un cane.',
              'Tra cinque anni avrò una famiglia.',
              'Cinque anni fa avevo una famiglia.',
            ],
            ['it-spero-di'],
            { id: 'it.ex.tc4vj0t7kvllik' },
          ),
          ex.orderWords(
            'Un giorno riuscirò a realizzare il mio sogno.',
            'Algún día lograré cumplir mi sueño.',
            ['it-un-giorno', 'it-riuscire-a'],
            { id: 'it.ex.ga5gmkl39sy69y' },
          ),
          question(
            'it.ex.nu41b7j4xh3bjw',
            SOGNI,
            '¿Qué le gustaría hacer en el futuro a Giorgia, además del restaurante?',
            'Escribir un libro de recetas',
            ['Abrir una escuela de cocina', 'Mudarse a otra ciudad', 'Trabajar en un hotel'],
            ['it-in-futuro', 'it-un-giorno'],
            'Giorgia escribe: «In futuro mi piacerebbe anche scrivere un libro di ricette».',
          ),
          question(
            'it.ex.sjbdn0kry85ltn',
            ORIENTAMENTO,
            '¿Qué hará Matteo este verano?',
            'Trabajará en el bar de su tío para tener dinero',
            ['Irá de vacaciones al mar', 'Hará un curso de medicina', 'Viajará a Padua'],
            ['it-avro'],
            'Matteo dice: «Lavorerò al bar di mio zio. Così avrò un po’ di soldi per Padova».',
          ),
          question(
            'it.ex.etnvpk9dizc2fn',
            TRASLOCO,
            '¿Por qué Sara cree que podrán ahorrar en Trieste?',
            'Porque los alquileres son más bajos que en Florencia',
            [
              'Porque Paolo tendrá un sueldo más alto',
              'Porque vivirán con la familia de Sara',
              'Porque venderán el barco',
            ],
            ['it-risparmiare', 'it-riuscire-a'],
            'Sara dice: «A Trieste gli affitti sono più bassi che a Firenze. Riusciremo a risparmiare».',
          ),
          ex.translateWrite(
            'Dentro de cinco años viviré en otra ciudad.',
            'Tra cinque anni vivrò in un’altra città.',
            ['it-vivro'],
            {
              id: 'it.ex.35278edf4vn6uv',
              acceptedAnswers: [
                "Tra cinque anni vivrò in un'altra città.",
                'Fra cinque anni vivrò in un’altra città.',
                "Fra cinque anni vivrò in un'altra città.",
              ],
            },
          ),
          ex.shortAnswer(
            'Dove vivrai tra dieci anni?',
            'Responde con «Tra dieci anni vivrò…».',
            'Tra dieci anni vivrò in Italia.',
            [
              'Vivrò in Italia.',
              'Tra dieci anni vivrò a Roma.',
              'Vivrò a Roma.',
              'Tra dieci anni vivrò al mare.',
              'Tra dieci anni vivrò in campagna.',
              'Tra dieci anni vivrò qui.',
            ],
            ['it-vivro'],
            { id: 'it.ex.yrw16n8zbnmde2' },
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

/** Futuros frecuentes (yo y nosotros) que la unidad enseña o usa. */
const FUTURI =
  'avrò|potrò|dovrò|saprò|vivrò|andrò|farò|sarò|sarà|verrò|lavorerò|studierò|cercherò|viaggerò|cambierò|riuscirò|trasferirò|parlerò|finirò|chiamerò|scriverò|avremo|dovremo|andremo|compreremo|riusciremo';

/** Tareas de escritura de la unidad (docs/IT_B1.md). */
export const IT_B1_U04_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'it.b1.wt.obiettivi',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u04-l05',
    title: 'Tus metas',
    instructions:
      'Escribe sobre una meta importante para ti (real o inventada). Di qué harás para lograrla con el futuro (avrò, dovrò, potrò…), qué harás cuando algo pase (quando avrò…) y para cuándo (tra due anni, entro dicembre, un giorno…).',
    prompts: ['Qual è il tuo obiettivo più grande?', 'Cosa farai quando avrai tempo?'],
    requirements: [
      {
        id: 'future',
        label: 'Usas el futuro (avrò, dovrò, potrò, vivrò…)',
        kind: 'pattern',
        patterns: [[FUTURI]],
      },
      {
        id: 'quando',
        label: 'Dices qué harás cuando algo pase (quando avrò…, appena…)',
        kind: 'pattern',
        patterns: [['quando|appena', FUTURI]],
      },
      {
        id: 'time',
        label: 'Dices cuándo (tra due anni, entro…, un giorno, in futuro)',
        kind: 'pattern',
        patterns: [['tra'], ['entro'], ['un', 'giorno'], ['in', 'futuro']],
      },
      ...common(5),
    ],
    model:
      'Il mio obiettivo più grande è cambiare vita. Adesso lavoro in un ufficio a Milano, ma tra due anni mi trasferirò al mare. Prima dovrò risparmiare un po’ di soldi. Quando avrò i soldi, vivrò in una piccola casa vicino a Lecce. Spero di aprire un bar e di lavorare con mia sorella. Un giorno, chissà, riuscirò a vivere sempre al sole!',
    checklist: [
      'Uso el futuro (avrò, dovrò, potrò, vivrò) para mis planes.',
      'Después de quando uso el futuro, no el presente: quando avrò…',
      'Digo para cuándo: tra due anni, entro…, un giorno.',
    ],
  },
  {
    ...base,
    id: 'it.b1.wt.libero-dieci-anni',
    kind: 'free',
    codes: [],
    lesson: 'it-b1-u04-final',
    block: 1,
    title: 'Texto libre: tu vida dentro de diez años',
    instructions:
      'Imagina tu vida dentro de diez años: dónde vivirás, qué harás, con quién estarás y qué será distinto. Di qué harás cuando pasen ciertas cosas. No hay respuesta correcta: compara tu texto con el modelo y revisa la lista.',
    prompts: [
      'Dove vivrai tra dieci anni?',
      'Cosa farai quando avrai tempo?',
      'Qual è il tuo obiettivo?',
    ],
    requirements: [
      {
        id: 'future',
        label: 'Pista: usa el futuro (avrò, vivrò, potrò…)',
        kind: 'pattern',
        patterns: [[FUTURI]],
        optional: true,
      },
      {
        id: 'quando',
        label: 'Pista: di qué harás cuando algo pase (quando avrò…)',
        kind: 'pattern',
        patterns: [['quando|appena', FUTURI]],
        optional: true,
      },
      {
        id: 'time',
        label: 'Pista: di cuándo (tra dieci anni, un giorno, in futuro)',
        kind: 'pattern',
        patterns: [['tra'], ['un', 'giorno'], ['in', 'futuro']],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 80 palabras', kind: 'min_words', min: 80, optional: true },
    ],
    model:
      'Tra dieci anni la mia vita sarà molto diversa. Spero di vivere in Italia, magari a Bologna, in un appartamento vicino al centro. Avrò un lavoro nuovo e potrò parlare italiano ogni giorno con i miei colleghi. Quando avrò un po’ di tempo libero, viaggerò in tutta Europa con la mia famiglia. Il fine settimana andrò al mare con i miei amici e la sera andremo a mangiare la pizza insieme. Non so se riuscirò a fare tutto, ma il mio obiettivo è questo: un giorno cambierò vita!',
    checklist: [
      'Uso el futuro para mis planes (vivrò, avrò, potrò, andrò).',
      'Después de quando uso el futuro: quando avrò tempo…',
      'Digo cuándo y cómo será mi vida: tra dieci anni, un giorno.',
    ],
  },
];
