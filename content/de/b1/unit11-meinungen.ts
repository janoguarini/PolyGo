import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U11 «Opinar y discutir» (docs/DE_B1.md §3): comparar ventajas y desventajas, dar razones,
 * estar a favor o en contra, dar la razón o contradecir y proponer algo con cortesía. Gramática:
 * obwohl (aunque) con el verbo al final, y la principal empieza con el verbo si obwohl va primero;
 * einerseits … andererseits y zwar … aber (el verbo justo después si van primero); zustimmen y
 * widersprechen con dativo (ich stimme dir zu, ich muss Ihnen widersprechen); el Konjunktiv II de
 * cortesía en una discusión (Wäre es nicht besser, … zu …? Könnten wir …?).
 * Diferencia con el español: obwohl lleva el verbo al final (obwohl es regnet) y la frase siguiente
 * empieza con el verbo (…, gehen wir in den Park); «es cierto que …, pero …» se dice con zwar … aber
 * sin «que». Ich bin dafür / dagegen = «estoy a favor / en contra».
 * Pronunciación: zwar con ts (tsvar); überzeugen con el acento en zeu (ü-ber-TSOI-guen); eigentlich
 * con ei = ai.
 * Cultura: autos fuera del casco antiguo de Friburgo, trabajar desde casa en Stuttgart, celulares en
 * una escuela de Zúrich, la semana de cuatro días, la fiesta de verano de un club en Graz.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

/** L1 · Una publicación en un foro de Friburgo: ¿autos fuera del casco antiguo? */
const FORUM = reading(
  'de.stim.b1-u11-forum',
  'post',
  'Moritz escribe en un foro de vecinos de Friburgo.',
  [
    'Die Stadt Freiburg will keine Autos mehr in der Altstadt.',
    'Einerseits finde ich das sinnvoll: Die Luft wird besser, und man kann mit dem Fahrrad fahren.',
    'Ein großer Vorteil: Die Kinder können auf der Straße spielen.',
    'Andererseits ist es ein Nachteil für alte Leute, weil sie nicht mehr gut zu Fuß sind.',
    'Auch die Geschäfte haben Angst, dass dann weniger Kunden kommen.',
    'Was meint ihr? Ist das sinnvoll oder nicht?',
  ],
  { title: 'Keine Autos in der Altstadt?', from: 'Moritz' },
);

/** L2 · Dos colegas de Stuttgart hablan de trabajar desde casa. */
const HOMEOFFICE = dialogue(
  'de.stim.b1-u11-homeoffice',
  'Nina y Jonas trabajan en la misma empresa de Stuttgart.',
  [
    ['Nina', 'Jonas, arbeitest du morgen zu Hause?'],
    ['Jonas', 'Ja. Obwohl ich mein Büro mag, arbeite ich lieber zu Hause.'],
    ['Nina', 'Warum? Was ist der Grund?'],
    ['Jonas', 'Ich wohne nicht in Stuttgart. Mit dem Zug brauche ich eine Stunde ins Büro.'],
    [
      'Nina',
      'Das stimmt, das ist weit. Ich komme eigentlich gern ins Büro, obwohl es auch weit ist.',
    ],
    ['Jonas', 'Und warum?'],
    [
      'Nina',
      'Hier sehe ich meine Kollegen, und mittags essen wir zusammen. Das finde ich wichtig.',
    ],
  ],
  DE_B1_RATE,
);

/** L3 · Dos estudiantes de Zúrich discuten si hay que prohibir los celulares en la escuela. */
const DISKUSSION = dialogue(
  'de.stim.b1-u11-diskussion',
  'Lukas y Sara van a una escuela de Zúrich, que quiere cambiar una regla.',
  [
    ['Lukas', 'Die Schule sagt: Keine Handys mehr in der Schule. Bist du dafür oder dagegen?'],
    ['Sara', 'Ich bin dafür. Meiner Ansicht nach lernen wir dann mehr.'],
    [
      'Lukas',
      'Ich muss dir widersprechen. Mit dem Handy können wir auch lernen, zum Beispiel Englisch.',
    ],
    ['Sara', 'Das stimmt. Aber viele spielen in der Schule nur mit dem Handy.'],
    ['Lukas', 'Ich stimme dir zu. Vielleicht ist das sinnvoll: Handys nur nach der Schule.'],
    ['Sara', 'Super! Dann sind wir einverstanden.'],
  ],
  DE_B1_RATE,
);

/** L4 · Carta de una lectora a un diario sobre la semana de cuatro días. */
const LESERBRIEF = reading(
  'de.stim.b1-u11-leserbrief',
  'email',
  'Katrin le escribe al diario de su ciudad después de leer un artículo.',
  [
    'Die Zeitung behauptet, die Vier-Tage-Woche sei die Lösung für viele Probleme.',
    'Zwar haben die Mitarbeiter dann mehr Freizeit, aber sie haben nicht weniger Arbeit.',
    'Viele müssen an vier Tagen zehn Stunden arbeiten.',
    'Ich habe es in meiner Firma ein Jahr lang versucht.',
    'Eigentlich war ich dafür, aber jetzt bin ich nicht mehr überzeugt.',
    'Die Vier-Tage-Woche ist zwar schön, aber sie überzeugt mich nicht.',
  ],
  { title: 'Vier Tage arbeiten?', from: 'Katrin' },
);

/** L5 · Reunión de un club de Graz: proponer con cortesía. */
const SITZUNG = dialogue(
  'de.stim.b1-u11-sitzung',
  'Stefan y Julia organizan la fiesta de verano de su club en Graz.',
  [
    ['Stefan', 'Ich möchte das Fest im Juli im Park machen.'],
    ['Julia', 'Wäre es nicht besser, das Fest im Juni zu machen? Im Juli sind viele im Urlaub.'],
    ['Stefan', 'Das ist ein guter Grund. Aber im Juni regnet es oft.'],
    ['Julia', 'Könnten wir dann nicht im Restaurant von Paul feiern? Es ist groß und nicht teuer.'],
    ['Stefan', 'Hm. Einerseits ist das sinnvoll, andererseits ist der Park viel schöner.'],
    ['Julia', 'Dann machen wir eine Umfrage im Verein. Einverstanden?'],
    ['Stefan', 'Einverstanden! Du hast mich überzeugt.'],
  ],
  DE_B1_RATE,
);

export const DE_B1_U11: DeUnitDef = {
  names: ['Moritz', 'Nina', 'Katrin', 'Stefan', 'Julia', 'Freiburg', 'Stuttgart', 'Zürich', 'Graz'],
  support: ['stimme', 'beispiel'],
  unit: {
    position: 11,
    title: 'Opinar y discutir',
    titleEn: 'Meinungen und Diskussionen',
    description:
      'Comparar ventajas y desventajas, dar razones, estar a favor o en contra, dar la razón o contradecir y proponer algo con cortesía: obwohl, einerseits … andererseits, zwar … aber, Wäre es nicht besser …?',
    emoji: '🗣️',
    objective:
      'Puedes comparar ventajas y desventajas, defender tu punto de vista con razones, dar la razón o contradecir y proponer algo con cortesía en una discusión.',
    grammar: {
      title: 'obwohl · einerseits … andererseits · zwar … aber · Wäre es nicht besser …?',
      explanation:
        'Obwohl (aunque) introduce una subordinada: el verbo va al final (obwohl es regnet). Si la frase empieza con obwohl, la principal empieza con el verbo: obwohl es regnet, gehen wir in den Park. Einerseits … andererseits (por un lado … por otro) y zwar … aber (es cierto que … pero) ordenan los argumentos; einerseits, andererseits y zwar, si van primero, llevan el verbo justo después (einerseits ist die Stadt schön …); zwar también puede ir después del verbo (die Wohnung ist zwar klein, aber …). Zustimmen y widersprechen van con dativo: ich stimme dir zu, ich muss Ihnen widersprechen. Para proponer algo con cortesía se usa el Konjunktiv II: Wäre es nicht besser, … zu …? Könnten wir …?',
      examples: [
        {
          target: 'Obwohl es regnet, gehen wir in den Park.',
          base: 'Aunque llueve, vamos al parque.',
        },
        {
          target: 'Einerseits ist die Stadt schön, andererseits ist sie sehr teuer.',
          base: 'Por un lado la ciudad es linda; por otro, es muy cara.',
        },
        {
          target: 'Wäre es nicht besser, mit dem Zug zu fahren?',
          base: '¿No sería mejor ir en tren?',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U11), apoyo en español neutro con tú. Sin revisión nativa. Dudas concretas: (1) «zwar» como palabra suelta traducida «es cierto que» (sólo funciona con aber): ¿conviene enseñarla como «zwar … aber»? (2) «zustimmen» traducido «estar de acuerdo» (con «dar la razón» aceptado), cerca de «einverstanden» (A2, «de acuerdo»); (3) «die Ansicht» traducida «el punto de vista» y «meiner Ansicht nach» como variante de «meiner Meinung nach»: ¿suena demasiado formal entre estudiantes? (4) «sinnvoll» traducido «sensato» (también «que tiene sentido», «útil»); (5) «Ich stimme dir zu» sin «da» (más natural «Da stimme ich dir zu», no enseñado); (6) «Wir sind einverstanden» al final de una discusión; (7) «Die Vier-Tage-Woche sei die Lösung für viele Probleme» con Konjunktiv I en una carta de lectores; (8) «weil sie nicht mehr gut zu Fuß sind» para las personas mayores; (9) «Hm.» en la reunión.',
    },
    words: [
      w(
        'de-obwohl',
        'obwohl',
        'aunque',
        'Obwohl es regnet, gehen wir in den Park.',
        'Aunque llueve, vamos al parque.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['a pesar de que'] },
      ),
      w(
        'de-einerseits',
        'einerseits',
        'por un lado',
        'Einerseits ist die Stadt schön, andererseits ist sie sehr teuer.',
        'Por un lado la ciudad es linda; por otro, es muy cara.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por una parte'] },
      ),
      w(
        'de-andererseits',
        'andererseits',
        'por otro lado',
        'Das Dorf ist schön. Andererseits gibt es dort keine Arbeit.',
        'El pueblo es lindo. Por otro lado, ahí no hay trabajo.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por otra parte'] },
      ),
      w(
        'de-zwar',
        'zwar',
        'es cierto que',
        'Die Wohnung ist zwar klein, aber sie ist billig.',
        'Es cierto que el apartamento es pequeño, pero es barato.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['si bien'] },
      ),
      w(
        'de-vorteil',
        'der Vorteil',
        'la ventaja',
        'Ein großer Vorteil: Die Luft ist besser.',
        'Una gran ventaja: el aire es mejor.',
        ['b1', 'opinions'],
        { emoji: '👍' },
      ),
      w(
        'de-nachteil',
        'der Nachteil',
        'la desventaja',
        'Der Nachteil ist: Die Wohnung ist sehr teuer.',
        'La desventaja es que el apartamento es muy caro.',
        ['b1', 'opinions'],
        { emoji: '👎' },
      ),
      w(
        'de-grund',
        'der Grund',
        'la razón',
        'Was ist der Grund? — Ich habe keine Zeit.',
        '¿Cuál es la razón? — No tengo tiempo.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['el motivo'] },
      ),
      w(
        'de-uberzeugen',
        'überzeugen',
        'convencer',
        'Die Lösung überzeugt mich nicht.',
        'La solución no me convence.',
        ['b1', 'opinions', 'verbs'],
        { acceptedTexts: ['ueberzeugen'] },
      ),
      w(
        'de-uberzeugt',
        'überzeugt',
        'convencido',
        'Ich bin nicht überzeugt.',
        'No estoy convencido.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['convencida'], acceptedTexts: ['ueberzeugt'] },
      ),
      w(
        'de-zustimmen',
        'zustimmen',
        'estar de acuerdo',
        'Ich stimme dir zu.',
        'Estoy de acuerdo contigo.',
        ['b1', 'opinions', 'verbs'],
        { acceptedTranslations: ['dar la razón'] },
      ),
      w(
        'de-widersprechen',
        'widersprechen',
        'contradecir',
        'Ich muss dir widersprechen.',
        'Tengo que contradecirte.',
        ['b1', 'opinions', 'verbs'],
      ),
      w(
        'de-behaupten',
        'behaupten',
        'afirmar',
        'Mein Bruder behauptet, dass er nie krank ist.',
        'Mi hermano afirma que nunca está enfermo.',
        ['b1', 'opinions', 'verbs'],
        { acceptedTranslations: ['sostener'] },
      ),
      w(
        'de-eigentlich',
        'eigentlich',
        'en realidad',
        'Eigentlich wollte ich zu Hause bleiben.',
        'En realidad quería quedarme en casa.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['en principio'] },
      ),
      w('de-dafur', 'dafür', 'a favor', 'Ich bin dafür.', 'Estoy a favor.', ['b1', 'opinions'], {
        acceptedTexts: ['dafuer'],
      }),
      w(
        'de-dagegen',
        'dagegen',
        'en contra',
        'Mein Bruder ist dagegen.',
        'Mi hermano está en contra.',
        ['b1', 'opinions'],
      ),
      w(
        'de-ansicht',
        'die Ansicht',
        'el punto de vista',
        'Meiner Ansicht nach ist das nicht sinnvoll.',
        'Desde mi punto de vista, eso no tiene sentido.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['la opinión'] },
      ),
      w(
        'de-sinnvoll',
        'sinnvoll',
        'sensato',
        'Ich finde das sehr sinnvoll.',
        'Me parece muy sensato.',
        ['b1', 'opinions'],
        { acceptedTranslations: ['que tiene sentido', 'útil'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Vorteile und Nachteile',
        objective: 'Comparar ventajas y desventajas con einerseits … andererseits.',
        intro: {
          explanation:
            'Der Vorteil es la ventaja; der Nachteil, la desventaja. Einerseits … andererseits (por un lado … por otro) ordena los argumentos. Si van primero, el verbo va justo después: einerseits ist die Stadt schön, andererseits ist sie teuer. Sinnvoll es «sensato, que tiene sentido»: ich finde das sinnvoll.',
          examples: [
            {
              target: 'Einerseits ist die Stadt schön, andererseits ist sie sehr teuer.',
              base: 'Por un lado la ciudad es linda; por otro, es muy cara.',
            },
            {
              target: 'Ein großer Vorteil: Die Luft ist besser.',
              base: 'Una gran ventaja: el aire es mejor.',
            },
          ],
        },
        takeaways: [
          'Puedes nombrar ventajas y desventajas con der Vorteil y der Nachteil.',
          'Puedes comparar dos lados de un tema con einerseits … andererseits.',
        ],
        exercises: [
          ex.translationChoice(
            'der Vorteil',
            'la ventaja',
            ['la desventaja', 'la encuesta', 'el titular'],
            ['de-vorteil'],
            { id: 'de.ex.g0u3cnjy7glc3c' },
          ),
          ex.translationChoice(
            'sinnvoll',
            'sensato',
            ['supuestamente', 'importante', 'contento'],
            ['de-sinnvoll'],
            { id: 'de.ex.zkmy99v66sj6w6' },
          ),
          ex.matchPairs(
            [
              ['der Vorteil', 'la ventaja'],
              ['der Nachteil', 'la desventaja'],
              ['einerseits', 'por un lado'],
              ['andererseits', 'por otro lado'],
            ],
            ['de-vorteil', 'de-nachteil', 'de-einerseits', 'de-andererseits'],
            { id: 'de.ex.k3cwsk31rcrd4h' },
          ),
          ex.listenChoice(
            'Einerseits ist die Wohnung schön, andererseits ist sie zu teuer.',
            [
              'Einerseits ist die Wohnung klein, andererseits ist sie billig.',
              'Die Wohnung ist schön, aber sie ist zu teuer.',
              'Einerseits ist die Stadt schön, andererseits ist sie zu teuer.',
            ],
            ['de-einerseits', 'de-andererseits'],
            { id: 'de.ex.30c2i4kptb5zkf' },
          ),
          ex.fillBlank(
            'Einerseits ___ die Stadt schön, andererseits ist sie teuer.',
            'Por un lado la ciudad es linda; por otro, es cara.',
            'ist',
            ['sie ist', 'sind', 'bist'],
            ['de-einerseits'],
            {
              id: 'de.ex.vraoefiqo5198o',
              explanation:
                'Einerseits ocupa el primer lugar: el verbo va justo después y el sujeto, detrás (einerseits ist die Stadt …).',
            },
          ),
          ex.fillBlank(
            'Ein ___ der Stadt: Die Wohnungen sind sehr teuer.',
            'Una desventaja de la ciudad: los apartamentos son muy caros.',
            'Nachteil',
            ['Vorteil', 'Urlaub', 'Termin'],
            ['de-nachteil'],
            { id: 'de.ex.yj9fwbimh8gm3x', skill: 'vocabulary' },
          ),
          question(
            'de.ex.qsq8o84vmsml1n',
            FORUM,
            '¿Qué ventaja ve Moritz en el plan de la ciudad?',
            'Que los niños pueden jugar en la calle.',
            [
              'Que las tiendas van a tener más clientes.',
              'Que las personas mayores pueden ir en auto.',
              'Que los apartamentos van a ser más baratos.',
            ],
            ['de-vorteil', 'de-einerseits'],
            'Moritz escribe «Ein großer Vorteil: Die Kinder können auf der Straße spielen». También dice que el aire va a ser mejor.',
          ),
          question(
            'de.ex.l6mafqmr1ydhob',
            FORUM,
            '¿Para quiénes es el plan una desventaja, según Moritz?',
            'Para las personas mayores y para las tiendas.',
            [
              'Para los niños y las familias.',
              'Para los que van en bicicleta.',
              'Para nadie: sólo ve ventajas.',
            ],
            ['de-nachteil', 'de-andererseits'],
            'Escribe «Andererseits ist es ein Nachteil für alte Leute» y que las tiendas tienen miedo de tener menos clientes.',
          ),
          ex.translateWrite(
            'Una ventaja es que se puede ir a pie.',
            'Ein Vorteil ist, dass man zu Fuß gehen kann.',
            ['de-vorteil'],
            {
              id: 'de.ex.dzf5wg2uuf5c9t',
              acceptedAnswers: ['Ein Vorteil ist: Man kann zu Fuß gehen.'],
            },
          ),
          ex.shortAnswer(
            'Ist es sinnvoll, mit dem Fahrrad zu fahren?',
            '¿Tiene sentido ir en bicicleta? (Responde que sí, que te parece muy sensato.)',
            'Ja, ich finde das sehr sinnvoll.',
            ['Ja, das ist sehr sinnvoll.', 'Ja, ich finde es sehr sinnvoll.', 'Ja, sehr sinnvoll.'],
            ['de-sinnvoll'],
            { id: 'de.ex.s7owkt1d9qyjmj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Obwohl…',
        objective: 'Dar razones y decir «aunque» con obwohl.',
        intro: {
          explanation:
            'Obwohl (aunque) introduce una subordinada: el verbo va al final, como con weil y dass: ich gehe zur Arbeit, obwohl ich krank bin. Si la frase empieza con obwohl, la principal empieza con el verbo: obwohl es regnet, gehen wir in den Park. Compara con trotzdem (A2): es regnet. Trotzdem gehen wir … Der Grund es la razón; eigentlich, «en realidad, en principio».',
          examples: [
            {
              target: 'Obwohl es regnet, gehen wir in den Park.',
              base: 'Aunque llueve, vamos al parque.',
            },
            {
              target: 'Eigentlich wollte ich zu Hause bleiben.',
              base: 'En realidad quería quedarme en casa.',
            },
          ],
        },
        takeaways: [
          'Puedes decir «aunque» con obwohl y el verbo al final.',
          'Puedes preguntar y dar la razón de algo con der Grund y eigentlich.',
        ],
        exercises: [
          ex.translationChoice(
            'obwohl',
            'aunque',
            ['por eso', 'aun así', 'porque'],
            ['de-obwohl'],
            { id: 'de.ex.yty08su8fg7z6f' },
          ),
          ex.translationChoice(
            'eigentlich',
            'en realidad',
            ['por un lado', 'supuestamente', 'sobre todo'],
            ['de-eigentlich'],
            { id: 'de.ex.ge96rgpkcr2adc' },
          ),
          ex.listenChoice(
            'Obwohl ich müde bin, gehe ich ins Kino.',
            [
              'Weil ich müde bin, gehe ich nach Hause.',
              'Obwohl ich müde bin, gehe ich nach Hause.',
              'Obwohl ich krank bin, gehe ich ins Kino.',
            ],
            ['de-obwohl'],
            { id: 'de.ex.2gndzn78syxsjf' },
          ),
          ex.fillBlank(
            'Obwohl es regnet, ___ in den Park.',
            'Aunque llueve, vamos al parque.',
            'gehen wir',
            ['wir gehen', 'gehen', 'wir'],
            ['de-obwohl'],
            {
              id: 'de.ex.e3l6jjet37gzda',
              explanation:
                'Si la frase empieza con obwohl, la principal empieza con el verbo: …, gehen wir in den Park.',
            },
          ),
          ex.fillBlank(
            'Ich gehe zur Arbeit, obwohl ich krank ___.',
            'Voy a trabajar aunque estoy enfermo.',
            'bin',
            ['ist', 'sein', 'bist'],
            ['de-obwohl'],
            {
              id: 'de.ex.l0vd2en9ayipoc',
              explanation: 'Obwohl manda el verbo al final: …, obwohl ich krank bin.',
            },
          ),
          ex.fillBlank(
            'Was ist der ___? — Ich habe keine Zeit.',
            '¿Cuál es la razón? — No tengo tiempo.',
            'Grund',
            ['Vorteil', 'Nachteil', 'Termin'],
            ['de-grund'],
            { id: 'de.ex.r5kwr06k8uu2i4', skill: 'vocabulary' },
          ),
          question(
            'de.ex.jsy60z1voy1z8e',
            HOMEOFFICE,
            '¿Por qué Jonas prefiere trabajar desde casa?',
            'Porque vive lejos: en tren tarda una hora hasta la oficina.',
            [
              'Porque no le gusta su oficina.',
              'Porque en casa tiene una computadora mejor.',
              'Porque no se lleva bien con sus colegas.',
            ],
            ['de-grund', 'de-obwohl'],
            'Jonas dice «Obwohl ich mein Büro mag …» y da la razón: «Mit dem Zug brauche ich eine Stunde ins Büro».',
          ),
          question(
            'de.ex.gm5zaq2zucleuh',
            HOMEOFFICE,
            '¿Por qué a Nina le gusta ir a la oficina?',
            'Porque ve a sus colegas y almuerzan juntos.',
            [
              'Porque vive muy cerca de la oficina.',
              'Porque en casa no tiene internet.',
              'Porque su jefe se lo pide.',
            ],
            ['de-eigentlich'],
            'Nina dice «Hier sehe ich meine Kollegen, und mittags essen wir zusammen», aunque la oficina también le queda lejos («obwohl es auch weit ist»).',
          ),
          ex.translateWrite(
            'Aunque es caro, compro el libro.',
            'Obwohl es teuer ist, kaufe ich das Buch.',
            ['de-obwohl'],
            {
              id: 'de.ex.mns9wt7ogb8t3z',
              acceptedAnswers: ['Ich kaufe das Buch, obwohl es teuer ist.'],
            },
          ),
          ex.shortAnswer(
            'Warum kommst du nicht mit?',
            '¿Por qué no vienes? (Responde que en realidad no tienes tiempo.)',
            'Ich habe eigentlich keine Zeit.',
            ['Eigentlich habe ich keine Zeit.', 'Ich habe eigentlich keine Zeit!'],
            ['de-eigentlich'],
            { id: 'de.ex.xpmvb5k6own0zx' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich bin dafür!',
        objective: 'Estar a favor o en contra, dar la razón o contradecir.',
        intro: {
          explanation:
            'Ich bin dafür es «estoy a favor»; ich bin dagegen, «estoy en contra». Meiner Ansicht nach funciona como meiner Meinung nach: el verbo va justo después. Zustimmen (estar de acuerdo, dar la razón) y widersprechen (contradecir) van con dativo: ich stimme dir zu (zustimmen es separable: el zu va al final), ich muss dir widersprechen.',
          examples: [
            {
              target: 'Ich bin dafür, aber mein Bruder ist dagegen.',
              base: 'Yo estoy a favor, pero mi hermano está en contra.',
            },
            { target: 'Ich stimme dir zu.', base: 'Estoy de acuerdo contigo.' },
          ],
        },
        takeaways: [
          'Puedes decir si estás a favor o en contra con ich bin dafür / dagegen.',
          'Puedes dar la razón con ich stimme dir zu o contradecir con ich muss dir widersprechen.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['dafür', 'a favor'],
              ['dagegen', 'en contra'],
              ['zustimmen', 'estar de acuerdo'],
              ['widersprechen', 'contradecir'],
            ],
            ['de-dafur', 'de-dagegen', 'de-zustimmen', 'de-widersprechen'],
            { id: 'de.ex.akvlob2fw4oimx' },
          ),
          ex.translationChoice(
            'die Ansicht',
            'el punto de vista',
            ['la ventaja', 'la razón', 'la encuesta'],
            ['de-ansicht'],
            { id: 'de.ex.q8rvepw4m5b3kq' },
          ),
          ex.listenChoice(
            'Ich bin dafür, aber meine Schwester ist dagegen.',
            [
              'Ich bin dagegen, aber meine Schwester ist dafür.',
              'Ich bin dafür, und meine Schwester auch.',
              'Ich bin dafür, aber mein Bruder ist dagegen.',
            ],
            ['de-dafur', 'de-dagegen'],
            { id: 'de.ex.af2czq24aou5kf' },
          ),
          ex.fillBlank(
            'Keine Autos in der Altstadt? Ich bin ___: Die Luft wird besser.',
            '¿Nada de autos en el casco antiguo? Estoy a favor: el aire va a ser mejor.',
            'dafür',
            ['dagegen', 'damit', 'darüber'],
            ['de-dafur'],
            { id: 'de.ex.o6i1a62j45q152', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Ich ___ dir zu: Das ist eine gute Lösung.',
            'Estoy de acuerdo contigo: es una buena solución.',
            'stimme',
            ['stimmt', 'stimmen', 'stimmst'],
            ['de-zustimmen'],
            {
              id: 'de.ex.2ww9kguud0ypyd',
              explanation: 'Zustimmen es separable: ich stimme dir zu (el zu va al final).',
            },
          ),
          ex.fillBlank(
            'Meiner Ansicht nach ___ das nicht sinnvoll.',
            'Desde mi punto de vista, eso no tiene sentido.',
            'ist',
            ['sind', 'es ist', 'bin'],
            ['de-ansicht', 'de-sinnvoll'],
            {
              id: 'de.ex.ewz8rk2b120n42',
              explanation:
                'Meiner Ansicht nach ocupa el primer lugar: el verbo (ist) va justo después.',
            },
          ),
          question(
            'de.ex.j9etpl6njl5smo',
            DISKUSSION,
            '¿Qué opina Sara de prohibir los celulares en la escuela?',
            'Está a favor: cree que así aprenden más.',
            [
              'Está en contra: con el celular aprenden inglés.',
              'No le interesa el tema.',
              'Cree que los profesores también juegan.',
            ],
            ['de-dafur', 'de-ansicht'],
            'Sara dice «Ich bin dafür. Meiner Ansicht nach lernen wir dann mehr».',
          ),
          question(
            'de.ex.9oqz2bd701q13t',
            DISKUSSION,
            '¿En qué terminan de acuerdo Lukas y Sara?',
            'En usar los celulares sólo después de la escuela.',
            [
              'En prohibir los celulares también en casa.',
              'En usar el celular sólo para aprender inglés.',
              'En no cambiar nada.',
            ],
            ['de-zustimmen', 'de-widersprechen'],
            'Lukas primero la contradice («Ich muss dir widersprechen»), pero después le da la razón y propone «Handys nur nach der Schule»; Sara está de acuerdo.',
          ),
          ex.translateWrite(
            'Tengo que contradecirte.',
            'Ich muss dir widersprechen.',
            ['de-widersprechen'],
            { id: 'de.ex.fvjd215tt1u5j6', acceptedAnswers: ['Da muss ich dir widersprechen.'] },
          ),
          ex.shortAnswer(
            'Keine Handys in der Schule. Bist du dafür oder dagegen?',
            'Nada de celulares en la escuela. ¿Estás a favor o en contra? (Responde que estás en contra.)',
            'Ich bin dagegen.',
            ['Dagegen.', 'Ich bin dagegen!', 'Ich bin eigentlich dagegen.'],
            ['de-dagegen'],
            { id: 'de.ex.wkoilrbazcchp0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Zwar …, aber …',
        objective: 'Conceder algo y contradecirlo con zwar … aber; afirmar y convencer.',
        intro: {
          explanation:
            'Zwar … aber (es cierto que … pero) concede algo y después lo contradice: die Wohnung ist zwar klein, aber sie ist billig. Si zwar va primero, el verbo va justo después: zwar ist die Wohnung klein, aber … Behaupten (afirmar, sostener) se usa cuando no sabemos si es verdad: er behauptet, dass … Überzeugen es convencer (das überzeugt mich nicht); überzeugt, convencido (ich bin nicht überzeugt).',
          examples: [
            {
              target: 'Die Wohnung ist zwar klein, aber sie ist billig.',
              base: 'Es cierto que el apartamento es pequeño, pero es barato.',
            },
            {
              target: 'Mein Bruder behauptet, dass er nie krank ist.',
              base: 'Mi hermano afirma que nunca está enfermo.',
            },
          ],
        },
        takeaways: [
          'Puedes conceder algo y contradecirlo con zwar … aber.',
          'Puedes decir qué te convence y qué no con überzeugen y überzeugt.',
        ],
        exercises: [
          ex.translationChoice(
            'behaupten',
            'afirmar',
            ['convencer', 'contradecir', 'informar'],
            ['de-behaupten'],
            { id: 'de.ex.vybv5ve8qibes0' },
          ),
          ex.matchPairs(
            [
              ['überzeugen', 'convencer'],
              ['überzeugt', 'convencido'],
              ['behaupten', 'afirmar'],
              ['zwar', 'es cierto que'],
            ],
            ['de-uberzeugen', 'de-uberzeugt', 'de-behaupten', 'de-zwar'],
            { id: 'de.ex.4kz54ft5kcqwtm' },
          ),
          ex.listenChoice(
            'Die Wohnung ist zwar klein, aber sie ist billig.',
            [
              'Die Wohnung ist zwar billig, aber sie ist klein.',
              'Die Wohnung ist klein und billig.',
              'Die Wohnung ist zwar groß, aber sie ist teuer.',
            ],
            ['de-zwar'],
            { id: 'de.ex.ro7qjl97ek82e1' },
          ),
          ex.fillBlank(
            'Das Hotel ist ___ teuer, aber es ist sehr schön.',
            'Es cierto que el hotel es caro, pero es muy lindo.',
            'zwar',
            ['obwohl', 'dagegen', 'weil'],
            ['de-zwar'],
            { id: 'de.ex.h0at0wghnauv34', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Er ___, dass er nie krank ist.',
            'Afirma que nunca está enfermo.',
            'behauptet',
            ['behaupten', 'behaupte', 'behauptest'],
            ['de-behaupten'],
            { id: 'de.ex.gycleni45myrhn' },
          ),
          question(
            'de.ex.wvs7q5amgfmoz2',
            LESERBRIEF,
            '¿Qué afirma el diario, según Katrin?',
            'Que la semana de cuatro días resuelve muchos problemas.',
            [
              'Que la semana de cuatro días es una mala idea.',
              'Que la gente trabaja demasiado poco.',
              'Que las empresas no quieren la semana de cuatro días.',
            ],
            ['de-behaupten'],
            'Katrin escribe «Die Zeitung behauptet, die Vier-Tage-Woche sei die Lösung für viele Probleme».',
          ),
          question(
            'de.ex.6np0c3lurs5nx2',
            LESERBRIEF,
            '¿Qué piensa Katrin después de probarlo un año?',
            'Ya no está convencida: tienen menos días, pero no menos trabajo.',
            [
              'Está más convencida que antes.',
              'Quiere trabajar cinco días por semana y menos horas.',
              'Siempre estuvo en contra.',
            ],
            ['de-uberzeugt', 'de-zwar', 'de-eigentlich'],
            'Escribe «Eigentlich war ich dafür, aber jetzt bin ich nicht mehr überzeugt» y «Zwar haben die Mitarbeiter dann mehr Freizeit, aber sie haben nicht weniger Arbeit».',
          ),
          ex.orderWords(
            'Die Lösung überzeugt mich nicht.',
            'La solución no me convence.',
            ['de-uberzeugen'],
            { id: 'de.ex.snqfxta7lrazxz' },
          ),
          ex.translateWrite('No estoy convencido.', 'Ich bin nicht überzeugt.', ['de-uberzeugt'], {
            id: 'de.ex.qen1kor6voh8y0',
            acceptedAnswers: ['Ich bin nicht überzeugt!'],
          }),
          ex.translateWrite(
            'Es cierto que la ciudad es cara, pero es muy linda.',
            'Die Stadt ist zwar teuer, aber sie ist sehr schön.',
            ['de-zwar'],
            {
              id: 'de.ex.yv2m3uasfaafjj',
              acceptedAnswers: [
                'Zwar ist die Stadt teuer, aber sie ist sehr schön.',
                'Die Stadt ist zwar teuer, aber sehr schön.',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Wäre es nicht besser…?',
        objective: 'Proponer algo con cortesía en una discusión y repasar la unidad.',
        intro: {
          explanation:
            'En una discusión, para proponer algo sin imponerlo se usa el Konjunktiv II: Wäre es nicht besser, … zu …? (¿no sería mejor …?) con el infinitivo con zu al final; Könnten wir …? (¿podríamos …?) con el infinitivo al final. Suena más amable que «Wir machen das im Juni!».',
          examples: [
            {
              target: 'Wäre es nicht besser, mit dem Zug zu fahren?',
              base: '¿No sería mejor ir en tren?',
            },
            {
              target: 'Könnten wir das Fest im Juni machen?',
              base: '¿Podríamos hacer la fiesta en junio?',
            },
          ],
        },
        takeaways: [
          'Puedes proponer algo con cortesía con Wäre es nicht besser, … zu …? y Könnten wir …?',
          'Puedes discutir un plan: dar razones, conceder y convencer.',
        ],
        exercises: [
          question(
            'de.ex.jarqrwp54uwemz',
            SITZUNG,
            '¿Por qué Julia propone hacer la fiesta en junio?',
            'Porque en julio mucha gente está de vacaciones.',
            [
              'Porque en julio llueve mucho.',
              'Porque en junio el restaurante es más barato.',
              'Porque en junio es su cumpleaños.',
            ],
            ['de-grund'],
            'Julia dice «Wäre es nicht besser, das Fest im Juni zu machen? Im Juli sind viele im Urlaub».',
          ),
          question(
            'de.ex.mfbsr31ey40bcr',
            SITZUNG,
            '¿Cómo deciden al final?',
            'Con una encuesta en el club.',
            [
              'Stefan decide solo: en el parque.',
              'Hacen la fiesta en el restaurante de Paul.',
              'No hacen fiesta este año.',
            ],
            ['de-uberzeugen', 'de-einerseits'],
            'Julia propone «Dann machen wir eine Umfrage im Verein» y Stefan responde «Einverstanden! Du hast mich überzeugt».',
          ),
          ex.translationChoice(
            'Wäre es nicht besser?',
            '¿No sería mejor?',
            ['¿No es mejor?', '¿No era mejor?', '¿No va a ser mejor?'],
            ['de-ich-wurde'],
            {
              id: 'de.ex.2nxv1bjm1cl0ws',
              explanation:
                'Wäre es nicht besser …? es el Konjunktiv II de sein: «¿no sería mejor …?».',
            },
          ),
          ex.listenChoice(
            'Wäre es nicht besser, im Juni zu feiern?',
            [
              'Wäre es nicht besser, im Juli zu feiern?',
              'Ist es nicht besser, im Juni zu feiern?',
              'Wäre es nicht schöner, im Juni zu feiern?',
            ],
            ['de-sinnvoll'],
            { id: 'de.ex.mh5jntvg5xpysc' },
          ),
          ex.fillBlank(
            '___ es nicht besser, mit dem Zug zu fahren?',
            '¿No sería mejor ir en tren?',
            'Wäre',
            ['Bin', 'Wird', 'Hätte'],
            ['de-ich-wurde'],
            { id: 'de.ex.98k5tly82mnjxj' },
          ),
          ex.fillBlank(
            '___ wir das Fest im Juni machen?',
            '¿Podríamos hacer la fiesta en junio?',
            'Könnten',
            ['Könnt', 'Könnte', 'Müssen'],
            ['de-ich-wurde'],
            {
              id: 'de.ex.82kld0faobji5g',
              explanation: '¿Podríamos …? = Könnten wir …? (Konjunktiv II, con diéresis).',
            },
          ),
          ex.matchPairs(
            [
              ['obwohl', 'aunque'],
              ['eigentlich', 'en realidad'],
              ['dafür', 'a favor'],
              ['der Grund', 'la razón'],
            ],
            ['de-obwohl', 'de-eigentlich', 'de-dafur', 'de-grund'],
            { id: 'de.ex.lxcl77g72zn63q' },
          ),
          ex.orderWords(
            'Die Umfrage hat mich überzeugt.',
            'La encuesta me convenció.',
            ['de-uberzeugen'],
            { id: 'de.ex.8sl1utd6x4buxo' },
          ),
          ex.translateWrite(
            '¿No sería mejor ir en bicicleta?',
            'Wäre es nicht besser, mit dem Fahrrad zu fahren?',
            ['de-ich-wurde'],
            { id: 'de.ex.z9cr1uhg8f9suj' },
          ),
          ex.shortAnswer(
            'Sollen wir das Fest im Park machen?',
            '¿Hacemos la fiesta en el parque? (Propón con cortesía: ¿no sería mejor hacerla en el restaurante?)',
            'Wäre es nicht besser, das Fest im Restaurant zu machen?',
            [
              'Wäre es nicht besser, im Restaurant zu feiern?',
              'Wäre es nicht besser, es im Restaurant zu machen?',
              'Wäre es nicht besser im Restaurant?',
            ],
            ['de-ich-wurde'],
            { id: 'de.ex.u4s53t5s1oklrs' },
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

/** Tareas de escritura de la unidad (docs/DE_B1.md §2). */
export const DE_B1_U11_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.meinung',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u11-l05',
    title: 'Tu opinión en un foro',
    instructions:
      'Un foro pregunta: «¿Trabajar sólo cuatro días por semana?» (o elige otro tema: autos fuera del centro, celulares en la escuela…). Escribe tu opinión: da una ventaja y una desventaja con einerseits … andererseits, concede algo con zwar … aber u obwohl y di si estás a favor o en contra.',
    prompts: ['Soll man nur vier Tage arbeiten?', 'Bist du dafür oder dagegen? Warum?'],
    requirements: [
      {
        id: 'einerseits',
        label: 'Comparas dos lados con einerseits … andererseits',
        kind: 'pattern',
        patterns: [['einerseits'], ['andererseits']],
      },
      {
        id: 'concession',
        label: 'Concedes algo con zwar … aber u obwohl',
        kind: 'pattern',
        patterns: [['zwar'], ['obwohl']],
      },
      {
        id: 'position',
        label: 'Dices tu posición (ich bin dafür / dagegen, meiner Ansicht nach…)',
        kind: 'pattern',
        patterns: [
          ['bin', 'dafür|dagegen|dafuer'],
          ['meiner', 'ansicht|meinung', 'nach'],
        ],
      },
      ...common(5),
    ],
    model:
      'Soll man nur vier Tage arbeiten? Einerseits hat man dann mehr Freizeit, und das ist ein großer Vorteil. Andererseits muss man an vier Tagen sehr lange arbeiten. Das ist zwar ein Nachteil, aber ich finde die Vier-Tage-Woche trotzdem sinnvoll. Meiner Ansicht nach ist die Familie wichtiger als die Arbeit. Deshalb bin ich dafür.',
    checklist: [
      'Doy al menos una ventaja y una desventaja (einerseits … andererseits, der Vorteil, der Nachteil).',
      'Concedo algo con zwar … aber u obwohl (con el verbo al final después de obwohl).',
      'Digo claramente si estoy a favor o en contra y por qué.',
    ],
  },
];
