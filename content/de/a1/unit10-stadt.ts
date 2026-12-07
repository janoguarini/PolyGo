import type { DeUnitDef } from '../../de-course';
import { DE_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Alemán A1 U10 «La ciudad» (docs/DE_A1_A2.md): nombrar los lugares de la ciudad, preguntar dónde
 * están con Entschuldigung, wo ist…? y gibt es hier…? (einen Park), dar indicaciones con links,
 * rechts y geradeaus (Gehen Sie…!), decir si algo queda in der Nähe o weit, y pedir el camino con
 * wie komme ich zum / zur…? (zum con der y das, zur con die).
 * Contraste con el español: los géneros no coinciden (der Bahnhof = la estación, die Bank = el
 * banco), y die Apotheke es la farmacia (falso amigo). Pronunciación: ß de Straße como s, ä de
 * Nähe como e abierta. Cultura: la H verde y amarilla de las paradas, Brötchen en la Bäckerei.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const WEG = dialogue(
  'de.stim.a1-u10-weg',
  'Carlos le pregunta a una señora por el correo en la calle.',
  [
    ['Carlos', 'Entschuldigung, wo ist die Post?'],
    ['Frau Weber', 'Gehen Sie die Straße geradeaus und dann links.'],
    ['Carlos', 'Links? Und dann?'],
    ['Frau Weber', 'Dann ist die Post rechts. Dort ist auch eine Bank.'],
    ['Carlos', 'Danke schön!'],
    ['Frau Weber', 'Bitte schön!'],
  ],
  DE_A1_RATE,
);

const WOHNUNG = dialogue(
  'de.stim.a1-u10-wohnung',
  'Lena le pregunta a su amigo Max por su casa nueva.',
  [
    ['Lena', 'Hallo, Max! Wo wohnst du jetzt?'],
    ['Max', 'Ich wohne in der Goethestraße. Der Park ist in der Nähe.'],
    ['Lena', 'Und der Bahnhof? Ist er weit?'],
    ['Max', 'Nein, nicht weit. Es gibt auch eine Haltestelle in der Nähe.'],
    ['Lena', 'Schön!'],
  ],
  DE_A1_RATE,
);

const NACHRICHT = reading(
  'de.stim.a1-u10-nachricht',
  'message',
  'Un mensaje de Anna a su amigo Paul, que la visita mañana.',
  [
    'Hallo, Paul!',
    'Ich wohne jetzt in der Goethestraße. Der Bahnhof ist in der Nähe.',
    'Dort gehst du links und dann geradeaus.',
    'Rechts ist eine Bäckerei. Dort wohne ich!',
    'Bis morgen!',
    'Anna',
  ],
  { from: 'Anna', to: 'Paul' },
);

export const DE_A1_U10: DeUnitDef = {
  names: ['Goethestraße'],
  support: [],
  unit: {
    position: 10,
    title: 'La ciudad',
    titleEn: 'Wo ist der Bahnhof?',
    description:
      'Lugares de la ciudad, Entschuldigung, wo ist…?, gibt es hier einen…?, links, rechts, geradeaus, in der Nähe y weit, wie komme ich zum / zur…?',
    emoji: '🏙️',
    objective:
      'Puedes nombrar los lugares de la ciudad, preguntar dónde están, entender y dar indicaciones simples y decir si algo queda cerca o lejos.',
    grammar: {
      title: 'Wo ist…? · links, rechts, geradeaus · zum / zur',
      explanation:
        'Para preguntar a un desconocido: Entschuldigung, wo ist…? (disculpe, ¿dónde está…?) o gibt es hier…? (¿hay… por aquí?). Después de es gibt, el masculino cambia: ein Park → einen Park. Las indicaciones con Sie empiezan con el verbo: Gehen Sie geradeaus (siga derecho), dann links (después a la izquierda). Para preguntar el camino: wie komme ich zum…? con palabras der y das (zum Bahnhof, zum Museum) y zur…? con palabras die (zur Post). Ojo con el género: der Bahnhof es «la estación» y die Bank, «el banco».',
      examples: [
        {
          target: 'Entschuldigung, wo ist die Apotheke?',
          base: 'Disculpe, ¿dónde está la farmacia?',
        },
        {
          target: 'Gehen Sie geradeaus und dann links.',
          base: 'Siga derecho y después a la izquierda.',
        },
        { target: 'Wie komme ich zum Bahnhof?', base: '¿Cómo llego a la estación de tren?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U10). Sin revisión nativa: revisar «Dort gehst du links» (indicación informal en el mensaje), «Gibt es hier in der Nähe eine Bank?» y si conviene «die Post» como «el correo» (hoy se dice también «die Postfiliale»). zum y zur se usan como fórmulas (vienen del apoyo de U7 y U8; el dativo llega en U17).',
    },
    words: [
      w(
        'de-bahnhof',
        'der Bahnhof',
        'la estación de tren',
        'Entschuldigung, wo ist der Bahnhof?',
        'Disculpe, ¿dónde está la estación de tren?',
        ['city'],
        { emoji: '🚉', acceptedTranslations: ['la estación'] },
      ),
      w(
        'de-bank',
        'die Bank',
        'el banco',
        'Die Bank ist dort links.',
        'El banco está allí a la izquierda.',
        ['city'],
        { emoji: '🏦' },
      ),
      w(
        'de-supermarkt',
        'der Supermarkt',
        'el supermercado',
        'Der Supermarkt ist groß.',
        'El supermercado es grande.',
        ['city'],
        { emoji: '🛒' },
      ),
      w(
        'de-apotheke',
        'die Apotheke',
        'la farmacia',
        'Gibt es hier eine Apotheke?',
        '¿Hay una farmacia por aquí?',
        ['city'],
        { emoji: '💊' },
      ),
      w(
        'de-post',
        'die Post',
        'el correo',
        'Die Post ist hier rechts.',
        'El correo está aquí a la derecha.',
        ['city'],
        { emoji: '📮', acceptedTranslations: ['la oficina de correos', 'los correos'] },
      ),
      w(
        'de-backerei',
        'die Bäckerei',
        'la panadería',
        'In der Bäckerei gibt es Brötchen.',
        'En la panadería hay panecillos.',
        ['city'],
        { emoji: '🥨' },
      ),
      w(
        'de-park',
        'der Park',
        'el parque',
        'Der Park ist schön.',
        'El parque es lindo.',
        ['city'],
        { emoji: '🌳' },
      ),
      w(
        'de-strasse',
        'die Straße',
        'la calle',
        'Gehen Sie die Straße geradeaus.',
        'Siga derecho por la calle.',
        ['city'],
        { acceptedTexts: ['die Strasse'] },
      ),
      w(
        'de-haltestelle',
        'die Haltestelle',
        'la parada',
        'Die Haltestelle ist hier links.',
        'La parada está aquí a la izquierda.',
        ['city'],
        { emoji: '🚏' },
      ),
      w(
        'de-museum',
        'das Museum',
        'el museo',
        'Das Museum ist neu.',
        'El museo es nuevo.',
        ['city'],
        {
          emoji: '🏛️',
        },
      ),
      w(
        'de-links',
        'links',
        'a la izquierda',
        'Die Bank ist links.',
        'El banco está a la izquierda.',
        ['directions'],
        { emoji: '⬅️', acceptedTranslations: ['izquierda'] },
      ),
      w(
        'de-rechts',
        'rechts',
        'a la derecha',
        'Die Post ist rechts.',
        'El correo está a la derecha.',
        ['directions'],
        { emoji: '➡️', acceptedTranslations: ['derecha'] },
      ),
      w(
        'de-geradeaus',
        'geradeaus',
        'derecho',
        'Gehen Sie geradeaus.',
        'Siga derecho.',
        ['directions'],
        { emoji: '⬆️', acceptedTranslations: ['todo derecho', 'todo recto', 'recto'] },
      ),
      w(
        'de-in-der-nahe',
        'in der Nähe',
        'cerca',
        'Die Post ist in der Nähe.',
        'El correo está cerca.',
        ['directions'],
        { acceptedTranslations: ['cerca de aquí', 'por aquí cerca'] },
      ),
      w('de-weit', 'weit', 'lejos', 'Der Bahnhof ist nicht weit.', 'La estación no está lejos.', [
        'directions',
      ]),
      w(
        'de-entschuldigung',
        'Entschuldigung',
        'disculpa',
        'Entschuldigung, wo ist die Post?',
        'Disculpe, ¿dónde está el correo?',
        ['courtesy'],
        { acceptedTranslations: ['disculpe', 'perdón', 'con permiso'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'Entschuldigung, wo ist…?',
        objective: 'Preguntar dónde está un lugar de la ciudad.',
        intro: {
          explanation:
            'Para preguntar por un lugar a un desconocido se empieza con Entschuldigung (disculpe) y se sigue con wo ist + el lugar. Cada sustantivo tiene su artículo y muchas veces no coincide con el español: der Bahnhof es «la estación» y die Bank, «el banco». Para responder sin repetir el lugar se usa er para las palabras der y sie para las palabras die: Wo ist der Supermarkt? — Er ist dort.',
          examples: [
            {
              target: 'Entschuldigung, wo ist der Bahnhof?',
              base: 'Disculpe, ¿dónde está la estación de tren?',
            },
            { target: 'Die Bank ist dort.', base: 'El banco está allí.' },
          ],
        },
        takeaways: [
          'Preguntas por un lugar con Entschuldigung, wo ist…?',
          'Aprendes cada lugar con su artículo: der Bahnhof, die Bank, die Post, der Supermarkt.',
        ],
        exercises: [
          ex.translationChoice(
            'Entschuldigung',
            'disculpa',
            ['gracias', 'por favor', 'adiós'],
            ['de-entschuldigung'],
            { id: 'de.ex.6tm16jjx0yn9mw' },
          ),
          ex.translationChoice(
            'der Bahnhof',
            'la estación de tren',
            ['el banco', 'el correo', 'el supermercado'],
            ['de-bahnhof'],
            {
              id: 'de.ex.8lq3dcumokfk42',
              explanation:
                'Der Bahnhof es masculino en alemán, aunque en español sea «la estación».',
            },
          ),
          ex.matchPairs(
            [
              ['die Bank', 'el banco'],
              ['die Post', 'el correo'],
              ['der Supermarkt', 'el supermercado'],
              ['der Bahnhof', 'la estación de tren'],
            ],
            ['de-bank', 'de-post', 'de-supermarkt', 'de-bahnhof'],
            { id: 'de.ex.ewphgkisvh57ki' },
          ),
          ex.listenChoice(
            'Entschuldigung, wo ist die Post?',
            [
              'Entschuldigung, wo ist die Bank?',
              'Danke, wo ist die Post?',
              'Entschuldigung, das ist die Post.',
            ],
            ['de-entschuldigung', 'de-post'],
            { id: 'de.ex.0zebhni46fecva' },
          ),
          ex.fillBlank(
            'Entschuldigung, wo ist ___ Bahnhof?',
            'Disculpe, ¿dónde está la estación de tren?',
            'der',
            ['die', 'das', 'ein'],
            ['de-bahnhof'],
            {
              id: 'de.ex.a63rgh276a3d17',
              explanation: 'Bahnhof es masculino: der Bahnhof.',
            },
          ),
          ex.fillBlank(
            'Wo ist ___ Bank?',
            '¿Dónde está el banco?',
            'die',
            ['der', 'das', 'ein'],
            ['de-bank'],
            {
              id: 'de.ex.yf79xspdcmi7wf',
              explanation:
                'Bank es femenino: die Bank. Ojo: die Bank también es el banco para sentarse en el parque.',
            },
          ),
          ex.translationChoice(
            'die Post',
            'el correo',
            ['la estación de tren', 'el banco', 'el supermercado'],
            ['de-post'],
            { id: 'de.ex.c19kytxq0610gj' },
          ),
          ex.listenChoice(
            'Der Supermarkt ist dort.',
            ['Der Supermarkt ist hier.', 'Die Bank ist dort.', 'Der Bahnhof ist dort.'],
            ['de-supermarkt'],
            { id: 'de.ex.4qe5bb1i1tkxzf' },
          ),
          ex.translateWrite(
            'Disculpe, ¿dónde está el banco?',
            'Entschuldigung, wo ist die Bank?',
            ['de-entschuldigung', 'de-bank'],
            { id: 'de.ex.8zcwwb9dz34ojp', acceptedAnswers: ['Entschuldigung! Wo ist die Bank?'] },
          ),
          ex.shortAnswer(
            'Entschuldigung, wo ist der Supermarkt?',
            'Disculpe, ¿dónde está el supermercado? (Responde que está allí.)',
            'Der Supermarkt ist dort.',
            ['Er ist dort.', 'Dort.'],
            ['de-supermarkt'],
            { id: 'de.ex.v9oyt5gq0g04oc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'Gibt es hier eine Apotheke?',
        objective: 'Preguntar si hay un lugar cerca y nombrar más lugares de la ciudad.',
        intro: {
          explanation:
            'Gibt es hier…? es «¿hay… por aquí?». Después de es gibt, el masculino cambia de ein a einen (der Park → einen Park); el femenino y el neutro no cambian (eine Apotheke, ein Museum). Falso amigo: die Apotheke es la farmacia. En la Bäckerei (panadería) se compran Brötchen, los panecillos del desayuno alemán.',
          examples: [
            { target: 'Gibt es hier eine Apotheke?', base: '¿Hay una farmacia por aquí?' },
            { target: 'Ja, dort ist ein Park.', base: 'Sí, allí hay un parque.' },
          ],
        },
        takeaways: [
          'Preguntas si hay un lugar con gibt es hier einen / eine / ein…?',
          'Nombras die Apotheke, die Bäckerei, das Museum y der Park.',
        ],
        exercises: [
          ex.translationChoice(
            'die Apotheke',
            'la farmacia',
            ['la panadería', 'el museo', 'el parque'],
            ['de-apotheke'],
            {
              id: 'de.ex.wzkt5e313lz7qd',
              explanation: 'Falso amigo: die Apotheke es la farmacia.',
            },
          ),
          ex.translationChoice(
            'die Bäckerei',
            'la panadería',
            ['la farmacia', 'el supermercado', 'el banco'],
            ['de-backerei'],
            { id: 'de.ex.u1n93akhuag5j9' },
          ),
          ex.matchPairs(
            [
              ['die Apotheke', 'la farmacia'],
              ['die Bäckerei', 'la panadería'],
              ['das Museum', 'el museo'],
              ['der Park', 'el parque'],
            ],
            ['de-apotheke', 'de-backerei', 'de-museum', 'de-park'],
            { id: 'de.ex.th1hrtr7p19nn1' },
          ),
          ex.listenChoice(
            'Gibt es hier eine Bäckerei?',
            ['Gibt es hier eine Apotheke?', 'Ist hier eine Bäckerei?', 'Gibt es hier einen Park?'],
            ['de-backerei'],
            { id: 'de.ex.9zfw4tf6gr2r1l' },
          ),
          ex.fillBlank(
            'Gibt es hier ___ Park?',
            '¿Hay un parque por aquí?',
            'einen',
            ['eine', 'ein', 'der'],
            ['de-park'],
            {
              id: 'de.ex.6ext8w6pr4gbbx',
              explanation:
                'Park es masculino y después de es gibt cambia: ein Park → einen Park. Eine Bank y ein Museum no cambian.',
            },
          ),
          ex.fillBlank(
            'Gibt es hier ___ Museum?',
            '¿Hay un museo por aquí?',
            'ein',
            ['einen', 'eine', 'der'],
            ['de-museum'],
            {
              id: 'de.ex.c0rlp69lfi4qu1',
              explanation: 'Museum es neutro (das Museum): ein Museum, también después de es gibt.',
            },
          ),
          ex.translationChoice(
            'das Museum',
            'el museo',
            ['el parque', 'el correo', 'la panadería'],
            ['de-museum'],
            { id: 'de.ex.swcwb7m537daom' },
          ),
          ex.listenChoice(
            'In der Bäckerei gibt es Brötchen.',
            [
              'In der Apotheke gibt es Brötchen.',
              'In der Bäckerei gibt es Brot.',
              'In der Bäckerei gibt es Kaffee.',
            ],
            ['de-backerei'],
            { id: 'de.ex.hjal7lhajxiixl' },
          ),
          ex.translateWrite(
            '¿Hay una farmacia por aquí?',
            'Gibt es hier eine Apotheke?',
            ['de-apotheke'],
            { id: 'de.ex.nuwahlqkr3qmgk', acceptedAnswers: ['Gibt es eine Apotheke hier?'] },
          ),
          ex.shortAnswer(
            'Gibt es hier einen Park?',
            '¿Hay un parque por aquí? (Responde que sí, que allí hay un parque.)',
            'Ja, dort ist ein Park.',
            ['Ja, dort gibt es einen Park.', 'Ja, der Park ist dort.', 'Ja, dort.'],
            ['de-park'],
            { id: 'de.ex.t27simxu6s6mqv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'Links, rechts, geradeaus',
        objective: 'Entender y dar indicaciones simples.',
        intro: {
          explanation:
            'Links es a la izquierda, rechts a la derecha y geradeaus, derecho (sin doblar). Con Sie, la indicación empieza con el verbo: Gehen Sie geradeaus! (¡siga derecho!). Dann (después) une los pasos. Straße se escribe con ß, que suena como una s; si no la tienes en el teclado, escribe Strasse.',
          examples: [
            {
              target: 'Gehen Sie geradeaus und dann links.',
              base: 'Siga derecho y después a la izquierda.',
            },
            { target: 'Die Post ist hier rechts.', base: 'El correo está aquí a la derecha.' },
          ],
        },
        takeaways: [
          'Entiendes y das indicaciones con links, rechts y geradeaus.',
          'Con Sie, la indicación empieza con el verbo: Gehen Sie…',
        ],
        exercises: [
          ex.orderWords(
            'Gehen Sie die Straße geradeaus.',
            'Siga derecho por la calle.',
            ['de-strasse', 'de-geradeaus'],
            { id: 'de.ex.m1mqokhyvokv2f' },
          ),
          ex.translationChoice(
            'geradeaus',
            'derecho',
            ['a la izquierda', 'a la derecha', 'aquí'],
            ['de-geradeaus'],
            {
              id: 'de.ex.sjzosb8542tczs',
              explanation: 'Geradeaus es seguir derecho, sin doblar.',
            },
          ),
          ex.matchPairs(
            [
              ['links', 'a la izquierda'],
              ['rechts', 'a la derecha'],
              ['geradeaus', 'derecho'],
              ['die Straße', 'la calle'],
            ],
            ['de-links', 'de-rechts', 'de-geradeaus', 'de-strasse'],
            { id: 'de.ex.joqbymwx7sk1a7' },
          ),
          ex.listenChoice(
            'Gehen Sie geradeaus und dann rechts.',
            [
              'Gehen Sie geradeaus und dann links.',
              'Gehen Sie links und dann geradeaus.',
              'Gehen Sie rechts und dann links.',
            ],
            ['de-geradeaus', 'de-rechts'],
            { id: 'de.ex.0vjhr74dq82461' },
          ),
          ex.fillBlank(
            '___ Sie geradeaus!',
            '¡Siga derecho!',
            'Gehen',
            ['Geht', 'Gehe', 'Gehst'],
            ['de-geradeaus'],
            {
              id: 'de.ex.26bh8r4mgxestr',
              explanation: 'Con Sie, la indicación empieza con el verbo en infinitivo: Gehen Sie…',
            },
          ),
          ex.fillBlank(
            'Die Bank ist hier ___.',
            'El banco está aquí a la derecha.',
            'rechts',
            ['links', 'geradeaus', 'dort'],
            ['de-rechts', 'de-bank'],
            { id: 'de.ex.8qwhw73au79tq2', skill: 'vocabulary' },
          ),
          question(
            'de.ex.rqjo4jtwi2cu2s',
            WEG,
            '¿Cómo llega Carlos al correo?',
            'Derecho, después a la izquierda, y el correo está a la derecha.',
            [
              'Derecho, y el correo está a la izquierda.',
              'A la derecha, y después derecho.',
              'La señora no lo sabe.',
            ],
            ['de-geradeaus', 'de-links', 'de-rechts'],
            'Frau Weber dice «geradeaus und dann links» y después «Dann ist die Post rechts».',
          ),
          question(
            'de.ex.08rcmxtqom4q76',
            WEG,
            '¿Qué más hay allí, cerca del correo?',
            'Un banco.',
            ['Una farmacia.', 'Un supermercado.', 'Una panadería.'],
            ['de-bank'],
            'Frau Weber agrega: «Dort ist auch eine Bank».',
          ),
          ex.translateWrite(
            'Siga derecho y después a la derecha.',
            'Gehen Sie geradeaus und dann rechts.',
            ['de-geradeaus', 'de-rechts'],
            { id: 'de.ex.6j7uga7mxg9qa1', acceptedAnswers: ['Gehen Sie geradeaus, dann rechts.'] },
          ),
          ex.shortAnswer(
            'Wo ist die Apotheke?',
            '¿Dónde está la farmacia? (Responde que está aquí a la izquierda.)',
            'Die Apotheke ist hier links.',
            ['Sie ist hier links.', 'Hier links.', 'Die Apotheke ist links.'],
            ['de-links', 'de-apotheke'],
            { id: 'de.ex.4vfgyg9enddsa6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'In der Nähe oder weit?',
        objective: 'Decir si un lugar queda cerca o lejos.',
        intro: {
          explanation:
            'In der Nähe es cerca (literalmente, «en la cercanía») y weit, lejos. Para negarlo, nicht va delante: Das ist nicht weit. Die Haltestelle es la parada del autobús o del tranvía: en Alemania se reconoce por un cartel con una H verde sobre fondo amarillo. Ä suena como una e abierta: Nähe se dice «née».',
          examples: [
            {
              target: 'Ist der Bahnhof weit? — Nein, er ist in der Nähe.',
              base: '¿La estación está lejos? — No, está cerca.',
            },
            { target: 'Die Haltestelle ist nicht weit.', base: 'La parada no está lejos.' },
          ],
        },
        takeaways: [
          'Dices si algo queda cerca o lejos con in der Nähe y weit.',
          'Niegas con nicht: Das ist nicht weit.',
        ],
        exercises: [
          ex.translationChoice(
            'in der Nähe',
            'cerca',
            ['lejos', 'a la derecha', 'aquí'],
            ['de-in-der-nahe'],
            { id: 'de.ex.1vaq8migppvl6s' },
          ),
          ex.translationChoice('weit', 'lejos', ['cerca', 'derecho', 'grande'], ['de-weit'], {
            id: 'de.ex.wqzgecl3g9y4nd',
          }),
          ex.translationChoice(
            'die Haltestelle',
            'la parada',
            ['la calle', 'la estación de tren', 'el parque'],
            ['de-haltestelle'],
            { id: 'de.ex.ay7hvynt42m27t' },
          ),
          ex.listenChoice(
            'Die Haltestelle ist in der Nähe.',
            [
              'Die Haltestelle ist nicht weit.',
              'Die Apotheke ist in der Nähe.',
              'Die Haltestelle ist hier links.',
            ],
            ['de-haltestelle', 'de-in-der-nahe'],
            { id: 'de.ex.128t0pm86ho5gr' },
          ),
          ex.fillBlank(
            'Der Bahnhof ist nicht ___.',
            'La estación no está lejos.',
            'weit',
            ['Nähe', 'links', 'gut'],
            ['de-weit', 'de-bahnhof'],
            { id: 'de.ex.b5tljpicodnj0d', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'Gibt es hier in der ___ eine Bank?',
            '¿Hay un banco aquí cerca?',
            'Nähe',
            ['weit', 'Straße', 'Post'],
            ['de-in-der-nahe', 'de-bank'],
            { id: 'de.ex.4bhm0kgnamcnnh', skill: 'vocabulary' },
          ),
          question(
            'de.ex.toouxd78m5e0ya',
            WOHNUNG,
            '¿Dónde vive Max ahora?',
            'En la calle Goethe, cerca del parque.',
            [
              'En la calle Goethe, lejos del parque.',
              'Cerca de la estación, en el parque.',
              'No lo dice.',
            ],
            ['de-in-der-nahe', 'de-park', 'de-strasse'],
            'Max dice «Ich wohne in der Goethestraße. Der Park ist in der Nähe».',
          ),
          question(
            'de.ex.yeux2zoejn0dua',
            WOHNUNG,
            '¿La estación queda lejos de la casa de Max?',
            'No, no está lejos, y también hay una parada cerca.',
            ['Sí, está muy lejos.', 'No hay estación.', 'Sí, pero hay una parada cerca.'],
            ['de-weit', 'de-bahnhof', 'de-haltestelle'],
            'Max responde «Nein, nicht weit» y agrega que hay una Haltestelle in der Nähe.',
          ),
          ex.translateWrite(
            'La parada está cerca.',
            'Die Haltestelle ist in der Nähe.',
            ['de-haltestelle', 'de-in-der-nahe'],
            { id: 'de.ex.av4sj9coc85vx6' },
          ),
          ex.shortAnswer(
            'Ist der Park weit?',
            '¿El parque está lejos? (Responde que no, que está cerca.)',
            'Nein, er ist in der Nähe.',
            [
              'Nein, der Park ist in der Nähe.',
              'Nein, in der Nähe.',
              'Nein, er ist nicht weit.',
              'Nein, nicht weit.',
            ],
            ['de-weit', 'de-in-der-nahe'],
            { id: 'de.ex.3i7ftcjmja4vnj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Wie komme ich zum Bahnhof?',
        objective: 'Pedir el camino y entender una indicación escrita.',
        intro: {
          explanation:
            'Wie komme ich zum…? / zur…? es la pregunta clásica para pedir el camino («¿cómo llego a…?»). Zum va con las palabras der y das (zum Bahnhof, zum Museum) y zur con las palabras die (zur Post, zur Bank): por eso conviene aprender cada sustantivo con su artículo. Al final se agradece con danke schön, y la respuesta es bitte schön.',
          examples: [
            { target: 'Wie komme ich zum Bahnhof?', base: '¿Cómo llego a la estación de tren?' },
            { target: 'Wie komme ich zur Post?', base: '¿Cómo llego al correo?' },
          ],
        },
        takeaways: [
          'Pides el camino con wie komme ich zum / zur…?',
          'Usas zum con palabras der y das, y zur con palabras die.',
        ],
        exercises: [
          question(
            'de.ex.d8qper6yl5cj7k',
            NACHRICHT,
            '¿Dónde vive Anna?',
            'En la calle Goethe, donde hay una panadería.',
            ['En la estación de tren.', 'Al lado del museo.', 'Lejos de la estación.'],
            ['de-backerei', 'de-strasse', 'de-in-der-nahe'],
            'Anna escribe «Ich wohne jetzt in der Goethestraße» y «Rechts ist eine Bäckerei. Dort wohne ich!».',
          ),
          question(
            'de.ex.ahpack8gnjuc9h',
            NACHRICHT,
            '¿Qué camino tiene que hacer Paul desde la estación?',
            'A la izquierda y después derecho.',
            [
              'A la derecha y después derecho.',
              'Derecho y después a la izquierda.',
              'Siempre derecho.',
            ],
            ['de-links', 'de-geradeaus', 'de-bahnhof'],
            'El mensaje dice «Der Bahnhof ist in der Nähe. Dort gehst du links und dann geradeaus».',
          ),
          ex.fillBlank(
            'Wie komme ich ___ Bahnhof?',
            '¿Cómo llego a la estación de tren?',
            'zum',
            ['zur', 'der', 'die'],
            ['de-bahnhof'],
            {
              id: 'de.ex.136mv7z11loe65',
              explanation: 'Bahnhof es der: zum Bahnhof.',
            },
          ),
          ex.fillBlank(
            'Wie komme ich ___ Apotheke?',
            '¿Cómo llego a la farmacia?',
            'zur',
            ['zum', 'der', 'das'],
            ['de-apotheke'],
            {
              id: 'de.ex.o9zf0mppv6tois',
              explanation: 'Apotheke es die: zur Apotheke.',
            },
          ),
          ex.listenChoice(
            'Wie komme ich zum Museum?',
            ['Wie komme ich zur Post?', 'Wo ist das Museum?', 'Wie komme ich zum Park?'],
            ['de-museum'],
            { id: 'de.ex.wj1afyahytu56c' },
          ),
          ex.orderWords(
            'Wie komme ich zur Haltestelle?',
            '¿Cómo llego a la parada?',
            ['de-haltestelle'],
            { id: 'de.ex.xb45m8q9y67niw' },
          ),
          ex.translationChoice(
            'die Straße',
            'la calle',
            ['la parada', 'el parque', 'la estación de tren'],
            ['de-strasse'],
            { id: 'de.ex.xux9gviqyjr6xw' },
          ),
          ex.listenChoice(
            'Entschuldigung, ist die Bank weit?',
            [
              'Entschuldigung, ist die Bank links?',
              'Entschuldigung, ist die Post weit?',
              'Danke, die Bank ist nicht weit.',
            ],
            ['de-entschuldigung', 'de-bank', 'de-weit'],
            { id: 'de.ex.pablt8du18yk1q' },
          ),
          ex.translateWrite(
            'Disculpe, ¿cómo llego al correo?',
            'Entschuldigung, wie komme ich zur Post?',
            ['de-entschuldigung', 'de-post'],
            { id: 'de.ex.e76egy8n9s4wqq' },
          ),
          ex.translateWrite(
            'El supermercado no está lejos. Está a la izquierda.',
            'Der Supermarkt ist nicht weit. Er ist links.',
            ['de-supermarkt', 'de-weit', 'de-links'],
            {
              id: 'de.ex.y7f8c8aqvsxnzk',
              acceptedAnswers: [
                'Der Supermarkt ist nicht weit, er ist links.',
                'Der Supermarkt ist nicht weit. Er ist hier links.',
              ],
            },
          ),
        ],
      },
    ],
  },
};
