import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U4 «En el trabajo» (docs/JA_B1.md): decir lo que hay que hacer con 〜なければ なりません,
 * lo que no hace falta con 〜なくても いい です, la forma coloquial 〜なきゃ entre amigos y el plazo con
 * 〜まで に (frente a まで, «hasta»). Vocabulario de la oficina: 会議, しりょう, じょうし, どうりょう,
 * しめきり, ほうこく, ざんぎょう, しゅっちょう, めんせつ y りれきしょ. Con la jefa y los compañeros, です / ます;
 * entre amigos, estilo llano.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KAIGI = dialogue(
  'ja.stim.b1-u4-kaigi',
  'La jefa Tanaka habla con Luis el día antes de una reunión con clientes.',
  [
    ['田中', 'ルイス さん、 あした の 会議 の しりょう は もう できました か？'],
    ['ルイス', 'すみません、 まだ です。 きょう の 5時 まで に つくります。'],
    ['田中', 'そう です か。 あした は おきゃくさん が 4にん 来ます。'],
    ['田中', 'だから、 しりょう は あさ 9時 まで に わたし に だして ください。'],
    ['ルイス', 'わかりました。 スペイン語 の しりょう も つくらなければ なりません か？'],
    ['田中', 'いいえ、 おきゃくさん は 日本語 が わかります から、 つくらなくても いい です よ。'],
    ['ルイス', 'よかった です。 じゃあ、 いそいで つくります。'],
  ],
  JA_B1_RATE,
);

const MENSETSU = reading(
  'ja.stim.b1-u4-mensetsu',
  'email',
  'Carlos recibe un correo de una empresa a la que mandó su currículum.',
  [
    'カルロス さん、 りれきしょ を ありがとう ございます。',
    'めんせつ は らいしゅう の かようび、 2時 から です。',
    '1時 50分 まで に かいしゃ に 来なければ なりません。',
    'りれきしょ は もう もらいました から、 もう いちど ださなくても いい です。',
    'めんせつ の あと で、 日本語 の しけん が あります。',
    'ですから、 ペン を わすれないで ください。',
    'めんせつ は ぜんぶ 日本語 です。 がんばって ください。',
  ],
  { from: '山本' },
);

const ZANGYOU = dialogue(
  'ja.stim.b1-u4-zangyou',
  'Sakura llama por teléfono a su amigo Kenta, que sigue en la oficina a las nueve de la noche.',
  [
    ['さくら', 'けんた、 きょう も ざんぎょう？'],
    ['けんた', 'うん。 しめきり が あした の あさ だ から、 この ほうこく を かかなきゃ。'],
    ['さくら', 'たいへん だ ね。 きゅうりょう は いい の？'],
    ['けんた', 'ううん、 あまり よくない。 でも、 しごと は おもしろい よ。'],
    ['さくら', 'あした は やすみ でしょう？'],
    ['けんた', 'うん、 あした は かいしゃ に 行かなくても いい。 だから、 きょう は がんばらなきゃ。'],
    ['さくら', 'じゃあ、 あした いっしょに ごはん を 食べよう！'],
    ['けんた', 'うん、 いい ね！'],
  ],
  JA_B1_RATE,
);

const SHUTCHOU = reading(
  'ja.stim.b1-u4-shutchou',
  'schedule',
  'Luis anota en su agenda un viaje de trabajo a Fukuoka.',
  [
    'げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます。',
    '2時 から おきゃくさん の かいしゃ で 会議 が あります。',
    'よる は おきゃくさん と いっしょに ごはん を 食べます。',
    'かようび、 10時 に 東京 に かえります。',
    'かえった あと で、 じょうし に しゅっちょう の ほうこく を しなければ なりません。',
    'しゅっちょう の しりょう は すいようび まで に だします。',
  ],
  { title: 'しゅっちょう の よてい' },
);

export const JA_B1_U04: JaUnitDef = {
  names: ['田中', '山本', '鈴木', 'ルイス', 'カルロス', 'けんた', 'さくら', '大阪', '東京', '福岡'],
  support: ['たいへん', 'ですから'],
  readings: {
    田中: 'Tanaka',
    山本: 'Yamamoto',
    鈴木: 'Suzuki',
    大阪: 'Ōsaka',
    東京: 'Tōkyō',
    福岡: 'Fukuoka',
    '1時': 'ichiji',
    '2時': 'niji',
    '5時': 'goji',
    '8時': 'hachiji',
    '9時': 'kuji',
    '10時': 'jūji',
    '50分': 'gojuppun',
    '4にん': 'yonin',
  },
  unit: {
    position: 4,
    title: 'En el trabajo',
    titleEn: 'しりょうを ださなければ なりません',
    description:
      'La vida en la oficina: reuniones, documentos, plazos, horas extra y viajes de trabajo. Decir lo que tienes que hacer (〜なければ なりません), lo que no hace falta (〜なくても いい です), el plazo con 〜まで に y la forma coloquial 〜なきゃ.',
    emoji: '💼',
    objective:
      'Puedes hablar de tu trabajo, decir qué tienes que hacer y para cuándo, y qué no hace falta hacer, con tu jefe en estilo cortés y con amigos en estilo llano.',
    grammar: {
      title: '〜なければ なりません · 〜なくても いい です · 〜なきゃ · 〜まで に',
      explanation:
        'Obligación: forma ない sin la い final + ければ なりません: 行かない → 行かなければ なりません (tengo que ir), しない → しなければ なりません, 食べない → 食べなければ なりません. Para decir que algo no hace falta: forma ない sin い + くても いい です: いそがない → いそがなくても いい です (no hace falta que te apures). Entre amigos, なければ se acorta a なきゃ y la frase termina ahí: 行かなきゃ (tengo que ir). El plazo se marca con まで に (a más tardar, antes de): きんようび まで に だします. まで solo es «hasta» (algo que dura): 9時 まで はたらきます.',
      examples: [
        {
          target: 'しりょう を きんようび まで に ださなければ なりません。',
          base: 'Tengo que entregar los documentos antes del viernes.',
        },
        { target: 'あした は ざんぎょう しなくても いい です。', base: 'Mañana no hace falta hacer horas extra.' },
        { target: 'もう 8時 だ。 かいしゃ に 行かなきゃ！', base: 'Ya son las ocho. ¡Tengo que ir a la empresa!' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U4). Sin revisión nativa: revisar «会議 に でます» para «ir a la reunión», «しりょう が できました» con la jefa, «よかった です» de Luis a su jefa (¿demasiado informal?), «ざんぎょう しなくても いい» sin を, la forma coloquial «かかなきゃ» / «がんばらなきゃ» al final de la frase, «あした は やすみ でしょう？» en estilo llano (¿mejor でしょ？), el correo de la empresa con «カルロス さん» en lugar de 様 (que todavía no se enseña) y «ですから» al principio de la frase, y la diferencia que se enseña entre まで (hasta) y まで に (a más tardar).',
    },
    words: [
      w(
        'ja-kaigi',
        '会議',
        'kaigi',
        'reunión de trabajo',
        '会議 は 10時 から です。',
        'La reunión es a partir de las diez.',
        [],
        { acceptedTexts: ['かいぎ'], acceptedTranslations: ['reunión', 'junta'], emoji: '🧑‍💼' },
      ),
      w(
        'ja-shiryou',
        'しりょう',
        'shiryō',
        'documentos, material',
        '会議 の しりょう を つくりました。',
        'Preparé los documentos para la reunión.',
        [],
        { acceptedTranslations: ['documentos', 'material'] },
      ),
      w(
        'ja-zangyou',
        'ざんぎょう',
        'zangyō',
        'horas extra',
        'きのう は 9時 まで ざんぎょう しました。',
        'Ayer hice horas extra hasta las nueve.',
        [],
        { acceptedTranslations: ['trabajo extra'] },
      ),
      w(
        'ja-joushi',
        'じょうし',
        'jōshi',
        'jefe, superior',
        'じょうし に でんわ で れんらく しました。',
        'Me comuniqué con mi jefe por teléfono.',
        [],
        { acceptedTranslations: ['jefe', 'superior', 'jefa'] },
      ),
      w(
        'ja-douryou',
        'どうりょう',
        'dōryō',
        'compañero de trabajo',
        'どうりょう と いっしょに ラーメン を 食べました。',
        'Comí ramen con un compañero de trabajo.',
        [],
        { acceptedTranslations: ['colega', 'compañera de trabajo'] },
      ),
      w(
        'ja-kyuuryou',
        'きゅうりょう',
        'kyūryō',
        'sueldo',
        'この かいしゃ は きゅうりょう が いい です。',
        'Esta empresa paga buen sueldo.',
        [],
        { acceptedTranslations: ['salario'], emoji: '💴' },
      ),
      w(
        'ja-mensetsu',
        'めんせつ',
        'mensetsu',
        'entrevista (de trabajo)',
        'あした めんせつ を うけます。',
        'Mañana tengo una entrevista de trabajo.',
        [],
        { acceptedTranslations: ['entrevista'] },
      ),
      w(
        'ja-rirekisho',
        'りれきしょ',
        'rirekisho',
        'currículum',
        'りれきしょ を メール で おくりました。',
        'Mandé el currículum por correo electrónico.',
        [],
        { acceptedTranslations: ['currículo', 'CV'], emoji: '📄' },
      ),
      w(
        'ja-shimekiri',
        'しめきり',
        'shimekiri',
        'fecha límite',
        'しめきり は きんようび です。',
        'La fecha límite es el viernes.',
        [],
        { acceptedTranslations: ['plazo'] },
      ),
      w(
        'ja-okyakusan',
        'おきゃくさん',
        'okyakusan',
        'cliente',
        '3時 に おきゃくさん が 来ます。',
        'A las tres viene un cliente.',
        [],
        { acceptedTranslations: ['visita', 'clienta'] },
      ),
      w(
        'ja-shutchou',
        'しゅっちょう',
        'shutchō',
        'viaje de trabajo',
        'らいしゅう 大阪 へ しゅっちょう します。',
        'La semana que viene viajo a Osaka por trabajo.',
        [],
        { acceptedTranslations: ['viaje de negocios'] },
      ),
      w(
        'ja-dashimasu',
        'だします',
        'dashimasu',
        'entregar, presentar',
        'しりょう を あした まで に だして ください。',
        'Entrega los documentos a más tardar mañana.',
        ['verb-godan'],
        { acceptedTranslations: ['entregar', 'presentar', 'sacar'] },
      ),
      w(
        'ja-mamorimasu',
        'まもります',
        'mamorimasu',
        'cumplir, proteger',
        'しめきり は まもらなければ なりません。',
        'Hay que cumplir la fecha límite.',
        ['verb-godan'],
        { acceptedTranslations: ['cumplir', 'proteger', 'respetar'] },
      ),
      w(
        'ja-houkoku',
        'ほうこく',
        'hōkoku',
        'informe',
        'じょうし に ほうこく しました。',
        'Le informé a mi jefe.',
        [],
        { acceptedTranslations: ['reporte'] },
      ),
      w(
        'ja-isogimasu',
        'いそぎます',
        'isogimasu',
        'apurarse',
        'いそがなくても いい です よ。',
        'No hace falta que te apures.',
        ['verb-godan'],
        { acceptedTranslations: ['darse prisa'], emoji: '🏃' },
      ),
      w(
        'ja-kaisha',
        'かいしゃ',
        'kaisha',
        'empresa',
        'ちち は 東京 の かいしゃ で はたらいて います。',
        'Mi padre trabaja en una empresa de Tokio.',
        [],
        { acceptedTranslations: ['compañía', 'oficina'], emoji: '🏢' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '会議 が あります',
        objective: 'Hablar de la empresa, el jefe y los compañeros, y decir lo que tienes que hacer.',
        intro: {
          explanation:
            'Para decir «tengo que…», toma la forma ない del verbo, quita la い final y agrega ければ なりません: つくらない → つくらなければ なりません (tengo que hacerlo), 行かない → 行かなければ なりません, しない → しなければ なりません. En el trabajo, con la jefa y los compañeros, se habla con です / ます. じょうし es tu jefe o superior; どうりょう, un compañero de trabajo.',
          examples: [
            { target: 'あした 会議 が あります。', base: 'Mañana hay una reunión.' },
            {
              target: '会議 の しりょう を つくらなければ なりません。',
              base: 'Tengo que preparar los documentos de la reunión.',
            },
          ],
        },
        takeaways: [
          'Puedes hablar de tu empresa, tu jefe y tus compañeros de trabajo.',
          'Puedes decir lo que tienes que hacer con 〜なければ なりません.',
        ],
        exercises: [
          ex.translationChoice('かいしゃ', 'empresa', ['escuela', 'tienda', 'estación'], ['ja-kaisha'], {
            id: 'ja.ex.49fe6xxda46264',
          }),
          ex.translationChoice(
            '会議',
            'reunión de trabajo',
            ['fiesta', 'examen', 'clase'],
            ['ja-kaigi'],
            { id: 'ja.ex.y9sgw2gmzz4ypj' },
          ),
          ex.matchPairs(
            [
              ['じょうし', 'jefe, superior'],
              ['どうりょう', 'compañero de trabajo'],
              ['会議', 'reunión de trabajo'],
              ['しりょう', 'documentos, material'],
            ],
            ['ja-joushi', 'ja-douryou', 'ja-kaigi', 'ja-shiryou'],
            { id: 'ja.ex.pe9cw4c8wsx1m1' },
          ),
          ex.fillBlank(
            'あした まで に しりょう を ___ なりません。',
            'Tengo que preparar los documentos para mañana.',
            'つくらなければ',
            ['つくらなくても', 'つくって', 'つくりません'],
            ['ja-shiryou'],
            {
              id: 'ja.ex.bt7axsnxvptdnq',
              explanation:
                'Obligación: forma ない sin い + ければ なりません. つくらない → つくらなければ なりません.',
            },
          ),
          ex.listenChoice(
            '会議 の まえ に しりょう を よまなければ なりません。',
            [
              '会議 の あと で しりょう を よまなければ なりません。',
              '会議 の まえ に しりょう を つくらなければ なりません。',
              '会議 の まえ に メール を よまなければ なりません。',
            ],
            ['ja-kaigi', 'ja-shiryou'],
            { id: 'ja.ex.5kyjmswax1do23' },
          ),
          ex.fillBlank(
            'わたし の ___ は 田中 さん です。 どうりょう は 鈴木 さん です。',
            'Mi jefa es la señora Tanaka. Mi compañero es el señor Suzuki.',
            'じょうし',
            ['ともだち', '先生', 'かぞく'],
            ['ja-joushi', 'ja-douryou'],
            { id: 'ja.ex.vaf773uqplu0qu', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'あした は 会議 が あります から、 はやく かいしゃ に ___ なりません。',
            'Mañana hay reunión, así que tengo que ir temprano a la empresa.',
            '行かなければ',
            ['行かなくても', '行って', '行きません'],
            ['ja-kaisha', 'ja-kaigi'],
            {
              id: 'ja.ex.j3rpiquf16hct9',
              explanation: '行かない → 行かなければ なりません (tengo que ir).',
            },
          ),
          ex.orderWords(
            'どうりょう と いっしょに 会議 に でます',
            'Voy a la reunión con un compañero de trabajo.',
            ['ja-douryou', 'ja-kaigi'],
            { id: 'ja.ex.a8qncodd38cqj3' },
          ),
          ex.translateWrite(
            'Tengo que ir a la reunión.',
            '会議 に 行かなければ なりません。',
            ['ja-kaigi'],
            { id: 'ja.ex.k5nxut5wco195h', acceptedAnswers: ['会議 に でなければ なりません。'] },
          ),
          ex.shortAnswer(
            'あした は なに を しなければ なりません か？',
            '¿Qué tienes que hacer mañana? (Responde: tengo que preparar los documentos de la reunión.)',
            '会議 の しりょう を つくらなければ なりません。',
            [
              'しりょう を つくらなければ なりません。',
              'あした は 会議 の しりょう を つくらなければ なりません。',
            ],
            ['ja-shiryou', 'ja-kaigi'],
            { id: 'ja.ex.gwx8jcbaxe34gl' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'しめきり を まもります',
        objective: 'Hablar de plazos con まで に y de entregar informes y documentos.',
        intro: {
          explanation:
            'まで es «hasta» (algo que dura): 9時 まで はたらきます. まで に marca el plazo, «a más tardar, antes de»: きんようび まで に だします (lo entrego antes del viernes). しめきり es la fecha límite; しめきり を まもります es cumplirla. だします es entregar o presentar (un informe, documentos, el currículum) y ほうこく, el informe.',
          examples: [
            {
              target: 'しりょう は きんようび まで に だして ください。',
              base: 'Entrega los documentos a más tardar el viernes.',
            },
            { target: 'しめきり は まもらなければ なりません。', base: 'Hay que cumplir la fecha límite.' },
          ],
        },
        takeaways: [
          'Puedes decir para cuándo hay que hacer algo con まで に.',
          'Puedes hablar de entregar informes y cumplir plazos.',
        ],
        exercises: [
          ex.translationChoice(
            'しめきり',
            'fecha límite',
            ['reunión de trabajo', 'horario', 'vacaciones'],
            ['ja-shimekiri'],
            { id: 'ja.ex.jvywdu2vw4mns9' },
          ),
          ex.translationChoice(
            'だします',
            'entregar, presentar',
            ['esperar', 'recibir', 'cumplir, proteger'],
            ['ja-dashimasu'],
            { id: 'ja.ex.vgu4egawynnt50' },
          ),
          ex.matchPairs(
            [
              ['しめきり', 'fecha límite'],
              ['ほうこく', 'informe'],
              ['だします', 'entregar, presentar'],
              ['まもります', 'cumplir, proteger'],
            ],
            ['ja-shimekiri', 'ja-houkoku', 'ja-dashimasu', 'ja-mamorimasu'],
            { id: 'ja.ex.3b2d2qh8cz7plq' },
          ),
          ex.fillBlank(
            'この しりょう は あした ___ だして ください。',
            'Entrega estos documentos a más tardar mañana.',
            'まで に',
            ['まで', 'から', 'より'],
            ['ja-dashimasu', 'ja-shiryou'],
            {
              id: 'ja.ex.cbxgyc1mo7fx3h',
              explanation:
                'Para un plazo se usa まで に (a más tardar). まで solo es «hasta» y va con algo que dura: 9時 まで はたらきます.',
            },
          ),
          ex.listenChoice(
            'ほうこく は きんようび まで に メール で おくって ください。',
            [
              'ほうこく は もくようび まで に メール で おくって ください。',
              'ほうこく は きんようび まで に でんわ で して ください。',
              'しりょう は きんようび まで に メール で おくって ください。',
            ],
            ['ja-houkoku'],
            { id: 'ja.ex.t0zdpx52qe005e' },
          ),
          ex.fillBlank(
            'しめきり は ___ なりません。',
            'Hay que cumplir la fecha límite.',
            'まもらなければ',
            ['まもらなくても', 'まもって', 'まもりません'],
            ['ja-mamorimasu', 'ja-shimekiri'],
            {
              id: 'ja.ex.21b0ld3ftb3gas',
              explanation: 'まもらない → まもらなければ なりません (hay que cumplirla).',
            },
          ),
          ex.fillBlank(
            'きのう 9時 ___ かいしゃ で はたらきました。',
            'Ayer trabajé en la empresa hasta las nueve.',
            'まで',
            ['まで に', 'より', 'を'],
            ['ja-kaisha'],
            {
              id: 'ja.ex.t3chyekrlzkab3',
              explanation: 'Trabajar es algo que dura: «hasta las nueve» es 9時 まで, sin に.',
            },
          ),
          ex.orderWords(
            'げつようび まで に ほうこく を だします',
            'Entrego el informe antes del lunes.',
            ['ja-houkoku', 'ja-dashimasu'],
            { id: 'ja.ex.0yj2f2vrugf3ui' },
          ),
          ex.translateWrite(
            'Tengo que entregar el informe antes del viernes.',
            'きんようび まで に ほうこく を ださなければ なりません。',
            ['ja-houkoku', 'ja-dashimasu'],
            {
              id: 'ja.ex.nson4cxjvblwq2',
              acceptedAnswers: ['ほうこく を きんようび まで に ださなければ なりません。'],
            },
          ),
          ex.shortAnswer(
            'しりょう は なんようび まで に だします か？',
            '¿Para cuándo entregas los documentos? (Responde: los entrego a más tardar el viernes.)',
            'きんようび まで に だします。',
            ['きんようび まで に だします よ。', 'しりょう は きんようび まで に だします。'],
            ['ja-dashimasu'],
            { id: 'ja.ex.g6gppi517bxy3o' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'いそがなくても いい です',
        objective: 'Decir que algo no hace falta con 〜なくても いい です.',
        intro: {
          explanation:
            'Para decir «no hace falta…», toma la forma ない, quita la い y agrega くても いい です: いそがない → いそがなくても いい です (no hace falta que te apures), しない → しなくても いい です. Es la respuesta natural a 〜なければ なりません か？: — いいえ、 〜なくても いい です. ざんぎょう (horas extra) se usa con します: ざんぎょう します.',
          examples: [
            {
              target: 'あした も ざんぎょう しなければ なりません か？',
              base: '¿Mañana también tengo que hacer horas extra?',
            },
            { target: 'いいえ、 しなくても いい です よ。', base: 'No, no hace falta.' },
          ],
        },
        takeaways: [
          'Puedes decir que algo no hace falta con 〜なくても いい です.',
          'Puedes hablar de horas extra, sueldo y clientes.',
        ],
        exercises: [
          ex.translationChoice(
            'ざんぎょう',
            'horas extra',
            ['sueldo', 'vacaciones', 'reunión de trabajo'],
            ['ja-zangyou'],
            { id: 'ja.ex.eawup7pgw91aho' },
          ),
          ex.translationChoice(
            'いそぎます',
            'apurarse',
            ['descansar', 'esperar', 'entregar, presentar'],
            ['ja-isogimasu'],
            { id: 'ja.ex.yj8g8vx0u6g3i8' },
          ),
          ex.matchPairs(
            [
              ['ざんぎょう', 'horas extra'],
              ['きゅうりょう', 'sueldo'],
              ['おきゃくさん', 'cliente'],
              ['いそぎます', 'apurarse'],
            ],
            ['ja-zangyou', 'ja-kyuuryou', 'ja-okyakusan', 'ja-isogimasu'],
            { id: 'ja.ex.m561rd8wl2t3pr' },
          ),
          ex.fillBlank(
            'きょう は ざんぎょう ___ いい です よ。',
            'Hoy no hace falta que hagas horas extra.',
            'しなくても',
            ['しなければ', 'しないで', 'しません'],
            ['ja-zangyou'],
            {
              id: 'ja.ex.x3tg6ff0evbvmy',
              explanation: 'しない → しなくても いい です: «no hace falta hacerlo».',
            },
          ),
          ex.listenChoice(
            'あした は かいしゃ に 来なくても いい です。',
            [
              'あした は かいしゃ に 来なければ なりません。',
              'あした も かいしゃ に 来なくても いい です。',
              'あした は かいしゃ に 来て ください。',
            ],
            ['ja-kaisha'],
            { id: 'ja.ex.a57n33k1sd17an' },
          ),
          question(
            'ja.ex.b97oln083nopok',
            KAIGI,
            '¿Para cuándo tiene que entregar Luis los documentos?',
            'Mañana antes de las nueve de la mañana.',
            ['Hoy antes de las cinco.', 'Mañana a las diez, en la reunión.', 'El viernes.'],
            ['ja-shiryou', 'ja-dashimasu'],
            'La jefa le dice «しりょう は あさ 9時 まで に わたし に だして ください»: a más tardar a las nueve de la mañana. Las cinco de hoy es lo que Luis planea, no el plazo.',
          ),
          question(
            'ja.ex.zoq0t6pkt8fhr3',
            KAIGI,
            '¿Por qué no hace falta preparar los documentos en español?',
            'Porque los clientes entienden japonés.',
            ['Porque no vienen clientes.', 'Porque la jefa habla español.', 'Porque la reunión se canceló.'],
            ['ja-okyakusan'],
            'Tanaka responde «おきゃくさん は 日本語 が わかります から、 つくらなくても いい です よ».',
          ),
          ex.fillBlank(
            'この かいしゃ は ___ が いい です から、 はいりたい です。',
            'Esta empresa paga buen sueldo, así que quiero entrar.',
            'きゅうりょう',
            ['ざんぎょう', 'しめきり', 'おきゃくさん'],
            ['ja-kyuuryou'],
            { id: 'ja.ex.t5me6nxvyv0naz', skill: 'vocabulary' },
          ),
          ex.translateWrite(
            'No hace falta que te apures.',
            'いそがなくても いい です よ。',
            ['ja-isogimasu'],
            { id: 'ja.ex.qn13m57e6hi6ps', acceptedAnswers: ['いそがなくても いい です。'] },
          ),
          ex.shortAnswer(
            'あした も ざんぎょう しなければ なりません か？',
            '¿Mañana también tengo que hacer horas extra? (Responde: no, no hace falta.)',
            'いいえ、 しなくても いい です。',
            ['いいえ、 ざんぎょう しなくても いい です。', 'しなくても いい です よ。'],
            ['ja-zangyou'],
            { id: 'ja.ex.7oualvkvcr3gl9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'めんせつ と しゅっちょう',
        objective: 'Hablar de buscar trabajo (currículum, entrevista) y de viajes de trabajo.',
        intro: {
          explanation:
            'Para buscar trabajo: りれきしょ を だします (presentas el currículum) y めんせつ を うけます (tienes una entrevista). しゅっちょう es un viaje de trabajo: 大阪 へ しゅっちょう します o しゅっちょう に 行きます. Con 〜なければ なりません y 〜なくても いい です puedes explicar qué hace falta y qué no.',
          examples: [
            { target: 'あした めんせつ を うけます。', base: 'Mañana tengo una entrevista de trabajo.' },
            {
              target: 'りれきしょ は メール で ださなければ なりません。',
              base: 'El currículum hay que entregarlo por correo.',
            },
          ],
        },
        takeaways: [
          'Puedes hablar de currículum, entrevistas y viajes de trabajo.',
          'Puedes entender un correo con la fecha y las instrucciones de una entrevista.',
        ],
        exercises: [
          ex.translationChoice(
            'めんせつ',
            'entrevista (de trabajo)',
            ['currículum', 'examen', 'viaje de trabajo'],
            ['ja-mensetsu'],
            { id: 'ja.ex.06a6tomzmxt8cj' },
          ),
          ex.translationChoice(
            'りれきしょ',
            'currículum',
            ['entrevista (de trabajo)', 'carta', 'informe'],
            ['ja-rirekisho'],
            { id: 'ja.ex.gdfa3ls2rn3lnl' },
          ),
          ex.translationChoice(
            'しゅっちょう',
            'viaje de trabajo',
            ['horas extra', 'vacaciones', 'sueldo'],
            ['ja-shutchou'],
            { id: 'ja.ex.xcrtb9nz4rdhtz' },
          ),
          ex.listenChoice(
            'らいしゅう 大阪 へ しゅっちょう に 行かなければ なりません。',
            [
              'らいしゅう 大阪 へ しゅっちょう に 行かなくても いい です。',
              'せんしゅう 大阪 へ しゅっちょう に 行きました。',
              'らいしゅう 東京 へ しゅっちょう に 行かなければ なりません。',
            ],
            ['ja-shutchou'],
            { id: 'ja.ex.8aao1r5iitr1qm' },
          ),
          ex.fillBlank(
            'あした の ___ の まえ に、 りれきしょ を もう いちど よみます。',
            'Antes de la entrevista de mañana, vuelvo a leer mi currículum.',
            'めんせつ',
            ['しゅっちょう', 'ざんぎょう', 'きゅうりょう'],
            ['ja-mensetsu', 'ja-rirekisho'],
            { id: 'ja.ex.xyspypktd8at4h', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.od2wli1w8352z8',
            MENSETSU,
            '¿A qué hora tiene que llegar Carlos a la empresa?',
            'Antes de la una y cincuenta.',
            ['A las dos en punto.', 'Antes de la una.', 'A las dos y media.'],
            ['ja-mensetsu'],
            'La entrevista es a las dos (2時 から), pero el correo dice «1時 50分 まで に かいしゃ に 来なければ なりません».',
          ),
          question(
            'ja.ex.tb72o51e7cidku',
            MENSETSU,
            '¿Qué tiene que llevar Carlos?',
            'Un bolígrafo, porque hay un examen de japonés.',
            ['Otra copia de su currículum.', 'Una foto.', 'Un diccionario.'],
            ['ja-rirekisho'],
            'El currículum ya lo tienen (もう いちど ださなくても いい です); hay un examen de japonés, así que «ペン を わすれないで ください».',
          ),
          ex.orderWords(
            'りれきしょ を メール で おくらなければ なりません',
            'Tengo que enviar el currículum por correo.',
            ['ja-rirekisho'],
            { id: 'ja.ex.9fuzmwwsjc7zqn' },
          ),
          ex.translateWrite(
            'Mañana tengo una entrevista de trabajo.',
            'あした めんせつ が あります。',
            ['ja-mensetsu'],
            {
              id: 'ja.ex.3c9k8cqe9kipan',
              acceptedAnswers: ['あした は めんせつ が あります。', 'あした めんせつ を うけます。'],
            },
          ),
          ex.shortAnswer(
            'しゅっちょう で どこ へ 行きます か？',
            '¿Adónde vas de viaje de trabajo? (Responde: voy a Osaka.)',
            '大阪 へ 行きます。',
            ['大阪 に 行きます。', '大阪 です。', 'しゅっちょう で 大阪 へ 行きます。'],
            ['ja-shutchou'],
            { id: 'ja.ex.ml2wbsypxtmbyf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'もう 行かなきゃ！',
        objective: 'Usar 〜なきゃ entre amigos y entender textos sobre el trabajo.',
        intro: {
          explanation:
            'Entre amigos y en familia, 〜なければ なりません se acorta a 〜なきゃ y la frase termina ahí: 行かなきゃ (tengo que ir), かかなきゃ (tengo que escribirlo). Lo mismo pasa con 〜なくても いい: sin です (行かなくても いい). Con la jefa o con clientes, sigue con なければ なりません y です.',
          examples: [
            { target: 'もう 8時 だ。 かいしゃ に 行かなきゃ！', base: 'Ya son las ocho. ¡Tengo que ir a la empresa!' },
            { target: 'あした は ざんぎょう しなくても いい。', base: 'Mañana no hace falta hacer horas extra.' },
          ],
        },
        takeaways: [
          'Puedes decir lo que tienes que hacer en estilo llano con 〜なきゃ.',
          'Puedes entender una conversación y una agenda sobre el trabajo.',
        ],
        exercises: [
          ex.fillBlank(
            'もう 9時 だ。 ___！',
            'Ya son las nueve. ¡Tengo que apurarme!',
            'いそがなきゃ',
            ['いそがなくても', 'いそいだ', 'いそがない'],
            ['ja-isogimasu'],
            {
              id: 'ja.ex.x1ikhd1rsiaimn',
              explanation: 'Entre amigos, いそがなければ なりません se acorta a いそがなきゃ.',
            },
          ),
          ex.listenChoice(
            'しめきり を まもらなきゃ。',
            ['しめきり を まもらなくても いい。', 'しめきり を まもった。', 'しめきり は あした だ。'],
            ['ja-mamorimasu', 'ja-shimekiri'],
            { id: 'ja.ex.n6pidugphljivp' },
          ),
          question(
            'ja.ex.pzmw4ize5wre1l',
            ZANGYOU,
            '¿Por qué Kenta hace horas extra hoy?',
            'Porque mañana por la mañana vence el plazo del informe.',
            [
              'Porque su jefe se enojó.',
              'Porque quiere ganar más dinero.',
              'Porque mañana tiene una entrevista.',
            ],
            ['ja-zangyou', 'ja-shimekiri'],
            'Kenta dice «しめきり が あした の あさ だ から、 この ほうこく を かかなきゃ».',
          ),
          question(
            'ja.ex.07okegxufukan1',
            ZANGYOU,
            '¿Qué dice Kenta de su trabajo?',
            'Que el sueldo no es muy bueno, pero el trabajo es interesante.',
            [
              'Que el sueldo es muy bueno.',
              'Que el trabajo es aburrido.',
              'Que quiere dejar la empresa.',
            ],
            ['ja-kyuuryou'],
            'A «きゅうりょう は いい の？» responde «ううん、 あまり よくない。 でも、 しごと は おもしろい よ».',
          ),
          question(
            'ja.ex.j4a86mizkkh0bn',
            ZANGYOU,
            '¿Qué van a hacer mañana Sakura y Kenta?',
            'Comer juntos, porque Kenta no tiene que ir a la empresa.',
            ['Ir juntos a la empresa.', 'Trabajar en el informe.', 'Nada: Kenta trabaja.'],
            ['ja-kaisha'],
            'Kenta no tiene que ir (かいしゃ に 行かなくても いい) y Sakura propone «あした いっしょに ごはん を 食べよう».',
          ),
          question(
            'ja.ex.c8y3b0a1nkolnx',
            SHUTCHOU,
            '¿Cómo viaja Luis a Fukuoka?',
            'En avión, el lunes a las ocho de la mañana.',
            ['En tren, el lunes por la tarde.', 'En avión, el martes a las diez.', 'En autobús, el lunes de noche.'],
            ['ja-shutchou'],
            'La agenda dice «げつようび、 あさ 8時 の ひこうき で 福岡 へ 行きます». El martes a las diez vuelve a Tokio.',
          ),
          question(
            'ja.ex.89ys5c3mtdfw8w',
            SHUTCHOU,
            '¿Qué tiene que hacer Luis después de volver?',
            'Informar a su jefe sobre el viaje y entregar los documentos antes del miércoles.',
            [
              'Cenar con los clientes.',
              'Volver a Fukuoka el miércoles.',
              'Hacer una entrevista de trabajo.',
            ],
            ['ja-houkoku', 'ja-joushi'],
            'Al volver, «じょうし に しゅっちょう の ほうこく を しなければ なりません» y los documentos van «すいようび まで に».',
          ),
          ex.orderWords(
            'きょう は ほうこく を かかなきゃ',
            'Hoy tengo que escribir el informe.',
            ['ja-houkoku'],
            { id: 'ja.ex.csqa795shgfizt' },
          ),
          ex.translateWrite(
            'Hoy tengo que entregar el informe. (a un amigo)',
            'きょう ほうこく を ださなきゃ。',
            ['ja-houkoku', 'ja-dashimasu'],
            {
              id: 'ja.ex.p50xq0yhhn15mh',
              acceptedAnswers: ['きょう は ほうこく を ださなきゃ。', 'ほうこく を きょう ださなきゃ。'],
            },
          ),
          ex.shortAnswer(
            'あした も かいしゃ に 行く の？',
            '¿Mañana también vas a la empresa? (Responde como entre amigos: no, no hace falta ir.)',
            'ううん、 行かなくても いい。',
            ['ううん、 行かなくても いい よ。', '行かなくても いい。'],
            ['ja-kaisha'],
            { id: 'ja.ex.1cy2da4516qtzb' },
          ),
        ],
      },
    ],
  },
};
