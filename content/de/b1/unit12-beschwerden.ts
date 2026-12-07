import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U12 «Reclamos y soluciones» (docs/DE_B1.md §3): quejarse de un producto, una entrega o un
 * hotel, pedir que cambien un producto o que reembolsen el precio, disculparse y ofrecer una solución,
 * y escribir un correo formal. Gramática: la carta formal (Sehr geehrte Damen und Herren, / Sehr
 * geehrter Herr …, la primera palabra después de la coma en minúscula; Sie, Ihnen, Ihr; Mit
 * freundlichen Grüßen); sich beschweren über + acusativo y sich entschuldigen für; falls (en caso de
 * que) y sodass (de modo que) con el verbo al final; umtauschen es separable (ich tausche … um).
 * Diferencia con el español: el saludo formal termina en coma y no en dos puntos; falls lleva
 * indicativo (falls die Lieferung nicht kommt), donde el español usa subjuntivo («en caso de que no
 * llegue»); sich beschweren über, no «von».
 * Pronunciación: Beschwerde con sch y la e larga; enttäuscht con äu = oi; Quittung con kv.
 * Cultura: un hotel en Innsbruck, una tienda de ropa en Berna, una entrega tarde en Bremen; el
 * derecho a cambiar o devolver con el recibo (die Quittung).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

/** L1 · Una huésped se queja en la recepción de un hotel de Innsbruck. */
const HOTEL = dialogue(
  'de.stim.b1-u12-hotel',
  'En la recepción de un hotel de Innsbruck, la señora Becker habla con el señor Gruber.',
  [
    ['Frau Becker', 'Guten Morgen. Ich möchte mich beschweren.'],
    ['Herr Gruber', 'Guten Morgen. Was ist passiert?'],
    ['Frau Becker', 'In meinem Zimmer ist es sehr kalt, und das WLAN funktioniert nicht.'],
    ['Herr Gruber', 'Oh, das tut mir leid. Seit wann ist das so?'],
    ['Frau Becker', 'Seit gestern Abend. Ich bin sehr unzufrieden. Das Hotel ist ja nicht billig!'],
    ['Herr Gruber', 'Sie können sofort ein anderes Zimmer haben. Es ist größer und warm.'],
    ['Frau Becker', 'Danke, das ist eine gute Lösung.'],
  ],
  DE_B1_RATE,
);

/** L2 · La reseña de un cliente de Bremen en una tienda de muebles en línea. */
const LIEFERUNG = reading(
  'de.stim.b1-u12-lieferung',
  'post',
  'Tobias, de Bremen, escribe una reseña en la página de una tienda de muebles.',
  [
    'Ich habe im März einen Tisch für meinen Geburtstag bestellt.',
    'Die Lieferung kam zwei Wochen zu spät, sodass meine Party ohne Tisch war.',
    'Außerdem war der Tisch beschädigt: Ein Bein war kaputt.',
    'Ich habe die Firma sofort angerufen.',
    'Jetzt liefern sie einen neuen Tisch, aber ich muss einen Monat warten.',
    'Ich bin sehr enttäuscht und bestelle hier nicht mehr.',
  ],
  { title: 'Sehr enttäuscht', from: 'Tobias' },
);

/** L3 · En una tienda de ropa de Berna: cambiar o reembolsar. */
const UMTAUSCH = dialogue(
  'de.stim.b1-u12-umtausch',
  'Laura vuelve a una tienda de ropa de Berna con una chaqueta.',
  [
    ['Laura', 'Guten Tag. Ich habe diese Jacke letzte Woche gekauft, aber sie ist zu klein.'],
    ['Herr Meier', 'Möchten Sie die Jacke umtauschen?'],
    ['Laura', 'Eigentlich nicht. Können Sie mir den Preis erstatten?'],
    ['Herr Meier', 'Ja, natürlich. Haben Sie die Quittung?'],
    ['Laura', 'Oh nein, die habe ich zu Hause vergessen.'],
    [
      'Herr Meier',
      'Ohne Quittung kann ich den Preis leider nicht erstatten. Aber Sie können die Jacke umtauschen.',
    ],
    ['Laura', 'Gut, dann nehme ich die Jacke in Größe vierzig.'],
  ],
  DE_B1_RATE,
);

/** L4 · La respuesta formal de una tienda a un cliente. */
const ANTWORT = reading(
  'de.stim.b1-u12-antwort',
  'email',
  'Petra, del servicio al cliente de una tienda de maletas, le responde al señor Müller.',
  [
    'Sehr geehrter Herr Müller,',
    'vielen Dank für Ihre E-Mail.',
    'Wir entschuldigen uns für den beschädigten Koffer.',
    'Wir schicken Ihnen in drei Tagen einen neuen Koffer als Ersatz.',
    'Bitte schicken Sie uns den alten Koffer bis zum 30. Mai.',
    'Nach dieser Frist geht das leider nicht mehr.',
    'Mit freundlichen Grüßen',
    'Petra Schulz',
  ],
  { title: 'Ihre Beschwerde', from: 'Petra', to: 'Max' },
);

/** L5 · El correo formal de reclamo de Sara a un hotel de Zúrich. */
const BESCHWERDE = reading(
  'de.stim.b1-u12-beschwerde',
  'email',
  'Sara le escribe al hotel de Zúrich donde pasó dos noches.',
  [
    'Sehr geehrte Damen und Herren,',
    'ich habe vom 3. bis 5. Mai ein Doppelzimmer in Ihrem Hotel in Zürich reserviert.',
    'Leider war das Zimmer sehr klein und kalt, und das WLAN hat nicht funktioniert.',
    'Ich habe mich sofort beschwert, aber das Hotel hatte kein anderes Zimmer.',
    'Ich bin sehr enttäuscht, weil das Hotel nicht billig war.',
    'Ich möchte Sie deshalb bitten, mir fünfzig Euro zu erstatten.',
    'Falls ich bis Freitag keine Antwort habe, schreibe ich Ihnen noch einmal.',
    'Mit freundlichen Grüßen',
    'Sara',
  ],
  { title: 'Beschwerde: Zimmer und WLAN', from: 'Sara' },
);

export const DE_B1_U12: DeUnitDef = {
  names: [
    'Becker',
    'Gruber',
    'Tobias',
    'Laura',
    'Meier',
    'Petra',
    'Schulz',
    'Innsbruck',
    'Bern',
    'Bremen',
  ],
  support: ['leid', 'angerufen', 'tausche'],
  unit: {
    position: 12,
    title: 'Reclamos y soluciones',
    titleEn: 'Beschwerden und Lösungen',
    description:
      'Quejarte de un producto, una entrega o un hotel, pedir que cambien algo o que te reembolsen el precio, disculparte y ofrecer una solución, y escribir un correo formal: Sehr geehrte Damen und Herren, falls, sodass, Mit freundlichen Grüßen.',
    emoji: '📮',
    objective:
      'Puedes quejarte con cortesía, pedir un cambio o un reembolso, responder a un reclamo con una disculpa y una solución, y escribir un correo formal de reclamo.',
    grammar: {
      title: 'Carta formal · sich beschweren über · falls · sodass',
      explanation:
        'Un correo formal empieza con Sehr geehrte Damen und Herren, (si no sabes el nombre) o con Sehr geehrte Frau … / Sehr geehrter Herr …; después de la coma, la primera palabra va en minúscula (ich habe …). Usa siempre Sie, Ihnen, Ihr con mayúscula y termina con Mit freundlichen Grüßen y tu nombre. Sich beschweren (quejarse) va con über + acusativo: ich beschwere mich über das Zimmer; sich entschuldigen (disculparse), con für: wir entschuldigen uns für die Verspätung. Falls (en caso de que, si) y sodass (de modo que) llevan el verbo al final: falls Sie keine Quittung haben, …; …, sodass ich den Termin verpasst habe. Después de falls, el alemán usa el indicativo, donde el español usa el subjuntivo.',
      examples: [
        {
          target: 'Sehr geehrte Damen und Herren, ich möchte mich über die Lieferung beschweren.',
          base: 'Estimados señores: quiero quejarme de la entrega.',
        },
        {
          target: 'Falls Sie keine Quittung haben, können wir den Preis nicht erstatten.',
          base: 'En caso de que no tenga el recibo, no podemos reembolsarle el precio.',
        },
        {
          target: 'Der Zug kam zu spät, sodass ich den Termin verpasst habe.',
          base: 'El tren llegó tarde, de modo que perdí la cita.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U12), apoyo en español neutro con tú (usted en las traducciones formales). Sin revisión nativa. Dudas concretas: (1) «Sehr geehrte Damen und Herren» traducido «Estimados señores» (en español se usan dos puntos; en alemán, coma y minúscula después): ¿conviene una alternativa inclusiva en la traducción? (2) «Mit freundlichen Grüßen» como «Saludos cordiales» (con «Atentamente» aceptado); (3) «umtauschen» traducido «cambiar» (un producto en la tienda): ¿ambiguo con «cambiar dinero»? (4) «erstatten» con «den Preis erstatten»; en la vida real se dice más «das Geld zurückgeben / erstatten» (Geld no está enseñado); (5) «Die Frist» y «Nach dieser Frist geht das leider nicht mehr»; (6) «sodass meine Party ohne Tisch war» (algo humorístico): ¿natural? (7) «Ich möchte Sie deshalb bitten, mir fünfzig Euro zu erstatten»; (8) la firma «Petra Schulz» y «Sehr geehrter Herr Müller» en la respuesta de la tienda; (9) «Das Hotel ist ja nicht billig!» con la partícula ja, no enseñada como tal; (10) «in Größe vierzig» para la talla.',
    },
    words: [
      w(
        'de-sehr-geehrte-damen-und-herren',
        'Sehr geehrte Damen und Herren',
        'Estimados señores',
        'Sehr geehrte Damen und Herren, ich schreibe Ihnen wegen der Lieferung.',
        'Estimados señores: les escribo por la entrega.',
        ['b1', 'letters'],
        { acceptedTranslations: ['A quien corresponda', 'Estimadas señoras y señores'] },
      ),
      w(
        'de-mit-freundlichen-grussen',
        'Mit freundlichen Grüßen',
        'Saludos cordiales',
        'Mit freundlichen Grüßen, Anna Schmidt',
        'Saludos cordiales, Anna Schmidt',
        ['b1', 'letters'],
        { acceptedTranslations: ['Atentamente'], acceptedTexts: ['Mit freundlichen Grüssen'] },
      ),
      w(
        'de-sich-beschweren',
        'sich beschweren',
        'quejarse',
        'Ich möchte mich über das Zimmer beschweren.',
        'Quiero quejarme de la habitación.',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['reclamar'] },
      ),
      w(
        'de-beschwerde',
        'die Beschwerde',
        'el reclamo',
        'Ich habe eine Beschwerde: Das Zimmer ist kalt.',
        'Tengo un reclamo: la habitación está fría.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['la queja'] },
      ),
      w(
        'de-umtauschen',
        'umtauschen',
        'cambiar',
        'Ich möchte die Jacke umtauschen.',
        'Quiero cambiar la chaqueta.',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['cambiar un producto'] },
      ),
      w(
        'de-erstatten',
        'erstatten',
        'reembolsar',
        'Können Sie mir den Preis erstatten?',
        '¿Me puede reembolsar el precio?',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['devolver el dinero'] },
      ),
      w(
        'de-lieferung',
        'die Lieferung',
        'la entrega',
        'Die Lieferung kam zwei Wochen zu spät.',
        'La entrega llegó dos semanas tarde.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['el envío'], emoji: '📦' },
      ),
      w(
        'de-liefern',
        'liefern',
        'entregar',
        'Wir liefern den Tisch am Freitag.',
        'Entregamos la mesa el viernes.',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['repartir'] },
      ),
      w(
        'de-beschadigt',
        'beschädigt',
        'dañado',
        'Der Koffer ist beschädigt.',
        'La maleta está dañada.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['dañada'], acceptedTexts: ['beschaedigt'] },
      ),
      w(
        'de-falls',
        'falls',
        'en caso de que',
        'Falls die Lieferung nicht kommt, rufen Sie uns bitte an.',
        'En caso de que la entrega no llegue, llámenos, por favor.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['por si'] },
      ),
      w(
        'de-sodass',
        'sodass',
        'de modo que',
        'Der Zug kam zu spät, sodass ich den Termin verpasst habe.',
        'El tren llegó tarde, de modo que perdí la cita.',
        ['b1', 'connectors'],
        { acceptedTranslations: ['de manera que', 'así que'] },
      ),
      w(
        'de-enttauscht',
        'enttäuscht',
        'decepcionado',
        'Ich bin sehr enttäuscht.',
        'Estoy muy decepcionado.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['decepcionada'], acceptedTexts: ['enttaeuscht'], emoji: '😞' },
      ),
      w(
        'de-sich-entschuldigen',
        'sich entschuldigen',
        'disculparse',
        'Wir entschuldigen uns für die Verspätung.',
        'Le pedimos disculpas por el retraso.',
        ['b1', 'complaints', 'verbs'],
        { acceptedTranslations: ['pedir perdón', 'pedir disculpas'] },
      ),
      w(
        'de-ersatz',
        'der Ersatz',
        'el reemplazo',
        'Wir schicken Ihnen einen neuen Koffer als Ersatz.',
        'Le enviamos una maleta nueva como reemplazo.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['el repuesto'] },
      ),
      w(
        'de-frist',
        'die Frist',
        'el plazo',
        'Sie haben zwei Wochen Zeit: Das ist die Frist.',
        'Tiene dos semanas: ese es el plazo.',
        ['b1', 'complaints'],
        { emoji: '⏳' },
      ),
      w(
        'de-quittung',
        'die Quittung',
        'el recibo',
        'Haben Sie die Quittung?',
        '¿Tiene el recibo?',
        ['b1', 'complaints'],
        { acceptedTranslations: ['el comprobante', 'el ticket'], emoji: '🧾' },
      ),
      w(
        'de-unzufrieden',
        'unzufrieden',
        'insatisfecho',
        'Ich bin mit dem Hotel sehr unzufrieden.',
        'Estoy muy insatisfecho con el hotel.',
        ['b1', 'complaints'],
        { acceptedTranslations: ['insatisfecha', 'descontento'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich möchte mich beschweren',
        objective: 'Quejarte con cortesía y decir cómo te sientes.',
        intro: {
          explanation:
            'Sich beschweren (quejarse, reclamar) es reflexivo y va con über + acusativo: ich beschwere mich über das Zimmer. Con cortesía: ich möchte mich über … beschweren. Die Beschwerde es el reclamo. Para decir cómo te sientes: ich bin unzufrieden (insatisfecho) mit + dativo, ich bin enttäuscht (decepcionado).',
          examples: [
            {
              target: 'Ich möchte mich über das Zimmer beschweren.',
              base: 'Quiero quejarme de la habitación.',
            },
            {
              target: 'Ich bin mit dem Hotel sehr unzufrieden.',
              base: 'Estoy muy insatisfecho con el hotel.',
            },
          ],
        },
        takeaways: [
          'Puedes quejarte con cortesía con ich möchte mich über … beschweren.',
          'Puedes decir que estás insatisfecho o decepcionado.',
        ],
        exercises: [
          ex.translationChoice(
            'die Beschwerde',
            'el reclamo',
            ['la ventaja', 'la encuesta', 'el titular'],
            ['de-beschwerde'],
            { id: 'de.ex.mhrp0k4hfppzer' },
          ),
          ex.matchPairs(
            [
              ['sich beschweren', 'quejarse'],
              ['die Beschwerde', 'el reclamo'],
              ['unzufrieden', 'insatisfecho'],
              ['enttäuscht', 'decepcionado'],
            ],
            ['de-sich-beschweren', 'de-beschwerde', 'de-unzufrieden', 'de-enttauscht'],
            { id: 'de.ex.fh34jqxgy215il' },
          ),
          ex.listenChoice(
            'Ich möchte mich über das Essen beschweren.',
            [
              'Ich möchte mich über das Zimmer beschweren.',
              'Ich möchte das Essen bestellen.',
              'Ich möchte mich über das Wetter beschweren.',
            ],
            ['de-sich-beschweren'],
            { id: 'de.ex.6n86tvko3cdvzy' },
          ),
          ex.fillBlank(
            'Ich möchte ___ über das Zimmer beschweren.',
            'Quiero quejarme de la habitación.',
            'mich',
            ['mir', 'dich', 'sich'],
            ['de-sich-beschweren'],
            {
              id: 'de.ex.090v0j4bwidfxz',
              explanation:
                'Sich beschweren es reflexivo: ich beschwere mich, ich möchte mich … beschweren.',
            },
          ),
          ex.fillBlank(
            'Wir beschweren uns ___ das Essen.',
            'Nos quejamos de la comida.',
            'über',
            ['für', 'mit', 'von'],
            ['de-sich-beschweren'],
            {
              id: 'de.ex.e2pzc8bwudz7xn',
              explanation: 'Sich beschweren über + acusativo (en español, «quejarse de»).',
            },
          ),
          ex.fillBlank(
            'Das Hotel war teuer, aber das Zimmer war kalt. Ich bin sehr ___.',
            'El hotel era caro, pero la habitación estaba fría. Estoy muy decepcionado.',
            'enttäuscht',
            ['zufrieden', 'glücklich', 'überrascht'],
            ['de-enttauscht'],
            { id: 'de.ex.485kculrkp6x71', skill: 'vocabulary' },
          ),
          question(
            'de.ex.yuv9cnhl392uz4',
            HOTEL,
            '¿De qué se queja la señora Becker?',
            'Su habitación está muy fría y el wifi no funciona.',
            [
              'La habitación es demasiado pequeña.',
              'El desayuno estaba frío.',
              'El hotel es demasiado ruidoso.',
            ],
            ['de-sich-beschweren', 'de-unzufrieden'],
            'Dice «In meinem Zimmer ist es sehr kalt, und das WLAN funktioniert nicht» y «Ich bin sehr unzufrieden».',
          ),
          question(
            'de.ex.4my1b0mt0kzk9p',
            HOTEL,
            '¿Qué solución le ofrece el señor Gruber?',
            'Otra habitación, más grande y cálida, enseguida.',
            [
              'Una noche gratis.',
              'Arreglar el wifi mañana.',
              'Ninguna: le dice que vuelva mañana.',
            ],
            ['de-beschwerde'],
            'Gruber dice «Sie können sofort ein anderes Zimmer haben. Es ist größer und warm».',
          ),
          ex.translateWrite(
            'Estoy muy insatisfecho con el hotel.',
            'Ich bin mit dem Hotel sehr unzufrieden.',
            ['de-unzufrieden'],
            {
              id: 'de.ex.3agcchgyz3opxc',
              acceptedAnswers: ['Ich bin sehr unzufrieden mit dem Hotel.'],
            },
          ),
          ex.shortAnswer(
            'Guten Tag! Was kann ich für Sie tun?',
            '¡Buenos días! ¿Qué puedo hacer por usted? (Responde con cortesía que quieres quejarte de la habitación.)',
            'Ich möchte mich über das Zimmer beschweren.',
            [
              'Ich möchte mich über mein Zimmer beschweren.',
              'Ich will mich über das Zimmer beschweren.',
              'Guten Tag! Ich möchte mich über das Zimmer beschweren.',
            ],
            ['de-sich-beschweren'],
            { id: 'de.ex.l8nxnx93dql2n7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Die Lieferung',
        objective: 'Contar un problema con una entrega y sus consecuencias con sodass.',
        intro: {
          explanation:
            'Liefern es entregar (un producto a domicilio); die Lieferung, la entrega o el envío. Beschädigt es dañado: der Tisch ist beschädigt. Sodass (de modo que, así que) introduce una consecuencia y lleva el verbo al final: der Zug kam zu spät, sodass ich den Termin verpasst habe.',
          examples: [
            {
              target: 'Die Lieferung kam zwei Wochen zu spät.',
              base: 'La entrega llegó dos semanas tarde.',
            },
            {
              target: 'Der Zug kam zu spät, sodass ich den Termin verpasst habe.',
              base: 'El tren llegó tarde, de modo que perdí la cita.',
            },
          ],
        },
        takeaways: [
          'Puedes contar un problema con una entrega: die Lieferung, liefern, beschädigt.',
          'Puedes decir la consecuencia de algo con sodass y el verbo al final.',
        ],
        exercises: [
          ex.translationChoice(
            'liefern',
            'entregar',
            ['reembolsar', 'quejarse', 'informar'],
            ['de-liefern'],
            { id: 'de.ex.7ualemhimyyvt8' },
          ),
          ex.translationChoice(
            'beschädigt',
            'dañado',
            ['decepcionado', 'insatisfecho', 'convencido'],
            ['de-beschadigt'],
            { id: 'de.ex.5fuc14obb0y8nh' },
          ),
          ex.matchPairs(
            [
              ['die Lieferung', 'la entrega'],
              ['liefern', 'entregar'],
              ['beschädigt', 'dañado'],
              ['sodass', 'de modo que'],
            ],
            ['de-lieferung', 'de-liefern', 'de-beschadigt', 'de-sodass'],
            { id: 'de.ex.u8uioj8w3prn4y' },
          ),
          ex.listenChoice(
            'Die Lieferung kam zwei Wochen zu spät.',
            [
              'Die Lieferung kam zwei Tage zu spät.',
              'Die Lieferung kommt in zwei Wochen.',
              'Der Tisch kam zwei Wochen zu spät.',
            ],
            ['de-lieferung'],
            { id: 'de.ex.d7wps4lhokbq5t' },
          ),
          ex.fillBlank(
            'Der Tisch war ___: Ein Bein war kaputt.',
            'La mesa estaba dañada: una pata estaba rota.',
            'beschädigt',
            ['enttäuscht', 'unzufrieden', 'billig'],
            ['de-beschadigt'],
            { id: 'de.ex.5uvk89j51veb8v', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Der Zug kam zu spät, sodass ich den Termin verpasst ___.',
            'El tren llegó tarde, de modo que perdí la cita.',
            'habe',
            ['hat', 'haben', 'bin'],
            ['de-sodass'],
            {
              id: 'de.ex.zqtn5usl0wkfxd',
              explanation:
                'Sodass manda el verbo al final: …, sodass ich den Termin verpasst habe.',
            },
          ),
          question(
            'de.ex.up16xn9v5mrm5d',
            LIEFERUNG,
            '¿Qué problemas tuvo Tobias con su pedido?',
            'La mesa llegó dos semanas tarde y con una pata rota.',
            [
              'La mesa nunca llegó.',
              'Le enviaron una mesa equivocada.',
              'La mesa era más cara de lo que decía la tienda.',
            ],
            ['de-lieferung', 'de-beschadigt'],
            'Tobias escribe «Die Lieferung kam zwei Wochen zu spät» y «der Tisch war beschädigt: Ein Bein war kaputt».',
          ),
          question(
            'de.ex.pct4r0j4zlo2gv',
            LIEFERUNG,
            '¿Qué hace ahora la tienda?',
            'Le va a entregar una mesa nueva, pero tiene que esperar un mes.',
            ['Le reembolsa el precio.', 'Le entrega una mesa nueva mañana.', 'No hace nada.'],
            ['de-liefern'],
            'Tobias escribe «Jetzt liefern sie einen neuen Tisch, aber ich muss einen Monat warten».',
          ),
          ex.translateWrite(
            'La entrega llegó tarde.',
            'Die Lieferung kam zu spät.',
            ['de-lieferung'],
            {
              id: 'de.ex.gn5wnb8g2nz96m',
              acceptedAnswers: ['Die Lieferung ist zu spät gekommen.', 'Die Lieferung kam spät.'],
            },
          ),
          ex.shortAnswer(
            'Wann liefern Sie den Tisch?',
            '¿Cuándo entregan la mesa? (Responde como la tienda: la entregamos el viernes.)',
            'Wir liefern den Tisch am Freitag.',
            ['Wir liefern ihn am Freitag.', 'Am Freitag.', 'Wir liefern den Tisch am Freitag!'],
            ['de-liefern'],
            { id: 'de.ex.zg4z5w4a7nsoip' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Umtauschen oder erstatten?',
        objective: 'Pedir que cambien un producto o que te reembolsen el precio.',
        intro: {
          explanation:
            'Umtauschen (cambiar un producto por otro) es separable: ich tausche die Jacke um. Erstatten es reembolsar: können Sie mir den Preis erstatten? Para eso casi siempre hace falta die Quittung (el recibo). Der Ersatz es el reemplazo: als Ersatz (como reemplazo).',
          examples: [
            { target: 'Ich möchte die Jacke umtauschen.', base: 'Quiero cambiar la chaqueta.' },
            {
              target: 'Können Sie mir den Preis erstatten?',
              base: '¿Me puede reembolsar el precio?',
            },
          ],
        },
        takeaways: [
          'Puedes pedir un cambio con umtauschen o un reembolso con erstatten.',
          'Puedes hablar del recibo (die Quittung) y de un reemplazo (der Ersatz).',
        ],
        exercises: [
          ex.translationChoice(
            'umtauschen',
            'cambiar',
            ['reembolsar', 'entregar', 'afirmar'],
            ['de-umtauschen'],
            {
              id: 'de.ex.zmkb77hd5hrg10',
              explanation: 'Umtauschen es cambiar un producto por otro en la tienda.',
            },
          ),
          ex.matchPairs(
            [
              ['umtauschen', 'cambiar'],
              ['erstatten', 'reembolsar'],
              ['die Quittung', 'el recibo'],
              ['der Ersatz', 'el reemplazo'],
            ],
            ['de-umtauschen', 'de-erstatten', 'de-quittung', 'de-ersatz'],
            { id: 'de.ex.eqb5pm8zviik7l' },
          ),
          ex.listenChoice(
            'Haben Sie die Quittung?',
            ['Haben Sie die Rechnung?', 'Haben Sie die Jacke?', 'Hast du die Quittung?'],
            ['de-quittung'],
            { id: 'de.ex.6f9fv9r0eybhb0' },
          ),
          ex.fillBlank(
            'Die Jacke ist zu klein. Ich ___ sie um.',
            'La chaqueta es demasiado pequeña. La cambio.',
            'tausche',
            ['tauschen', 'tauschst', 'tauscht'],
            ['de-umtauschen'],
            {
              id: 'de.ex.xs7xt2h07judb9',
              explanation: 'Umtauschen es separable: ich tausche … um (el um va al final).',
            },
          ),
          ex.fillBlank(
            'Ohne ___ kann ich den Preis leider nicht erstatten.',
            'Sin el recibo, lamentablemente no puedo reembolsar el precio.',
            'Quittung',
            ['Lieferung', 'Beschwerde', 'Jacke'],
            ['de-quittung', 'de-erstatten'],
            { id: 'de.ex.e4vvmcix5mkcaj', skill: 'vocabulary' },
          ),
          question(
            'de.ex.ne71vy4g4jneo0',
            UMTAUSCH,
            '¿Qué quería Laura al principio?',
            'Que le reembolsaran el precio de la chaqueta.',
            [
              'Cambiar la chaqueta por una más chica.',
              'Comprar otra chaqueta.',
              'Quejarse del vendedor.',
            ],
            ['de-erstatten', 'de-umtauschen'],
            'Laura dice «Eigentlich nicht. Können Sie mir den Preis erstatten?» cuando el vendedor le ofrece cambiarla.',
          ),
          question(
            'de.ex.rq9y7p5olp1ve0',
            UMTAUSCH,
            '¿Por qué al final cambia la chaqueta?',
            'Porque olvidó el recibo en casa.',
            [
              'Porque la chaqueta nueva es más barata.',
              'Porque la tienda no tiene dinero.',
              'Porque prefiere otro color.',
            ],
            ['de-quittung'],
            'Laura dejó el recibo en casa («die habe ich zu Hause vergessen») y sin recibo el vendedor no puede reembolsar el precio, sólo cambiarla.',
          ),
          ex.orderWords(
            'Wir schicken Ihnen einen neuen Koffer als Ersatz.',
            'Le enviamos una maleta nueva como reemplazo.',
            ['de-ersatz'],
            { id: 'de.ex.y5srdttkki2g0z' },
          ),
          ex.translateWrite(
            '¿Me puede reembolsar el precio?',
            'Können Sie mir den Preis erstatten?',
            ['de-erstatten'],
            {
              id: 'de.ex.1phl5c87rfi0xs',
              acceptedAnswers: [
                'Können Sie mir bitte den Preis erstatten?',
                'Könnten Sie mir den Preis erstatten?',
              ],
            },
          ),
          ex.shortAnswer(
            'Möchten Sie die Jacke umtauschen?',
            '¿Quiere cambiar la chaqueta? (Responde que sí, que quieres cambiarla.)',
            'Ja, ich möchte die Jacke umtauschen.',
            ['Ja, ich möchte sie umtauschen.', 'Ja, bitte.', 'Ja, gern.'],
            ['de-umtauschen'],
            { id: 'de.ex.96ehl8rquykxbo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Sehr geehrte Damen und Herren',
        objective: 'Escribir un correo formal: saludo, disculpa, plazo y despedida.',
        intro: {
          explanation:
            'Un correo formal empieza con Sehr geehrte Damen und Herren, (si no sabes el nombre) o con Sehr geehrte Frau … / Sehr geehrter Herr … Después de la coma, la primera palabra va en minúscula. Termina con Mit freundlichen Grüßen y tu nombre. Siempre Sie, Ihnen, Ihr con mayúscula. Sich entschuldigen (disculparse) va con für: wir entschuldigen uns für die Verspätung. Die Frist es el plazo.',
          examples: [
            {
              target: 'Sehr geehrte Damen und Herren, ich schreibe Ihnen wegen der Lieferung.',
              base: 'Estimados señores: les escribo por la entrega.',
            },
            {
              target: 'Wir entschuldigen uns für die Verspätung.',
              base: 'Le pedimos disculpas por el retraso.',
            },
          ],
        },
        takeaways: [
          'Puedes empezar y terminar un correo formal (Sehr geehrte …, Mit freundlichen Grüßen).',
          'Puedes disculparte con sich entschuldigen für y hablar de un plazo (die Frist).',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['Sehr geehrte Damen und Herren', 'Estimados señores'],
              ['Mit freundlichen Grüßen', 'Saludos cordiales'],
              ['sich entschuldigen', 'disculparse'],
              ['die Frist', 'el plazo'],
            ],
            [
              'de-sehr-geehrte-damen-und-herren',
              'de-mit-freundlichen-grussen',
              'de-sich-entschuldigen',
              'de-frist',
            ],
            { id: 'de.ex.q2ji40psxres25' },
          ),
          ex.translationChoice(
            'die Frist',
            'el plazo',
            ['el recibo', 'el reemplazo', 'la entrega'],
            ['de-frist'],
            { id: 'de.ex.z5jkrt0nugaouv' },
          ),
          ex.listenChoice(
            'Wir entschuldigen uns für die Verspätung.',
            [
              'Wir beschweren uns über die Verspätung.',
              'Wir entschuldigen uns für die Lieferung.',
              'Ich entschuldige mich für die Verspätung.',
            ],
            ['de-sich-entschuldigen'],
            { id: 'de.ex.1pdzy1b4awja0k' },
          ),
          ex.fillBlank(
            'Wir entschuldigen ___ für die Verspätung.',
            'Le pedimos disculpas por el retraso.',
            'uns',
            ['wir', 'euch', 'sich'],
            ['de-sich-entschuldigen'],
            {
              id: 'de.ex.zj0yi3p2y8x088',
              explanation:
                'Sich entschuldigen es reflexivo: wir entschuldigen uns, ich entschuldige mich.',
            },
          ),
          ex.fillBlank(
            'Sehr ___ Damen und Herren,',
            'Estimados señores:',
            'geehrte',
            ['geehrter', 'geehrten', 'geehrtes'],
            ['de-sehr-geehrte-damen-und-herren'],
            {
              id: 'de.ex.cmhnxbec3o8iy4',
              explanation:
                'Con Damen und Herren: Sehr geehrte. A un hombre: Sehr geehrter Herr Müller; a una mujer: Sehr geehrte Frau Müller.',
            },
          ),
          ex.fillBlank(
            'Mit freundlichen ___',
            'Saludos cordiales',
            'Grüßen',
            ['Grüße', 'Damen', 'Herren'],
            ['de-mit-freundlichen-grussen'],
            { id: 'de.ex.6bfa9zb0d5hmbi', skill: 'vocabulary' },
          ),
          question(
            'de.ex.8rtlzwc6x751gx',
            ANTWORT,
            '¿Qué le ofrece la tienda al señor Müller?',
            'Una maleta nueva como reemplazo, en tres días.',
            [
              'Reembolsarle el precio de la maleta.',
              'Arreglar la maleta vieja.',
              'Un descuento en la próxima compra.',
            ],
            ['de-ersatz', 'de-sich-entschuldigen'],
            'Petra escribe «Wir entschuldigen uns für den beschädigten Koffer» y «Wir schicken Ihnen in drei Tagen einen neuen Koffer als Ersatz».',
          ),
          question(
            'de.ex.wb7rpuycm6ca71',
            ANTWORT,
            '¿Qué tiene que hacer el señor Müller antes del 30 de mayo?',
            'Enviar la maleta vieja a la tienda.',
            ['Mandar el recibo por correo.', 'Llamar a la tienda.', 'Ir a buscar la maleta nueva.'],
            ['de-frist'],
            'La tienda le pide «Bitte schicken Sie uns den alten Koffer bis zum 30. Mai» y dice que después de ese plazo ya no se puede.',
          ),
          ex.translateWrite(
            'Le pedimos disculpas por el retraso.',
            'Wir entschuldigen uns für die Verspätung.',
            ['de-sich-entschuldigen'],
            {
              id: 'de.ex.feyzsosmbqf3gc',
              acceptedAnswers: [
                'Wir möchten uns für die Verspätung entschuldigen.',
                'Entschuldigen Sie bitte die Verspätung.',
              ],
            },
          ),
          ex.translateWrite(
            'Estimados señores: les escribo por la entrega.',
            'Sehr geehrte Damen und Herren, ich schreibe Ihnen wegen der Lieferung.',
            ['de-sehr-geehrte-damen-und-herren'],
            {
              id: 'de.ex.98s306sxne4k8r',
              acceptedAnswers: [
                'Sehr geehrte Damen und Herren, ich schreibe wegen der Lieferung.',
                'Sehr geehrte Damen und Herren, ich schreibe Ihnen wegen der Lieferung',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Falls Sie …',
        objective: 'Poner condiciones con falls, pedir con cortesía y repasar la unidad.',
        intro: {
          explanation:
            'Falls (en caso de que, si) funciona como wenn, pero para algo que puede pasar o no; lleva el verbo al final y, a diferencia del español, el indicativo: falls die Lieferung nicht kommt, … («en caso de que no llegue»). En un reclamo, pide con cortesía: Ich möchte Sie bitten, … zu … (quisiera pedirle que …) o Könnten Sie …?',
          examples: [
            {
              target: 'Falls die Lieferung nicht kommt, rufen Sie uns bitte an.',
              base: 'En caso de que la entrega no llegue, llámenos, por favor.',
            },
            {
              target: 'Ich möchte Sie bitten, mir den Preis zu erstatten.',
              base: 'Quisiera pedirle que me reembolse el precio.',
            },
          ],
        },
        takeaways: [
          'Puedes poner una condición con falls y el verbo al final.',
          'Puedes escribir un reclamo formal completo y pedir una solución con cortesía.',
        ],
        exercises: [
          question(
            'de.ex.exeithjrubjzs3',
            BESCHWERDE,
            '¿Por qué le escribe Sara al hotel?',
            'La habitación era pequeña y fría, y el wifi no funcionaba.',
            [
              'Perdió una maleta en el hotel.',
              'El hotel le cobró una noche de más.',
              'No le gustó el desayuno.',
            ],
            ['de-beschwerde', 'de-enttauscht'],
            'Sara escribe «Leider war das Zimmer sehr klein und kalt, und das WLAN hat nicht funktioniert».',
          ),
          question(
            'de.ex.dcoz6lqub6wrkk',
            BESCHWERDE,
            '¿Qué le pide Sara al hotel?',
            'Que le reembolsen cincuenta euros.',
            [
              'Una noche gratis en mayo.',
              'Una habitación más grande la próxima vez.',
              'Que le pidan disculpas por teléfono.',
            ],
            ['de-erstatten'],
            'Escribe «Ich möchte Sie deshalb bitten, mir fünfzig Euro zu erstatten».',
          ),
          question(
            'de.ex.vmgqci9t0rmnqs',
            BESCHWERDE,
            '¿Qué va a hacer Sara si no tiene respuesta antes del viernes?',
            'Va a escribir otra vez.',
            ['Va a ir al hotel.', 'Va a escribir al diario.', 'No va a hacer nada.'],
            ['de-falls'],
            'Escribe «Falls ich bis Freitag keine Antwort habe, schreibe ich Ihnen noch einmal».',
          ),
          ex.translationChoice(
            'falls',
            'en caso de que',
            ['de modo que', 'aunque', 'es cierto que'],
            ['de-falls'],
            { id: 'de.ex.5hz9fjv32yukc5' },
          ),
          ex.listenChoice(
            'Falls Sie keine Quittung haben, können wir den Preis nicht erstatten.',
            [
              'Weil Sie keine Quittung haben, können wir den Preis nicht erstatten.',
              'Falls Sie eine Quittung haben, können wir den Preis erstatten.',
              'Falls Sie keine Quittung haben, können wir die Jacke nicht umtauschen.',
            ],
            ['de-falls', 'de-quittung'],
            { id: 'de.ex.e0y1x2jjkbbojd' },
          ),
          ex.fillBlank(
            'Falls die Lieferung nicht ___, rufen Sie uns bitte an.',
            'En caso de que la entrega no llegue, llámenos, por favor.',
            'kommt',
            ['kommen', 'komme', 'kommst'],
            ['de-falls'],
            {
              id: 'de.ex.d6cgno5d4s55qn',
              explanation:
                'Falls manda el verbo al final y va con indicativo (kommt), aunque en español digamos «llegue».',
            },
          ),
          ex.fillBlank(
            'Die Lieferung kam zu spät, ___ ich zwei Tage warten musste.',
            'La entrega llegó tarde, de modo que tuve que esperar dos días.',
            'sodass',
            ['falls', 'obwohl', 'dass'],
            ['de-sodass'],
            { id: 'de.ex.8alcjcaa3e8neb', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'Ich möchte mich über die Lieferung beschweren.',
            'Quiero quejarme de la entrega.',
            ['de-sich-beschweren', 'de-lieferung'],
            { id: 'de.ex.qlhf0nbqp36v4o' },
          ),
          ex.translateWrite(
            'Si no tiene el recibo, no podemos cambiar la chaqueta.',
            'Falls Sie keine Quittung haben, können wir die Jacke nicht umtauschen.',
            ['de-falls', 'de-umtauschen'],
            {
              id: 'de.ex.5lar02irydbrc0',
              acceptedAnswers: [
                'Falls Sie die Quittung nicht haben, können wir die Jacke nicht umtauschen.',
                'Wenn Sie keine Quittung haben, können wir die Jacke nicht umtauschen.',
              ],
            },
          ),
          ex.shortAnswer(
            'Was möchten Sie?',
            '¿Qué desea? (Pide con cortesía que te reembolsen el precio.)',
            'Ich möchte Sie bitten, mir den Preis zu erstatten.',
            [
              'Können Sie mir bitte den Preis erstatten?',
              'Könnten Sie mir den Preis erstatten?',
              'Könnten Sie mir bitte den Preis erstatten?',
            ],
            ['de-erstatten'],
            { id: 'de.ex.0z9e04vkxs0dt2' },
          ),
        ],
      },
    ],
  },
};

const sentences = (min: number): WritingRequirement => ({
  id: 'sentences',
  label: `Escribes al menos ${min} oraciones`,
  kind: 'min_sentences',
  min,
});

const base = { language: 'de', allowInvented: true as const, maxChars: 1500 };

const GREETING: string[][] = [['sehr', 'geehrte|geehrter']];
const CLOSING: string[][] = [['mit', 'freundlichen', 'grüßen|grüssen|gruessen']];

/** Tareas de escritura de la unidad (docs/DE_B1.md §2). Un correo termina con la firma, sin punto. */
export const DE_B1_U12_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.antwort-reklamation',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u12-l05',
    title: 'Responder a un reclamo',
    instructions:
      'Trabajas en una tienda en línea. Un cliente se queja porque su mesa llegó tarde y dañada. Respóndele con un correo formal: saluda con Sehr geehrter Herr … o Sehr geehrte Frau …, discúlpate (wir entschuldigen uns für …), ofrece una solución (Ersatz, umtauschen o erstatten) con una condición con falls y despídete con Mit freundlichen Grüßen y tu nombre.',
    prompts: ['Welches Problem hat der Kunde?', 'Welche Lösung haben Sie für ihn?'],
    requirements: [
      {
        id: 'greeting',
        label: 'Saludas con Sehr geehrte … / Sehr geehrter …',
        kind: 'pattern',
        patterns: GREETING,
      },
      {
        id: 'apology',
        label: 'Te disculpas (wir entschuldigen uns, ich entschuldige mich…)',
        kind: 'pattern',
        patterns: [
          ['entschuldigen', 'uns|mich'],
          ['entschuldige', 'mich'],
        ],
      },
      {
        id: 'falls',
        label: 'Pones una condición con falls',
        kind: 'pattern',
        patterns: [['falls']],
      },
      {
        id: 'closing',
        label: 'Te despides con Mit freundlichen Grüßen',
        kind: 'pattern',
        patterns: CLOSING,
      },
      sentences(5),
      { id: 'capital', label: 'Cada oración empieza con mayúscula', kind: 'capital_start' },
    ],
    model:
      'Sehr geehrter Herr Müller, vielen Dank für Ihre E-Mail. Wir entschuldigen uns für die späte Lieferung und für den beschädigten Tisch. Wir schicken Ihnen in drei Tagen einen neuen Tisch als Ersatz. Falls Sie keinen neuen Tisch möchten, können wir Ihnen den Preis auch erstatten. Bitte schicken Sie uns dann die Quittung. Mit freundlichen Grüßen, Petra Schulz',
    checklist: [
      'Saludo con Sehr geehrter Herr … / Sehr geehrte Frau … y sigo con minúscula después de la coma.',
      'Uso Sie, Ihnen e Ihr con mayúscula en todo el correo.',
      'Me disculpo, ofrezco una solución clara y termino con Mit freundlichen Grüßen y mi nombre.',
    ],
  },
  {
    ...base,
    id: 'de.b1.wt.libre-beschwerde',
    kind: 'free',
    codes: [],
    lesson: 'de-b1-u12-final',
    block: 1,
    title: 'Escritura libre: un correo formal de reclamo',
    instructions:
      'Escribe un correo formal de reclamo a una tienda, un hotel o una empresa (real o inventada): qué compraste o reservaste y cuándo, qué problema hubo y qué consecuencias tuvo, y qué solución pides (cambiar, reembolsar, un reemplazo). No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista de control.',
    prompts: ['Was ist passiert?', 'Was soll die Firma jetzt machen?'],
    requirements: [
      {
        id: 'greeting',
        label: 'Pista: saluda con Sehr geehrte Damen und Herren,',
        kind: 'pattern',
        patterns: GREETING,
        optional: true,
      },
      {
        id: 'connectors',
        label: 'Pista: une las ideas con sodass, falls, obwohl o weil',
        kind: 'pattern',
        patterns: [['sodass'], ['falls'], ['obwohl'], ['weil']],
        optional: true,
      },
      {
        id: 'closing',
        label: 'Pista: despídete con Mit freundlichen Grüßen',
        kind: 'pattern',
        patterns: CLOSING,
        optional: true,
      },
      {
        id: 'words',
        label: 'Pista: unas 80 palabras',
        kind: 'min_words',
        min: 80,
        optional: true,
      },
    ],
    model:
      'Sehr geehrte Damen und Herren, im März habe ich bei Ihnen einen Koffer bestellt. Leider kam die Lieferung zehn Tage zu spät, sodass ich ohne den Koffer in den Urlaub gefahren bin. Außerdem war der Koffer beschädigt. Ich bin sehr enttäuscht, weil ich den Koffer für meine Reise nach Wien gekauft habe. Mit Ihrer Firma bin ich sehr unzufrieden. Ich möchte Sie deshalb bitten, mir den Preis zu erstatten. Falls das nicht geht, möchte ich den Koffer umtauschen. Die Quittung schicke ich Ihnen mit dieser E-Mail. Mit freundlichen Grüßen, Laura',
    checklist: [
      'Empiezo con Sehr geehrte Damen und Herren, y termino con Mit freundlichen Grüßen y mi nombre.',
      'Cuento qué pasó y qué consecuencia tuvo (sodass, weil) y uso Sie, Ihnen, Ihr.',
      'Pido una solución concreta con cortesía (Ich möchte Sie bitten, … zu …; falls …).',
    ],
  },
];
