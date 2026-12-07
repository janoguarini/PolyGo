import type { WritingRequirement, WritingTaskDef } from '../../../shared/writing';
import type { DeUnitDef } from '../../de-course';
import { DE_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán B1 U8 «Medios y tecnología» (docs/DE_B1.md §3): la tele, las revistas y la publicidad; los
 * aparatos y los datos (speichern, löschen, hochladen, teilen); la dependencia del celular.
 * Gramática: la pasiva en pasado (wurde / wurden + participio al final: das Foto wurde gelöscht);
 * verbos con preposición fija (warten auf, sich beschäftigen mit, sprechen über) y los adverbios
 * da(r)- / wo(r)- (darüber, worüber, darauf, worauf).
 * Diferencia con el español: «esperar» no lleva preposición en español (espero un mensaje), en alemán
 * sí (ich warte auf eine Nachricht); para cosas no se usa preposición + pronombre (über es) sino
 * darüber; la pasiva en pasado es típica de textos escritos e historia.
 * Cultura: el Museum für Kommunikation de Fráncfort y Philipp Reis, que presentó su teléfono en
 * Fráncfort en 1861; Colonia, Leipzig, Berna, Múnich.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const MEDIEN = reading(
  'de.stim.b1-u8-medien',
  'post',
  'Lea, de Leipzig, cuenta en una red social qué medios usa.',
  [
    'Ich habe drei Geräte: ein Handy, einen Computer und einen Fernseher.',
    'Aber fernsehen finde ich langweilig: Es gibt zu viel Werbung.',
    'Nur eine Sendung sehe ich jeden Sonntag: einen Krimi aus Österreich.',
    'Ich lese jede Woche eine Zeitschrift über Musik.',
    'Ich lese sie auf Papier, nicht auf dem Bildschirm.',
    'Am Bildschirm werden meine Augen schnell müde.',
  ],
  { title: 'Meine Medien', from: 'Lea' },
);

const HANDY = dialogue(
  'de.stim.b1-u8-handy',
  'En Berna, Luca no puede sacar más fotos y le pide ayuda a su hermana Sara.',
  [
    ['Luca', 'Sara, mein Handy speichert keine Fotos mehr. Was ist passiert?'],
    ['Sara', 'Zeig mal. Dein Handy ist voll! Du hast so viele Fotos und Videos.'],
    ['Luca', 'Ja, aber ich möchte keine Fotos löschen.'],
    ['Sara', 'Dann lade sie ins Internet hoch. Dort werden die Daten gespeichert.'],
    ['Luca', 'Und dann sieht jeder meine Fotos? Ich will sie nicht teilen.'],
    ['Sara', 'Keine Angst, nur du kannst sie sehen. Und die schlechten Fotos solltest du löschen.'],
    ['Luca', 'Gut, das mache ich heute Abend.'],
  ],
  DE_B1_RATE,
);

const GESCHICHTE = reading(
  'de.stim.b1-u8-geschichte',
  'description',
  'Un cartel del Museo de la Comunicación de Fráncfort cuenta la historia del teléfono.',
  [
    'Das erste Telefon wurde 1861 in Frankfurt gezeigt.',
    'Der Lehrer Philipp Reis hat es gebaut.',
    'Damals hatten nicht viele Leute ein Telefon.',
    'Später wurden die Telefone kleiner, und sie wurden immer billiger.',
    'Heute hat jeder ein Handy.',
    'Im Museum können Sie viele alte Geräte sehen.',
  ],
  { title: 'Vom Telefon zum Handy' },
);

const FERNSEHEN = dialogue(
  'de.stim.b1-u8-fernsehen',
  'En Colonia, Jan y su abuela están en la sala a la noche.',
  [
    ['Oma', 'Jan, um acht kommt eine Sendung über Köln. Darauf warte ich schon seit Tagen!'],
    ['Jan', 'Fernsehen? Ich sehe lieber Videos auf dem Handy.'],
    ['Oma', 'Auf dem Handy? Der Bildschirm ist so klein!'],
    ['Jan', 'Ja, aber dort gibt es keine Werbung. Im Fernsehen gibt es so viel Werbung.'],
    ['Oma', 'Das stimmt. Und worüber sprechen die Leute in deinen Videos?'],
    ['Jan', 'Über Fußball. Ich beschäftige mich viel mit Fußball. Darüber spreche ich gern.'],
    ['Oma', 'Gut. Dann sehen wir zuerst meine Sendung, und danach zeigst du mir dein Video.'],
  ],
  DE_B1_RATE,
);

const DETOX = reading(
  'de.stim.b1-u8-detox',
  'description',
  'Una revista de Múnich cuenta la experiencia de Felix, que pasó una semana sin celular.',
  [
    'Felix aus München war abhängig von seinem Handy.',
    'Er war immer erreichbar, auch nachts.',
    'Jeden Tag hat er vier Stunden auf den Bildschirm gesehen.',
    'Dann hat er einen Test gemacht: eine Woche ohne Handy.',
    'Am Anfang war es schwer: Er hat immer auf Nachrichten gewartet.',
    'Aber nach drei Tagen hat er mehr gelesen und besser geschlafen.',
    'Jetzt ist sein Handy abends aus.',
  ],
  { title: 'Eine Woche ohne Handy' },
);

export const DE_B1_U08: DeUnitDef = {
  names: ['Lea', 'Luca', 'Jan', 'Philipp', 'Reis', 'Leipzig', 'Frankfurt'],
  support: [
    'fernseher',
    'medien',
    'krimi',
    'papier',
    'foto',
    'video',
    'zeigen',
    'voll',
    'internet',
    'gespeichert',
    'gelöscht',
    'hochgeladen',
    'telefon',
    'gezeigt',
    'gebaut',
    'darauf',
    'worauf',
    'test',
    'schwer',
  ],
  unit: {
    position: 8,
    title: 'Medios y tecnología',
    titleEn: 'Medien und Technik',
    description:
      'La tele, las revistas y la publicidad; aparatos y datos (speichern, löschen, hochladen, teilen). La pasiva en pasado (wurde gelöscht), warten auf y darüber / worüber.',
    emoji: '📱',
    objective:
      'Puedes hablar de los medios y aparatos que usas, contar qué se hizo con tus datos y tus fotos, y opinar sobre la dependencia del celular.',
    grammar: {
      title: 'Passiv Präteritum (wurde gemacht) · warten auf · darüber / worüber',
      explanation:
        'La pasiva en pasado se arma con wurde (singular) o wurden (plural) + participio al final: das Foto wurde gelöscht, die Daten wurden gespeichert. Es típica de los textos escritos y de la historia. Muchos verbos van con una preposición fija: warten auf + acusativo (esperar), sich beschäftigen mit + dativo (ocuparse de), sprechen über (hablar de). Para preguntar por una cosa se usa wo(r) + preposición (worüber? worauf?), y para retomarla, da(r) + preposición (darüber, darauf); la r aparece delante de vocal.',
      examples: [
        { target: 'Das Video wurde gestern hochgeladen.', base: 'El video se subió ayer.' },
        { target: 'Ich warte auf eine Nachricht.', base: 'Espero un mensaje.' },
        {
          target: 'Worüber sprecht ihr? — Darüber sprechen wir später.',
          base: '¿De qué hablan? — De eso hablamos después.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U8). Sin revisión nativa. Dudas concretas: «wurde» como palabra suelta traducida «fue» (sólo tiene sentido como auxiliar de la pasiva o como «se volvió»); «darüber» = «de eso» y «worüber» = «¿de qué?» (dependen del verbo: sprechen über, sich freuen über); «die Sendung» como «el programa» (frente a das Programm, la programación); «erreichbar» como «localizable / disponible»; «sich beschäftigen» sin «mit» en el texto de la palabra; si «Am Bildschirm werden meine Augen schnell müde» suena natural; el dato histórico de Philipp Reis (teléfono presentado en Fráncfort en 1861) conviene verificarlo.',
    },
    words: [
      w(
        'de-sendung',
        'die Sendung',
        'el programa',
        'Um acht kommt eine Sendung über Köln.',
        'A las ocho dan un programa sobre Colonia.',
        ['media'],
        { emoji: '📺', acceptedTranslations: ['la emisión', 'el programa de televisión'] },
      ),
      w(
        'de-werbung',
        'die Werbung',
        'la publicidad',
        'Im Fernsehen gibt es zu viel Werbung.',
        'En la tele hay demasiada publicidad.',
        ['media'],
        { acceptedTranslations: ['los anuncios', 'la propaganda'] },
      ),
      w(
        'de-zeitschrift',
        'die Zeitschrift',
        'la revista',
        'Ich lese jede Woche eine Zeitschrift über Musik.',
        'Leo todas las semanas una revista de música.',
        ['media'],
        { emoji: '📰' },
      ),
      w(
        'de-bildschirm',
        'der Bildschirm',
        'la pantalla',
        'Der Bildschirm von meinem Handy ist kaputt.',
        'La pantalla de mi celular está rota.',
        ['technology'],
        { emoji: '🖥️' },
      ),
      w(
        'de-gerat',
        'das Gerät',
        'el aparato',
        'Ich habe drei Geräte: ein Handy, einen Computer und einen Fernseher.',
        'Tengo tres aparatos: un celular, una computadora y un televisor.',
        ['technology'],
        { acceptedTexts: ['das Geraet'], acceptedTranslations: ['el dispositivo'] },
      ),
      w(
        'de-daten',
        'die Daten',
        'los datos',
        'Meine Daten werden im Internet gespeichert.',
        'Mis datos se guardan en internet.',
        ['technology'],
      ),
      w(
        'de-speichern',
        'speichern',
        'guardar',
        'Ich speichere die Fotos auf dem Computer.',
        'Guardo las fotos en la computadora.',
        ['technology'],
        { emoji: '💾', acceptedTranslations: ['almacenar'] },
      ),
      w(
        'de-loschen',
        'löschen',
        'borrar',
        'Du solltest alte Fotos löschen.',
        'Deberías borrar las fotos viejas.',
        ['technology'],
        { acceptedTexts: ['loeschen'], acceptedTranslations: ['eliminar'] },
      ),
      w(
        'de-hochladen',
        'hochladen',
        'subir',
        'Ich lade das Video ins Internet hoch.',
        'Subo el video a internet.',
        ['technology'],
        { emoji: '⬆️', acceptedTranslations: ['subir a internet', 'cargar'] },
      ),
      w(
        'de-teilen',
        'teilen',
        'compartir',
        'Ich teile das Foto mit meiner Familie.',
        'Comparto la foto con mi familia.',
        ['technology'],
      ),
      w(
        'de-warten-auf',
        'warten auf',
        'esperar',
        'Ich warte auf eine Nachricht von Anna.',
        'Espero un mensaje de Anna.',
        ['verbs'],
        { emoji: '⏳', acceptedTranslations: ['esperar a'] },
      ),
      w(
        'de-sich-beschaftigen',
        'sich beschäftigen',
        'ocuparse',
        'Ich beschäftige mich viel mit Musik.',
        'Me dedico mucho a la música.',
        ['verbs'],
        {
          acceptedTexts: ['sich beschaeftigen'],
          acceptedTranslations: ['ocuparse de', 'dedicarse'],
        },
      ),
      w(
        'de-abhangig',
        'abhängig',
        'dependiente',
        'Er ist abhängig von seinem Handy.',
        'Depende de su celular.',
        ['technology'],
        { acceptedTexts: ['abhaengig'], acceptedTranslations: ['adicto'] },
      ),
      w(
        'de-daruber',
        'darüber',
        'de eso',
        'Die Sendung war super. Darüber sprechen wir morgen.',
        'El programa estuvo genial. De eso hablamos mañana.',
        ['connectors'],
        { acceptedTexts: ['darueber'], acceptedTranslations: ['sobre eso'] },
      ),
      w(
        'de-woruber',
        'worüber',
        '¿de qué?',
        'Worüber sprecht ihr?',
        '¿De qué hablan?',
        ['questions'],
        { acceptedTexts: ['worueber'], acceptedTranslations: ['¿sobre qué?'] },
      ),
      w(
        'de-wurde',
        'wurde',
        'fue',
        'Das Foto wurde gestern gelöscht.',
        'La foto se borró ayer.',
        ['grammar'],
        { acceptedTranslations: ['se volvió'] },
      ),
      w(
        'de-erreichbar',
        'erreichbar',
        'localizable',
        'Am Wochenende bin ich nicht erreichbar.',
        'El fin de semana no estoy disponible.',
        ['technology'],
        { emoji: '📵', acceptedTranslations: ['disponible', 'ubicable'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Fernsehen und Zeitschriften',
        objective: 'Hablar de la tele, las revistas y los aparatos que usas.',
        intro: {
          explanation:
            'Die Sendung es un programa de televisión o de radio; die Werbung, la publicidad (siempre en singular: viel Werbung); die Zeitschrift, la revista; der Bildschirm, la pantalla; das Gerät, el aparato (das Handy, der Computer, der Fernseher). Para decir de qué trata algo: über + acusativo (eine Sendung über Köln, eine Zeitschrift über Musik).',
          examples: [
            {
              target: 'Im Fernsehen gibt es zu viel Werbung.',
              base: 'En la tele hay demasiada publicidad.',
            },
            { target: 'Ich lese eine Zeitschrift über Musik.', base: 'Leo una revista de música.' },
          ],
        },
        takeaways: [
          'Nombras medios y aparatos: die Sendung, die Zeitschrift, das Gerät, der Bildschirm.',
          'Dices de qué trata algo con über (eine Sendung über Köln).',
        ],
        exercises: [
          ex.translationChoice(
            'die Sendung',
            'el programa',
            ['la publicidad', 'la revista', 'la pantalla'],
            ['de-sendung'],
            { id: 'de.ex.5kxueuv87eamd5' },
          ),
          ex.translationChoice(
            'das Gerät',
            'el aparato',
            ['la pantalla', 'los datos', 'la revista'],
            ['de-gerat'],
            { id: 'de.ex.tn4uep49qqfle9' },
          ),
          ex.matchPairs(
            [
              ['die Sendung', 'el programa'],
              ['die Werbung', 'la publicidad'],
              ['die Zeitschrift', 'la revista'],
              ['der Bildschirm', 'la pantalla'],
            ],
            ['de-sendung', 'de-werbung', 'de-zeitschrift', 'de-bildschirm'],
            { id: 'de.ex.lf7guhz6o2i194' },
          ),
          ex.listenChoice(
            'Im Fernsehen gibt es zu viel Werbung.',
            [
              'Im Fernsehen gibt es keine Werbung.',
              'Auf dem Handy gibt es zu viel Werbung.',
              'Im Fernsehen gibt es zu viele Sendungen.',
            ],
            ['de-werbung'],
            { id: 'de.ex.ahmnvdxi4jykq6' },
          ),
          ex.fillBlank(
            'Ich lese jede Woche eine ___ über Musik.',
            'Leo todas las semanas una revista de música.',
            'Zeitschrift',
            ['Sendung', 'Werbung', 'Bildschirm'],
            ['de-zeitschrift'],
            { id: 'de.ex.0k8rm8funmc2q8', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Mein Handy ist kaputt: Der ___ ist schwarz.',
            'Mi celular está roto: la pantalla está negra.',
            'Bildschirm',
            ['Zeitschrift', 'Werbung', 'Gerät'],
            ['de-bildschirm'],
            {
              id: 'de.ex.ny29dln1puwphv',
              skill: 'vocabulary',
              explanation:
                'Der va con un sustantivo masculino: der Bildschirm (die Werbung, das Gerät).',
            },
          ),
          question(
            'de.ex.8dppbtqc6gknxe',
            MEDIEN,
            '¿Por qué a Lea no le gusta ver televisión?',
            'Porque hay demasiada publicidad.',
            [
              'Porque no tiene televisor.',
              'Porque los programas son muy cortos.',
              'Porque prefiere la radio.',
            ],
            ['de-werbung'],
            'Escribe «fernsehen finde ich langweilig: Es gibt zu viel Werbung».',
          ),
          question(
            'de.ex.d8ds0abli1gqc8',
            MEDIEN,
            '¿Cómo lee Lea su revista de música?',
            'En papel, porque en la pantalla se le cansan los ojos.',
            ['En la computadora.', 'En el celular, los domingos.', 'No lee revistas.'],
            ['de-zeitschrift', 'de-bildschirm'],
            'Lea escribe «Ich lese sie auf Papier, nicht auf dem Bildschirm. Am Bildschirm werden meine Augen schnell müde».',
          ),
          ex.translateWrite(
            'Este aparato es muy caro.',
            'Dieses Gerät ist sehr teuer.',
            ['de-gerat'],
            { id: 'de.ex.5d92min1vzn8lm', acceptedAnswers: ['Das Gerät ist sehr teuer.'] },
          ),
          ex.shortAnswer(
            'Liest du eine Zeitschrift?',
            '¿Lees alguna revista? (Responde que sí, una revista de música.)',
            'Ja, ich lese eine Zeitschrift über Musik.',
            ['Ja, eine Zeitschrift über Musik.', 'Ja, ich lese eine Musikzeitschrift.'],
            ['de-zeitschrift'],
            { id: 'de.ex.hjb6d8tfazqwk7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Speichern, löschen, teilen',
        objective: 'Hablar de lo que haces con tus fotos y tus datos.',
        intro: {
          explanation:
            'Speichern (guardar), löschen (borrar) y teilen (compartir) son regulares: ich speichere, du löschst, er teilt. Hochladen (subir a internet) es separable, como herunterladen: ich lade das Foto hoch; en Perfekt, ich habe das Foto hochgeladen. Die Daten (los datos) va en plural: die Daten sind…',
          examples: [
            { target: 'Ich lade das Foto ins Internet hoch.', base: 'Subo la foto a internet.' },
            {
              target: 'Du solltest alte Fotos löschen.',
              base: 'Deberías borrar las fotos viejas.',
            },
          ],
        },
        takeaways: [
          'Hablas de archivos con speichern, löschen, hochladen y teilen.',
          'Usas hochladen como separable: ich lade das Foto hoch.',
        ],
        exercises: [
          ex.translationChoice(
            'löschen',
            'borrar',
            ['guardar', 'subir', 'compartir'],
            ['de-loschen'],
            { id: 'de.ex.01lexbrpnayd6e' },
          ),
          ex.translationChoice(
            'hochladen',
            'subir',
            ['descargar', 'borrar', 'guardar'],
            ['de-hochladen'],
            { id: 'de.ex.pcckq7banx86a9' },
          ),
          ex.matchPairs(
            [
              ['speichern', 'guardar'],
              ['löschen', 'borrar'],
              ['teilen', 'compartir'],
              ['die Daten', 'los datos'],
            ],
            ['de-speichern', 'de-loschen', 'de-teilen', 'de-daten'],
            { id: 'de.ex.38vle8iqxfsy0y' },
          ),
          ex.listenChoice(
            'Ich lade das Foto ins Internet hoch.',
            [
              'Ich lade das Video ins Internet hoch.',
              'Ich lade das Foto aus dem Internet herunter.',
              'Ich teile das Foto im Internet.',
            ],
            ['de-hochladen'],
            { id: 'de.ex.qg3iayzjvxzicz' },
          ),
          ex.fillBlank(
            'Ich lade das Video heute Abend ___.',
            'Hoy a la noche subo el video.',
            'hoch',
            ['ab', 'zu', 'an'],
            ['de-hochladen'],
            {
              id: 'de.ex.hdiz1u6kk8jxqy',
              explanation: 'Hochladen es separable: el hoch va al final (ich lade … hoch).',
            },
          ),
          ex.fillBlank(
            'Mein Handy ist voll. Ich muss Fotos ___.',
            'Mi celular está lleno. Tengo que borrar fotos.',
            'löschen',
            ['speichern', 'teilen', 'kaufen'],
            ['de-loschen'],
            { id: 'de.ex.k6k87m738qww4k', skill: 'vocabulary' },
          ),
          question(
            'de.ex.egc2dam76v9ql3',
            HANDY,
            '¿Cuál es el problema del celular de Luca?',
            'Está lleno: no guarda más fotos.',
            ['La pantalla está rota.', 'No tiene internet.', 'Se borraron todas las fotos.'],
            ['de-speichern'],
            'Luca dice «mein Handy speichert keine Fotos mehr» y Sara responde «Dein Handy ist voll!».',
          ),
          question(
            'de.ex.76m5glrdegbp92',
            HANDY,
            '¿Qué le aconseja Sara?',
            'Subir las fotos a internet y borrar las malas.',
            [
              'Comprar un celular nuevo.',
              'Compartir las fotos con todos.',
              'Borrar todos los videos.',
            ],
            ['de-hochladen', 'de-loschen'],
            'Sara dice «Dann lade sie ins Internet hoch» y «die schlechten Fotos solltest du löschen».',
          ),
          ex.translateWrite(
            'Comparto la foto con mi familia.',
            'Ich teile das Foto mit meiner Familie.',
            ['de-teilen'],
            { id: 'de.ex.a7jvao8b2a9fu2' },
          ),
          ex.shortAnswer(
            'Wo speicherst du deine Fotos?',
            '¿Dónde guardas tus fotos? (Responde que las guardas en la computadora.)',
            'Ich speichere sie auf dem Computer.',
            [
              'Auf dem Computer.',
              'Ich speichere meine Fotos auf dem Computer.',
              'Ich speichere sie auf meinem Computer.',
            ],
            ['de-speichern'],
            { id: 'de.ex.pmcnv4fbbrimsd' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Das Foto wurde gelöscht',
        objective: 'Contar lo que se hizo con la pasiva en pasado.',
        intro: {
          explanation:
            'La pasiva en pasado se arma con wurde (singular) o wurden (plural) + participio al final: das Foto wurde gelöscht (borraron la foto), die Daten wurden gespeichert. Es la forma típica de los textos escritos y de la historia: das erste Telefon wurde 1861 gezeigt. Compara: das Foto wird gelöscht (ahora) y das Foto wurde gelöscht (antes).',
          examples: [
            { target: 'Das Foto wurde gestern gelöscht.', base: 'La foto se borró ayer.' },
            {
              target: 'Das erste Telefon wurde 1861 gezeigt.',
              base: 'El primer teléfono se presentó en 1861.',
            },
          ],
        },
        takeaways: [
          'Cuentas lo que se hizo con la pasiva en pasado: wurde / wurden + participio.',
          'Distingues wird gelöscht (ahora) de wurde gelöscht (antes).',
        ],
        exercises: [
          ex.translationChoice(
            'wurde gelöscht',
            'se borró',
            ['se borra', 'se va a borrar', 'lo borro'],
            ['de-wurde'],
            {
              id: 'de.ex.vne8okm2pahkxk',
              explanation: 'Wurde + participio es la pasiva en pasado: alguien lo borró antes.',
            },
          ),
          ex.fillBlank(
            'Das Foto ___ gestern gelöscht.',
            'La foto se borró ayer.',
            'wurde',
            ['wird', 'werden', 'wurden'],
            ['de-wurde'],
            {
              id: 'de.ex.w1e2wlojexw9pc',
              explanation: 'Gestern pide el pasado, y el sujeto es singular (das Foto): wurde.',
            },
          ),
          ex.fillBlank(
            'Die Daten ___ gestern gespeichert.',
            'Los datos se guardaron ayer.',
            'wurden',
            ['wurde', 'wird', 'werde'],
            ['de-wurde', 'de-daten'],
            {
              id: 'de.ex.5wcltw8wmmbs0v',
              explanation: 'Die Daten es plural: wurden + participio.',
            },
          ),
          ex.listenChoice(
            'Das Video wurde gestern hochgeladen.',
            [
              'Das Video wird heute hochgeladen.',
              'Das Foto wurde gestern hochgeladen.',
              'Das Video wurde gestern gelöscht.',
            ],
            ['de-wurde', 'de-hochladen'],
            { id: 'de.ex.6isnye9y3b5pat' },
          ),
          ex.matchPairs(
            [
              ['wird gespeichert', 'se guarda'],
              ['wurde gespeichert', 'se guardó'],
              ['wird gelöscht', 'se borra'],
              ['wurde gelöscht', 'se borró'],
            ],
            ['de-wurde', 'de-speichern', 'de-loschen'],
            { id: 'de.ex.tfmbx1yzw0aofw' },
          ),
          ex.orderWords(
            'Das Foto wurde gestern gelöscht.',
            'La foto se borró ayer.',
            ['de-wurde', 'de-loschen'],
            { id: 'de.ex.5t6to4ajpwzemt' },
          ),
          question(
            'de.ex.aakxjg8klb2y7k',
            GESCHICHTE,
            '¿Dónde y cuándo se presentó el primer teléfono?',
            'En Fráncfort, en 1861.',
            ['En Berlín, en 1861.', 'En Fráncfort, en 1961.', 'No lo dice.'],
            ['de-wurde'],
            'El cartel dice «Das erste Telefon wurde 1861 in Frankfurt gezeigt».',
          ),
          question(
            'de.ex.u3lj6txyq3m5l2',
            GESCHICHTE,
            '¿Qué pasó después con los teléfonos?',
            'Se volvieron más chicos y cada vez más baratos.',
            [
              'Se volvieron más grandes y más caros.',
              'Sólo los tenía poca gente.',
              'Los llevaron a todos al museo.',
            ],
            ['de-wurde', 'de-gerat'],
            '«Später wurden die Telefone kleiner, und sie wurden immer billiger»: aquí wurden es «se volvieron».',
          ),
          ex.translateWrite(
            'El video se subió ayer.',
            'Das Video wurde gestern hochgeladen.',
            ['de-wurde', 'de-hochladen'],
            {
              id: 'de.ex.12ulbvd70pan5z',
              acceptedAnswers: ['Gestern wurde das Video hochgeladen.'],
            },
          ),
          ex.shortAnswer(
            'Wo ist das Foto?',
            '¿Dónde está la foto? (Responde con la pasiva en pasado que la foto se borró.)',
            'Das Foto wurde gelöscht.',
            ['Es wurde gelöscht.', 'Das Foto wurde leider gelöscht.', 'Es wurde leider gelöscht.'],
            ['de-wurde', 'de-loschen'],
            { id: 'de.ex.m4bp1s6updj2er' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'Worüber sprecht ihr?',
        objective: 'Usar verbos con preposición y preguntar con worüber.',
        intro: {
          explanation:
            'Muchos verbos van con una preposición fija que no coincide con el español: warten auf + acusativo (esperar algo o a alguien), sich beschäftigen mit + dativo (ocuparse de, dedicarse a), sprechen über (hablar de). Para preguntar por una cosa: wo(r) + preposición: worüber? (¿de qué?), worauf? (¿qué… esperas?). Para retomar una cosa ya dicha: da(r) + preposición: darüber (de eso), darauf (eso). La r aparece cuando la preposición empieza con vocal: wo-r-über, da-r-auf.',
          examples: [
            { target: 'Ich warte auf eine Nachricht.', base: 'Espero un mensaje.' },
            {
              target: 'Worüber sprecht ihr? — Über die Sendung von gestern.',
              base: '¿De qué hablan? — Del programa de ayer.',
            },
          ],
        },
        takeaways: [
          'Usas verbos con preposición fija: warten auf, sich beschäftigen mit, sprechen über.',
          'Preguntas con worüber / worauf y respondes con darüber / darauf.',
        ],
        exercises: [
          ex.translationChoice(
            'worüber?',
            '¿de qué?',
            ['¿dónde?', '¿por qué?', '¿cuándo?'],
            ['de-woruber'],
            { id: 'de.ex.jdljp8c19un6os' },
          ),
          ex.fillBlank(
            'Ich warte ___ eine Nachricht von Anna.',
            'Espero un mensaje de Anna.',
            'auf',
            ['für', 'an', 'mit'],
            ['de-warten-auf'],
            {
              id: 'de.ex.rb7h88f0yztopq',
              explanation: 'Warten va con auf + acusativo: ich warte auf eine Nachricht (no für).',
            },
          ),
          ex.fillBlank(
            'Ich beschäftige ___ viel mit Fußball.',
            'Me dedico mucho al fútbol.',
            'mich',
            ['mir', 'sich', 'dich'],
            ['de-sich-beschaftigen'],
            {
              id: 'de.ex.9r66mysvk2s7fc',
              explanation: 'Sich beschäftigen es reflexivo y va con mit: ich beschäftige mich mit…',
            },
          ),
          ex.fillBlank(
            '___ sprecht ihr? — Über die Sendung von gestern.',
            '¿De qué hablan? — Del programa de ayer.',
            'Worüber',
            ['Darüber', 'Woher', 'Wohin'],
            ['de-woruber'],
            {
              id: 'de.ex.09xrfl8vjkbunv',
              explanation: 'Para preguntar por una cosa con sprechen über: worüber?',
            },
          ),
          ex.fillBlank(
            'Die Sendung war super. ___ spreche ich morgen mit Paul.',
            'El programa estuvo genial. Mañana hablo de eso con Paul.',
            'Darüber',
            ['Worüber', 'Dort', 'Woher'],
            ['de-daruber'],
            {
              id: 'de.ex.dn2seay9xa07l3',
              explanation:
                'Darüber reemplaza «über die Sendung»: da(r) + preposición para una cosa ya dicha.',
            },
          ),
          ex.listenChoice(
            'Worüber sprechen die Leute in deinen Videos?',
            [
              'Wo sprechen die Leute in deinen Videos?',
              'Worüber sprechen die Leute in deiner Sendung?',
              'Worauf warten die Leute in deinen Videos?',
            ],
            ['de-woruber'],
            { id: 'de.ex.3cxgw7sfcocy6w' },
          ),
          question(
            'de.ex.t3d3koe75xeixz',
            FERNSEHEN,
            '¿Qué espera la abuela desde hace días?',
            'Un programa sobre Colonia.',
            ['Un video de Jan.', 'Un partido de fútbol.', 'Una revista nueva.'],
            ['de-warten-auf', 'de-sendung'],
            'La abuela dice «um acht kommt eine Sendung über Köln. Darauf warte ich schon seit Tagen!».',
          ),
          question(
            'de.ex.g2zqnxfbvgeisq',
            FERNSEHEN,
            '¿De qué hablan los videos que mira Jan?',
            'De fútbol.',
            ['De Colonia.', 'De computadoras.', 'De música.'],
            ['de-woruber', 'de-sich-beschaftigen'],
            'A la pregunta «worüber sprechen die Leute in deinen Videos?», Jan responde «Über Fußball. Ich beschäftige mich viel mit Fußball».',
          ),
          ex.translateWrite(
            'Te espero delante del cine.',
            'Ich warte vor dem Kino auf dich.',
            ['de-warten-auf'],
            { id: 'de.ex.eh0w1mc2bo6827', acceptedAnswers: ['Ich warte auf dich vor dem Kino.'] },
          ),
          ex.shortAnswer(
            'Worüber sprichst du gern mit deinen Freunden?',
            '¿De qué te gusta hablar con tus amigos? (Responde que de fútbol.)',
            'Über Fußball.',
            [
              'Ich spreche gern über Fußball.',
              'Über Fußball!',
              'Mit meinen Freunden spreche ich gern über Fußball.',
            ],
            ['de-woruber'],
            { id: 'de.ex.cwbfp9c68sy22t' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Immer erreichbar?',
        objective: 'Opinar sobre la dependencia del celular y repasar la unidad.',
        intro: {
          explanation:
            'Abhängig von + dativo es «dependiente de»: er ist abhängig von seinem Handy (depende de su celular). Erreichbar es «localizable, disponible»: ich bin immer erreichbar (siempre me pueden ubicar), am Wochenende bin ich nicht erreichbar. Con la unidad completa ya puedes contar qué haces con tus aparatos, qué se hizo con tus datos (wurde gelöscht) y qué esperas (ich warte auf…).',
          examples: [
            { target: 'Er ist abhängig von seinem Handy.', base: 'Depende de su celular.' },
            {
              target: 'Am Wochenende bin ich nicht erreichbar.',
              base: 'El fin de semana no estoy disponible.',
            },
          ],
        },
        takeaways: [
          'Hablas de la dependencia del celular con abhängig von y erreichbar.',
          'Combinas medios, datos, la pasiva en pasado y los verbos con preposición.',
        ],
        exercises: [
          ex.translationChoice(
            'abhängig',
            'dependiente',
            ['localizable', 'aburrido', 'peligroso'],
            ['de-abhangig'],
            { id: 'de.ex.6ti4i93gt8xdsr' },
          ),
          ex.translationChoice(
            'erreichbar',
            'localizable',
            ['dependiente', 'listo', 'cansado'],
            ['de-erreichbar'],
            { id: 'de.ex.t1m99wk573z6oz' },
          ),
          ex.fillBlank(
            'Er ist abhängig ___ seinem Handy.',
            'Depende de su celular.',
            'von',
            ['mit', 'auf', 'für'],
            ['de-abhangig'],
            {
              id: 'de.ex.9qm8qmxi80uoil',
              explanation: 'Abhängig va con von + dativo: von seinem Handy.',
            },
          ),
          ex.listenChoice(
            'Am Wochenende bin ich nicht erreichbar.',
            [
              'Am Wochenende bin ich immer erreichbar.',
              'Am Abend bin ich nicht erreichbar.',
              'Am Wochenende ist er nicht erreichbar.',
            ],
            ['de-erreichbar'],
            { id: 'de.ex.ohysp8chd5iocm' },
          ),
          ex.matchPairs(
            [
              ['abhängig', 'dependiente'],
              ['erreichbar', 'localizable'],
              ['warten auf', 'esperar'],
              ['darüber', 'de eso'],
            ],
            ['de-abhangig', 'de-erreichbar', 'de-warten-auf', 'de-daruber'],
            { id: 'de.ex.ctqq5da8o6pmcq' },
          ),
          question(
            'de.ex.f539fz8r8gwf11',
            DETOX,
            '¿Qué problema tenía Felix?',
            'Dependía del celular y estaba siempre localizable, también de noche.',
            ['No tenía celular.', 'Su celular estaba roto.', 'No podía dormir por el trabajo.'],
            ['de-abhangig', 'de-erreichbar'],
            'El artículo dice «Felix aus München war abhängig von seinem Handy. Er war immer erreichbar, auch nachts».',
          ),
          question(
            'de.ex.10wxfz6wtscx4t',
            DETOX,
            '¿Qué cambió después de tres días sin celular?',
            'Leyó más y durmió mejor.',
            ['Compró un celular nuevo.', 'Miró más televisión.', 'No cambió nada.'],
            ['de-bildschirm'],
            '«Aber nach drei Tagen hat er mehr gelesen und besser geschlafen».',
          ),
          ex.orderWords(
            'Ich bin nicht von meinem Handy abhängig.',
            'No dependo de mi celular.',
            ['de-abhangig'],
            { id: 'de.ex.bcrcmde170ed3o' },
          ),
          ex.translateWrite(
            'El fin de semana no estoy disponible.',
            'Am Wochenende bin ich nicht erreichbar.',
            ['de-erreichbar'],
            {
              id: 'de.ex.bn9cdv002l2yo7',
              acceptedAnswers: ['Ich bin am Wochenende nicht erreichbar.'],
            },
          ),
          ex.shortAnswer(
            'Bist du abhängig von deinem Handy?',
            '¿Dependes de tu celular? (Responde que no: el fin de semana no estás disponible.)',
            'Nein, am Wochenende bin ich nicht erreichbar.',
            [
              'Nein. Am Wochenende bin ich nicht erreichbar.',
              'Nein, ich bin am Wochenende nicht erreichbar.',
            ],
            ['de-abhangig', 'de-erreichbar'],
            { id: 'de.ex.jrl8m9mkxutqn2' },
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

/** Participios para la pasiva en pasado (wurde gelöscht, wurden gespeichert…). */
const PARTIZIPIEN =
  'gelöscht|gespeichert|hochgeladen|geteilt|gezeigt|gebaut|gemacht|gekauft|geschrieben|gefunden|gesehen|gelesen|untersucht|bezahlt';

/** Tareas de escritura de la unidad (docs/DE_B1.md §2): la guiada tras la L5 y la libre del bloque. */
export const DE_B1_U08_WRITING: readonly WritingTaskDef[] = [
  {
    ...base,
    id: 'de.b1.wt.medien',
    kind: 'guided',
    codes: [],
    lesson: 'de-b1-u08-l05',
    title: 'Tus aparatos y tus datos',
    instructions:
      'Cuenta qué aparatos tienes y qué haces con ellos (guardar, borrar, subir o compartir fotos…), algo que pasó con tus datos o tus fotos (usa la pasiva en pasado: wurde gelöscht, wurden gespeichert) y a qué te dedicas o qué esperas (sich beschäftigen mit, warten auf).',
    prompts: ['Welche Geräte hast du?', 'Was machst du mit deinen Fotos?'],
    requirements: [
      {
        id: 'passive',
        label: 'Usas la pasiva en pasado (wurde gelöscht, wurden gespeichert…)',
        kind: 'pattern',
        patterns: [
          ['wurde|wurden', PARTIZIPIEN],
          ['wurde|wurden', '<WORD>', PARTIZIPIEN],
          ['wurde|wurden', '<WORD>', '<WORD>', PARTIZIPIEN],
        ],
      },
      {
        id: 'preposition',
        label:
          'Usas un verbo con preposición (warten auf, sich beschäftigen mit) o darüber / worüber',
        kind: 'pattern',
        patterns: [
          ['warte|wartest|wartet|warten', 'auf|ich|du|wir|nicht'],
          ['beschäftige|beschäftigst|beschäftigt|beschäftigen', 'mich|dich|sich|uns|ich'],
          ['darüber|worüber|darauf|worauf'],
        ],
      },
      {
        id: 'tech',
        label: 'Usas una palabra de la unidad (das Gerät, speichern, löschen, hochladen, teilen…)',
        kind: 'pattern',
        patterns: [
          [
            'gerät|geräte|bildschirm|daten|speichere|speichern|lösche|löschen|lade|hochladen|teile|teilen|erreichbar|abhängig',
          ],
        ],
      },
      ...common(5),
    ],
    model:
      'Ich habe zwei Geräte: ein Handy und einen Computer. Auf dem Handy speichere ich viele Fotos, und manchmal teile ich sie mit meiner Familie. Letzte Woche wurden viele Fotos gelöscht! Das war ein großes Problem. Jetzt lade ich meine Fotos jeden Sonntag ins Internet hoch. Abends beschäftige ich mich mit Musik und lese eine Zeitschrift. Und am Wochenende warte ich nicht auf Nachrichten: Dann bin ich nicht erreichbar.',
    checklist: [
      'Uso la pasiva en pasado con wurde / wurden + participio al final.',
      'Uso verbos con su preposición: warten auf, sich beschäftigen mit, sprechen über.',
      'Uso hochladen como separable (ich lade … hoch).',
    ],
  },
  {
    ...base,
    id: 'de.b1.wt.libre-handy',
    kind: 'free',
    codes: [],
    lesson: 'de-b1-u08-final',
    block: 1,
    title: 'Escritura libre: ¿podríamos vivir sin el celular?',
    instructions:
      'Escribe tu opinión: ¿podrías vivir sin el celular? Cuenta para qué lo usas, cuánto tiempo pasas frente a la pantalla, qué harías si no lo tuvieras una semana y si crees que dependes de él. No hay una respuesta correcta: compara tu texto con el modelo y repasa la lista.',
    prompts: [
      'Könntest du eine Woche ohne Handy sein?',
      'Was machst du jeden Tag mit deinem Handy?',
      'Bist du abhängig von deinem Handy?',
    ],
    requirements: [
      {
        id: 'opinion',
        label: 'Pista: da tu opinión (ich glaube, ich finde, meiner Meinung nach…)',
        kind: 'pattern',
        patterns: [
          ['ich', 'glaube|finde'],
          ['meiner', 'meinung', 'nach'],
        ],
        optional: true,
      },
      {
        id: 'unreal',
        label: 'Pista: di qué harías sin celular (ich würde…, ich könnte…, wenn ich … hätte)',
        kind: 'pattern',
        patterns: [['würde|könnte|hätte|wäre']],
        optional: true,
      },
      {
        id: 'unit',
        label:
          'Pista: usa palabras de la unidad (abhängig, erreichbar, der Bildschirm, speichern…)',
        kind: 'pattern',
        patterns: [['abhängig|erreichbar|bildschirm|speichere|gespeichert|teile|warte']],
        optional: true,
      },
      { id: 'words', label: 'Pista: unas 90 palabras', kind: 'min_words', min: 90, optional: true },
    ],
    model:
      'Ich glaube, ich könnte nicht ohne Handy sein. Ich brauche es jeden Tag: Ich schreibe Nachrichten, ich höre Musik und ich lese eine Zeitschrift auf dem Bildschirm. Meine Fotos werden auf dem Handy gespeichert, und ich teile sie mit meiner Familie. Aber ich bin ein bisschen abhängig: Jeden Tag sehe ich vier Stunden auf den Bildschirm. Wenn ich eine Woche kein Handy hätte, würde ich mehr lesen und besser schlafen. Meiner Meinung nach sollte man abends nicht erreichbar sein. Deshalb ist mein Handy ab zehn Uhr aus. Je weniger ich auf den Bildschirm sehe, desto besser geht es mir.',
    checklist: [
      'Doy mi opinión (ich glaube, meiner Meinung nach) y la justifico con un ejemplo.',
      'Digo qué haría sin celular con el Konjunktiv II (ich würde…, wenn ich … hätte).',
      'Uso palabras de la unidad: abhängig, erreichbar, der Bildschirm, speichern, teilen.',
    ],
  },
];
