import type { DeUnitDef } from '../../de-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A2 U10 «Tecnología y comunicación» (docs/DE_A1_A2.md): los pronombres en acusativo (mich,
 * dich, ihn) y en dativo (mir, dir, ihm) con verbos de comunicación: jemanden anrufen (acusativo:
 * ich rufe dich an), jemandem antworten / etwas schicken (dativo: ich antworte dir, ich schicke ihm
 * eine Nachricht). Separables: anrufen, herunterladen (ich lade die App herunter). La tecnología:
 * der Computer, die E-Mail, das Passwort, funktionieren, kaputt. Contraste con el español: «lo / le»
 * y «me» no distinguen siempre el caso; en alemán mich ≠ mir y ihn ≠ ihm. Cultura: Datenschutz
 * (la protección de datos es muy importante en Alemania), WLAN se dice «ve-lan».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const LENA = reading(
  'de.stim.a2-u10-lena',
  'message',
  'Lena le escribe a su amigo Max desde la computadora.',
  [
    'Hallo, Max!',
    'Mein Handy ist kaputt, ich schreibe dir mit dem Computer.',
    'Ich kann dich heute leider nicht anrufen.',
    'Bitte schick mir eine E-Mail und nicht eine Nachricht aufs Handy!',
    'Morgen kaufe ich ein neues Handy. Dann rufe ich dich an.',
    'Lena',
  ],
  { from: 'Lena', to: 'Max' },
);

const GEBURTSTAG = dialogue(
  'de.stim.a2-u10-geburtstag',
  'Anna y Paul hablan del cumpleaños de su amigo Max.',
  [
    ['Anna', 'Max hat morgen Geburtstag! Rufst du ihn an?'],
    ['Paul', 'Ja, ich rufe ihn morgen Abend an.'],
    ['Anna', 'Ich schicke ihm morgen eine Nachricht. Und ich kaufe ihm ein Buch: er liest gern.'],
    ['Paul', 'Schön! Und ich koche für ihn am Samstag.'],
    ['Anna', 'Lecker! Dann feiern wir mit ihm am Samstag.'],
  ],
);

const OMA = dialogue(
  'de.stim.a2-u10-oma',
  'La abuela de Jonas tiene un problema con la computadora.',
  [
    ['Oma', 'Jonas, kannst du mir helfen? Mein Computer funktioniert nicht.'],
    ['Jonas', 'Ist er kaputt?'],
    ['Oma', 'Nein, er ist neu. Aber ich kann meine E-Mails nicht lesen.'],
    ['Jonas', 'Hast du das Passwort vergessen?'],
    ['Oma', 'Ja, leider!'],
    [
      'Jonas',
      'Ich helfe dir. Wir machen ein neues Passwort. Und schreib es nicht auf einen Zettel!',
    ],
    ['Oma', 'Danke, Jonas! Du bist sehr nett.'],
  ],
);

export const DE_A2_U10: DeUnitDef = {
  names: ['Anna', 'Paul', 'Max', 'Lena', 'Jonas', 'Sophie', 'Lukas'],
  support: ['rufen', 'herunter', 'laden', 'app', 'wlan', 'schreiben', 'aufs', 'zettel'],
  unit: {
    position: 10,
    title: 'Tecnología y comunicación',
    titleEn: 'Technik und Kommunikation',
    description:
      'Mich, dich, ihn (acusativo) y mir, dir, ihm (dativo) con anrufen, antworten y schicken. Mensajes, correos, la computadora, contraseñas y apps.',
    emoji: '💻',
    objective:
      'Puedes hablar de llamadas, mensajes y correos, decir a quién llamas o le escribes con pronombres, y explicar un problema simple con el celular o la computadora.',
    grammar: {
      title: 'Mich / mir, dich / dir, ihn / ihm',
      explanation:
        'Los pronombres cambian según el caso. Acusativo (el objeto directo, como «lo» o «me»): mich, dich, ihn; va con verbos como anrufen, sehen o con für: ich rufe dich an (te llamo). Dativo (la persona que recibe, como «le»): mir, dir, ihm; va con antworten, helfen y con schicken / geben para la persona: ich schicke dir eine Nachricht (te mando un mensaje), ich antworte ihm (le respondo). En español «te» sirve para los dos; en alemán hay que elegir: dich (te llamo) frente a dir (te escribo). Ihn y ihm también reemplazan a cosas masculinas: der Computer → ich brauche ihn.',
      examples: [
        { target: 'Ich rufe dich morgen an.', base: 'Te llamo mañana.' },
        { target: 'Ich schicke dir eine E-Mail.', base: 'Te mando un correo.' },
        {
          target: 'Max schreibt mir, und ich antworte ihm.',
          base: 'Max me escribe, y yo le respondo.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U10). Sin revisión nativa: revisar «eine Nachricht aufs Handy» (más natural «eine SMS» / «eine WhatsApp», que evitamos por marca), «schreib es nicht auf einen Zettel» como consejo de Datenschutz, «antworten» con dativo (ich antworte dir) frente a «beantworten» + acusativo (no se enseña), y «die E-Mail» (en el sur y en Austria también «das E-Mail»). Mir ya estaba en el apoyo de U8 (mir tut … weh); aquí se enseña como palabra.',
    },
    words: [
      w('de-mich', 'mich', 'me (acusativo)', 'Ruf mich morgen an!', '¡Llámame mañana!', [
        'pronouns',
        'accusative',
      ]),
      w(
        'de-dich',
        'dich',
        'te (acusativo)',
        'Ich rufe dich heute Abend an.',
        'Te llamo esta noche.',
        ['pronouns', 'accusative'],
      ),
      w(
        'de-ihn',
        'ihn',
        'lo (a él)',
        'Der Computer ist neu. Ich brauche ihn für die Arbeit.',
        'La computadora es nueva. La necesito para el trabajo.',
        ['pronouns', 'accusative'],
      ),
      w(
        'de-mir',
        'mir',
        'a mí',
        'Kannst du mir eine Nachricht schicken?',
        '¿Puedes mandarme un mensaje?',
        ['pronouns', 'dative'],
      ),
      w('de-ihm', 'ihm', 'le (a él)', 'Ich schicke ihm eine E-Mail.', 'Le mando un correo.', [
        'pronouns',
        'dative',
      ]),
      w(
        'de-schicken',
        'schicken',
        'enviar',
        'Ich schicke dir eine Nachricht.',
        'Te envío un mensaje.',
        ['communication'],
        { acceptedTranslations: ['mandar'] },
      ),
      w(
        'de-anrufen',
        'anrufen',
        'llamar (por teléfono)',
        'Ich rufe meine Mutter jeden Sonntag an.',
        'Llamo a mi mamá todos los domingos.',
        ['communication'],
      ),
      w(
        'de-antworten',
        'antworten',
        'responder',
        'Bitte antworte mir heute!',
        '¡Por favor, respóndeme hoy!',
        ['communication'],
        { acceptedTranslations: ['contestar'] },
      ),
      w(
        'de-nachricht',
        'die Nachricht',
        'el mensaje',
        'Ich habe eine Nachricht von Anna.',
        'Tengo un mensaje de Anna.',
        ['communication', 'f'],
        { emoji: '💬', acceptedTranslations: ['la noticia'] },
      ),
      w(
        'de-e-mail',
        'die E-Mail',
        'el correo electrónico',
        'Ich schreibe dem Chef eine E-Mail.',
        'Le escribo un correo electrónico al jefe.',
        ['communication', 'f'],
        {
          emoji: '📧',
          acceptedTranslations: ['el correo', 'el mail'],
          acceptedTexts: ['die Email'],
        },
      ),
      w(
        'de-computer',
        'der Computer',
        'la computadora',
        'Mein Computer ist alt, aber er funktioniert.',
        'Mi computadora es vieja, pero funciona.',
        ['technology', 'm'],
        { emoji: '💻', acceptedTranslations: ['el ordenador'] },
      ),
      w(
        'de-herunterladen',
        'herunterladen',
        'descargar',
        'Ich lade die App herunter.',
        'Descargo la app.',
        ['technology'],
        { acceptedTranslations: ['bajar'] },
      ),
      w(
        'de-passwort',
        'das Passwort',
        'la contraseña',
        'Ich habe das Passwort vergessen.',
        'Olvidé la contraseña.',
        ['technology', 'n'],
        { emoji: '🔑', acceptedTranslations: ['la clave'] },
      ),
      w(
        'de-funktionieren',
        'funktionieren',
        'funcionar',
        'Das WLAN funktioniert nicht.',
        'El wifi no funciona.',
        ['technology'],
      ),
      w(
        'de-kaputt',
        'kaputt',
        'roto',
        'Mein Handy ist kaputt.',
        'Mi celular está roto.',
        ['technology'],
        { acceptedTranslations: ['descompuesto', 'averiado'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Ich schicke dir eine Nachricht',
        objective: 'Hablar de mensajes y correos, y decir a quién se los mandas.',
        intro: {
          explanation:
            'Schicken es enviar o mandar. La persona que recibe va en dativo: mir (a mí), dir (a ti). Ich schicke dir eine Nachricht = te mando un mensaje. Kannst du mir eine E-Mail schicken? = ¿puedes mandarme un correo? Con modales (kann, will, muss), schicken va al final. Die Nachricht es el mensaje (también la noticia) y die E-Mail, el correo electrónico: las dos son femeninas.',
          examples: [
            { target: 'Ich schicke dir eine Nachricht.', base: 'Te mando un mensaje.' },
            { target: 'Kannst du mir eine E-Mail schicken?', base: '¿Puedes mandarme un correo?' },
          ],
        },
        takeaways: [
          'Mandas mensajes y correos con schicken.',
          'Dices a quién con mir y dir: ich schicke dir eine E-Mail.',
        ],
        exercises: [
          ex.translationChoice(
            'schicken',
            'enviar',
            ['responder', 'descargar', 'llamar (por teléfono)'],
            ['de-schicken'],
            { id: 'de.ex.nilaq36ju42w6r' },
          ),
          ex.imageChoice(
            '💬',
            'die Nachricht',
            ['die E-Mail', 'das Handy', 'die Uhr'],
            ['de-nachricht'],
            { id: 'de.ex.k24enw8jhfposr' },
          ),
          ex.matchPairs(
            [
              ['die Nachricht', 'el mensaje'],
              ['die E-Mail', 'el correo electrónico'],
              ['schicken', 'enviar'],
              ['mir', 'a mí'],
            ],
            ['de-nachricht', 'de-e-mail', 'de-schicken', 'de-mir'],
            { id: 'de.ex.ft1uprmswvcz0h' },
          ),
          ex.listenChoice(
            'Ich schicke dir eine E-Mail.',
            [
              'Ich schicke dir eine Nachricht.',
              'Du schickst mir eine E-Mail.',
              'Ich schreibe dir eine E-Mail.',
            ],
            ['de-schicken', 'de-e-mail'],
            { id: 'de.ex.96bz4q7q6utjbo' },
          ),
          ex.fillBlank(
            'Kannst du ___ eine Nachricht schicken?',
            '¿Puedes mandarme un mensaje?',
            'mir',
            ['ich', 'mein', 'mich'],
            ['de-mir', 'de-nachricht'],
            {
              id: 'de.ex.y8pdmzu4t40b82',
              explanation: 'La persona que recibe va en dativo: mir (a mí).',
            },
          ),
          ex.fillBlank(
            'Ich ___ dir morgen eine E-Mail.',
            'Mañana te mando un correo.',
            'schicke',
            ['schicken', 'schickst', 'schickt'],
            ['de-schicken'],
            {
              id: 'de.ex.2b6ars4pcqwwwv',
              explanation: 'Con ich, el verbo termina en -e: ich schicke.',
            },
          ),
          ex.orderWords(
            'Ich schicke dir eine Nachricht.',
            'Te mando un mensaje.',
            ['de-schicken', 'de-nachricht'],
            { id: 'de.ex.c9ndsi3taryin8' },
          ),
          ex.listenChoice(
            'Ich habe eine Nachricht von Anna.',
            [
              'Ich habe eine E-Mail von Anna.',
              'Ich schicke Anna eine Nachricht.',
              'Anna hat eine Nachricht von mir.',
            ],
            ['de-nachricht'],
            { id: 'de.ex.jondvzhy280a46' },
          ),
          ex.translateWrite(
            'Te mando un mensaje.',
            'Ich schicke dir eine Nachricht.',
            ['de-schicken', 'de-nachricht'],
            { id: 'de.ex.gc3vectsra575e' },
          ),
          ex.translateWrite(
            '¿Puedes mandarme un correo?',
            'Kannst du mir eine E-Mail schicken?',
            ['de-mir', 'de-e-mail', 'de-schicken'],
            { id: 'de.ex.rvcns9p9uyqwp9', acceptedAnswers: ['Kannst du mir eine Email schicken?'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Ruf mich an!',
        objective: 'Hablar de llamadas y respuestas con mich, dich, mir y dir.',
        intro: {
          explanation:
            'Anrufen (llamar por teléfono) es separable: ich rufe dich an, y la persona va en acusativo: mich, dich. Antworten (responder) va con dativo: ich antworte dir, antworte mir! En español decimos «te llamo» y «te respondo» con el mismo «te»; en alemán cambia: dich anrufen, pero dir antworten. El imperativo con du: ruf mich an!, antworte mir!',
          examples: [
            { target: 'Ruf mich morgen an!', base: '¡Llámame mañana!' },
            { target: 'Ich antworte dir heute Abend.', base: 'Te respondo esta noche.' },
          ],
        },
        takeaways: [
          'Dices que llamas a alguien con anrufen + mich / dich.',
          'Dices que le respondes a alguien con antworten + mir / dir.',
        ],
        exercises: [
          ex.translationChoice(
            'anrufen',
            'llamar (por teléfono)',
            ['enviar', 'responder', 'escribir'],
            ['de-anrufen'],
            { id: 'de.ex.2kzky4b3x3jhxw' },
          ),
          ex.translationChoice(
            'antworten',
            'responder',
            ['preguntar', 'enviar', 'descargar'],
            ['de-antworten'],
            { id: 'de.ex.rkw9l6i86phftv' },
          ),
          ex.listenChoice(
            'Ich rufe dich morgen an.',
            ['Ich rufe dich heute an.', 'Du rufst mich morgen an.', 'Ich antworte dir morgen.'],
            ['de-anrufen', 'de-dich'],
            { id: 'de.ex.yu5yq4fjlfj770' },
          ),
          ex.fillBlank(
            'Ruf ___ bitte an!',
            '¡Llámame, por favor!',
            'mich',
            ['mir', 'ich', 'mein'],
            ['de-mich', 'de-anrufen'],
            {
              id: 'de.ex.t6w56030ux0azf',
              explanation: 'Anrufen va con acusativo: ruf mich an (no mir).',
            },
          ),
          ex.fillBlank(
            'Ich antworte ___ heute Abend.',
            'Te respondo esta noche.',
            'dir',
            ['dich', 'du', 'dein'],
            ['de-antworten'],
            {
              id: 'de.ex.13kve7wyxs7sm8',
              explanation: 'Antworten va con dativo: ich antworte dir (no dich).',
            },
          ),
          ex.matchPairs(
            [
              ['mich', 'me (acusativo)'],
              ['dich', 'te (acusativo)'],
              ['anrufen', 'llamar (por teléfono)'],
              ['antworten', 'responder'],
            ],
            ['de-mich', 'de-dich', 'de-anrufen', 'de-antworten'],
            { id: 'de.ex.o4zagjjtyndol7' },
          ),
          question(
            'de.ex.wutjb0krih09mw',
            LENA,
            '¿Por qué Lena no puede llamar a Max hoy?',
            'Porque su celular está roto.',
            [
              'Porque no tiene su número.',
              'Porque trabaja hasta tarde.',
              'Porque su computadora no funciona.',
            ],
            ['de-kaputt', 'de-anrufen', 'de-computer'],
            'Escribe «Mein Handy ist kaputt» y «Ich kann dich heute leider nicht anrufen».',
          ),
          question(
            'de.ex.fkivpd5ktcmjpt',
            LENA,
            '¿Qué le pide Lena a Max?',
            'Que le mande un correo y no un mensaje al celular.',
            [
              'Que la llame esta noche.',
              'Que le compre un celular nuevo.',
              'Que le responda mañana por teléfono.',
            ],
            ['de-e-mail', 'de-schicken', 'de-mir'],
            'Escribe «Bitte schick mir eine E-Mail und nicht eine Nachricht aufs Handy!».',
          ),
          ex.translateWrite('¡Llámame mañana!', 'Ruf mich morgen an!', ['de-mich', 'de-anrufen'], {
            id: 'de.ex.6fbjggwepmtscc',
          }),
          ex.shortAnswer(
            'Wann rufst du mich an?',
            '¿Cuándo me llamas? (Responde que llamas esta noche: «heute Abend».)',
            'Ich rufe dich heute Abend an.',
            ['Heute Abend rufe ich dich an.', 'Heute Abend.', 'Ich rufe dich heute Abend an!'],
            ['de-dich', 'de-anrufen'],
            { id: 'de.ex.bw6e9bql9y2h2w' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Ihn oder ihm?',
        objective: 'Hablar de otra persona con ihn (acusativo) e ihm (dativo).',
        intro: {
          explanation:
            'Para «él» como objeto: ihn en acusativo (ich rufe ihn an, ich sehe ihn, für ihn) e ihm en dativo (ich antworte ihm, ich schicke ihm eine Nachricht). Es como «lo» y «le» en español: lo llamo / le mando un mensaje. Ihn también reemplaza a un sustantivo masculino: Der Computer? Ich brauche ihn. En el oído se parecen: ihn termina en n e ihm, en m.',
          examples: [
            { target: 'Max hat Geburtstag. Ich rufe ihn an.', base: 'Max cumple años. Lo llamo.' },
            { target: 'Ich schicke ihm eine Nachricht.', base: 'Le mando un mensaje.' },
          ],
        },
        takeaways: [
          'Usas ihn con anrufen, für y el objeto directo.',
          'Usas ihm con antworten y para la persona que recibe algo.',
        ],
        exercises: [
          ex.translationChoice(
            'ihn',
            'lo (a él)',
            ['le (a él)', 'a mí', 'te (acusativo)'],
            ['de-ihn'],
            { id: 'de.ex.vrajdd5dki0of8' },
          ),
          ex.translationChoice(
            'ihm',
            'le (a él)',
            ['lo (a él)', 'me (acusativo)', 'a mí'],
            ['de-ihm'],
            { id: 'de.ex.17k566ho5bxkal' },
          ),
          ex.listenChoice(
            'Ich rufe ihn morgen an.',
            ['Ich rufe ihm morgen an.', 'Ich rufe dich morgen an.', 'Er ruft mich morgen an.'],
            ['de-ihn', 'de-anrufen'],
            {
              id: 'de.ex.jinibtapf0jckl',
              explanation: 'Ihn termina en n: con anrufen va el acusativo.',
            },
          ),
          ex.fillBlank(
            'Paul schreibt mir eine Nachricht. Ich antworte ___ morgen.',
            'Paul me escribe un mensaje. Le respondo mañana.',
            'ihm',
            ['ihn', 'er', 'sein'],
            ['de-ihm', 'de-antworten'],
            {
              id: 'de.ex.l4ilq4u3yd0j4q',
              explanation: 'Antworten va con dativo: ich antworte ihm.',
            },
          ),
          ex.fillBlank(
            'Der Computer ist neu. Ich brauche ___ für die Arbeit.',
            'La computadora es nueva. La necesito para el trabajo.',
            'ihn',
            ['ihm', 'er', 'sie'],
            ['de-ihn', 'de-computer'],
            {
              id: 'de.ex.q4hs8ioo88pgxk',
              explanation:
                'Der Computer es masculino, así que el pronombre de objeto directo es ihn (aunque en español digamos «la»).',
            },
          ),
          ex.orderWords(
            'Ich schicke ihm eine E-Mail.',
            'Le mando un correo.',
            ['de-ihm', 'de-schicken'],
            { id: 'de.ex.9pgxw3agbmgbt4' },
          ),
          question(
            'de.ex.wedj4t939z319g',
            GEBURTSTAG,
            '¿Qué hace Paul para el cumpleaños de Max?',
            'Lo llama mañana por la noche y cocina para él el sábado.',
            [
              'Le manda un mensaje y le compra un libro.',
              'Le manda un correo.',
              'Lo visita mañana por la mañana.',
            ],
            ['de-ihn', 'de-anrufen'],
            'Paul dice «ich rufe ihn morgen Abend an» y «ich koche für ihn am Samstag».',
          ),
          question(
            'de.ex.5mbi1az63b04ro',
            GEBURTSTAG,
            '¿Por qué Anna le compra un libro a Max?',
            'Porque a Max le gusta leer.',
            ['Porque es barato.', 'Porque Max se lo pidió.', 'Porque Paul no tiene tiempo.'],
            ['de-ihm'],
            'Anna dice «ich kaufe ihm ein Buch: er liest gern».',
          ),
          ex.translateWrite(
            'Le mando un mensaje.',
            'Ich schicke ihm eine Nachricht.',
            ['de-ihm', 'de-schicken', 'de-nachricht'],
            { id: 'de.ex.mdawmoaqamw2pu' },
          ),
          ex.translateWrite(
            'Lo llamo esta noche.',
            'Ich rufe ihn heute Abend an.',
            ['de-ihn', 'de-anrufen'],
            { id: 'de.ex.mcrxndblnq6hu7', acceptedAnswers: ['Heute Abend rufe ich ihn an.'] },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Der Computer ist kaputt',
        objective: 'Explicar que algo no funciona o está roto.',
        intro: {
          explanation:
            'Para un problema con la tecnología: das funktioniert nicht (no funciona) o das ist kaputt (está roto). Kaputt se usa mucho más que en español: un celular, una computadora o una puerta pueden estar kaputt. Der Computer es masculino, así que se reemplaza con er o ihn: Mein Computer ist kaputt. Ich brauche ihn! El WLAN (el wifi) se pronuncia «ve-lan».',
          examples: [
            { target: 'Das WLAN funktioniert nicht.', base: 'El wifi no funciona.' },
            { target: 'Mein Computer ist kaputt.', base: 'Mi computadora está rota.' },
          ],
        },
        takeaways: [
          'Dices que algo no funciona con funktioniert nicht.',
          'Dices que algo está roto con kaputt.',
        ],
        exercises: [
          ex.translationChoice('kaputt', 'roto', ['nuevo', 'caro', 'lento'], ['de-kaputt'], {
            id: 'de.ex.nllw43d1drs41n',
          }),
          ex.imageChoice(
            '💻',
            'der Computer',
            ['das Handy', 'die Uhr', 'das Buch'],
            ['de-computer'],
            { id: 'de.ex.yw7mtdeg7nkcw1' },
          ),
          ex.matchPairs(
            [
              ['der Computer', 'la computadora'],
              ['kaputt', 'roto'],
              ['funktionieren', 'funcionar'],
              ['schicken', 'enviar'],
            ],
            ['de-computer', 'de-kaputt', 'de-funktionieren', 'de-schicken'],
            { id: 'de.ex.d3a05w720svuug' },
          ),
          ex.listenChoice(
            'Das WLAN funktioniert nicht.',
            [
              'Das Handy funktioniert nicht.',
              'Das WLAN funktioniert gut.',
              'Der Computer ist kaputt.',
            ],
            ['de-funktionieren'],
            { id: 'de.ex.klmn5oq7iu6on0' },
          ),
          ex.fillBlank(
            'Mein Handy ___ nicht.',
            'Mi celular no funciona.',
            'funktioniert',
            ['funktionieren', 'kaputt', 'ist'],
            ['de-funktionieren'],
            {
              id: 'de.ex.6z6qyx0jcs0l1d',
              explanation: 'Con das Handy (es), el verbo termina en -t: es funktioniert.',
            },
          ),
          ex.fillBlank(
            'Der Computer ist alt, aber ___ funktioniert.',
            'La computadora es vieja, pero funciona.',
            'er',
            ['sie', 'es', 'ihn'],
            ['de-computer', 'de-funktionieren'],
            {
              id: 'de.ex.c3m8w7tzjjfqkl',
              explanation: 'Der Computer es masculino: se reemplaza con er.',
            },
          ),
          ex.listenChoice(
            'Mein Computer ist kaputt.',
            ['Mein Computer ist neu.', 'Mein Handy ist kaputt.', 'Dein Computer ist kaputt.'],
            ['de-computer', 'de-kaputt'],
            { id: 'de.ex.up2jl8fwegpkmm' },
          ),
          ex.orderWords(
            'Das Handy funktioniert nicht.',
            'El celular no funciona.',
            ['de-funktionieren'],
            { id: 'de.ex.gz8m277xez8tkb' },
          ),
          ex.translateWrite('Mi celular está roto.', 'Mein Handy ist kaputt.', ['de-kaputt'], {
            id: 'de.ex.7e0noc5pcv2s03',
          }),
          ex.shortAnswer(
            'Funktioniert dein Computer?',
            '¿Funciona tu computadora? (Responde que no, que está rota.)',
            'Nein, er ist kaputt.',
            [
              'Nein, mein Computer ist kaputt.',
              'Nein, er funktioniert nicht. Er ist kaputt.',
              'Nein, kaputt.',
            ],
            ['de-computer', 'de-kaputt'],
            { id: 'de.ex.lch6omitwq5abf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Das Passwort',
        objective: 'Hablar de apps, descargas y contraseñas, y ayudar con un problema.',
        intro: {
          explanation:
            'Herunterladen (descargar) es separable, como anrufen: ich lade die App herunter. Das Passwort es la contraseña. Cultura: en Alemania el Datenschutz (la protección de datos) es un tema serio: muchas personas no comparten fotos de otros sin permiso, revisan qué datos pide una app y nunca dicen su contraseña. Para pedir ayuda: Kannst du mir helfen? (helfen va con dativo: mir, dir, ihm).',
          examples: [
            { target: 'Ich lade die App herunter.', base: 'Descargo la app.' },
            { target: 'Ich habe das Passwort vergessen.', base: 'Olvidé la contraseña.' },
          ],
        },
        takeaways: [
          'Dices que descargas algo con herunterladen: ich lade … herunter.',
          'Hablas de contraseñas y pides ayuda con Kannst du mir helfen?',
        ],
        exercises: [
          ex.translationChoice(
            'das Passwort',
            'la contraseña',
            ['el mensaje', 'el correo electrónico', 'la computadora'],
            ['de-passwort'],
            { id: 'de.ex.d0zpnc94es9yog' },
          ),
          ex.translationChoice(
            'herunterladen',
            'descargar',
            ['enviar', 'funcionar', 'llamar (por teléfono)'],
            ['de-herunterladen'],
            { id: 'de.ex.hkkidkke9izfna' },
          ),
          ex.listenChoice(
            'Ich habe das Passwort vergessen.',
            [
              'Ich habe das Handy vergessen.',
              'Ich habe das Passwort gefunden.',
              'Du hast das Passwort vergessen.',
            ],
            ['de-passwort'],
            { id: 'de.ex.uk5ehryxcn0h3t' },
          ),
          ex.fillBlank(
            'Ich lade die App ___.',
            'Descargo la app.',
            'herunter',
            ['an', 'kaputt', 'mit'],
            ['de-herunterladen'],
            {
              id: 'de.ex.g2v7zfxryw841n',
              explanation: 'Herunterladen es separable: herunter va al final, como an en anrufen.',
            },
          ),
          ex.fillBlank(
            'Kannst du ___ helfen? Mein Computer funktioniert nicht.',
            '¿Puedes ayudarme? Mi computadora no funciona.',
            'mir',
            ['mich', 'ich', 'mein'],
            ['de-mir', 'de-computer'],
            {
              id: 'de.ex.ilrua86xq5j9tw',
              explanation: 'Helfen va con dativo: kannst du mir helfen? (no mich).',
            },
          ),
          ex.orderWords('Ich lade die App herunter.', 'Descargo la app.', ['de-herunterladen'], {
            id: 'de.ex.xwsbqzklsnzcfo',
          }),
          question(
            'de.ex.xlmtpibj5mxzb2',
            OMA,
            '¿Cuál es el problema de la abuela?',
            'Olvidó la contraseña y no puede leer sus correos; la computadora no está rota.',
            [
              'La computadora está rota y es vieja.',
              'El wifi no funciona.',
              'No sabe descargar una app.',
            ],
            ['de-passwort', 'de-kaputt', 'de-e-mail'],
            'Dice «er ist neu», «ich kann meine E-Mails nicht lesen» y, sobre el Passwort, «Ja, leider!».',
          ),
          question(
            'de.ex.vvjxhhpa3clc24',
            OMA,
            '¿Qué le aconseja Jonas a su abuela?',
            'No escribir la contraseña nueva en un papel.',
            [
              'Comprar una computadora nueva.',
              'Llamarlo cada vez que olvide la contraseña.',
              'Mandarle la contraseña por correo.',
            ],
            ['de-passwort'],
            'Jonas dice «Wir machen ein neues Passwort. Und schreib es nicht auf einen Zettel!».',
          ),
          ex.translateWrite(
            'Olvidé la contraseña.',
            'Ich habe das Passwort vergessen.',
            ['de-passwort'],
            { id: 'de.ex.3icz4s0ainzt9q' },
          ),
          ex.shortAnswer(
            'Was machst du mit der App?',
            '¿Qué haces con la app? (Responde que la descargas: «Ich lade sie…».)',
            'Ich lade sie herunter.',
            ['Ich lade die App herunter.', 'Ich lade sie jetzt herunter.'],
            ['de-herunterladen'],
            { id: 'de.ex.rjlgohpjrs69gk' },
          ),
        ],
      },
    ],
  },
};
