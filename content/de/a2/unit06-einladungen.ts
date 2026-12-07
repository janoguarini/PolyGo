import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U6 «Invitaciones y planes» (docs/DE_A1_A2.md): invitar, aceptar y rechazar con cortesía,
 * hablar de planes con werden y organizar quién busca a quién y quién trae qué.
 * Gramática: Hast du Lust…? (+ zu + infinitivo o auf + sustantivo); futuro con werden + infinitivo al
 * final (ich werde… kaufen); verbos separables en planes: einladen, abholen, mitbringen (ich lade…
 * ein, ich hole dich… ab, ich bringe… mit). Contraste: en alemán el presente basta para planes
 * cercanos (Am Samstag feiere ich), werden suena más a promesa o predicción; werden + número =
 * cumplir años (ich werde zwanzig). Cultura: se confirma la hora exacta y se llega puntual; a una
 * fiesta se lleva algo (Kuchen, Getränke); el cumpleaños no se festeja por adelantado.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GEBURTSTAG = dialogue(
  'de.stim.a2-u6-geburtstag',
  'Lena invita a su amigo Max a una fiesta.',
  [
    ['Lena', 'Hallo, Max! Am Samstag feiere ich meinen Geburtstag. Hast du Lust zu kommen?'],
    ['Max', 'Ja, natürlich! Wann ist die Feier?'],
    ['Lena', 'Um acht Uhr, in meiner Wohnung. Ich lade auch Jonas und Anna ein.'],
    ['Max', 'Super! Danke für die Einladung!'],
  ],
);

const KINO = dialogue('de.stim.a2-u6-kino', 'Jonas le propone un plan a su amiga Anna.', [
  ['Jonas', 'Hast du Lust, am Freitag ins Kino zu gehen?'],
  ['Anna', 'Schade, am Freitag habe ich keine Zeit. Ich habe einen Termin beim Arzt.'],
  ['Jonas', 'Und am Samstag?'],
  ['Anna', 'Vielleicht. Ich weiß es noch nicht.'],
]);

const EINLADUNG = reading(
  'de.stim.a2-u6-einladung',
  'email',
  'Sophie invita a sus amigos a su cumpleaños.',
  [
    'Hallo zusammen!',
    'Am Samstag werde ich zwanzig! Ich lade euch zu meiner Feier ein.',
    'Wir feiern um sieben Uhr im Garten.',
    'Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!',
    'Ich hole euch um halb sieben am Bahnhof ab.',
    'Bis Samstag! Sophie',
  ],
  { title: 'Einladung', from: 'Sophie' },
);

export const DE_A2_U06: DeUnitDef = {
  names: ['Anna', 'Max', 'Jonas', 'Lena', 'Paul', 'Sophie', 'Lukas'],
  support: ['lade', 'lädt', 'hole', 'ab', 'bringe', 'euch', 'wird', 'beim', 'super', 'dich'],
  unit: {
    position: 6,
    title: 'Invitaciones y planes',
    titleEn: 'Hast du Lust?',
    description:
      'Invitar y responder: hast du Lust?, natürlich, schade, vielleicht. Planes con werden y los separables einladen, abholen y mitbringen.',
    emoji: '🎉',
    objective:
      'Puedes invitar a alguien, aceptar o rechazar con cortesía, hablar de tus planes y organizar quién busca a quién y quién trae qué.',
    grammar: {
      title: 'Hast du Lust…? · werden · verbos separables',
      explanation:
        'Para invitar: Hast du Lust, ins Kino zu gehen? (¿tienes ganas de…?), con zu delante del infinitivo al final. El futuro se forma con werden + infinitivo al final: ich werde, du wirst, er wird, wir werden (Ich werde einen Kuchen kaufen). Para planes cercanos el alemán usa también el presente con una expresión de tiempo (Am Samstag feiere ich), igual que el español «el sábado festejo». Ojo: werden + número es cumplir años (Ich werde zwanzig). En los separables (einladen, abholen, mitbringen) el prefijo va al final: Ich lade Anna ein. Ich hole dich ab. Ich bringe einen Kuchen mit.',
      examples: [
        { target: 'Hast du Lust, ins Kino zu gehen?', base: '¿Tienes ganas de ir al cine?' },
        { target: 'Ich werde einen Kuchen kaufen.', base: 'Voy a comprar un pastel.' },
        { target: 'Ich hole dich um acht Uhr ab.', base: 'Te paso a buscar a las ocho.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U6). Sin revisión nativa: revisar «Hast du Lust zu kommen?» sin coma, «Ich weiß es noch nicht», el uso de werden para planes (en el habla se prefiere el presente; aquí se enseña como forma), «Hallo zusammen!» en una invitación por correo y la traducción de abholen como «ir a buscar / pasar a buscar».',
    },
    words: [
      w(
        'de-hast-du-lust',
        'hast du Lust?',
        '¿tienes ganas?',
        'Hast du Lust, ins Kino zu gehen?',
        '¿Tienes ganas de ir al cine?',
        ['invitations', 'questions'],
        { acceptedTranslations: ['¿te apetece?', '¿quieres?'] },
      ),
      w(
        'de-einladung',
        'die Einladung',
        'la invitación',
        'Danke für die Einladung!',
        '¡Gracias por la invitación!',
        ['invitations'],
        { emoji: '💌' },
      ),
      w(
        'de-einladen',
        'einladen',
        'invitar',
        'Ich lade Anna zu meiner Party ein.',
        'Invito a Anna a mi fiesta.',
        ['invitations', 'verbs'],
      ),
      w(
        'de-feier',
        'die Feier',
        'la celebración',
        'Die Feier ist am Samstag.',
        'La celebración es el sábado.',
        ['invitations'],
        { acceptedTranslations: ['el festejo'] },
      ),
      w(
        'de-feiern',
        'feiern',
        'celebrar',
        'Wir feiern im Garten.',
        'Celebramos en el jardín.',
        ['invitations', 'verbs'],
        { acceptedTranslations: ['festejar'] },
      ),
      w(
        'de-geschenk',
        'das Geschenk',
        'el regalo',
        'Das Geschenk ist für dich.',
        'El regalo es para ti.',
        ['invitations'],
        { emoji: '🎁' },
      ),
      w(
        'de-ich-werde',
        'ich werde',
        'voy a (futuro)',
        'Ich werde einen Kuchen kaufen.',
        'Voy a comprar un pastel.',
        ['future', 'verbs'],
      ),
      w(
        'de-du-wirst',
        'du wirst',
        'vas a (futuro)',
        'Was wirst du am Wochenende machen?',
        '¿Qué vas a hacer el fin de semana?',
        ['future', 'verbs'],
      ),
      w(
        'de-vielleicht',
        'vielleicht',
        'tal vez',
        'Vielleicht komme ich am Samstag.',
        'Tal vez vengo el sábado.',
        ['answers'],
        { acceptedTranslations: ['quizás', 'a lo mejor'] },
      ),
      w(
        'de-naturlich',
        'natürlich',
        'claro',
        'Ja, natürlich komme ich!',
        '¡Sí, claro que voy!',
        ['answers'],
        { acceptedTranslations: ['por supuesto'] },
      ),
      w(
        'de-zeit',
        'die Zeit',
        'el tiempo (disponible)',
        'Am Freitag habe ich keine Zeit.',
        'El viernes no tengo tiempo.',
        ['plans'],
        { emoji: '⏳' },
      ),
      w(
        'de-termin',
        'der Termin',
        'la cita',
        'Ich habe einen Termin beim Arzt.',
        'Tengo una cita con el médico.',
        ['plans'],
        { emoji: '📅', acceptedTranslations: ['el turno'] },
      ),
      w(
        'de-schade',
        'schade',
        'qué pena',
        'Du kannst nicht kommen? Schade!',
        '¿No puedes venir? ¡Qué pena!',
        ['answers'],
        { acceptedTranslations: ['qué lástima'] },
      ),
      w(
        'de-abholen',
        'abholen',
        'ir a buscar',
        'Ich hole dich um acht Uhr ab.',
        'Te paso a buscar a las ocho.',
        ['plans', 'verbs'],
        { acceptedTranslations: ['pasar a buscar', 'recoger'] },
      ),
      w(
        'de-mitbringen',
        'mitbringen',
        'traer',
        'Ich bringe einen Kuchen mit.',
        'Traigo un pastel.',
        ['plans', 'verbs'],
        { acceptedTranslations: ['llevar'] },
      ),
      w(
        'de-kuchen',
        'der Kuchen',
        'el pastel',
        'Der Kuchen ist lecker!',
        '¡El pastel está rico!',
        ['food'],
        { emoji: '🍰', acceptedTranslations: ['la torta', 'el bizcocho'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Hast du Lust?',
        objective: 'Invitar a alguien y aceptar una invitación.',
        intro: {
          explanation:
            'Para invitar a un amigo: Hast du Lust…? (¿tienes ganas…?). Si sigue un verbo, va al final con zu: Hast du Lust zu kommen? Einladen (invitar) es separable: Ich lade Anna ein, con ein al final. Para aceptar: Ja, natürlich! (¡sí, claro!). Y para agradecer: Danke für die Einladung! Para festejar algo: feiern (Am Samstag feiere ich meinen Geburtstag) y la celebración es die Feier.',
          examples: [
            {
              target: 'Am Samstag feiere ich meinen Geburtstag. Hast du Lust zu kommen?',
              base: 'El sábado festejo mi cumpleaños. ¿Tienes ganas de venir?',
            },
            {
              target: 'Ja, natürlich! Danke für die Einladung!',
              base: '¡Sí, claro! ¡Gracias por la invitación!',
            },
          ],
        },
        takeaways: [
          'Invitas con hast du Lust…? y einladen, con el prefijo ein al final.',
          'Aceptas con ja, natürlich y agradeces la Einladung.',
        ],
        exercises: [
          ex.translationChoice(
            'hast du Lust?',
            '¿tienes ganas?',
            ['¿tienes tiempo?', '¿tienes hambre?', '¿qué pasó?'],
            ['de-hast-du-lust'],
            { id: 'de.ex.4csyuv01ysvv9p' },
          ),
          ex.matchPairs(
            [
              ['einladen', 'invitar'],
              ['die Einladung', 'la invitación'],
              ['feiern', 'celebrar'],
              ['die Feier', 'la celebración'],
            ],
            ['de-einladen', 'de-einladung', 'de-feiern', 'de-feier'],
            { id: 'de.ex.8svtonygclf8oy' },
          ),
          ex.translationChoice(
            'natürlich',
            'claro',
            ['tal vez', 'qué pena', 'lamentablemente'],
            ['de-naturlich'],
            { id: 'de.ex.uvkiwl09vm93tm' },
          ),
          ex.listenChoice(
            'Hast du Lust zu kommen? — Ja, natürlich!',
            [
              'Hast du Hunger? — Ja, natürlich!',
              'Hast du Lust zu kommen? — Nein, danke.',
              'Wann ist die Feier? — Ja, natürlich!',
            ],
            ['de-hast-du-lust', 'de-naturlich'],
            { id: 'de.ex.g6xovh9wg92umx' },
          ),
          ex.fillBlank(
            'Ich ___ Anna und Jonas ein.',
            'Invito a Anna y a Jonas.',
            'lade',
            ['lädt', 'hole', 'bringe'],
            ['de-einladen'],
            {
              id: 'de.ex.u4sdrx7nt2bjkt',
              explanation: 'Einladen es separable: ich lade… ein, con ein al final.',
            },
          ),
          ex.fillBlank(
            'Danke für die ___!',
            '¡Gracias por la invitación!',
            'Einladung',
            ['Feier', 'Lust', 'Arbeit'],
            ['de-einladung'],
            { id: 'de.ex.uuw3cz8tceyeyu', skill: 'vocabulary' },
          ),
          question(
            'de.ex.srxzcd3iusq80d',
            GEBURTSTAG,
            '¿Qué celebra Lena el sábado?',
            'Su cumpleaños.',
            ['Su nuevo trabajo.', 'Su boda.', 'Las vacaciones.'],
            ['de-feiern'],
            'Lena dice «Am Samstag feiere ich meinen Geburtstag».',
          ),
          question(
            'de.ex.zkutetu2lp77xd',
            GEBURTSTAG,
            '¿A qué hora es la celebración?',
            'A las ocho.',
            ['A las siete.', 'A las ocho y media.', 'No lo dice.'],
            ['de-feier'],
            'Max pregunta «Wann ist die Feier?» y Lena responde «Um acht Uhr».',
          ),
          ex.translateWrite(
            '¿Tienes ganas de venir?',
            'Hast du Lust zu kommen?',
            ['de-hast-du-lust'],
            { id: 'de.ex.o8jzoehal0h16e', acceptedAnswers: ['Hast du Lust, zu kommen?'] },
          ),
          ex.shortAnswer(
            'Am Samstag feiere ich meinen Geburtstag. Hast du Lust zu kommen?',
            'El sábado festejo mi cumpleaños. ¿Tienes ganas de venir? (Acepta y agradece la invitación.)',
            'Ja, natürlich! Danke für die Einladung!',
            [
              'Ja, natürlich. Danke für die Einladung.',
              'Natürlich! Danke für die Einladung!',
              'Ja, gern! Danke für die Einladung!',
            ],
            ['de-naturlich', 'de-einladung'],
            { id: 'de.ex.37w4fq3nwht532' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Schade, ich habe keine Zeit',
        objective: 'Rechazar una invitación o dejarla en duda.',
        intro: {
          explanation:
            'Para decir que no con cortesía: Schade! (¡qué pena!) y una razón: ich habe keine Zeit (no tengo tiempo), ich habe einen Termin (tengo una cita: con el médico, en el trabajo). Zeit no lleva artículo aquí: keine Zeit, como «no tengo tiempo». Si no sabes todavía: vielleicht (tal vez). En Alemania los planes se confirman con día y hora, y se respetan.',
          examples: [
            {
              target: 'Schade, am Freitag habe ich keine Zeit.',
              base: 'Qué pena, el viernes no tengo tiempo.',
            },
            { target: 'Vielleicht am Samstag?', base: '¿Tal vez el sábado?' },
          ],
        },
        takeaways: [
          'Rechazas con schade y una razón: keine Zeit, einen Termin.',
          'Dejas un plan en duda con vielleicht.',
        ],
        exercises: [
          ex.translationChoice(
            'schade',
            'qué pena',
            ['claro', 'tal vez', 'por suerte'],
            ['de-schade'],
            { id: 'de.ex.72d145umqojk6a' },
          ),
          ex.translationChoice(
            'der Termin',
            'la cita',
            ['el tiempo', 'la invitación', 'el regalo'],
            ['de-termin'],
            { id: 'de.ex.6uzitnu5fnf0iy' },
          ),
          ex.matchPairs(
            [
              ['schade', 'qué pena'],
              ['vielleicht', 'tal vez'],
              ['die Zeit', 'el tiempo'],
              ['natürlich', 'claro'],
            ],
            ['de-schade', 'de-vielleicht', 'de-zeit', 'de-naturlich'],
            { id: 'de.ex.33j7qgknhcr7fo' },
          ),
          ex.listenChoice(
            'Schade, ich habe keine Zeit.',
            ['Schade, ich habe keine Lust.', 'Ich habe Zeit.', 'Schade, ich habe einen Termin.'],
            ['de-schade', 'de-zeit'],
            { id: 'de.ex.21s1yevtjec9mq' },
          ),
          ex.fillBlank(
            'Am Freitag habe ich keine ___.',
            'El viernes no tengo tiempo.',
            'Zeit',
            ['Termin', 'Stunde', 'Uhr'],
            ['de-zeit'],
            {
              id: 'de.ex.y9q7t8w5a37cqs',
              skill: 'vocabulary',
              explanation: 'Tiempo libre para algo es Zeit: ich habe keine Zeit.',
            },
          ),
          ex.fillBlank(
            'Ich habe einen ___ beim Arzt.',
            'Tengo una cita con el médico.',
            'Termin',
            ['Zeit', 'Tag', 'Unfall'],
            ['de-termin'],
            { id: 'de.ex.nin55sxzdes98t', skill: 'vocabulary' },
          ),
          question(
            'de.ex.klzwadpny2u26v',
            KINO,
            '¿Por qué Anna no puede ir el viernes?',
            'Porque tiene una cita con el médico.',
            ['Porque está enferma.', 'Porque tiene que trabajar.', 'Porque no le gusta el cine.'],
            ['de-termin', 'de-zeit'],
            'Anna dice «Ich habe einen Termin beim Arzt».',
          ),
          question(
            'de.ex.aps9kvqt3jqykm',
            KINO,
            '¿Qué responde Anna sobre el sábado?',
            'Que tal vez, todavía no sabe.',
            ['Que sí, claro.', 'Que no, tampoco puede.', 'Que prefiere el domingo.'],
            ['de-vielleicht'],
            'Anna responde «Vielleicht. Ich weiß es noch nicht».',
          ),
          ex.translateWrite(
            'Qué pena, el sábado no tengo tiempo.',
            'Schade, am Samstag habe ich keine Zeit.',
            ['de-schade', 'de-zeit'],
            {
              id: 'de.ex.2cirz0byrf6svd',
              acceptedAnswers: ['Schade, ich habe am Samstag keine Zeit.'],
            },
          ),
          ex.shortAnswer(
            'Hast du Lust, am Freitag ins Kino zu gehen?',
            '¿Tienes ganas de ir al cine el viernes? (Responde que tal vez.)',
            'Vielleicht.',
            ['Vielleicht!', 'Ja, vielleicht.', 'Vielleicht, ich weiß es noch nicht.'],
            ['de-vielleicht'],
            { id: 'de.ex.higfzty2i1m0fk' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich werde…',
        objective: 'Hablar de planes y del futuro con werden.',
        intro: {
          explanation:
            'El futuro se forma con werden y el infinitivo al final de la oración: ich werde… kaufen, du wirst… kommen, er wird… feiern. Es como «voy a comprar», pero el infinitivo espera hasta el final: Ich werde ein Geschenk kaufen. Werden + edad es cumplir años: Am Samstag werde ich zwanzig.',
          examples: [
            { target: 'Ich werde ein Geschenk kaufen.', base: 'Voy a comprar un regalo.' },
            {
              target: 'Was wirst du am Wochenende machen?',
              base: '¿Qué vas a hacer el fin de semana?',
            },
          ],
        },
        takeaways: [
          'Hablas del futuro con werden y el infinitivo al final.',
          'Conjugas ich werde, du wirst, er wird.',
        ],
        exercises: [
          ex.translationChoice(
            'das Geschenk',
            'el regalo',
            ['la celebración', 'la invitación', 'la cita'],
            ['de-geschenk'],
            { id: 'de.ex.jy9momiabd4l3p' },
          ),
          ex.translationChoice(
            'du wirst',
            'vas a (futuro)',
            ['voy a (futuro)', 'tienes ganas', 'quieres'],
            ['de-du-wirst', 'de-ich-werde'],
            { id: 'de.ex.a9i0ds45vdgo3z' },
          ),
          ex.fillBlank(
            'Ich ___ ein Geschenk kaufen.',
            'Voy a comprar un regalo.',
            'werde',
            ['wirst', 'wird', 'will'],
            ['de-ich-werde', 'de-geschenk'],
            {
              id: 'de.ex.e555rq1oa6hvi6',
              explanation: 'Con ich: ich werde. Con du: du wirst. Con er o sie: er wird.',
            },
          ),
          ex.fillBlank(
            'Was ___ du am Wochenende machen?',
            '¿Qué vas a hacer el fin de semana?',
            'wirst',
            ['werde', 'wird', 'hast'],
            ['de-du-wirst'],
            { id: 'de.ex.epvannfgqs5qrc' },
          ),
          ex.listenChoice(
            'Wirst du am Samstag kommen?',
            [
              'Wirst du am Sonntag kommen?',
              'Willst du am Samstag kommen?',
              'Kannst du am Samstag kommen?',
            ],
            ['de-du-wirst'],
            { id: 'de.ex.fbg8w9l3i3ox8y' },
          ),
          ex.orderWords(
            'Ich werde am Samstag zwanzig',
            'El sábado cumplo veinte años.',
            ['de-ich-werde'],
            { id: 'de.ex.lmob0lgn34uk1e' },
          ),
          ex.matchPairs(
            [
              ['ich werde', 'voy a'],
              ['du wirst', 'vas a'],
              ['das Geschenk', 'el regalo'],
              ['der Termin', 'la cita'],
            ],
            ['de-ich-werde', 'de-du-wirst', 'de-geschenk', 'de-termin'],
            { id: 'de.ex.ahff2sqrchmwqu' },
          ),
          ex.listenChoice(
            'Das Geschenk ist für Lena.',
            ['Das Geschenk ist für Anna.', 'Die Feier ist für Lena.', 'Das Geschenk ist von Lena.'],
            ['de-geschenk'],
            { id: 'de.ex.utcoay6g5hsfrh' },
          ),
          ex.translateWrite(
            'Voy a comprar un regalo para Anna.',
            'Ich werde ein Geschenk für Anna kaufen.',
            ['de-ich-werde', 'de-geschenk'],
            { id: 'de.ex.ab5cy7kr6fcuqp' },
          ),
          ex.shortAnswer(
            'Was wirst du am Wochenende machen?',
            '¿Qué vas a hacer el fin de semana? (Responde que vas a festejar tu cumpleaños.)',
            'Ich werde meinen Geburtstag feiern.',
            [
              'Am Wochenende werde ich meinen Geburtstag feiern.',
              'Ich werde am Wochenende meinen Geburtstag feiern.',
            ],
            ['de-ich-werde', 'de-feiern'],
            { id: 'de.ex.vc3ru8e1xkingv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Abholen, mitbringen',
        objective: 'Organizar quién busca a quién y quién trae qué.',
        intro: {
          explanation:
            'Abholen (ir a buscar a alguien) y mitbringen (traer, llevar algo a un lugar) son separables, como einladen: el prefijo va al final. Ich hole dich um acht Uhr ab. Ich bringe einen Kuchen mit. Con werden, el verbo queda entero al final: Ich werde einen Kuchen mitbringen. A una fiesta en Alemania se suele llevar algo: un Kuchen o algo para tomar.',
          examples: [
            { target: 'Ich hole dich um acht Uhr ab.', base: 'Te paso a buscar a las ocho.' },
            { target: 'Ich bringe einen Kuchen mit.', base: 'Llevo un pastel.' },
          ],
        },
        takeaways: [
          'Organizas un encuentro con abholen y mitbringen.',
          'Pones el prefijo al final: ich hole… ab, ich bringe… mit.',
        ],
        exercises: [
          ex.translationChoice(
            'abholen',
            'ir a buscar',
            ['traer', 'invitar', 'celebrar'],
            ['de-abholen'],
            { id: 'de.ex.0aej91treax70i' },
          ),
          ex.translationChoice(
            'der Kuchen',
            'el pastel',
            ['el regalo', 'el pan', 'el queso'],
            ['de-kuchen'],
            { id: 'de.ex.26tgyrqphywtd4' },
          ),
          ex.fillBlank(
            'Ich hole dich um acht Uhr ___.',
            'Te paso a buscar a las ocho.',
            'ab',
            ['mit', 'ein', 'aus'],
            ['de-abholen'],
            {
              id: 'de.ex.ncitg0l9k4s5qv',
              explanation: 'Abholen es separable: ich hole… ab.',
            },
          ),
          ex.fillBlank(
            'Ich bringe einen Kuchen ___.',
            'Llevo un pastel.',
            'mit',
            ['ab', 'ein', 'zu'],
            ['de-mitbringen', 'de-kuchen'],
            {
              id: 'de.ex.9b00wmsen2h0j4',
              explanation: 'Mitbringen es separable: ich bringe… mit.',
            },
          ),
          ex.listenChoice(
            'Ich bringe einen Kuchen mit.',
            ['Ich bringe einen Saft mit.', 'Ich kaufe einen Kuchen.', 'Ich hole einen Kuchen ab.'],
            ['de-mitbringen', 'de-kuchen'],
            { id: 'de.ex.6elxye9aky7abg' },
          ),
          ex.orderWords(
            'Ich hole Anna am Bahnhof ab',
            'Voy a buscar a Anna a la estación.',
            ['de-abholen'],
            { id: 'de.ex.aeh1xs9qb5r8ty' },
          ),
          ex.matchPairs(
            [
              ['abholen', 'ir a buscar'],
              ['mitbringen', 'traer'],
              ['einladen', 'invitar'],
              ['der Kuchen', 'el pastel'],
            ],
            ['de-abholen', 'de-mitbringen', 'de-einladen', 'de-kuchen'],
            { id: 'de.ex.06kp1wumau6hth' },
          ),
          ex.fillBlank(
            'Ich werde einen Kuchen ___.',
            'Voy a llevar un pastel.',
            'mitbringen',
            ['mit', 'bringe', 'abholen'],
            ['de-mitbringen', 'de-ich-werde'],
            {
              id: 'de.ex.3cf8sovthnvsej',
              explanation: 'Con werden, el separable va entero al final: werde… mitbringen.',
            },
          ),
          ex.translateWrite(
            'Te paso a buscar a las siete.',
            'Ich hole dich um sieben Uhr ab.',
            ['de-abholen'],
            { id: 'de.ex.n1gleyc18mobu4', acceptedAnswers: ['Ich hole dich um sieben ab.'] },
          ),
          ex.shortAnswer(
            'Was bringst du mit?',
            '¿Qué traes? (Responde que llevas un pastel.)',
            'Ich bringe einen Kuchen mit.',
            ['Einen Kuchen.', 'Ich werde einen Kuchen mitbringen.', 'Ich bringe einen Kuchen mit!'],
            ['de-mitbringen', 'de-kuchen'],
            { id: 'de.ex.ma9pihin4zvc10' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Die Einladung',
        objective: 'Entender una invitación escrita y responderla.',
        intro: {
          explanation:
            'Una invitación dice qué se celebra, cuándo, dónde y qué hay que llevar: Wir feiern um sieben Uhr im Garten. Bitte bringt Saft mit. Con ihr (ustedes, entre amigos) el imperativo es bringt… mit, y «los» o «a ustedes» es euch: Ich lade euch ein. Para responder: Danke für die Einladung! Ich komme gern. O: Schade, ich habe keine Zeit.',
          examples: [
            { target: 'Ich lade euch zu meiner Feier ein.', base: 'Los invito a mi celebración.' },
            {
              target: 'Danke für die Einladung! Ich bringe einen Kuchen mit.',
              base: '¡Gracias por la invitación! Llevo un pastel.',
            },
          ],
        },
        takeaways: [
          'Entiendes una invitación: qué, cuándo, dónde y qué llevar.',
          'Respondes aceptando o rechazando con cortesía.',
        ],
        exercises: [
          question(
            'de.ex.wtydszv4f1kses',
            EINLADUNG,
            '¿Qué tienen que llevar los invitados?',
            'Jugo o agua.',
            ['Un regalo.', 'Un pastel.', 'Nada.'],
            ['de-mitbringen'],
            'Sophie escribe «Bitte bringt Saft oder Wasser mit. Keine Geschenke, bitte!».',
          ),
          question(
            'de.ex.4t3gcclii32b0e',
            EINLADUNG,
            '¿Dónde busca Sophie a sus amigos?',
            'En la estación, a las seis y media.',
            ['En el jardín, a las siete.', 'En su casa, a las ocho.', 'En la parada, a las seis.'],
            ['de-abholen'],
            'Escribe «Ich hole euch um halb sieben am Bahnhof ab». Halb sieben son las seis y media.',
          ),
          ex.listenChoice(
            'Wir feiern um sieben Uhr im Garten.',
            [
              'Wir feiern um acht Uhr im Garten.',
              'Wir essen um sieben Uhr im Garten.',
              'Wir feiern um sieben Uhr im Haus.',
            ],
            ['de-feiern'],
            { id: 'de.ex.g7wsbj4kclxx3d' },
          ),
          ex.fillBlank(
            'Ich lade ___ zu meiner Feier ein.',
            'Los invito a mi celebración.',
            'euch',
            ['ihr', 'wir', 'du'],
            ['de-einladen', 'de-feier'],
            {
              id: 'de.ex.z6ajxfmmsos6hf',
              explanation: 'A ustedes (amigos) es euch: ich lade euch ein.',
            },
          ),
          ex.fillBlank(
            'Du kannst nicht kommen? ___!',
            '¿No puedes venir? ¡Qué pena!',
            'Schade',
            ['Natürlich', 'Danke', 'Vielleicht'],
            ['de-schade'],
            { id: 'de.ex.upw0r987t2hfqo', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'mitbringen',
            'traer',
            ['ir a buscar', 'invitar', 'comprar'],
            ['de-mitbringen'],
            { id: 'de.ex.ymgyqlwq1xzmvk' },
          ),
          ex.orderWords(
            'Wirst du einen Kuchen mitbringen',
            '¿Vas a traer un pastel?',
            ['de-du-wirst', 'de-mitbringen'],
            { id: 'de.ex.dp4dwwr056re8p' },
          ),
          ex.translationChoice(
            'vielleicht',
            'tal vez',
            ['claro', 'por fin', 'nunca'],
            ['de-vielleicht'],
            { id: 'de.ex.nj797tvg7fqnxb' },
          ),
          ex.translateWrite(
            '¡Gracias por la invitación! Llevo un pastel.',
            'Danke für die Einladung! Ich bringe einen Kuchen mit.',
            ['de-einladung', 'de-mitbringen', 'de-kuchen'],
            {
              id: 'de.ex.m49gtxxxxvfx3s',
              acceptedAnswers: ['Danke für die Einladung! Ich werde einen Kuchen mitbringen.'],
            },
          ),
          ex.shortAnswer(
            'Hast du Lust, am Samstag zu meiner Feier zu kommen?',
            '¿Tienes ganas de venir a mi celebración el sábado? (Rechaza: qué pena, tienes una cita.)',
            'Schade, ich habe einen Termin.',
            [
              'Schade, am Samstag habe ich einen Termin.',
              'Schade! Ich habe einen Termin.',
              'Schade, ich habe am Samstag einen Termin.',
            ],
            ['de-schade', 'de-termin'],
            { id: 'de.ex.fqnvoftgdad4az' },
          ),
        ],
      },
    ],
  },
};
