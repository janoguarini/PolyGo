import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U8 «Salud» (docs/DE_A1_A2.md): las partes del cuerpo con su género (der Kopf, der Bauch,
 * das Bein), decir qué te duele con mir tut … weh / mir tun … weh (como «me duele / me duelen»), ich
 * habe Schmerzen y las palabras compuestas (Kopfschmerzen), estar resfriado o con fiebre, el
 * imperativo con du (nimm, trink, bleib) y con Sie (nehmen Sie, bleiben Sie) y sollen para repetir lo
 * que dice el médico (du sollst, ich soll). Cultura: los medicamentos se compran en la Apotheke (no
 * en el supermercado), el médico de cabecera y la Krankmeldung (el certificado para el trabajo).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const NACHRICHT = reading(
  'de.stim.a2-u8-nachricht',
  'message',
  'Jonas le escribe a su compañera de trabajo Lena por la mañana.',
  [
    'Hallo, Lena!',
    'Heute kann ich leider nicht arbeiten.',
    'Ich habe eine Erkältung: Mir tut der Hals weh und ich habe ein bisschen Fieber.',
    'Ich gehe heute Nachmittag zum Arzt.',
    'Kannst du das bitte dem Chef sagen?',
    'Danke und bis bald!',
    'Jonas',
  ],
  { from: 'Jonas', to: 'Lena' },
);

const APOTHEKE = dialogue('de.stim.a2-u8-apotheke', 'Anna entra en una farmacia de Berlín.', [
  ['Apothekerin', 'Guten Tag! Was möchten Sie?'],
  ['Anna', 'Guten Tag. Haben Sie etwas gegen Kopfschmerzen?'],
  ['Apothekerin', 'Ja, natürlich. Hier, diese Tabletten sind gut.'],
  ['Anna', 'Wie oft soll ich sie nehmen?'],
  ['Apothekerin', 'Nehmen Sie eine Tablette nach dem Essen, dreimal am Tag.'],
  ['Anna', 'Danke! Was kostet das?'],
  ['Apothekerin', 'Sechs Euro, bitte. Gute Besserung!'],
]);

const PRAXIS = dialogue(
  'de.stim.a2-u8-praxis',
  'El señor Weber, en el consultorio de la doctora Müller.',
  [
    ['Frau Müller', 'Guten Tag, Herr Weber. Wie geht es Ihnen?'],
    ['Herr Weber', 'Nicht gut. Mir tut der Rücken weh und ich bin sehr müde.'],
    ['Frau Müller', 'Seit wann haben Sie die Schmerzen?'],
    ['Herr Weber', 'Seit drei Tagen. Ich sitze immer im Büro.'],
    ['Frau Müller', 'Sitzen Sie nicht so viel. Gehen Sie jeden Tag zu Fuß.'],
    ['Herr Weber', 'Ich soll jeden Tag zu Fuß gehen?'],
    ['Frau Müller', 'Ja. Und nehmen Sie das Medikament zweimal am Tag.'],
    ['Herr Weber', 'Danke, Frau Müller!'],
  ],
);

export const DE_A2_U08: DeUnitDef = {
  names: ['Anna', 'Jonas', 'Lena', 'Max', 'Paul', 'Sophie', 'Weber', 'Müller', 'Berlin'],
  support: [
    'mir',
    'tun',
    'zweimal',
    'dreimal',
    'bleiben',
    'soll',
    'sagen',
    'etwas',
    'gegen',
    'diese',
    'kopfschmerzen',
    'halsschmerzen',
    'nachmittag',
    'sitzen',
    'jeden',
  ],
  unit: {
    position: 8,
    title: 'Salud',
    titleEn: 'Gesundheit',
    description:
      'Las partes del cuerpo, mir tut … weh, ich habe Schmerzen, resfrío y fiebre; el imperativo (nimm, nehmen Sie) y du sollst. En la farmacia y en el médico.',
    emoji: '🩺',
    objective:
      'Puedes decir qué te duele y desde cuándo, explicar en el médico y en la farmacia lo que tienes, entender consejos y dar indicaciones con el imperativo.',
    grammar: {
      title: 'Mir tut … weh · el imperativo · sollen',
      explanation:
        'Para decir qué te duele se usa mir tut + parte del cuerpo + weh, muy parecido al español «me duele…»: mir tut der Kopf weh. Si son varias partes, el verbo va en plural, como «me duelen»: mir tun die Beine weh. Weh va al final de la frase. Otra forma: ich habe Schmerzen, y en alemán se arman palabras compuestas: Kopf + Schmerzen = Kopfschmerzen. El imperativo con du pierde la terminación: du nimmst → nimm!, du trinkst → trink!, du bleibst → bleib!; con Sie se usa la forma de Sie con el verbo delante: nehmen Sie!, bleiben Sie! Para repetir un consejo de otra persona se usa sollen: der Arzt sagt, du sollst im Bett bleiben.',
      examples: [
        { target: 'Mir tut der Kopf weh.', base: 'Me duele la cabeza.' },
        { target: 'Nimm eine Tablette!', base: '¡Toma una pastilla!' },
        { target: 'Du sollst viel Tee trinken.', base: 'Debes tomar mucho té.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U8). Sin revisión nativa: revisar «Was möchten Sie?» como saludo en la farmacia (también «Was kann ich für Sie tun?»), «Haben Sie etwas gegen Kopfschmerzen?», «Ich soll jeden Tag zu Fuß gehen?» como pregunta de confirmación del paciente y «der Hals» traducido como «la garganta» (también es el cuello). Mir va en el apoyo: se enseña como palabra en U10.',
    },
    words: [
      w(
        'de-kopf',
        'der Kopf',
        'la cabeza',
        'Mir tut der Kopf weh.',
        'Me duele la cabeza.',
        ['body', 'm'],
        { emoji: '🙆' },
      ),
      w(
        'de-bauch',
        'der Bauch',
        'la barriga',
        'Mir tut der Bauch weh: ich habe zu viel gegessen.',
        'Me duele la barriga: comí demasiado.',
        ['body', 'm'],
        { acceptedTranslations: ['el vientre', 'la panza'] },
      ),
      w(
        'de-hals',
        'der Hals',
        'la garganta',
        'Mir tut der Hals weh.',
        'Me duele la garganta.',
        ['body', 'm'],
        { acceptedTranslations: ['el cuello'] },
      ),
      w(
        'de-rucken',
        'der Rücken',
        'la espalda',
        'Mein Vater hat Schmerzen im Rücken.',
        'Mi papá tiene dolores en la espalda.',
        ['body', 'm'],
        { acceptedTexts: ['der Ruecken'] },
      ),
      w(
        'de-bein',
        'das Bein',
        'la pierna',
        'Nach dem Fußball tun mir die Beine weh.',
        'Después del fútbol me duelen las piernas.',
        ['body', 'n'],
        { emoji: '🦵' },
      ),
      w(
        'de-arm',
        'der Arm',
        'el brazo',
        'Mir tut der Arm weh.',
        'Me duele el brazo.',
        ['body', 'm'],
        { emoji: '💪' },
      ),
      w('de-tut-weh', 'tut weh', 'duele', 'Was tut dir weh?', '¿Qué te duele?', ['health'], {
        acceptedTranslations: ['me duele'],
      }),
      w(
        'de-schmerzen',
        'die Schmerzen',
        'los dolores',
        'Ich habe Schmerzen im Bein.',
        'Tengo dolores en la pierna.',
        ['health'],
        { acceptedTranslations: ['el dolor'] },
      ),
      w(
        'de-erkaltung',
        'die Erkältung',
        'el resfriado',
        'Ich habe eine Erkältung.',
        'Tengo un resfriado.',
        ['health', 'f'],
        { acceptedTranslations: ['el resfrío', 'el catarro'], acceptedTexts: ['die Erkaeltung'] },
      ),
      w(
        'de-fieber',
        'das Fieber',
        'la fiebre',
        'Das Kind hat Fieber.',
        'El niño tiene fiebre.',
        ['health', 'n'],
        { emoji: '🤒' },
      ),
      w(
        'de-tablette',
        'die Tablette',
        'la pastilla',
        'Nimm eine Tablette nach dem Essen.',
        'Toma una pastilla después de comer.',
        ['health', 'f'],
        { emoji: '💊', acceptedTranslations: ['el comprimido'] },
      ),
      w(
        'de-medikament',
        'das Medikament',
        'el medicamento',
        'Das Medikament gibt es in der Apotheke.',
        'El medicamento se compra en la farmacia.',
        ['health', 'n'],
        { acceptedTranslations: ['el remedio'] },
      ),
      w('de-nimm', 'nimm', 'toma (tú)', 'Nimm das Medikament!', '¡Toma el medicamento!', [
        'health',
        'imperative',
      ]),
      w(
        'de-du-sollst',
        'du sollst',
        'debes (te lo dicen)',
        'Du sollst viel Wasser trinken.',
        'Debes tomar mucha agua.',
        ['health', 'modals'],
      ),
      w(
        'de-gute-besserung',
        'gute Besserung',
        'que te mejores',
        'Du bist krank? Gute Besserung!',
        '¿Estás enfermo? ¡Que te mejores!',
        ['health', 'courtesy'],
        { acceptedTranslations: ['que se mejore', 'mejórate'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Der Kopf, der Bauch, das Bein',
        objective: 'Nombrar las partes del cuerpo con su género.',
        intro: {
          explanation:
            'Las partes del cuerpo se aprenden con su artículo, porque el género no coincide con el español: der Kopf (la cabeza), der Hals (la garganta, también el cuello), der Rücken (la espalda), der Bauch (la barriga) y der Arm (el brazo) son masculinos; das Bein (la pierna) es neutro. El plural de Bein es die Beine y el de Arm, die Arme. Ojo: ü en Rücken se pronuncia con los labios redondeados, como una «i» con boca de «u».',
          examples: [
            { target: 'Das ist der Kopf.', base: 'Esta es la cabeza.' },
            { target: 'Das Kind hat lange Beine.', base: 'El niño tiene piernas largas.' },
          ],
        },
        takeaways: [
          'Nombras la cabeza, la garganta, la espalda, la barriga, el brazo y la pierna en alemán.',
          'Recuerdas el artículo: der Kopf, der Rücken, das Bein.',
        ],
        exercises: [
          ex.translationChoice(
            'der Kopf',
            'la cabeza',
            ['la barriga', 'la pierna', 'la espalda'],
            ['de-kopf'],
            { id: 'de.ex.evx4fdihz022rn' },
          ),
          ex.translationChoice(
            'der Rücken',
            'la espalda',
            ['el brazo', 'la garganta', 'la cabeza'],
            ['de-rucken'],
            { id: 'de.ex.yem2wgdlzwxv5l' },
          ),
          ex.matchPairs(
            [
              ['der Bauch', 'la barriga'],
              ['das Bein', 'la pierna'],
              ['der Arm', 'el brazo'],
              ['der Hals', 'la garganta'],
            ],
            ['de-bauch', 'de-bein', 'de-arm', 'de-hals'],
            { id: 'de.ex.jooejc1rkg8cfn' },
          ),
          ex.imageChoice('🦵', 'das Bein', ['der Arm', 'der Kopf', 'der Bauch'], ['de-bein'], {
            id: 'de.ex.3lbm98mhs21elf',
          }),
          ex.listenChoice(
            'Das ist der Rücken.',
            ['Das ist der Bauch.', 'Das ist der Arm.', 'Das ist das Bein.'],
            ['de-rucken'],
            { id: 'de.ex.bbffre87yppwfv' },
          ),
          ex.fillBlank(
            '___ Bein ist lang.',
            'La pierna es larga.',
            'Das',
            ['Der', 'Die', 'Den'],
            ['de-bein'],
            {
              id: 'de.ex.de3bb0e3cdibi0',
              explanation: 'Bein es neutro: das Bein, aunque «pierna» sea femenino en español.',
            },
          ),
          ex.fillBlank(
            '___ Kopf ist groß.',
            'La cabeza es grande.',
            'Der',
            ['Die', 'Das', 'Ein'],
            ['de-kopf'],
            {
              id: 'de.ex.2ektaqjk3d44tl',
              explanation: 'Kopf es masculino: der Kopf, aunque en español sea «la cabeza».',
            },
          ),
          ex.listenChoice(
            'Der Hals und der Arm.',
            ['Der Hals und der Bauch.', 'Der Kopf und der Arm.', 'Das Bein und der Arm.'],
            ['de-hals', 'de-arm'],
            { id: 'de.ex.sbi8fla0owg7yn' },
          ),
          ex.translateWrite(
            'La espalda y la barriga.',
            'Der Rücken und der Bauch.',
            ['de-rucken', 'de-bauch'],
            { id: 'de.ex.84v5pmfetloud5', acceptedAnswers: ['Der Ruecken und der Bauch.'] },
          ),
          ex.translateWrite(
            'El niño tiene piernas largas.',
            'Das Kind hat lange Beine.',
            ['de-bein'],
            { id: 'de.ex.rapmxn8sms69l6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Mir tut der Kopf weh',
        objective: 'Decir qué te duele con mir tut … weh e ich habe Schmerzen.',
        intro: {
          explanation:
            'Mir tut der Kopf weh funciona como «me duele la cabeza»: mir es «a mí» y la parte del cuerpo es el sujeto. Si son varias, el verbo va en plural: mir tun die Beine weh (me duelen las piernas). Weh siempre va al final. Para preguntar a un amigo: was tut dir weh? (¿qué te duele?). También puedes decir ich habe Schmerzen (tengo dolores) o usar una palabra compuesta: Kopfschmerzen, Halsschmerzen. En alemán, las compuestas se escriben juntas y el artículo es el de la última parte: die Schmerzen → die Kopfschmerzen.',
          examples: [
            { target: 'Mir tut der Bauch weh.', base: 'Me duele la barriga.' },
            { target: 'Ich habe Kopfschmerzen.', base: 'Tengo dolor de cabeza.' },
          ],
        },
        takeaways: [
          'Dices qué te duele con mir tut … weh, y con plural mir tun … weh.',
          'Dices ich habe Schmerzen o usas compuestas como Kopfschmerzen.',
        ],
        exercises: [
          ex.translationChoice(
            'tut weh',
            'duele',
            ['tengo fiebre', 'toma', 'que te mejores'],
            ['de-tut-weh'],
            { id: 'de.ex.cp1ypjb2ohtex0' },
          ),
          ex.translationChoice(
            'die Schmerzen',
            'los dolores',
            ['la fiebre', 'las pastillas', 'el resfriado'],
            ['de-schmerzen'],
            { id: 'de.ex.0lvt70rzz26hcp' },
          ),
          ex.listenChoice(
            'Mir tut der Hals weh.',
            ['Mir tut der Bauch weh.', 'Mir tut der Arm weh.', 'Mir tun die Beine weh.'],
            ['de-tut-weh', 'de-hals'],
            { id: 'de.ex.790k42u62pd0g6' },
          ),
          ex.fillBlank(
            'Mir ___ die Beine weh.',
            'Me duelen las piernas.',
            'tun',
            ['tut', 'ist', 'hat'],
            ['de-tut-weh', 'de-bein'],
            {
              id: 'de.ex.sf546glj4hiizn',
              explanation:
                'Die Beine es plural, así que el verbo va en plural: tun (como «duelen»).',
            },
          ),
          ex.fillBlank(
            'Mir tut der Rücken ___.',
            'Me duele la espalda.',
            'weh',
            ['gut', 'krank', 'nicht'],
            ['de-tut-weh', 'de-rucken'],
            {
              id: 'de.ex.baekbpeu8dnysn',
              explanation: 'Weh va al final de la frase: mir tut der Rücken weh.',
            },
          ),
          ex.orderWords('Mir tut der Kopf weh.', 'Me duele la cabeza.', ['de-tut-weh', 'de-kopf'], {
            id: 'de.ex.xexyzqmf8mrgg1',
          }),
          ex.listenChoice(
            'Ich habe Schmerzen im Arm.',
            ['Ich habe Schmerzen im Bein.', 'Ich habe Halsschmerzen.', 'Ich habe Kopfschmerzen.'],
            ['de-schmerzen', 'de-arm'],
            { id: 'de.ex.vj72wntnuf49bz' },
          ),
          ex.fillBlank(
            'Was tut ___ weh? — Der Bauch.',
            '¿Qué te duele? — La barriga.',
            'dir',
            ['du', 'ich', 'mich'],
            ['de-tut-weh', 'de-bauch'],
            {
              id: 'de.ex.0zmb0bavmj29uq',
              explanation: 'Con weh tun se dice mir (a mí) y dir (a ti), no ich ni du.',
            },
          ),
          ex.translateWrite(
            'Me duele el brazo.',
            'Mir tut der Arm weh.',
            ['de-tut-weh', 'de-arm'],
            {
              id: 'de.ex.u8yyaw6msdt1z5',
            },
          ),
          ex.shortAnswer(
            'Was tut dir weh?',
            '¿Qué te duele? (Responde que te duelen las piernas.)',
            'Mir tun die Beine weh.',
            ['Die Beine tun mir weh.', 'Die Beine.', 'Ich habe Schmerzen in den Beinen.'],
            ['de-tut-weh', 'de-bein'],
            { id: 'de.ex.c6pygelw7gd3kg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ich habe eine Erkältung',
        objective: 'Decir que estás resfriado o con fiebre y desear que alguien se mejore.',
        intro: {
          explanation:
            'Igual que en español, en alemán se «tiene» la enfermedad: ich habe eine Erkältung (tengo un resfriado), ich habe Fieber (tengo fiebre, sin artículo). A alguien enfermo se le dice gute Besserung (que te mejores), sirve con du y con Sie. Cultura: si no puedes ir a trabajar, avisas temprano y el médico te da una Krankmeldung, el certificado de enfermedad para el trabajo; en Alemania hace falta desde el tercer o cuarto día (algunas empresas lo piden desde el primero).',
          examples: [
            { target: 'Ich habe eine Erkältung und Fieber.', base: 'Tengo un resfriado y fiebre.' },
            { target: 'Du bist krank? Gute Besserung!', base: '¿Estás enfermo? ¡Que te mejores!' },
          ],
        },
        takeaways: [
          'Dices ich habe eine Erkältung o ich habe Fieber.',
          'Le deseas a alguien que se mejore con gute Besserung.',
        ],
        exercises: [
          ex.translationChoice(
            'die Erkältung',
            'el resfriado',
            ['la fiebre', 'la pastilla', 'la garganta'],
            ['de-erkaltung'],
            { id: 'de.ex.x2d0bj5y7b8qo8' },
          ),
          ex.translationChoice(
            'gute Besserung',
            'que te mejores',
            ['buenos días', 'hasta pronto', 'mucho gusto'],
            ['de-gute-besserung'],
            { id: 'de.ex.n7v82f9fz0vmaa' },
          ),
          ex.matchPairs(
            [
              ['das Fieber', 'la fiebre'],
              ['die Erkältung', 'el resfriado'],
              ['die Schmerzen', 'los dolores'],
              ['gute Besserung', 'que te mejores'],
            ],
            ['de-fieber', 'de-erkaltung', 'de-schmerzen', 'de-gute-besserung'],
            { id: 'de.ex.nqjoxgxkbwdpf1' },
          ),
          ex.listenChoice(
            'Ich habe Fieber und mir tut der Kopf weh.',
            [
              'Ich habe Fieber und mir tut der Hals weh.',
              'Ich habe keine Erkältung.',
              'Ich bin müde und mir tut der Kopf weh.',
            ],
            ['de-fieber', 'de-kopf'],
            { id: 'de.ex.1n0w5ssg3l5hla' },
          ),
          ex.fillBlank(
            'Ich habe eine ___.',
            'Tengo un resfriado.',
            'Erkältung',
            ['Fieber', 'Kopf', 'Arm'],
            ['de-erkaltung'],
            {
              id: 'de.ex.ocrkoevdjqq7z1',
              skill: 'vocabulary',
              explanation: 'Eine va con un sustantivo femenino: die Erkältung → eine Erkältung.',
            },
          ),
          ex.fillBlank(
            'Du bist krank? Gute ___!',
            '¿Estás enfermo? ¡Que te mejores!',
            'Besserung',
            ['Morgen', 'Tag', 'Abend'],
            ['de-gute-besserung'],
            { id: 'de.ex.7evqmpm92oxjh6', skill: 'vocabulary' },
          ),
          question(
            'de.ex.drytx2qvc6brd3',
            NACHRICHT,
            '¿Por qué no va Jonas a trabajar?',
            'Porque tiene un resfriado, dolor de garganta y un poco de fiebre.',
            [
              'Porque le duele la espalda.',
              'Porque tiene una cita en el banco.',
              'Porque está de vacaciones.',
            ],
            ['de-erkaltung', 'de-hals', 'de-fieber'],
            'Escribe «Ich habe eine Erkältung: Mir tut der Hals weh und ich habe ein bisschen Fieber».',
          ),
          question(
            'de.ex.5vri2cyvy6w5r2',
            NACHRICHT,
            '¿Qué le pide Jonas a Lena?',
            'Que se lo diga al jefe.',
            ['Que lo lleve al médico.', 'Que le compre pastillas.', 'Que trabaje por él.'],
            ['de-erkaltung'],
            'Escribe «Kannst du das bitte dem Chef sagen?».',
          ),
          ex.translateWrite(
            'Tengo un resfriado y fiebre.',
            'Ich habe eine Erkältung und Fieber.',
            ['de-erkaltung', 'de-fieber'],
            {
              id: 'de.ex.bvyaw21ju3v6nm',
              acceptedAnswers: ['Ich habe Fieber und eine Erkältung.'],
            },
          ),
          ex.shortAnswer(
            'Ich bin krank, ich habe Fieber.',
            'Estoy enfermo, tengo fiebre. (Responde: «¡Que te mejores!».)',
            'Gute Besserung!',
            ['Gute Besserung.', 'Oh, gute Besserung!'],
            ['de-gute-besserung'],
            { id: 'de.ex.irih5m6sumcdgz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'In der Apotheke',
        objective: 'Pedir algo en la farmacia y dar indicaciones con el imperativo.',
        intro: {
          explanation:
            'En Alemania los medicamentos, incluso los más comunes, se compran en la Apotheke (la farmacia, con una A roja en la puerta), no en el supermercado. Para pedir: Haben Sie etwas gegen Kopfschmerzen? (¿tiene algo para el dolor de cabeza?): en alemán se dice «contra» (gegen), no «para». Para dar una indicación se usa el imperativo. Con du, el verbo pierde -st: du nimmst → nimm, du trinkst → trink. Con Sie, el verbo va primero y Sie después: Nehmen Sie eine Tablette! Nimm es irregular: el infinitivo es nehmen.',
          examples: [
            {
              target: 'Nimm eine Tablette nach dem Essen!',
              base: '¡Toma una pastilla después de comer!',
            },
            {
              target: 'Nehmen Sie das Medikament zweimal am Tag.',
              base: 'Tome el medicamento dos veces al día.',
            },
          ],
        },
        takeaways: [
          'Pides en la farmacia con Haben Sie etwas gegen …?',
          'Das indicaciones con el imperativo: nimm! con du y nehmen Sie! con Sie.',
        ],
        exercises: [
          ex.translationChoice(
            'die Tablette',
            'la pastilla',
            ['el medicamento', 'la fiebre', 'la farmacia'],
            ['de-tablette'],
            { id: 'de.ex.80s3zqvpink9kz' },
          ),
          ex.translationChoice(
            'nimm',
            'toma (tú)',
            ['debes (te lo dicen)', 'duele', 'que te mejores'],
            ['de-nimm'],
            {
              id: 'de.ex.nij7je1hejjpi2',
              explanation: 'Nimm es el imperativo de nehmen con du: ¡toma!',
            },
          ),
          ex.matchPairs(
            [
              ['die Tablette', 'la pastilla'],
              ['das Medikament', 'el medicamento'],
              ['nimm', 'toma (tú)'],
              ['der Kopf', 'la cabeza'],
            ],
            ['de-tablette', 'de-medikament', 'de-nimm', 'de-kopf'],
            { id: 'de.ex.fymhpx36f5esz4' },
          ),
          ex.listenChoice(
            'Nehmen Sie eine Tablette nach dem Essen.',
            [
              'Nimm eine Tablette nach dem Essen.',
              'Nehmen Sie zwei Tabletten am Tag.',
              'Trinken Sie viel Tee nach dem Essen.',
            ],
            ['de-tablette'],
            { id: 'de.ex.qtx7l2jj7flv68' },
          ),
          ex.fillBlank(
            '___ das Medikament, Max!',
            '¡Toma el medicamento, Max!',
            'Nimm',
            ['Nehmen', 'Nimmst', 'Nehme'],
            ['de-nimm', 'de-medikament'],
            {
              id: 'de.ex.znivpyiiutmcu8',
              explanation: 'Con du, el imperativo de nehmen es nimm (sin -st y sin du).',
            },
          ),
          ex.fillBlank(
            'Trinken ___ viel Wasser, Frau Weber!',
            '¡Tome mucha agua, señora Weber!',
            'Sie',
            ['du', 'ich', 'wir'],
            ['de-nimm'],
            {
              id: 'de.ex.gda5zjznxg2aj0',
              explanation:
                'Con Sie, el imperativo lleva el verbo primero y Sie después: trinken Sie!',
            },
          ),
          question(
            'de.ex.90m2u0g9mxzuy7',
            APOTHEKE,
            '¿Qué busca Anna en la farmacia?',
            'Algo para el dolor de cabeza.',
            [
              'Algo para la fiebre.',
              'Algo para el dolor de espalda.',
              'Un medicamento para un niño.',
            ],
            ['de-kopf', 'de-schmerzen'],
            'Pregunta «Haben Sie etwas gegen Kopfschmerzen?».',
          ),
          question(
            'de.ex.qga045f64frqhj',
            APOTHEKE,
            '¿Cómo tiene que tomar las pastillas?',
            'Una después de comer, tres veces al día.',
            [
              'Dos antes de dormir.',
              'Una por la mañana, nada más.',
              'Tres juntas, después de comer.',
            ],
            ['de-tablette', 'de-nimm'],
            'La farmacéutica dice «Nehmen Sie eine Tablette nach dem Essen, dreimal am Tag».',
          ),
          ex.translateWrite(
            '¡Toma una pastilla!',
            'Nimm eine Tablette!',
            ['de-nimm', 'de-tablette'],
            { id: 'de.ex.xg0jo019talbw9' },
          ),
          ex.translateWrite(
            '¿Tiene algo para el dolor de cabeza?',
            'Haben Sie etwas gegen Kopfschmerzen?',
            ['de-schmerzen', 'de-kopf'],
            { id: 'de.ex.sp94hztl61utf2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Du sollst im Bett bleiben',
        objective: 'Entender y repetir los consejos del médico con sollen.',
        intro: {
          explanation:
            'Sollen es «deber» cuando otra persona te lo indica (el médico, tu jefe, tu mamá): der Arzt sagt, du sollst im Bett bleiben (el médico dice que debes quedarte en cama). No es lo mismo que müssen (tener que, por necesidad). Las formas: ich soll, du sollst, er / sie soll, Sie sollen. Como los demás modales, el segundo verbo va al final en infinitivo. Con Sie, el médico también aconseja con el imperativo: Bleiben Sie zu Hause!',
          examples: [
            { target: 'Du sollst im Bett bleiben.', base: 'Debes quedarte en cama.' },
            {
              target: 'Ich soll viel Wasser trinken.',
              base: 'Debo tomar mucha agua (me lo dijeron).',
            },
          ],
        },
        takeaways: [
          'Repites un consejo con sollen: du sollst, ich soll.',
          'Entiendes al médico cuando te pregunta qué te duele y te da indicaciones.',
        ],
        exercises: [
          ex.translationChoice(
            'du sollst',
            'debes (te lo dicen)',
            ['toma (tú)', 'duele', 'quieres'],
            ['de-du-sollst'],
            {
              id: 'de.ex.1o4fnoj095dus6',
              explanation: 'Du sollst: debes, porque otra persona (el médico, tu jefe) lo dice.',
            },
          ),
          ex.listenChoice(
            'Du sollst im Bett bleiben.',
            [
              'Du willst im Bett bleiben.',
              'Du sollst zu Hause bleiben.',
              'Du musst im Bett bleiben.',
            ],
            ['de-du-sollst'],
            { id: 'de.ex.8cpl2pitwfmln9' },
          ),
          ex.fillBlank(
            'Der Arzt sagt, du ___ viel Tee trinken.',
            'El médico dice que debes tomar mucho té.',
            'sollst',
            ['soll', 'sollen', 'bist'],
            ['de-du-sollst'],
            {
              id: 'de.ex.gyt1ht05ayg788',
              explanation: 'Con du, sollen termina en -st: du sollst.',
            },
          ),
          ex.fillBlank(
            'Ich ___ das Medikament zweimal am Tag nehmen.',
            'Debo tomar el medicamento dos veces al día.',
            'soll',
            ['sollst', 'nimm', 'sollen'],
            ['de-du-sollst', 'de-medikament'],
            {
              id: 'de.ex.xkvhi74jpgye5r',
              explanation: 'Con ich: ich soll (sin terminación), y nehmen al final.',
            },
          ),
          ex.orderWords(
            'Du sollst nicht so viel arbeiten.',
            'No debes trabajar tanto.',
            ['de-du-sollst'],
            { id: 'de.ex.uq911v9j5a26xl' },
          ),
          question(
            'de.ex.vx21wzzyn6ne34',
            PRAXIS,
            '¿Qué le pasa al señor Weber?',
            'Le duele la espalda desde hace tres días y está muy cansado.',
            [
              'Tiene fiebre desde ayer.',
              'Le duele la barriga después de comer.',
              'Le duelen las piernas desde hace una semana.',
            ],
            ['de-rucken', 'de-tut-weh'],
            'Dice «Mir tut der Rücken weh und ich bin sehr müde» y «Seit drei Tagen».',
          ),
          question(
            'de.ex.rcl4gi9lc3fef5',
            PRAXIS,
            '¿Qué le aconseja la doctora?',
            'Caminar todos los días, no estar tanto sentado y tomar el medicamento dos veces al día.',
            [
              'Quedarse en cama tres días.',
              'Tomar mucho té y no trabajar.',
              'Ir a la farmacia a comprar pastillas.',
            ],
            ['de-du-sollst', 'de-medikament'],
            'Dice «Sitzen Sie nicht so viel. Gehen Sie jeden Tag zu Fuß» y «nehmen Sie das Medikament zweimal am Tag»; él repite «Ich soll jeden Tag zu Fuß gehen?».',
          ),
          ex.listenChoice(
            'Gute Besserung, Herr Weber!',
            ['Guten Abend, Herr Weber!', 'Gute Besserung, Frau Weber!', 'Bis bald, Herr Weber!'],
            ['de-gute-besserung'],
            { id: 'de.ex.8x9506igeug5bz' },
          ),
          ex.translateWrite(
            'Debes quedarte en casa.',
            'Du sollst zu Hause bleiben.',
            ['de-du-sollst'],
            { id: 'de.ex.jjfqm89slu3ku9' },
          ),
          ex.shortAnswer(
            'Was sagt der Arzt?',
            '¿Qué dice el médico? (Responde que debes tomar mucha agua: «Ich soll…».)',
            'Ich soll viel Wasser trinken.',
            ['Ich soll viel Wasser trinken!', 'Er sagt, ich soll viel Wasser trinken.'],
            ['de-du-sollst'],
            { id: 'de.ex.wqhtkukg1ukrys' },
          ),
        ],
      },
    ],
  },
};
