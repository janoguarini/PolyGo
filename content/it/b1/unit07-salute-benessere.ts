import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { ItUnitDef } from '../../it-course';
import { dialogue, ex, IT_B1_RATE, question, reading, w } from '../helpers';

/**
 * Italiano B1 U7 «Salud y bienestar» (docs/IT_B1.md §3): dar y pedir consejos de salud con el
 * condizionale (al posto tuo, io farei, potresti; dovresti y sarebbe meglio en repaso), reaccionar con
 * emoción con el congiuntivo (sono contento che tu stia meglio, mi preoccupa che tu lavori troppo, mi
 * dispiace che tu sia stanco) y la progresión più… più (cuanto más… más).
 * Contrastes con el español: «al posto tuo» = «en tu lugar» / «yo que tú»; «più dormi, più sei in forma»
 * va sin «cuanto» ni artículo; sonno (ganas de dormir: ho sonno = tengo sueño) frente a sogno (lo que se
 * sueña); essere in forma (no «stare»); lo stress, con lo; prendersi cura di sé se conjuga (mi prendo
 * cura di me) donde el español dice «me cuido». Con emociones el congiuntivo funciona como el subjuntivo
 * español (me alegra que estés); con la misma persona, di + infinitivo.
 * Cultura: la nutricionista y la colazione, la passeggiata del domingo, el yoga después del trabajo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CONSIGLIO = dialogue(
  'it.stim.b1-u7-consiglio',
  'En una pausa del trabajo en Bologna, Chiara le cuenta a su colega Davide que está agotada.',
  [
    ['Davide', 'Chiara, che faccia! Stai bene?'],
    ['Chiara', 'Sono esausta. Questa settimana ho dormito quattro ore per notte.'],
    ['Davide', 'Quattro ore? Ma perché?'],
    [
      'Chiara',
      'Lavoro fino a mezzanotte e poi non riesco a dormire. E la mattina ho sempre sonno.',
    ],
    ['Davide', 'Al posto tuo, io parlerei con il capo. Il lavoro è troppo.'],
    ['Chiara', 'Hai ragione, ma ho paura: il capo è molto severo.'],
    ['Davide', 'Allora potresti almeno spegnere il computer alle dieci. Io farei così.'],
    ['Chiara', 'Va bene, ci provo. Grazie, Davide!'],
  ],
  IT_B1_RATE,
);

const NUTRIZIONISTA = dialogue(
  'it.stim.b1-u7-nutrizionista',
  'Matteo va a la consulta de una nutricionista en Torino.',
  [
    ['Dottoressa', 'Buongiorno, Matteo. Come posso aiutarla?'],
    ['Matteo', 'Vorrei dimagrire un po’. Non mi sento in forma e sono sempre stanco.'],
    ['Dottoressa', 'Mi parli della sua alimentazione. Cosa mangia di solito?'],
    ['Matteo', 'La mattina niente, a pranzo un panino e la sera tanta pasta.'],
    [
      'Dottoressa',
      'Al posto suo, farei sempre colazione. E la sera mangerei meno pasta e più verdura.',
    ],
    ['Matteo', 'E lo sport? Non ho mai tempo per la palestra.'],
    ['Dottoressa', 'Basta camminare mezz’ora al giorno. E lei fuma?'],
    ['Matteo', 'Sì, cinque sigarette al giorno…'],
    ['Dottoressa', 'Allora il primo obiettivo per la sua salute è smettere di fumare.'],
  ],
  IT_B1_RATE,
);

const DORMIRE = reading(
  'it.stim.b1-u7-dormire',
  'post',
  'Un blog de salud publica consejos para dormir mejor.',
  [
    'Il sonno è importante per la salute quanto l’alimentazione e il movimento.',
    'Più dormi bene, più sei in forma e hai meno stress.',
    'Prima di dormire, è meglio non guardare il cellulare.',
    'La sera mangia poco e non bere caffè dopo le cinque.',
    'Fare movimento ogni giorno aiuta, ma non tardi la sera.',
    'Se sei esausto ma non riesci a dormire, leggi un libro o ascolta un po’ di musica.',
    'Per il tuo benessere, prenditi cura del tuo sonno!',
  ],
  { title: 'Come dormire meglio' },
);

const MESSAGGIO = reading(
  'it.stim.b1-u7-messaggio',
  'message',
  'Luca le escribe a su amigo Marco, que estuvo enfermo.',
  [
    'Ciao Marco! Ho saputo che sei stato male: mi dispiace tanto.',
    'Sono contento che adesso tu stia meglio.',
    'Ma mi preoccupa che tu lavori sempre fino a tardi: devi prenderti cura di te.',
    'Al posto tuo, io farei qualche giorno di vacanza al mare.',
    'Più ti riposi, più torni in forma.',
    'Se vuoi, domenica facciamo una passeggiata insieme.',
    'Un abbraccio, Luca',
  ],
  { from: 'Luca', to: 'Marco' },
);

export const IT_B1_U07: ItUnitDef = {
  names: [
    'Chiara',
    'Davide',
    'Matteo',
    'Dottoressa',
    'Luca',
    'Marco',
    'Paolo',
    'Giulia',
    'Bologna',
    'Torino',
  ],
  support: [
    'parlerei',
    'severo',
    'spegnere',
    'mangerei',
    'camminare',
    'sigarette',
    'smettere',
    'aiuta',
    'musica',
    'prenditi',
    'saputo',
    'prenderti',
    'passeggiata',
    'stia',
    'dorma',
    'essere',
    'dormirei',
    'faresti',
    'smetterei',
    'fuma',
    'fumato',
    'potrebbe',
  ],
  unit: {
    position: 7,
    title: 'Salud y bienestar',
    titleEn: 'Salute e benessere',
    description:
      'Da y pide consejos de salud con el condicional (al posto tuo, io farei, potresti), habla del estrés, del sueño y de la alimentación, y reacciona con emoción con el congiuntivo (sono contento che tu stia meglio).',
    emoji: '🧘',
    objective:
      'Puedes dar y pedir consejos de salud, hablar del estrés y de hábitos sanos y reaccionar con emoción a lo que te cuentan.',
    grammar: {
      title: 'El condizionale para aconsejar · congiuntivo con emociones · più… più',
      explanation:
        'Para aconsejar con suavidad, el italiano usa el condizionale presente, como el español: potresti (podrías), dovresti (deberías), sarebbe meglio (sería mejor), io farei (yo haría). Se forma con la raíz del futuro + -ei, -esti, -ebbe…: parlare → parlerei, mangiare → mangerei, dormire → dormirei; los irregulares frecuentes son farei, potrei, dovrei, sarei, vorrei. «Al posto tuo» equivale a «en tu lugar» o «yo que tú»: al posto tuo, io farei una pausa; con usted se dice al posto suo. Después de una emoción (sono contento che, mi preoccupa che, mi dispiace che) va el congiuntivo, igual que el subjuntivo español: sono contento che tu stia meglio (me alegra que estés mejor), mi preoccupa che tu lavori troppo (me preocupa que trabajes demasiado), mi dispiace che tu sia stanco. Formas útiles: stare → stia, essere → sia, avere → abbia; los verbos en -are terminan en -i (lavori) y los demás en -a (dorma). Si la persona es la misma, va di + infinitivo: sono contento di essere qui. Para la progresión, più… più, sin «cuanto» ni artículo: più dormi, più sei in forma (cuanto más duermes, más en forma estás). Ojo: il sonno son las ganas de dormir (ho sonno = tengo sueño) y il sogno, lo que sueñas.',
      examples: [
        { target: 'Al posto tuo, io farei una pausa.', base: 'En tu lugar, yo haría una pausa.' },
        { target: 'Sono contento che tu stia meglio.', base: 'Me alegra que estés mejor.' },
        {
          target: 'Più faccio movimento, più sto bene.',
          base: 'Cuanto más ejercicio hago, mejor me siento.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U7), sin revisión nativa. Revisar: (1) «Che faccia!» como «¡qué cara tienes!» (cansancio) en el diálogo CONSIGLIO: ¿natural entre colegas? (2) «Al posto suo, farei…» de la nutricionista: registro con Lei; ¿suena natural «E lei fuma?» con minúscula en el diálogo? (3) «Fare movimento» traducido como «hacer ejercicio»; también «muoversi» o «fare attività fisica»: confirmar que es lo más frecuente. (4) «Prendersi cura di sé» como palabra y «prenditi cura del tuo sonno» en el artículo: ¿natural o mejor «dormi bene»? (5) «Più ti riposi, più torni in forma» (sin «prima»). (6) La concordancia «sono contenta che tu stia meglio» y el indicativo coloquial «mi preoccupa che lavori troppo», que no se acepta en las respuestas. (7) «Dimagrire» como «adelgazar»; se acepta también «bajar de peso». (8) «Stress» con la s líquida y el artículo «lo stress».',
    },
    words: [
      w(
        'it-al-posto-tuo',
        'al posto tuo',
        'en tu lugar',
        'Al posto tuo, andrei dal medico.',
        'En tu lugar, iría al médico.',
        ['advice', 'conditional'],
        { acceptedTranslations: ['yo que tú', 'si yo fuera tú'] },
      ),
      w(
        'it-io-farei',
        'io farei',
        'yo haría',
        'Io farei una pausa di qualche giorno.',
        'Yo haría una pausa de unos días.',
        ['advice', 'conditional'],
      ),
      w(
        'it-potresti',
        'potresti',
        'podrías',
        'Potresti dormire un po’ di più.',
        'Podrías dormir un poco más.',
        ['advice', 'conditional'],
      ),
      w(
        'it-sono-contento-che',
        'sono contento che',
        'me alegra que',
        'Sono contento che tu stia meglio.',
        'Me alegra que estés mejor.',
        ['feelings', 'subjunctive'],
        {
          acceptedTexts: ['sono contenta che'],
          acceptedTranslations: ['estoy contento de que', 'estoy contenta de que'],
          emoji: '😊',
        },
      ),
      w(
        'it-mi-preoccupa-che',
        'mi preoccupa che',
        'me preocupa que',
        'Mi preoccupa che tu lavori troppo.',
        'Me preocupa que trabajes demasiado.',
        ['feelings', 'subjunctive'],
        { emoji: '😟' },
      ),
      w(
        'it-salute',
        'salute',
        'salud',
        'Fumare fa male alla salute.',
        'Fumar hace mal a la salud.',
        ['health'],
        { acceptedTranslations: ['la salud'], emoji: '❤️' },
      ),
      w(
        'it-stress',
        'stress',
        'estrés',
        'Al lavoro c’è troppo stress.',
        'En el trabajo hay demasiado estrés.',
        ['health', 'feelings'],
        { acceptedTranslations: ['el estrés'], emoji: '😫' },
      ),
      w(
        'it-alimentazione',
        'alimentazione',
        'alimentación',
        'La mia alimentazione è migliore: mangio più verdura.',
        'Mi alimentación es mejor: como más verdura.',
        ['health', 'food'],
        { acceptedTranslations: ['la alimentación'], emoji: '🥗' },
      ),
      w(
        'it-in-forma',
        'in forma',
        'en forma',
        'Da quando faccio sport sono in forma.',
        'Desde que hago deporte estoy en forma.',
        ['health'],
        { emoji: '💪' },
      ),
      w(
        'it-fare-movimento',
        'fare movimento',
        'hacer ejercicio',
        'Bisogna fare movimento ogni giorno.',
        'Hay que hacer ejercicio todos los días.',
        ['health', 'sport'],
        { acceptedTranslations: ['moverse', 'hacer actividad física'], emoji: '🚶' },
      ),
      w(
        'it-prendersi-cura-di-se',
        'prendersi cura di sé',
        'cuidarse',
        'È importante prendersi cura di sé.',
        'Es importante cuidarse.',
        ['health'],
      ),
      w(
        'it-dimagrire',
        'dimagrire',
        'adelgazar',
        'Vorrei dimagrire un po’.',
        'Quisiera adelgazar un poco.',
        ['health'],
        { acceptedTranslations: ['bajar de peso'] },
      ),
      w(
        'it-fumare',
        'fumare',
        'fumar',
        'Mio padre ha smesso di fumare.',
        'Mi padre dejó de fumar.',
        ['health'],
        { emoji: '🚭' },
      ),
      w(
        'it-esausto',
        'esausto',
        'agotado',
        'Sono esausto: oggi ho fatto troppo.',
        'Estoy agotado: hoy hice demasiado.',
        ['health', 'feelings'],
        { acceptedTexts: ['esausta'], acceptedTranslations: ['agotada', 'exhausto'], emoji: '🥱' },
      ),
      w(
        'it-benessere',
        'benessere',
        'bienestar',
        'Lo yoga è buono per il benessere.',
        'El yoga es bueno para el bienestar.',
        ['health'],
        { acceptedTranslations: ['el bienestar'], emoji: '🧘' },
      ),
      w(
        'it-sonno',
        'sonno',
        'sueño (ganas de dormir)',
        'Ho sonno: vado a dormire.',
        'Tengo sueño: me voy a dormir.',
        ['health', 'sleep'],
        { acceptedTranslations: ['sueño', 'el sueño'], emoji: '😴' },
      ),
      w(
        'it-piu-piu',
        'più… più',
        'cuanto más… más',
        'Più dormi, più sei in forma.',
        'Cuanto más duermes, más en forma estás.',
        ['comparison'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Al posto tuo, io farei…',
        objective: 'Dar consejos con el condicional: al posto tuo, io farei, potresti.',
        intro: {
          explanation:
            'Para aconsejar sin sonar brusco, el italiano usa el condizionale, como el español: potresti (podrías), dovresti (deberías), sarebbe meglio (sería mejor). «Al posto tuo» significa «en tu lugar» y suele ir con io + condizionale: al posto tuo, io farei una pausa (yo que tú, haría una pausa). Fare da farei (yo haría), y los verbos regulares cambian la terminación: parlare → parlerei, dormire → dormirei. Esausto es «agotado» (esausta en femenino). Y cuidado con sonno: ho sonno es «tengo sueño», las ganas de dormir; el sueño que sueñas es il sogno.',
          examples: [
            {
              target: 'Al posto tuo, io farei una pausa.',
              base: 'En tu lugar, yo haría una pausa.',
            },
            {
              target: 'Sei esausto: potresti dormire un po’.',
              base: 'Estás agotado: podrías dormir un poco.',
            },
          ],
        },
        takeaways: [
          'Das consejos con al posto tuo, io farei y potresti.',
          'Dices que estás agotado (sono esausto) o que tienes sueño (ho sonno).',
        ],
        exercises: [
          ex.translationChoice(
            'al posto tuo',
            'en tu lugar',
            ['a tu lado', 'en tu casa', 'por tu culpa'],
            ['it-al-posto-tuo'],
            { id: 'it.ex.925c0rtslvqwb9' },
          ),
          ex.translationChoice(
            'esausto',
            'agotado',
            ['aburrido', 'enojado', 'asustado'],
            ['it-esausto'],
            { id: 'it.ex.7hcd0fy1rxpuf4' },
          ),
          ex.fillBlank(
            'Sei stanco? ___ dormire un po’ di più.',
            '¿Estás cansado? Podrías dormir un poco más.',
            'Potresti',
            ['Potrei', 'Potrebbe', 'Posso'],
            ['it-potresti'],
            {
              id: 'it.ex.mcbq9zbo3ljl5t',
              explanation:
                'Hablas con tú (sei stanco), así que el condizionale es potresti. Potrei es «yo podría», potrebbe es «él / ella / usted podría» y posso es el presente «puedo».',
            },
          ),
          ex.fillBlank(
            'Al posto tuo, io ___ una pausa.',
            'En tu lugar, yo haría una pausa.',
            'farei',
            ['faccio', 'fai', 'farò'],
            ['it-io-farei'],
            {
              id: 'it.ex.y56a8xku41u5s5',
              explanation:
                'Un consejo con al posto tuo pide el condizionale: io farei (yo haría). Faccio es el presente y farò el futuro.',
            },
          ),
          ex.listenChoice(
            'Al posto tuo, io farei una pausa.',
            [
              'Al posto tuo, io faccio una pausa.',
              'Al posto mio, io farei una pausa.',
              'Al posto tuo, io farei una festa.',
            ],
            ['it-al-posto-tuo', 'it-io-farei'],
            { id: 'it.ex.8vbfbemmmd1gqn' },
          ),
          ex.matchPairs(
            [
              ['al posto tuo', 'en tu lugar'],
              ['io farei', 'yo haría'],
              ['potresti', 'podrías'],
              ['esausto', 'agotado'],
            ],
            ['it-al-posto-tuo', 'it-io-farei', 'it-potresti', 'it-esausto'],
            { id: 'it.ex.k9lq2qpo5igjjq' },
          ),
          question(
            'it.ex.xmi7ib9glins4z',
            CONSIGLIO,
            '¿Cuántas horas duerme Chiara esta semana?',
            'Cuatro por noche',
            ['Ocho por noche', 'Diez por noche', 'Casi nada el fin de semana'],
            ['it-esausto', 'it-sonno'],
            'Chiara dice: «Sono esausta. Questa settimana ho dormito quattro ore per notte».',
          ),
          question(
            'it.ex.z3qn55nuw61x23',
            CONSIGLIO,
            '¿Qué le aconseja primero Davide?',
            'Hablar con el jefe',
            ['Cambiar de trabajo', 'Tomar más café en la mañana', 'Ir al médico'],
            ['it-al-posto-tuo'],
            'Davide dice: «Al posto tuo, io parlerei con il capo». Parlerei es el condizionale de parlare.',
          ),
          ex.translateWrite(
            'Estás agotado: podrías hacer una pausa.',
            'Sei esausto: potresti fare una pausa.',
            ['it-esausto', 'it-potresti'],
            {
              id: 'it.ex.9zi3brheit18xp',
              acceptedAnswers: [
                'Sei esausto, potresti fare una pausa.',
                'Sei esausto. Potresti fare una pausa.',
                'Sei esausta: potresti fare una pausa.',
                'Sei esausta, potresti fare una pausa.',
                'Sei esausta. Potresti fare una pausa.',
              ],
            },
          ),
          ex.shortAnswer(
            'Ho sonno e domani ho un esame. Cosa faresti al posto mio?',
            'Da un consejo con «Al posto tuo, io…» o con «Potresti…».',
            'Al posto tuo, io dormirei.',
            [
              'Al posto tuo dormirei.',
              'Al posto tuo, dormirei.',
              'Io dormirei.',
              'Potresti dormire.',
              'Potresti dormire un po’.',
              'Al posto tuo, io farei una pausa.',
              'Potresti andare a dormire presto.',
            ],
            ['it-sonno', 'it-al-posto-tuo'],
            { id: 'it.ex.ydeyoox1qp71r9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Mangiare bene',
        objective: 'Hablar de la alimentación, de estar en forma y de dejar de fumar.',
        intro: {
          explanation:
            'La salute (la salud) es femenina; ¡Salute! también se dice cuando alguien estornuda o al brindar. L’alimentazione es la alimentación y dimagrire es adelgazar (viene de magro, flaco). Para decir que alguien está en forma, el italiano usa essere: sono in forma, non mi sento in forma. Fumare es fumar y fa male alla salute es «hace mal a la salud». Para dejar de fumar recuerdas smettere di: ho smesso di fumare.',
          examples: [
            { target: 'Vorrei dimagrire un po’.', base: 'Quisiera adelgazar un poco.' },
            {
              target: 'Da quando faccio sport sono in forma.',
              base: 'Desde que hago deporte estoy en forma.',
            },
          ],
        },
        takeaways: [
          'Hablas de tu alimentación y de tu salud.',
          'Dices que quieres dimagrire o essere in forma, y que alguien dejó de fumar.',
        ],
        exercises: [
          ex.translationChoice(
            'dimagrire',
            'adelgazar',
            ['engordar', 'descansar', 'despertarse'],
            ['it-dimagrire'],
            { id: 'it.ex.p0hvz1w0d2ay9e' },
          ),
          ex.translationChoice(
            'alimentazione',
            'alimentación',
            ['entrenamiento', 'descanso', 'medicina'],
            ['it-alimentazione'],
            { id: 'it.ex.5oomjsmupc7jan' },
          ),
          ex.fillBlank(
            'Da quando faccio sport sono in ___.',
            'Desde que hago deporte estoy en forma.',
            'forma',
            ['salute', 'sonno', 'alimentazione'],
            ['it-in-forma'],
            {
              id: 'it.ex.yusyay29wzmtfh',
              skill: 'vocabulary',
              explanation:
                'Essere in forma es «estar en forma». Fíjate en el verbo: con esta expresión el italiano usa essere (sono in forma), no stare.',
            },
          ),
          ex.fillBlank(
            'Mio padre ha smesso di ___ dieci anni fa.',
            'Mi padre dejó de fumar hace diez años.',
            'fumare',
            ['fuma', 'fumato', 'fumi'],
            ['it-fumare'],
            {
              id: 'it.ex.x7uv7xl53x0zlu',
              explanation:
                'Después de smettere di va el infinitivo: ho smesso di fumare (dejé de fumar).',
            },
          ),
          ex.listenChoice(
            'Fumare fa male alla salute.',
            [
              'Fumare fa bene alla salute.',
              'Mangiare fa male alla salute.',
              'Fumare fa male alla gola.',
            ],
            ['it-fumare', 'it-salute'],
            { id: 'it.ex.k3gkutktkxxtys' },
          ),
          question(
            'it.ex.jdje2sujles3qm',
            CONSIGLIO,
            '¿Qué podría hacer Chiara, según Davide?',
            'Apagar la computadora a las diez',
            ['Trabajar hasta medianoche', 'Dormir en la oficina', 'Llamar al jefe a las diez'],
            ['it-potresti', 'it-io-farei'],
            'Davide dice: «Allora potresti almeno spegnere il computer alle dieci. Io farei così».',
          ),
          question(
            'it.ex.03n7sym0z3etok',
            NUTRIZIONISTA,
            '¿Por qué va Matteo a la nutricionista?',
            'Quiere adelgazar un poco y no se siente en forma',
            ['Le duele la espalda', 'Quiere aprender a cocinar', 'Necesita una receta para dormir'],
            ['it-dimagrire', 'it-in-forma'],
            'Matteo dice: «Vorrei dimagrire un po’. Non mi sento in forma e sono sempre stanco».',
          ),
          question(
            'it.ex.xmmoptyx720w23',
            NUTRIZIONISTA,
            '¿Qué le aconseja la nutricionista sobre las comidas?',
            'Desayunar siempre y comer menos pasta en la noche',
            [
              'No desayunar y comer más pasta',
              'Comer solo un sándwich al mediodía',
              'Cenar más temprano y sin verdura',
            ],
            ['it-alimentazione'],
            'Ella dice: «Al posto suo, farei sempre colazione. E la sera mangerei meno pasta e più verdura». Al posto suo es al posto tuo con usted.',
          ),
          ex.translateWrite(
            'Quiero adelgazar y estar en forma.',
            'Voglio dimagrire ed essere in forma.',
            ['it-dimagrire', 'it-in-forma'],
            {
              id: 'it.ex.6k1lwih95cgcp8',
              acceptedAnswers: [
                'Voglio dimagrire e essere in forma.',
                'Vorrei dimagrire ed essere in forma.',
                'Vorrei dimagrire e essere in forma.',
              ],
            },
          ),
          ex.shortAnswer(
            'Com’è la tua alimentazione?',
            'Describe tu alimentación: qué comes mucho o poco (Mangio molta…, Non mangio…).',
            'Mangio molta frutta e verdura.',
            [
              'Mangio molta verdura.',
              'Mangio molta frutta.',
              'Mangio bene.',
              'Non mangio molto bene.',
              'Mangio troppi dolci.',
              'Mangio molto pesce e verdura.',
              'La mia alimentazione è buona.',
            ],
            ['it-alimentazione'],
            { id: 'it.ex.cz81xywn8t6n9z' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Più dormi, più stai bene',
        objective: 'Hablar del ejercicio, del estrés y del bienestar con più… più.',
        intro: {
          explanation:
            'Fare movimento es «hacer ejercicio» o simplemente moverse: caminar, subir escaleras, ir en bicicleta. Prendersi cura di sé es «cuidarse»: el italiano repite la persona (mi prendo cura di me, ti prendi cura di te). Il benessere es el bienestar y lo stress, con lo como todas las palabras que empiezan por s + consonante, es el estrés. Para la progresión «cuanto más… más», el italiano dice simplemente più… più, sin «cuanto» ni artículo: più faccio movimento, più sto bene. Con lo contrario se usa meno: più dormi, meno stress hai.',
          examples: [
            {
              target: 'Più faccio movimento, più sto bene.',
              base: 'Cuanto más ejercicio hago, mejor me siento.',
            },
            { target: 'Lo stress fa male alla salute.', base: 'El estrés hace mal a la salud.' },
          ],
        },
        takeaways: [
          'Dices «cuanto más… más» con più… più (y più… meno).',
          'Hablas de fare movimento, del stress y de prendersi cura di sé.',
        ],
        exercises: [
          ex.translationChoice(
            'fare movimento',
            'hacer ejercicio',
            ['mudarse', 'hacer ruido', 'hacer cola'],
            ['it-fare-movimento'],
            { id: 'it.ex.yy9jdrd0ojk71g' },
          ),
          ex.fillBlank(
            '___ dormi, più sei in forma.',
            'Cuanto más duermes, más en forma estás.',
            'Più',
            ['Quanto', 'Come', 'Molto'],
            ['it-piu-piu'],
            {
              id: 'it.ex.z7kehtdip13rvx',
              explanation:
                'El italiano no dice «quanto più»: la progresión es più… più. Più dormi, più sei in forma.',
            },
          ),
          ex.fillBlank(
            'Lo ___ fa male alla salute.',
            'El estrés hace mal a la salud.',
            'stress',
            ['sonno', 'benessere', 'movimento'],
            ['it-stress'],
            {
              id: 'it.ex.rhjezf61685n85',
              skill: 'vocabulary',
              explanation:
                'Lo stress es el estrés. Lleva lo porque empieza por s + consonante, como lo sport.',
            },
          ),
          ex.orderWords(
            'Mi prendo cura di me e faccio movimento ogni giorno.',
            'Me cuido y hago ejercicio todos los días.',
            ['it-prendersi-cura-di-se', 'it-fare-movimento'],
            { id: 'it.ex.0ubx6c2wls5av8' },
          ),
          ex.listenChoice(
            'Più faccio movimento, più sto bene.',
            [
              'Più faccio movimento, meno sto bene.',
              'Meno faccio movimento, più sto bene.',
              'Più dormo, più sto bene.',
            ],
            ['it-piu-piu', 'it-fare-movimento'],
            { id: 'it.ex.95i4e7tzho6ma0' },
          ),
          question(
            'it.ex.pezzdu6qks1ypi',
            NUTRIZIONISTA,
            '¿Cuál es el primer objetivo para la salud de Matteo?',
            'Dejar de fumar',
            ['Ir al gimnasio todos los días', 'Dormir ocho horas', 'Caminar una hora'],
            ['it-fumare', 'it-salute'],
            'La nutricionista dice: «Allora il primo obiettivo per la sua salute è smettere di fumare».',
          ),
          question(
            'it.ex.svw78p3fs77itj',
            DORMIRE,
            '¿Qué pasa, según el artículo, cuanto mejor duermes?',
            'Estás más en forma y tienes menos estrés',
            [
              'Necesitas comer más',
              'Tienes más sueño durante el día',
              'Puedes tomar café en la noche',
            ],
            ['it-piu-piu', 'it-stress'],
            'El artículo dice: «Più dormi bene, più sei in forma e hai meno stress».',
          ),
          question(
            'it.ex.jfs12lf63l5gx6',
            DORMIRE,
            '¿Qué recomienda el artículo si estás agotado y no puedes dormir?',
            'Leer un libro o escuchar un poco de música',
            ['Mirar el celular', 'Hacer ejercicio', 'Tomar un café'],
            ['it-benessere', 'it-esausto'],
            'Dice: «Se sei esausto ma non riesci a dormire, leggi un libro o ascolta un po’ di musica».',
          ),
          ex.translateWrite(
            'Cuanto más duermes, menos estrés tienes.',
            'Più dormi, meno stress hai.',
            ['it-piu-piu', 'it-stress'],
            { id: 'it.ex.u47vynaij02tni', acceptedAnswers: ['Più dormi e meno stress hai.'] },
          ),
          ex.shortAnswer(
            'Cosa fai per prenderti cura di te?',
            'Di qué haces para cuidarte (Faccio…, Mangio…, Dormo…).',
            'Faccio movimento ogni giorno.',
            [
              'Faccio movimento.',
              'Faccio yoga.',
              'Faccio sport.',
              'Vado in palestra.',
              'Dormo otto ore.',
              'Mangio bene e faccio movimento.',
              'Cammino ogni giorno.',
            ],
            ['it-prendersi-cura-di-se', 'it-fare-movimento'],
            { id: 'it.ex.e1bt9s260ivckn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Sono contento che…',
        objective:
          'Reaccionar con emoción con el congiuntivo: sono contento che, mi preoccupa che.',
        intro: {
          explanation:
            'Después de una emoción el italiano usa el congiuntivo, igual que el español usa el subjuntivo: sono contento che tu stia meglio (me alegra que estés mejor), mi preoccupa che tu lavori troppo (me preocupa que trabajes demasiado), mi dispiace che tu sia stanco (siento que estés cansado). Formas frecuentes con tu: stare → stia, essere → sia, avere → abbia, dormire → dorma; los verbos en -are terminan en -i (lavori, mangi), que es igual al presente. Contento concuerda con quien habla: sono contenta che… Si la persona es la misma, va di + infinitivo: sono contento di essere qui.',
          examples: [
            { target: 'Sono contento che tu stia meglio.', base: 'Me alegra que estés mejor.' },
            {
              target: 'Mi preoccupa che tu lavori troppo.',
              base: 'Me preocupa que trabajes demasiado.',
            },
          ],
        },
        takeaways: [
          'Reaccionas con sono contento che, mi preoccupa che y mi dispiace che + congiuntivo.',
          'Usas las formas stia, sia, abbia y dorma.',
        ],
        exercises: [
          ex.translationChoice(
            'sono contento che',
            'me alegra que',
            ['me preocupa que', 'me molesta que', 'me olvido de que'],
            ['it-sono-contento-che'],
            { id: 'it.ex.uof23ydur6dk3x' },
          ),
          ex.fillBlank(
            'Sono contento che tu ___ meglio.',
            'Me alegra que estés mejor.',
            'stia',
            ['stai', 'sta', 'stare'],
            ['it-sono-contento-che'],
            {
              id: 'it.ex.mvhmllel2mlnl3',
              explanation:
                'Después de sono contento che va el congiuntivo: tu stia (que estés). Stai es el presente: «estás».',
            },
          ),
          ex.fillBlank(
            'Mi preoccupa che tu ___ troppo.',
            'Me preocupa que trabajes demasiado.',
            'lavori',
            ['lavora', 'lavorare', 'lavoro'],
            ['it-mi-preoccupa-che'],
            {
              id: 'it.ex.c5ygb533vyniya',
              explanation:
                'Con tu, el congiuntivo de los verbos en -are termina en -i: che tu lavori. Coincide con el presente, pero aquí es congiuntivo.',
            },
          ),
          ex.fillBlank(
            'Mi dispiace che tu ___ stanca.',
            'Siento que estés cansada.',
            'sia',
            ['sei', 'è', 'essere'],
            ['it-sono-contento-che'],
            {
              id: 'it.ex.1cknd93vxukpmk',
              explanation:
                'Mi dispiace che también pide congiuntivo. El de essere es sia: che tu sia stanca. Sei es el presente.',
            },
          ),
          ex.listenChoice(
            'Sono contenta che tu stia meglio.',
            [
              'Sono contenta che tu stai meglio.',
              'Sono contento che tu stia meglio.',
              'Mi preoccupa che tu stia male.',
            ],
            ['it-sono-contento-che'],
            { id: 'it.ex.s7xo5l7b5ir0k1' },
          ),
          question(
            'it.ex.v1hjwonpy11nwd',
            DORMIRE,
            '¿Qué no hay que hacer después de las cinco, según el artículo?',
            'Tomar café',
            ['Comer verdura', 'Escuchar música', 'Leer un libro'],
            ['it-salute'],
            'El artículo dice: «La sera mangia poco e non bere caffè dopo le cinque».',
          ),
          question(
            'it.ex.04z4rl5juo9yym',
            MESSAGGIO,
            '¿Por qué se alegra Luca?',
            'Porque Marco ya está mejor',
            [
              'Porque Marco consiguió trabajo',
              'Porque Marco fue al mar',
              'Porque Marco dejó de fumar',
            ],
            ['it-sono-contento-che'],
            'Luca escribe: «Sono contento che adesso tu stia meglio».',
          ),
          question(
            'it.ex.zg7rdc8dt28bpj',
            MESSAGGIO,
            '¿Qué le preocupa a Luca?',
            'Que Marco siempre trabaje hasta tarde',
            ['Que Marco no coma bien', 'Que Marco fume mucho', 'Que Marco no haga ejercicio'],
            ['it-mi-preoccupa-che', 'it-prendersi-cura-di-se'],
            'Luca escribe: «Ma mi preoccupa che tu lavori sempre fino a tardi: devi prenderti cura di te».',
          ),
          ex.translateWrite(
            'Me preocupa que no duermas.',
            'Mi preoccupa che tu non dorma.',
            ['it-mi-preoccupa-che'],
            { id: 'it.ex.3itrzfhowgr5pf', acceptedAnswers: ['Mi preoccupa che non dorma.'] },
          ),
          ex.shortAnswer(
            'Il tuo amico ha un nuovo lavoro! Cosa gli dici?',
            'Reacciona con «Sono contento che…» o «Sono contenta che…».',
            'Sono contento che tu abbia un nuovo lavoro!',
            [
              'Sono contento che tu abbia un nuovo lavoro.',
              'Sono contenta che tu abbia un nuovo lavoro!',
              'Sono contenta che tu abbia un nuovo lavoro.',
              'Sono contento per te!',
              'Sono contenta per te!',
              'Che bello! Sono contento che tu abbia un nuovo lavoro.',
            ],
            ['it-sono-contento-che'],
            { id: 'it.ex.fa7d0ihxdv06el' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Stare bene',
        objective: 'Combinar consejos, emociones y hábitos sanos para hablar del bienestar.',
        intro: {
          explanation:
            'Ahora juntas todo lo de la unidad: cuentas un problema (sono esausto, ho troppo stress, ho sempre sonno), reaccionas con una emoción (mi dispiace che tu sia stanco, mi preoccupa che…) y das un consejo (al posto tuo, io farei…, potresti…, dovresti…, sarebbe meglio…). Recuerda la diferencia: ho sonno (tengo sueño, quiero dormir) y ho fatto un bel sogno (tuve un lindo sueño).',
          examples: [
            {
              target: 'Mi dispiace che tu abbia tanto stress: al posto tuo farei yoga.',
              base: 'Siento que tengas tanto estrés: en tu lugar haría yoga.',
            },
            { target: 'Ho sonno: ieri ho dormito poco.', base: 'Tengo sueño: ayer dormí poco.' },
          ],
        },
        takeaways: [
          'Escuchas un problema de salud, reaccionas y das consejos.',
          'Distingues il sonno (ganas de dormir) de il sogno (lo que sueñas).',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['sonno', 'sueño (ganas de dormir)'],
              ['benessere', 'bienestar'],
              ['salute', 'salud'],
              ['stress', 'estrés'],
            ],
            ['it-sonno', 'it-benessere', 'it-salute', 'it-stress'],
            { id: 'it.ex.1rlcxzkidnijdw' },
          ),
          ex.translationChoice(
            'prendersi cura di sé',
            'cuidarse',
            ['curarse', 'preocuparse', 'prepararse'],
            ['it-prendersi-cura-di-se'],
            { id: 'it.ex.iw674d02aiuqmd' },
          ),
          ex.fillBlank(
            'Ho ___: vado a dormire.',
            'Tengo sueño: me voy a dormir.',
            'sonno',
            ['sogno', 'stress', 'sole'],
            ['it-sonno'],
            {
              id: 'it.ex.z205tzncyy9yed',
              skill: 'vocabulary',
              explanation:
                'Ho sonno es «tengo sueño», las ganas de dormir. Il sogno es lo que sueñas (ho fatto un sogno).',
            },
          ),
          ex.fillBlank(
            'Sei esausta? ___ fare una pausa.',
            '¿Estás agotada? Podrías hacer una pausa.',
            'Potresti',
            ['Potrei', 'Posso', 'Può'],
            ['it-potresti', 'it-esausto'],
            {
              id: 'it.ex.9qg173w7ahidca',
              explanation:
                'Hablas con tú (sei esausta): potresti. Potrei es «yo podría» y può es «él / ella / usted puede».',
            },
          ),
          ex.listenChoice(
            'Al posto tuo, smetterei di fumare.',
            [
              'Al posto tuo, smetterei di mangiare.',
              'Al posto mio, smetterei di fumare.',
              'Al posto tuo, non smetterei di fumare.',
            ],
            ['it-al-posto-tuo', 'it-fumare'],
            { id: 'it.ex.55kiupny5nzm5j' },
          ),
          ex.orderWords(
            'Mi preoccupa che tu abbia tanto stress.',
            'Me preocupa que tengas tanto estrés.',
            ['it-mi-preoccupa-che', 'it-stress'],
            { id: 'it.ex.lpuga3grgd19ku' },
          ),
          question(
            'it.ex.2de5rr7zf57bj1',
            MESSAGGIO,
            '¿Qué le propone Luca a Marco para el domingo?',
            'Dar un paseo juntos',
            ['Ir al mar', 'Ir al médico', 'Trabajar juntos'],
            ['it-io-farei'],
            'Luca escribe: «Se vuoi, domenica facciamo una passeggiata insieme». El mar es su consejo para unas vacaciones: «Al posto tuo, io farei qualche giorno di vacanza al mare».',
          ),
          ex.translateWrite(
            'En tu lugar, yo haría más ejercicio.',
            'Al posto tuo, io farei più movimento.',
            ['it-al-posto-tuo', 'it-io-farei', 'it-fare-movimento'],
            {
              id: 'it.ex.91rh7qr0cpo8ht',
              acceptedAnswers: [
                'Al posto tuo farei più movimento.',
                'Al posto tuo, farei più movimento.',
                'Io al posto tuo farei più movimento.',
                'Al posto tuo io farei più movimento.',
                'Al posto tuo, io farei più sport.',
              ],
            },
          ),
          ex.shortAnswer(
            'Sono esausta e ho troppo stress. Cosa mi consigli?',
            'Da un consejo con «Al posto tuo…», «Potresti…» o «Dovresti…».',
            'Al posto tuo, io farei una pausa.',
            [
              'Al posto tuo farei una pausa.',
              'Potresti fare una pausa.',
              'Dovresti fare una pausa.',
              'Dovresti riposare.',
              'Dovresti dormire di più.',
              'Potresti fare yoga.',
              'Potresti fare movimento.',
              'Al posto tuo, io farei yoga.',
            ],
            ['it-al-posto-tuo', 'it-stress'],
            { id: 'it.ex.sxmeru6tye365f' },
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

/** Tarea de escritura de la unidad (docs/IT_B1.md). */
export const IT_B1_U07_WRITING: readonly WritingTaskDef[] = [
  {
    language: 'it',
    allowInvented: true,
    maxChars: 1500,
    id: 'it.b1.wt.consigli-salute',
    kind: 'guided',
    codes: [],
    lesson: 'it-b1-u07-l05',
    title: 'Consejos para un amigo estresado',
    instructions:
      'Un amigo te escribe que está agotado y tiene mucho estrés. Respóndele: reacciona con una emoción (mi dispiace che…, mi preoccupa che…, sono contento che…) y dale al menos dos consejos con el condicional (al posto tuo, io farei…, potresti…, dovresti…).',
    prompts: ['Come sta il tuo amico?', 'Cosa faresti al posto suo?'],
    requirements: [
      {
        id: 'emotion',
        label:
          'Reaccionas con una emoción + che (mi dispiace che, mi preoccupa che, sono contento che…)',
        kind: 'pattern',
        patterns: [
          ['dispiace|preoccupa', 'che'],
          ['contento|contenta', 'che'],
        ],
      },
      {
        id: 'advice',
        label: 'Das un consejo con el condicional (al posto tuo, farei, potresti, dovresti…)',
        kind: 'pattern',
        patterns: [['al', 'posto', 'tuo'], ['farei'], ['potresti'], ['dovresti']],
      },
      ...common(5),
    ],
    model:
      'Ciao Paolo! Mi dispiace che tu sia così stanco e che tu abbia tanto stress. Mi preoccupa che tu lavori sempre fino a mezzanotte. Al posto tuo, io farei una pausa di qualche giorno al mare. Potresti anche fare movimento: più cammini, più dormi bene. E dovresti mangiare meglio, con più frutta e verdura. Sono contento che tu mi abbia scritto. Un abbraccio!',
    checklist: [
      'Reacciono con una emoción + congiuntivo (mi dispiace che tu sia…, mi preoccupa che tu lavori…).',
      'Doy al menos dos consejos con el condicional (al posto tuo, io farei…, potresti…, dovresti…).',
      'Uso vocabulario de la salud: stress, sonno, fare movimento, alimentazione.',
    ],
  },
];
