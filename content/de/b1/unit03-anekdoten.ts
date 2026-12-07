import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U3 «Anécdotas» (docs/DE_B1.md §3): contar anécdotas con el Plusquamperfekt (hatte …
 * gegessen, war … gegangen) después de nachdem, con bevor, während y als (temporal) y con los
 * conectores del relato (auf einmal, sofort, inzwischen). Sorpresas, sustos, casualidades y momentos
 * vergonzosos: überrascht, erschrocken, peinlich, aus Versehen, zufällig.
 * Diferencia con el español: «después de comer» se dice con una subordinada completa (nachdem ich
 * gegessen hatte, verbo al final); bevor y während también mandan el verbo al final. Aus Versehen
 * («sin querer», por error) no es zufällig («por casualidad»).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ZUG = dialogue(
  'de.stim.b1-u3-zug',
  'Lukas llega tarde a una reunión de trabajo con su compañera Anna en Stuttgart.',
  [
    ['Anna', 'Lukas, endlich! Was ist passiert?'],
    ['Lukas', 'Ich habe den Zug verpasst. Was für eine Geschichte!'],
    ['Anna', 'Erzähl!'],
    [
      'Lukas',
      'Nachdem ich am Bahnhof angekommen war, wollte ich noch schnell einen Kaffee kaufen.',
    ],
    ['Anna', 'Und dann?'],
    ['Lukas', 'Ich habe zehn Minuten auf meinen Kaffee gewartet, und auf einmal war der Zug weg!'],
    ['Anna', 'Oh nein! Was hast du dann gemacht?'],
    ['Lukas', 'Ich habe sofort ein Taxi genommen. Aber inzwischen war es schon zehn Uhr.'],
    ['Anna', 'Kein Problem. Jetzt bist du hier, und wir können anfangen.'],
  ],
  DE_B1_RATE,
);

const PEINLICH = reading(
  'de.stim.b1-u3-peinlich',
  'post',
  'Lina cuenta en una red social lo que le pasó en una entrevista de trabajo.',
  [
    'Letzte Woche hatte ich ein Vorstellungsgespräch in Stuttgart.',
    'Nachdem ich mich in der Stadt verlaufen hatte, kam ich zu spät.',
    'Ich war nervös und ging aus Versehen in das falsche Büro.',
    'Dort saß ein Mann und aß ein Brötchen.',
    'Ich sagte „Entschuldigung!“ und machte sofort die Tür zu.',
    'Zehn Minuten später kam der Chef: Es war der Mann mit dem Brötchen!',
    'Das war so peinlich! Aber er war sehr nett, und ich habe die Stelle bekommen.',
  ],
  { title: 'Das war so peinlich!', from: 'Lina' },
);

const GEBURTSTAG = reading(
  'de.stim.b1-u3-geburtstag',
  'email',
  'Mia le escribe a su amiga Sophie sobre su cumpleaños.',
  [
    'Hallo Sophie,',
    'ich muss dir von meinem Geburtstag erzählen!',
    'Am Samstag kam ich müde von der Arbeit nach Hause.',
    'Ich machte die Tür auf, und auf einmal riefen zwanzig Leute: „Überraschung!“',
    'Zuerst war ich erschrocken, dann sehr glücklich.',
    'Mein Freund hatte alles organisiert, während ich im Büro war.',
    'Es war ein sehr schöner Abend. Bis bald!',
  ],
  { from: 'Mia', to: 'Sophie' },
);

const ZUFALL = dialogue(
  'de.stim.b1-u3-zufall',
  'Julia y Felix, que fueron juntos a la escuela, se encuentran en una calle de Viena.',
  [
    ['Julia', 'Felix? So ein Zufall! Was machst du hier in Wien?'],
    ['Felix', 'Julia! Ich bin für die Arbeit hier, seit Montag. Und du?'],
    ['Julia', 'Ich mache hier Urlaub. Ich bin sehr überrascht!'],
    ['Felix', 'Ich auch! Wir haben uns seit der Schule nicht gesehen, oder?'],
    ['Julia', 'Ja, das war vor fünfzehn Jahren! Was hast du inzwischen gemacht?'],
    [
      'Felix',
      'Oh, viel! Nachdem ich mit der Schule fertig war, habe ich in Hamburg studiert. Jetzt arbeite ich als Ingenieur.',
    ],
    ['Julia', 'Komm, wir trinken zusammen einen Kaffee, und du erzählst mir alles!'],
  ],
  DE_B1_RATE,
);

export const DE_B1_U03: DeUnitDef = {
  names: ['Lina', 'Julia', 'Stuttgart'],
  support: [
    'gewartet',
    'weg',
    'genommen',
    'nervös',
    'saß',
    'aß',
    'bekommen',
    'rief',
    'organisiert',
    'fertig',
    'getroffen',
    'erzählte',
    'minute',
  ],
  unit: {
    position: 3,
    title: 'Anécdotas',
    titleEn: 'Geschichten erzählen',
    description:
      'Cuenta anécdotas: lo que había pasado antes con el Plusquamperfekt y nachdem, lo que pasó antes o mientras con bevor y während, y sorpresas, sustos, casualidades y momentos vergonzosos.',
    emoji: '😅',
    objective:
      'Puedes contar una anécdota en orden, decir qué había pasado antes y qué pasó mientras tanto, y expresar sorpresa, susto o vergüenza.',
    grammar: {
      title: 'Plusquamperfekt con nachdem · bevor, während, als',
      explanation:
        'El Plusquamperfekt cuenta algo que pasó antes de otro hecho pasado (como «había comido»): hatte o war + participio al final, con el mismo auxiliar que el Perfekt: ich hatte gegessen, ich war gegangen. Va sobre todo con nachdem (después de que): nachdem ich gegessen hatte, ging ich ins Kino. Nachdem, bevor (antes de que), während (mientras) y als (cuando, una sola vez en el pasado) mandan el verbo al final; si la subordinada va primero, la oración principal empieza con el verbo: Als ich nach Hause kam, riefen alle «Überraschung!». En español se dice «después de comer» o «antes de salir»; en alemán hace falta sujeto y verbo: nachdem ich gegessen hatte, bevor ich gehe.',
      examples: [
        {
          target: 'Nachdem ich gegessen hatte, ging ich ins Kino.',
          base: 'Después de comer, fui al cine.',
        },
        {
          target: 'Bevor der Zug kam, kaufte ich einen Kaffee.',
          base: 'Antes de que llegara el tren, compré un café.',
        },
        {
          target: 'Als ich nach Hause kam, riefen alle „Überraschung!“.',
          base: 'Cuando llegué a casa, todos gritaron «¡Sorpresa!».',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U3). Sin revisión nativa: revisar «Nachdem ich gegessen hatte, ging ich…» en la conversación de Lukas (Plusquamperfekt + Perfekt en el habla), «Ich war erschrocken» frente a «Ich bin erschrocken», «verpasst» traducido como «perdido (tren, autobús)» para separarlo de verloren, «sich verlaufen» como «perderse (caminando)», «aus Versehen» = «sin querer» frente a zufällig = «por casualidad», «Brötchen» como «pancito» y si las comillas alemanas „…“ dentro de los textos deben ser «» en el audio.',
    },
    words: [
      w(
        'de-nachdem',
        'nachdem',
        'después de que',
        'Nachdem ich gegessen hatte, ging ich ins Kino.',
        'Después de comer, fui al cine.',
        ['stories'],
        { acceptedTranslations: ['después de'] },
      ),
      w(
        'de-bevor',
        'bevor',
        'antes de que',
        'Bevor ich ins Büro gehe, trinke ich einen Kaffee.',
        'Antes de ir a la oficina, tomo un café.',
        ['stories'],
        { acceptedTranslations: ['antes de'] },
      ),
      w(
        'de-wahrend',
        'während',
        'mientras',
        'Während ich koche, höre ich Musik.',
        'Mientras cocino, escucho música.',
        ['stories'],
        { acceptedTranslations: ['mientras que'], acceptedTexts: ['waehrend'] },
      ),
      w(
        'de-inzwischen',
        'inzwischen',
        'mientras tanto',
        'Ich war zwei Stunden im Büro. Inzwischen hat mein Bruder gekocht.',
        'Estuve dos horas en la oficina. Mientras tanto, mi hermano cocinó.',
        ['stories'],
        { acceptedTranslations: ['entretanto'] },
      ),
      w(
        'de-sofort',
        'sofort',
        'enseguida',
        'Komm bitte sofort!',
        '¡Ven enseguida, por favor!',
        ['stories'],
        { acceptedTranslations: ['inmediatamente', 'de inmediato'] },
      ),
      w(
        'de-auf-einmal',
        'auf einmal',
        'de repente',
        'Auf einmal war der Zug weg.',
        'De repente, el tren ya no estaba.',
        ['stories'],
        { acceptedTranslations: ['de pronto'] },
      ),
      w(
        'de-aus-versehen',
        'aus Versehen',
        'sin querer',
        'Ich habe aus Versehen deinen Kaffee getrunken.',
        'Sin querer me tomé tu café.',
        ['stories'],
        { acceptedTranslations: ['por error', 'por equivocación'] },
      ),
      w(
        'de-peinlich',
        'peinlich',
        'vergonzoso',
        'Das war mir sehr peinlich.',
        'Me dio mucha vergüenza.',
        ['feelings'],
        { acceptedTranslations: ['embarazoso', 'incómodo'], emoji: '😳' },
      ),
      w(
        'de-erschrocken',
        'erschrocken',
        'asustado',
        'Ich war erschrocken, als ich den Hund sah.',
        'Me asusté cuando vi al perro.',
        ['feelings'],
        { emoji: '😱' },
      ),
      w(
        'de-uberrascht',
        'überrascht',
        'sorprendido',
        'Ich war sehr überrascht.',
        'Estaba muy sorprendido.',
        ['feelings'],
        { acceptedTexts: ['ueberrascht'], emoji: '😮' },
      ),
      w(
        'de-uberraschung',
        'die Überraschung',
        'la sorpresa',
        'Die Party war eine Überraschung für mich.',
        'La fiesta fue una sorpresa para mí.',
        ['feelings'],
        { acceptedTexts: ['die Ueberraschung'], emoji: '🎉' },
      ),
      w(
        'de-zufall',
        'der Zufall',
        'la casualidad',
        'So ein Zufall! Was machst du hier?',
        '¡Qué casualidad! ¿Qué haces aquí?',
        ['stories'],
      ),
      w(
        'de-zufallig',
        'zufällig',
        'por casualidad',
        'Ich habe meine Lehrerin zufällig im Supermarkt getroffen.',
        'Me encontré por casualidad con mi maestra en el supermercado.',
        ['stories'],
        { acceptedTexts: ['zufaellig'] },
      ),
      w(
        'de-sich-verlaufen',
        'sich verlaufen',
        'perderse (caminando)',
        'Ich habe mich in Hamburg verlaufen.',
        'Me perdí en Hamburgo.',
        ['stories'],
        { acceptedTranslations: ['perderse'] },
      ),
      w(
        'de-verpasst',
        'verpasst',
        'perdido (tren, autobús)',
        'Ich habe den Bus verpasst.',
        'Perdí el autobús.',
        ['stories'],
        { acceptedTranslations: ['perdí'] },
      ),
      w(
        'de-erzahlen',
        'erzählen',
        'contar (una historia)',
        'Ich erzähle dir eine lustige Geschichte.',
        'Te cuento una historia divertida.',
        ['stories'],
        { acceptedTranslations: ['narrar'], acceptedTexts: ['erzaehlen'] },
      ),
      w(
        'de-geschichte',
        'die Geschichte',
        'la historia',
        'Opa erzählt gern Geschichten von früher.',
        'Al abuelo le gusta contar historias de antes.',
        ['stories'],
        { acceptedTranslations: ['el cuento'], emoji: '📖' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Eine Geschichte erzählen',
        objective: 'Contar una historia en orden con als, auf einmal, sofort e inzwischen.',
        intro: {
          explanation:
            'Erzählen es «contar» una historia (no confundir con zählen, contar números): ich erzähle dir eine Geschichte. Para ordenar el relato: zuerst, dann, auf einmal (de repente), sofort (enseguida), inzwischen (mientras tanto). Als es «cuando» para un hecho único del pasado y manda el verbo al final: als ich nach Hause kam, … Si la oración empieza con als …, la siguiente parte empieza con el verbo.',
          examples: [
            {
              target: 'Ich erzähle dir eine lustige Geschichte.',
              base: 'Te cuento una historia divertida.',
            },
            {
              target: 'Als ich nach Hause kam, regnete es auf einmal.',
              base: 'Cuando llegué a casa, de repente se puso a llover.',
            },
          ],
        },
        takeaways: [
          'Cuentas una historia con erzählen y los conectores auf einmal, sofort e inzwischen.',
          'Con als (cuando, en el pasado), el verbo va al final.',
        ],
        exercises: [
          ex.translationChoice(
            'erzählen',
            'contar (una historia)',
            ['acordarse', 'intentar', 'aburrirse'],
            ['de-erzahlen'],
            {
              id: 'de.ex.ysder5wmecnaou',
              explanation:
                'Erzählen es contar una historia; zählen, contar números (eins, zwei, drei).',
            },
          ),
          ex.translationChoice(
            'auf einmal',
            'de repente',
            ['enseguida', 'mientras tanto', 'por primera vez'],
            ['de-auf-einmal'],
            { id: 'de.ex.psaafsivdd9jgc' },
          ),
          ex.matchPairs(
            [
              ['erzählen', 'contar (una historia)'],
              ['die Geschichte', 'la historia'],
              ['sofort', 'enseguida'],
              ['inzwischen', 'mientras tanto'],
            ],
            ['de-erzahlen', 'de-geschichte', 'de-sofort', 'de-inzwischen'],
            { id: 'de.ex.arw018jhbut6x3' },
          ),
          ex.listenChoice(
            'Ich erzähle dir eine lustige Geschichte.',
            [
              'Ich erzähle dir eine traurige Geschichte.',
              'Er erzählt mir eine lustige Geschichte.',
              'Ich lese dir eine lustige Geschichte.',
            ],
            ['de-erzahlen', 'de-geschichte'],
            { id: 'de.ex.wh8ja8r7y0fqqj' },
          ),
          ex.fillBlank(
            'Als ich klein ___, wohnte ich in Dresden.',
            'Cuando era chico, vivía en Dresde.',
            'war',
            ['bin', 'ist', 'waren'],
            ['de-erzahlen'],
            {
              id: 'de.ex.s5s4ii6dh5j63v',
              explanation: 'Als (cuando, en el pasado) manda el verbo al final: als ich klein war.',
            },
          ),
          ex.fillBlank(
            'Der Chef ruft dich. Komm bitte ___!',
            'El jefe te llama. ¡Ven enseguida, por favor!',
            'sofort',
            ['inzwischen', 'auf einmal', 'damals'],
            ['de-sofort'],
            { id: 'de.ex.22w7g8np29y0dw', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich war zwei Stunden im Büro. ___ hat mein Bruder gekocht.',
            'Estuve dos horas en la oficina. Mientras tanto, mi hermano cocinó.',
            'Inzwischen',
            ['Sofort', 'Auf einmal', 'Damals'],
            ['de-inzwischen'],
            {
              id: 'de.ex.bbmb3lateg69pw',
              skill: 'vocabulary',
              explanation: 'Inzwischen ocupa el primer lugar: el verbo (hat) va justo después.',
            },
          ),
          ex.orderWords(
            'Opa erzählt gern Geschichten von früher.',
            'Al abuelo le gusta contar historias de antes.',
            ['de-erzahlen', 'de-geschichte'],
            { id: 'de.ex.nare3pg3q4cahf' },
          ),
          ex.translateWrite(
            'De repente vi a mi amigo.',
            'Auf einmal sah ich meinen Freund.',
            ['de-auf-einmal'],
            {
              id: 'de.ex.oa87ze420z5f1z',
              acceptedAnswers: [
                'Ich sah auf einmal meinen Freund.',
                'Auf einmal habe ich meinen Freund gesehen.',
                'Ich habe auf einmal meinen Freund gesehen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Erzählst du mir eine Geschichte?',
            '¿Me cuentas una historia? (Responde que sí, que con gusto le cuentas una historia.)',
            'Ja, ich erzähle dir gern eine Geschichte.',
            [
              'Ja, ich erzähle dir gerne eine Geschichte.',
              'Ja, gern erzähle ich dir eine Geschichte.',
              'Ja, gern!',
              'Ja, gerne!',
              'Ja, gern.',
            ],
            ['de-erzahlen', 'de-geschichte'],
            { id: 'de.ex.xhdzcx3rhzkzy2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Nachdem ich … hatte',
        objective: 'Decir qué había pasado antes con el Plusquamperfekt y nachdem.',
        intro: {
          explanation:
            'El Plusquamperfekt es el «había hecho» del español: hatte o war + participio al final (hatte con los verbos que llevan haben en el Perfekt; war con los de movimiento o cambio): ich hatte gegessen, ich war angekommen. Va casi siempre con nachdem (después de que), que manda el verbo al final: nachdem ich gegessen hatte, ging ich ins Kino. Verpasst es «perdido» para un tren, un autobús o una cita: ich habe den Zug verpasst. Sich verlaufen es perderse caminando; su participio no cambia: ich habe mich verlaufen.',
          examples: [
            {
              target: 'Nachdem ich gegessen hatte, ging ich ins Kino.',
              base: 'Después de comer, fui al cine.',
            },
            {
              target: 'Ich hatte mich verlaufen und kam zu spät.',
              base: 'Me había perdido y llegué tarde.',
            },
          ],
        },
        takeaways: [
          'Dices qué había pasado antes con hatte / war + participio.',
          'Usas nachdem con el Plusquamperfekt y el verbo al final.',
        ],
        exercises: [
          ex.translationChoice(
            'nachdem',
            'después de que',
            ['antes de que', 'mientras', 'de repente'],
            ['de-nachdem'],
            { id: 'de.ex.xjzhlupwi70ser' },
          ),
          ex.translationChoice(
            'verpasst',
            'perdido (tren, autobús)',
            ['sorprendido', 'asustado', 'perderse (caminando)'],
            ['de-verpasst'],
            {
              id: 'de.ex.3rk575wg44hyxu',
              explanation:
                'Verpasst: un tren, un autobús o una cita que no alcanzaste. Para un objeto se dice verloren.',
            },
          ),
          ex.listenChoice(
            'Ich habe den Bus verpasst.',
            [
              'Ich habe den Zug verpasst.',
              'Ich habe den Bus genommen.',
              'Wir haben den Bus verpasst.',
            ],
            ['de-verpasst'],
            { id: 'de.ex.q7qy50qnnoclqa' },
          ),
          ex.fillBlank(
            'Nachdem ich gegessen ___, ging ich ins Kino.',
            'Después de comer, fui al cine.',
            'hatte',
            ['habe', 'war', 'hat'],
            ['de-nachdem'],
            {
              id: 'de.ex.yptqz0xsq1j64z',
              explanation: 'Essen lleva haben: en el Plusquamperfekt, hatte + gegessen.',
            },
          ),
          ex.fillBlank(
            'Nachdem wir in Berlin angekommen ___, gingen wir ins Hotel.',
            'Después de llegar a Berlín, fuimos al hotel.',
            'waren',
            ['hatten', 'sind', 'haben'],
            ['de-nachdem'],
            {
              id: 'de.ex.sn5pgwc1rsl6sm',
              explanation: 'Ankommen lleva sein: en el Plusquamperfekt, waren + angekommen.',
            },
          ),
          ex.fillBlank(
            'Ich habe mich in Hamburg ___.',
            'Me perdí en Hamburgo.',
            'verlaufen',
            ['verläuft', 'verpasst', 'erlebt'],
            ['de-sich-verlaufen'],
            {
              id: 'de.ex.4kg31h0m1l66ge',
              explanation: 'El participio de sich verlaufen es igual al infinitivo: verlaufen.',
            },
          ),
          question(
            'de.ex.o9129nrgoz1b37',
            ZUG,
            '¿Por qué perdió Lukas el tren?',
            'Porque esperó diez minutos por un café.',
            [
              'Porque se perdió en la ciudad.',
              'Porque se despertó tarde.',
              'Porque el tren salió antes de hora.',
            ],
            ['de-verpasst', 'de-nachdem'],
            'Lukas dice «Ich habe zehn Minuten auf meinen Kaffee gewartet, und auf einmal war der Zug weg!».',
          ),
          question(
            'de.ex.ph25k0jppmy4k7',
            ZUG,
            '¿Qué hizo Lukas después de perder el tren?',
            'Tomó un taxi enseguida.',
            ['Esperó el próximo tren.', 'Llamó a Anna por teléfono.', 'Volvió a su casa.'],
            ['de-sofort'],
            'Lukas dice «Ich habe sofort ein Taxi genommen».',
          ),
          ex.translateWrite('Perdí el tren.', 'Ich habe den Zug verpasst.', ['de-verpasst'], {
            id: 'de.ex.dxh72gi0duvjtj',
            acceptedAnswers: ['Ich verpasste den Zug.'],
          }),
          ex.shortAnswer(
            'Was hast du gemacht, nachdem du den Zug verpasst hattest?',
            '¿Qué hiciste después de perder el tren? (Responde que tomaste un taxi.)',
            'Ich habe ein Taxi genommen.',
            ['Ich habe sofort ein Taxi genommen.', 'Ich nahm ein Taxi.', 'Ein Taxi.'],
            ['de-nachdem', 'de-verpasst'],
            { id: 'de.ex.n3l5vdrngi8wux' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Bevor, während',
        objective: 'Decir qué pasó antes o mientras, y contar un momento vergonzoso.',
        intro: {
          explanation:
            'Bevor (antes de que) y während (mientras) mandan el verbo al final, como nachdem: bevor ich ins Büro gehe…, während ich koche… En español decimos «antes de ir»; en alemán hace falta sujeto y verbo: bevor ich gehe. Aus Versehen es «sin querer, por error»: ich habe aus Versehen deinen Kaffee getrunken. Peinlich es «vergonzoso»: das war mir peinlich (me dio vergüenza).',
          examples: [
            {
              target: 'Bevor ich ins Büro gehe, trinke ich einen Kaffee.',
              base: 'Antes de ir a la oficina, tomo un café.',
            },
            {
              target: 'Während ich koche, höre ich Musik.',
              base: 'Mientras cocino, escucho música.',
            },
          ],
        },
        takeaways: [
          'Dices qué pasa antes o mientras con bevor y während + verbo al final.',
          'Cuentas un error con aus Versehen y dices que fue peinlich.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['bevor', 'antes de que'],
              ['während', 'mientras'],
              ['aus Versehen', 'sin querer'],
              ['peinlich', 'vergonzoso'],
            ],
            ['de-bevor', 'de-wahrend', 'de-aus-versehen', 'de-peinlich'],
            { id: 'de.ex.bld5sdwvsnrn1j' },
          ),
          ex.translationChoice(
            'aus Versehen',
            'sin querer',
            ['de repente', 'enseguida', 'mientras tanto'],
            ['de-aus-versehen'],
            { id: 'de.ex.nyi0jutlz6doag' },
          ),
          ex.listenChoice(
            'Während ich koche, höre ich Musik.',
            [
              'Bevor ich koche, höre ich Musik.',
              'Während ich lese, höre ich Musik.',
              'Während er kocht, hört er Musik.',
            ],
            ['de-wahrend'],
            { id: 'de.ex.qmw93sqbv7gyz2' },
          ),
          ex.fillBlank(
            'Bevor ich ins Büro ___, trinke ich einen Kaffee.',
            'Antes de ir a la oficina, tomo un café.',
            'gehe',
            ['gehen', 'geht', 'ging'],
            ['de-bevor'],
            {
              id: 'de.ex.ltg13cazm89npe',
              explanation: 'Bevor manda el verbo al final: bevor ich ins Büro gehe.',
            },
          ),
          ex.fillBlank(
            '___ ich koche, höre ich Musik.',
            'Mientras cocino, escucho música.',
            'Während',
            ['Bevor', 'Nachdem', 'Sofort'],
            ['de-wahrend'],
            { id: 'de.ex.ja4t9xnrbsaxu5', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich habe ___ deinen Kaffee getrunken. Entschuldigung!',
            'Sin querer me tomé tu café. ¡Perdón!',
            'aus Versehen',
            ['auf einmal', 'inzwischen', 'zum ersten Mal'],
            ['de-aus-versehen'],
            { id: 'de.ex.idwzr3hzse9jii', skill: 'vocabulary' },
          ),
          question(
            'de.ex.fctys1yq8poalw',
            PEINLICH,
            '¿Por qué llegó tarde Lina a la entrevista?',
            'Porque se había perdido en la ciudad.',
            ['Porque perdió el tren.', 'Porque estaba comiendo.', 'Porque fue a otra entrevista.'],
            ['de-sich-verlaufen', 'de-nachdem'],
            'Lina escribe «Nachdem ich mich in der Stadt verlaufen hatte, kam ich zu spät».',
          ),
          question(
            'de.ex.q0b1ram0tipfx4',
            PEINLICH,
            '¿Quién era el hombre que comía un pancito?',
            'El jefe de la entrevista.',
            ['Otro candidato.', 'Un compañero de Lina.', 'El mesero de un café.'],
            ['de-aus-versehen', 'de-peinlich'],
            'Lina escribe «Zehn Minuten später kam der Chef: Es war der Mann mit dem Brötchen!».',
          ),
          ex.translateWrite('¡Fue muy vergonzoso!', 'Das war sehr peinlich!', ['de-peinlich'], {
            id: 'de.ex.l5mbcz8bxptz9x',
            acceptedAnswers: [
              'Das war so peinlich!',
              'Es war sehr peinlich!',
              'Das war mir sehr peinlich!',
            ],
          }),
          ex.shortAnswer(
            'Was machst du, bevor du ins Bett gehst?',
            '¿Qué haces antes de irte a la cama? (Responde que lees un libro.)',
            'Ich lese ein Buch.',
            [
              'Bevor ich ins Bett gehe, lese ich ein Buch.',
              'Ich lese ein Buch!',
              'Ich lese immer ein Buch.',
            ],
            ['de-bevor'],
            { id: 'de.ex.ponwpm9520ulsa' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Überraschung!',
        objective: 'Contar una sorpresa o un susto y decir cómo te sentiste.',
        intro: {
          explanation:
            'Überrascht es «sorprendido»: ich war sehr überrascht. Die Überraschung es «la sorpresa»; en una fiesta sorpresa todos gritan: Überraschung! Erschrocken es «asustado» (un susto de golpe): ich war erschrocken, als ich den Hund sah. Si no tienes diéresis en el teclado, puedes escribir ueberrascht.',
          examples: [
            { target: 'Ich war sehr überrascht.', base: 'Estaba muy sorprendida.' },
            {
              target: 'Ich war erschrocken, als ich den Hund sah.',
              base: 'Me asusté cuando vi al perro.',
            },
          ],
        },
        takeaways: [
          'Dices que estabas sorprendido o asustado con überrascht y erschrocken.',
          'Cuentas una sorpresa con als + Präteritum: als ich nach Hause kam…',
        ],
        exercises: [
          ex.translationChoice(
            'überrascht',
            'sorprendido',
            ['asustado', 'vergonzoso', 'aburrido'],
            ['de-uberrascht'],
            { id: 'de.ex.qhgamx492w2h0c' },
          ),
          ex.translationChoice(
            'erschrocken',
            'asustado',
            ['sorprendido', 'valiente', 'cansado'],
            ['de-erschrocken'],
            { id: 'de.ex.t7xg7jrj0602zc' },
          ),
          ex.translationChoice(
            'die Überraschung',
            'la sorpresa',
            ['la casualidad', 'la historia', 'la vivencia'],
            ['de-uberraschung'],
            { id: 'de.ex.zbxlxvad98s368' },
          ),
          ex.listenChoice(
            'Ich war erschrocken, als ich den Hund sah.',
            [
              'Ich war überrascht, als ich den Hund sah.',
              'Ich war erschrocken, als ich die Katze sah.',
              'Er war erschrocken, als er den Hund sah.',
            ],
            ['de-erschrocken'],
            { id: 'de.ex.36jnyj78viqmb4' },
          ),
          ex.fillBlank(
            'Alles Gute zum Geburtstag! Das ist eine ___ für dich.',
            '¡Feliz cumpleaños! Es una sorpresa para ti.',
            'Überraschung',
            ['Geschichte', 'Erlebnis', 'Ausstellung'],
            ['de-uberraschung'],
            { id: 'de.ex.v743cck34zknpb', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Als ich nach Hause ___, riefen alle „Überraschung!“.',
            'Cuando llegué a casa, todos gritaron «¡Sorpresa!».',
            'kam',
            ['komme', 'gekommen', 'kamen'],
            ['de-uberraschung'],
            {
              id: 'de.ex.nhbs7zxya5llol',
              explanation: 'Als + Präteritum, con el verbo al final: als ich nach Hause kam.',
            },
          ),
          question(
            'de.ex.egu8dskvwg4mws',
            GEBURTSTAG,
            '¿Qué pasó cuando Mia abrió la puerta?',
            'Veinte personas gritaron «¡Sorpresa!».',
            ['Su novio estaba solo en casa.', 'No había nadie en casa.', 'Su perro la asustó.'],
            ['de-uberraschung', 'de-auf-einmal'],
            'Mia escribe «Ich machte die Tür auf, und auf einmal riefen zwanzig Leute: „Überraschung!“».',
          ),
          question(
            'de.ex.r20ojtql18l4ik',
            GEBURTSTAG,
            '¿Cuándo preparó la fiesta el novio de Mia?',
            'Mientras ella estaba en la oficina.',
            [
              'El domingo por la mañana.',
              'Por la noche, mientras ella dormía.',
              'Una semana antes.',
            ],
            ['de-wahrend'],
            'Mia escribe «Mein Freund hatte alles organisiert, während ich im Büro war».',
          ),
          ex.translateWrite(
            'Estaba muy sorprendido.',
            'Ich war sehr überrascht.',
            ['de-uberrascht'],
            {
              id: 'de.ex.8kpxt6v36jhvvf',
              acceptedAnswers: ['Ich war total überrascht.', 'Ich war wirklich sehr überrascht.'],
            },
          ),
          ex.shortAnswer(
            'Warst du überrascht?',
            '¿Estabas sorprendida? (Responde que sí, mucho, y que también estabas un poco asustada.)',
            'Ja, sehr! Und ich war auch ein bisschen erschrocken.',
            [
              'Ja, sehr. Und ich war auch ein bisschen erschrocken.',
              'Ja, ich war sehr überrascht und auch ein bisschen erschrocken.',
              'Ja, sehr überrascht und ein bisschen erschrocken.',
              'Ja, sehr! Ich war auch ein bisschen erschrocken.',
            ],
            ['de-uberrascht', 'de-erschrocken'],
            { id: 'de.ex.dol0n2vpd30168' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'So ein Zufall!',
        objective: 'Contar un encuentro por casualidad y repasar los conectores del relato.',
        intro: {
          explanation:
            'Der Zufall es «la casualidad»: so ein Zufall! (¡qué casualidad!). Zufällig es «por casualidad»: ich habe ihn zufällig getroffen. No lo confundas con aus Versehen (sin querer, por error). Para ordenar la anécdota: nachdem (+ Plusquamperfekt), bevor, während, als, auf einmal, sofort e inzwischen.',
          examples: [
            {
              target: 'So ein Zufall! Was machst du hier?',
              base: '¡Qué casualidad! ¿Qué haces aquí?',
            },
            {
              target: 'Ich habe ihn zufällig in Wien getroffen.',
              base: 'Me lo encontré por casualidad en Viena.',
            },
          ],
        },
        takeaways: [
          'Cuentas un encuentro por casualidad con zufällig y so ein Zufall!',
          'Ordenas la anécdota con nachdem, bevor, während e inzwischen.',
        ],
        exercises: [
          ex.translationChoice(
            'der Zufall',
            'la casualidad',
            ['la sorpresa', 'la historia', 'el sueño'],
            ['de-zufall'],
            { id: 'de.ex.bw8i93m197l805' },
          ),
          ex.translationChoice(
            'zufällig',
            'por casualidad',
            ['sin querer', 'de repente', 'enseguida'],
            ['de-zufallig'],
            {
              id: 'de.ex.4okmspvz322m3m',
              explanation: 'Zufällig: por casualidad. Aus Versehen: sin querer, por error.',
            },
          ),
          ex.listenChoice(
            'So ein Zufall! Was machst du hier?',
            [
              'So eine Überraschung! Was machst du hier?',
              'So ein Zufall! Was machst du in Wien?',
              'So ein Zufall! Was macht ihr hier?',
            ],
            ['de-zufall'],
            { id: 'de.ex.r3v6csaqnwdhr6' },
          ),
          ex.fillBlank(
            'Ich habe meine Lehrerin ___ im Supermarkt getroffen.',
            'Me encontré por casualidad con mi maestra en el supermercado.',
            'zufällig',
            ['aus Versehen', 'sofort', 'inzwischen'],
            ['de-zufallig'],
            { id: 'de.ex.pjpgbwvy1iojyh', skill: 'vocabulary' },
          ),
          question(
            'de.ex.aks3d4yq3gjgy6',
            ZUFALL,
            '¿Por qué está Felix en Viena?',
            'Por trabajo.',
            ['De vacaciones.', 'Para estudiar.', 'Para visitar a Julia.'],
            ['de-zufall'],
            'Felix dice «Ich bin für die Arbeit hier, seit Montag»; la que está de vacaciones es Julia.',
          ),
          question(
            'de.ex.woqakvc45fbd63',
            ZUFALL,
            '¿Cuándo se vieron por última vez Julia y Felix?',
            'En la escuela, hace quince años.',
            [
              'El año pasado, en Hamburgo.',
              'Hace cinco años, en Viena.',
              'El lunes, en el trabajo.',
            ],
            ['de-inzwischen'],
            'Felix dice «Wir haben uns seit der Schule nicht gesehen» y Julia, «das war vor fünfzehn Jahren».',
          ),
          ex.matchPairs(
            [
              ['nachdem', 'después de que'],
              ['bevor', 'antes de que'],
              ['während', 'mientras'],
              ['inzwischen', 'mientras tanto'],
            ],
            ['de-nachdem', 'de-bevor', 'de-wahrend', 'de-inzwischen'],
            { id: 'de.ex.a3fp8gbfqatymk' },
          ),
          ex.orderWords(
            'Opa erzählte uns eine Geschichte von früher.',
            'El abuelo nos contó una historia de antes.',
            ['de-erzahlen', 'de-geschichte'],
            { id: 'de.ex.d09gibimm28in7' },
          ),
          ex.translateWrite(
            'Por casualidad vi a mi profesor en el tren.',
            'Zufällig habe ich meinen Lehrer im Zug gesehen.',
            ['de-zufallig'],
            {
              id: 'de.ex.h9ha8nsji19r1h',
              acceptedAnswers: [
                'Ich habe zufällig meinen Lehrer im Zug gesehen.',
                'Ich habe meinen Lehrer zufällig im Zug gesehen.',
                'Zufällig sah ich meinen Lehrer im Zug.',
                'Ich sah zufällig meinen Lehrer im Zug.',
              ],
            },
          ),
          ex.shortAnswer(
            'Wo hast du deinen Freund getroffen?',
            '¿Dónde te encontraste con tu amigo? (Responde que te lo encontraste por casualidad en el parque.)',
            'Ich habe ihn zufällig im Park getroffen.',
            [
              'Zufällig im Park.',
              'Im Park, zufällig.',
              'Ich habe ihn im Park zufällig getroffen.',
              'Zufällig habe ich ihn im Park getroffen.',
            ],
            ['de-zufallig'],
            { id: 'de.ex.tldf7y06is77j0' },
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

const base = { language: 'de', allowInvented: true as const, maxChars: 1500 };

/** Participios frecuentes del A1–B1 U3 para reconocer el Plusquamperfekt (participio + hatte / war). */
const PARTIZIPIEN = [
  'gegessen|gemacht|gegangen|gekommen|angekommen|gesehen|gefunden|verloren|vergessen|verlaufen',
  'verpasst|gekauft|getrunken|gefahren|geflogen|gearbeitet|gelernt|erlebt|kennengelernt|gewartet',
  'genommen|getroffen|bekommen|geschlafen|gelesen|gespielt|gekocht|organisiert|erzählt|gewohnt',
  'besucht|gerufen|passiert|geblieben|gereist|gebracht|bestellt|angefangen|aufgehört|gesammelt',
].join('|');

/** Tareas de escritura de la unidad (docs/DE_B1.md §2). */
export const DE_B1_U03_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.anekdote',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u03-l05',
    title: 'Una anécdota',
    instructions:
      'Escribe una anécdota (real o inventada): algo divertido, vergonzoso o una casualidad. Como es un relato escrito, usa el Präteritum (ging, kam, sah, war…), al menos una vez el Plusquamperfekt (nachdem ich … angekommen war / … gegessen hatte) y conectores como bevor, während, als, auf einmal, sofort o inzwischen. Termina diciendo cómo te sentiste (überrascht, erschrocken, peinlich…).',
    prompts: [
      'Was ist dir einmal Lustiges oder Peinliches passiert?',
      'Wann und wo war das? Was ist dann passiert?',
    ],
    requirements: [
      {
        id: 'plusquamperfekt',
        label: 'Usas el Plusquamperfekt (… angekommen war, … gegessen hatte)',
        kind: 'pattern',
        patterns: [[PARTIZIPIEN, 'hatte|hatten|hattest|war|waren|warst']],
      },
      {
        id: 'nachdem',
        label: 'Usas nachdem',
        kind: 'pattern',
        patterns: [['nachdem']],
      },
      {
        id: 'connectors',
        label: 'Usas bevor, während, als, auf einmal, sofort o inzwischen',
        kind: 'pattern',
        patterns: [
          ['bevor'],
          ['während|waehrend'],
          ['als'],
          ['auf', 'einmal'],
          ['sofort'],
          ['inzwischen'],
        ],
      },
      ...common(5),
    ],
    model:
      'Letzten Sommer war ich zum ersten Mal in Berlin. Nachdem ich am Bahnhof angekommen war, wollte ich sofort ins Hotel gehen. Aber ich hatte mich verlaufen, und auf einmal war ich in einem großen Park. Während ich mein Handy suchte, kam ein Mann zu mir. Es war zufällig mein alter Lehrer aus Spanien! So ein Zufall! Wir gingen zusammen essen, und er erzählte mir viele Geschichten. Ich war sehr überrascht.',
    checklist: [
      'Escribo el relato en Präteritum y uso el Plusquamperfekt para lo que había pasado antes (nachdem ich … war / hatte).',
      'Ordeno la historia con bevor, während, als, auf einmal, sofort o inzwischen, con el verbo al final después de nachdem, bevor, während y als.',
      'Digo cómo me sentí (überrascht, erschrocken, peinlich).',
    ],
  },
];
