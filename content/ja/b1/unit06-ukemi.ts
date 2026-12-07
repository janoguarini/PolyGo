import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U6 «Lo que me pasó» (docs/JA_B1.md): la voz pasiva (しかられる, ほめられる, よばれる,
 * される) con el agente en に; la pasiva de posesión (どろぼう に さいふ を ぬすまれました: la cosa con
 * を, no «わたし の さいふ が») y la pasiva de molestia con verbos intransitivos (あめ に ふられました,
 * いぬ に なかれました), que el español no tiene. Vocabulario de incidentes: さいふ, どろぼう, けいさつ,
 * じけん, ふみます, こわします, なくします, こまります, ひどい, めいわく, ちゅうい.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SAIFU = dialogue(
  'ja.stim.b1-u6-saifu',
  'María va a la policía porque le robaron la billetera. La atiende el agente Yamada.',
  [
    ['山田', 'どう しました か？'],
    ['マリア', 'さいふ を ぬすまれました。'],
    ['山田', 'どこ で ぬすまれました か？'],
    ['マリア', 'えき の ちかく の コンビニ です。 かばん の なか に ありました。'],
    ['山田', 'さいふ の なか に なに が ありました か？'],
    ['マリア', 'げんきん と カード です。 パスポート は ホテル に あります。'],
    ['山田', 'わかりました。 カード の かいしゃ に も すぐ でんわ して ください。'],
    ['マリア', 'はい。 ありがとう ございます。'],
  ],
  JA_B1_RATE,
);

const GEEMU = dialogue(
  'ja.stim.b1-u6-geemu',
  'Yui encuentra a su amigo Daisuke muy desanimado.',
  [
    ['ゆい', 'だいすけ、 どう した の？ げんき が ない ね。'],
    ['だいすけ', 'おとうと に ゲーム を こわされた。'],
    ['ゆい', 'ほんとう？ ひどい ね。'],
    ['だいすけ', 'おとうと は おかあさん に しかられた。 でも、 ゲーム は もう できない。'],
    ['ゆい', 'こまった ね。 あたらしい の を かう？'],
    ['だいすけ', 'うん。 でも、 おかね が ない。'],
    ['ゆい', 'じゃあ、 たんじょうび に もらえば？'],
    ['だいすけ', 'そう だ ね！ そう する。'],
  ],
  JA_B1_RATE,
);

const AME = reading(
  'ja.stim.b1-u6-ame',
  'post',
  'Kenta cuenta en su blog un día en que todo le salió mal.',
  [
    'きのう は ほんとうに ひどい いちにち でした。',
    'あさ、 でんしゃ の なか で あし を ふまれました。',
    'かいしゃ に ちこく して、 じょうし に しかられました。',
    'かえる とき は、 あめ に ふられました。 かさ が ありませんでした。',
    'よる は となり の いぬ に ずっと なかれて、 ねられませんでした。',
    'でも、 きょう は 会議 の しりょう を じょうし に ほめられました。',
    'とても うれしかった です。',
  ],
  { from: 'けんた' },
);

const CHUUI = reading(
  'ja.stim.b1-u6-chuui',
  'notice',
  'Aviso en una estación de tren.',
  [
    'この えき の ちかく で、 さいふ を ぬすまれる じけん が ありました。',
    'でんしゃ の なか で ねないで ください。',
    'どろぼう を 見たら、 すぐ けいさつ を よんで ください。',
    'さいふ を なくした とき は、 えき の ひと に れんらく して ください。',
  ],
  { title: 'どろぼう に ちゅうい！' },
);

export const JA_B1_U06: JaUnitDef = {
  names: ['山田', 'マリア', 'ゆい', 'だいすけ', 'けんた'],
  support: [],
  readings: { 山田: 'Yamada' },
  unit: {
    position: 6,
    title: 'Lo que me pasó',
    titleEn: 'さいふを ぬすまれました',
    description:
      'Contar lo que te pasó: te regañaron o te elogiaron, te robaron, te pisaron, te agarró la lluvia. La voz pasiva con に, la pasiva de lo que es tuyo (さいふ を ぬすまれました) y la pasiva de molestia, que el español no tiene.',
    emoji: '😩',
    objective:
      'Puedes contar cosas que te pasaron con la voz pasiva, decir quién lo hizo con に, explicar un robo o una pérdida y avisar a alguien que tenga cuidado.',
    grammar: {
      title: 'Voz pasiva · X に (agente) · pasiva de molestia',
      explanation:
        'La pasiva cuenta algo desde quien lo recibe. Godan: la forma ない sin ない + れる (しからない → しかられる, ぬすまない → ぬすまれる, よばない → よばれる); ichidan: る → られる (ほめる → ほめられる); する → される y 来る → 来られる. Se conjuga como un verbo ichidan: しかられました, しかられて. Quien hace la acción lleva に: 先生 に ほめられました (el profesor me elogió). Si te quitan o dañan algo tuyo, la cosa lleva を y tú eres el sujeto: どろぼう に さいふ を ぬすまれました (no «わたし の さいふ が»). Con verbos que no llevan objeto, la pasiva dice que algo te afectó y te molestó: あめ に ふられました (me agarró la lluvia), いぬ に なかれました.',
      examples: [
        { target: 'じょうし に しかられました。', base: 'Mi jefe me regañó.' },
        { target: 'どろぼう に さいふ を ぬすまれました。', base: 'Un ladrón me robó la billetera.' },
        { target: 'かえる とき、 あめ に ふられました。', base: 'Al volver, me agarró la lluvia.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U6). Sin revisión nativa: revisar la pasiva de molestia «いぬ に ずっと なかれて、 ねられませんでした» (なく para el perro: ¿mejor ほえる, que no se enseña?), «あめ に ふられました» traducida como «me agarró la lluvia», «さいふ を ぬすまれる じけん が ありました» en el aviso, «どこ で ぬすまれました か？» del policía, «カード の かいしゃ に も» (con も después de に), «たんじょうび に もらえば？» como sugerencia en estilo llano, «となり の ひと に めいわく を かけないで ください», «こまられました» como distractor y el uso de おこられる como «me retaron» frente a しかられる.',
    },
    words: [
      w(
        'ja-shikarimasu',
        'しかります',
        'shikarimasu',
        'regañar',
        'ちち は よく おとうと を しかります。',
        'Mi padre regaña mucho a mi hermano menor.',
        ['verb-godan'],
        { acceptedTranslations: ['retar', 'reprender'] },
      ),
      w(
        'ja-homemasu',
        'ほめます',
        'homemasu',
        'elogiar',
        '先生 に ほめられました。',
        'El profesor me elogió.',
        ['verb-ichidan'],
        { acceptedTranslations: ['felicitar', 'alabar'], emoji: '👏' },
      ),
      w(
        'ja-nusumimasu',
        'ぬすみます',
        'nusumimasu',
        'robar',
        'どろぼう が さいふ を ぬすみました。',
        'El ladrón robó la billetera.',
        ['verb-godan'],
      ),
      w(
        'ja-saifu',
        'さいふ',
        'saifu',
        'billetera',
        'さいふ を なくしました。',
        'Perdí la billetera.',
        [],
        { acceptedTranslations: ['cartera', 'monedero'], emoji: '👛' },
      ),
      w(
        'ja-keisatsu',
        'けいさつ',
        'keisatsu',
        'policía',
        'すぐ けいさつ を よびました。',
        'Llamé enseguida a la policía.',
        [],
        { emoji: '👮' },
      ),
      w(
        'ja-dorobou',
        'どろぼう',
        'dorobō',
        'ladrón',
        'どろぼう に かばん を ぬすまれました。',
        'Un ladrón me robó el bolso.',
        [],
        { acceptedTranslations: ['ladrona'] },
      ),
      w(
        'ja-fumimasu',
        'ふみます',
        'fumimasu',
        'pisar',
        'でんしゃ で あし を ふまれました。',
        'En el tren me pisaron el pie.',
        ['verb-godan'],
      ),
      w(
        'ja-kowashimasu',
        'こわします',
        'kowashimasu',
        'romper',
        'おとうと が わたし の とけい を こわしました。',
        'Mi hermano menor rompió mi reloj.',
        ['verb-godan'],
        { acceptedTranslations: ['descomponer', 'estropear'] },
      ),
      w(
        'ja-okorimasu',
        'おこります',
        'okorimasu',
        'enojarse',
        'ちこく して、 ちち に おこられました。',
        'Llegué tarde y mi padre se enojó conmigo.',
        ['verb-godan'],
        { acceptedTranslations: ['enfadarse'], emoji: '😠' },
      ),
      w(
        'ja-yobimasu',
        'よびます',
        'yobimasu',
        'llamar (a alguien)',
        'びょういん で なまえ を よばれました。',
        'En el hospital me llamaron por mi nombre.',
        ['verb-godan'],
        { acceptedTranslations: ['llamar', 'invitar'] },
      ),
      w(
        'ja-nakushimasu',
        'なくします',
        'nakushimasu',
        'perder (algo)',
        'きのう かさ を なくしました。',
        'Ayer perdí el paraguas.',
        ['verb-godan'],
        { acceptedTranslations: ['perder', 'extraviar'] },
      ),
      w(
        'ja-jiken',
        'じけん',
        'jiken',
        'incidente',
        'えき の ちかく で じけん が ありました。',
        'Hubo un incidente cerca de la estación.',
        [],
        { acceptedTranslations: ['suceso', 'caso'] },
      ),
      w(
        'ja-komarimasu',
        'こまります',
        'komarimasu',
        'estar en apuros',
        'さいふ が なくて、 こまりました。',
        'No tenía la billetera y estaba en apuros.',
        ['verb-godan'],
        { acceptedTranslations: ['tener un problema', 'no saber qué hacer'] },
      ),
      w(
        'ja-hidoi',
        'ひどい',
        'hidoi',
        'terrible, cruel',
        'きょう は ひどい てんき です ね。',
        'Hoy hace un tiempo terrible, ¿no?',
        ['i-adjective'],
        { acceptedTranslations: ['terrible', 'cruel', 'horrible'] },
      ),
      w(
        'ja-meiwaku',
        'めいわく',
        'meiwaku',
        'molestia',
        'となり の ひと に めいわく を かけないで ください。',
        'No causes molestias a los vecinos.',
        ['na-adjective'],
        { acceptedTranslations: ['molesto', 'fastidio'] },
      ),
      w(
        'ja-chuui',
        'ちゅうい',
        'chūi',
        'cuidado, advertencia',
        'くるま に ちゅうい して ください。',
        'Ten cuidado con los autos.',
        [],
        { acceptedTranslations: ['cuidado', 'advertencia', 'atención'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '先生 に ほめられました',
        objective: 'Contar que te regañaron, te elogiaron o te llamaron, con la pasiva y に.',
        intro: {
          explanation:
            'La pasiva cuenta algo desde quien lo recibe. En los verbos godan, toma la forma ない sin ない y agrega れる: しからない → しかられる (ser regañado), よばない → よばれる. En los ichidan, る → られる: ほめる → ほめられる. Después se conjuga como un verbo ichidan: しかられました, ほめられて. Quien hace la acción lleva に: 先生 に ほめられました (el profesor me elogió).',
          examples: [
            { target: '先生 に ほめられました。', base: 'El profesor me elogió.' },
            { target: 'ちこく して、 じょうし に しかられました。', base: 'Llegué tarde y mi jefe me regañó.' },
          ],
        },
        takeaways: [
          'Puedes formar la pasiva de los verbos godan e ichidan.',
          'Puedes decir quién hizo la acción con に.',
        ],
        exercises: [
          ex.translationChoice(
            'しかります',
            'regañar',
            ['elogiar', 'llamar (a alguien)', 'ayudar'],
            ['ja-shikarimasu'],
            { id: 'ja.ex.pdq4owxr6mudp9' },
          ),
          ex.translationChoice(
            'ほめます',
            'elogiar',
            ['regañar', 'enojarse', 'esperar'],
            ['ja-homemasu'],
            { id: 'ja.ex.ffnhkybf6ctma8' },
          ),
          ex.matchPairs(
            [
              ['しかります', 'regañar'],
              ['ほめます', 'elogiar'],
              ['おこります', 'enojarse'],
              ['よびます', 'llamar (a alguien)'],
            ],
            ['ja-shikarimasu', 'ja-homemasu', 'ja-okorimasu', 'ja-yobimasu'],
            { id: 'ja.ex.n374y731dfackr' },
          ),
          ex.fillBlank(
            'わたし は 先生 ___ ほめられました。',
            'El profesor me elogió.',
            'に',
            ['を', 'で', 'へ'],
            ['ja-homemasu'],
            {
              id: 'ja.ex.iogmwptjlsk7ce',
              explanation: 'En la pasiva, quien hace la acción lleva に: 先生 に ほめられました.',
            },
          ),
          ex.fillBlank(
            'ちこく して、 じょうし に ___。',
            'Llegué tarde y mi jefe me regañó.',
            'しかられました',
            ['しかりました', 'しかって', 'しかろう'],
            ['ja-shikarimasu'],
            {
              id: 'ja.ex.0riejrnxya82a6',
              explanation:
                'Lo recibo yo y el jefe lleva に: pasiva. しからない → しかられる → しかられました.',
            },
          ),
          ex.listenChoice(
            'こども の とき、 よく ちち に おこられました。',
            [
              'こども の とき、 よく ちち に ほめられました。',
              'こども の とき、 よく はは に おこられました。',
              'こども の とき、 よく ちち が おこりました。',
            ],
            ['ja-okorimasu', 'ja-homemasu'],
            { id: 'ja.ex.631wtddzrg072o' },
          ),
          ex.fillBlank(
            'びょういん で なまえ を ___。',
            'En el hospital me llamaron por mi nombre.',
            'よばれました',
            ['よびました', 'よんで', 'よぼう'],
            ['ja-yobimasu'],
            {
              id: 'ja.ex.teepq7fhlafoxb',
              explanation: 'よぶ es godan: よばない → よばれる → よばれました (me llamaron).',
            },
          ),
          ex.orderWords(
            'しゅくだい を わすれて 先生 に しかられました',
            'Olvidé la tarea y el profesor me regañó.',
            ['ja-shikarimasu'],
            { id: 'ja.ex.34dvj50gmppvzd' },
          ),
          ex.translateWrite(
            'Mi jefe me elogió.',
            'じょうし に ほめられました。',
            ['ja-homemasu'],
            { id: 'ja.ex.cr3n79wo93use3', acceptedAnswers: ['わたし は じょうし に ほめられました。'] },
          ),
          ex.shortAnswer(
            'こども の とき、 よく しかられました か？',
            'De niño, ¿te regañaban mucho? (Responde: sí, mi madre me regañaba mucho.)',
            'はい、 よく はは に しかられました。',
            ['はい、 はは に よく しかられました。', 'よく はは に しかられました。'],
            ['ja-shikarimasu'],
            { id: 'ja.ex.ax6nkkm02euvj1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'さいふ を ぬすまれました',
        objective: 'Contar un robo con la pasiva de lo que es tuyo (X に Y を 〜られました).',
        intro: {
          explanation:
            'Si alguien te quita o te daña algo tuyo, en japonés el sujeto eres tú y la cosa lleva を: (わたし は) どろぼう に さいふ を ぬすまれました (un ladrón me robó la billetera). No se dice «わたし の さいふ が ぬすまれました» para contar lo que te pasó a ti. ぬすむ → ぬすまれる. Para pedir ayuda: けいさつ を よんで ください.',
          examples: [
            {
              target: 'どろぼう に さいふ を ぬすまれました。',
              base: 'Un ladrón me robó la billetera.',
            },
            { target: 'すぐ けいさつ を よんで ください。', base: 'Llama enseguida a la policía.' },
          ],
        },
        takeaways: [
          'Puedes contar que te robaron algo con 〜を ぬすまれました.',
          'Puedes pedir que llamen a la policía.',
        ],
        exercises: [
          ex.translationChoice(
            'さいふ',
            'billetera',
            ['pasaporte', 'bolso', 'paraguas'],
            ['ja-saifu'],
            { id: 'ja.ex.ytq9jf18i3svw3' },
          ),
          ex.imageChoice('👮', 'けいさつ', ['どろぼう', '先生', 'いしゃ'], ['ja-keisatsu'], {
            id: 'ja.ex.ntc59kchpcqxzv',
          }),
          ex.matchPairs(
            [
              ['ぬすみます', 'robar'],
              ['さいふ', 'billetera'],
              ['どろぼう', 'ladrón'],
              ['けいさつ', 'policía'],
            ],
            ['ja-nusumimasu', 'ja-saifu', 'ja-dorobou', 'ja-keisatsu'],
            { id: 'ja.ex.9mtcx8hbqsvjqw' },
          ),
          ex.fillBlank(
            'でんしゃ の なか で さいふ ___ ぬすまれました。',
            'En el tren me robaron la billetera.',
            'を',
            ['が', 'に', 'へ'],
            ['ja-saifu', 'ja-nusumimasu'],
            {
              id: 'ja.ex.zyvb90kdc1qppc',
              explanation:
                'Lo que te quitaron lleva を y el sujeto eres tú: さいふ を ぬすまれました.',
            },
          ),
          ex.listenChoice(
            'どろぼう に かばん を ぬすまれました。',
            [
              'どろぼう に さいふ を ぬすまれました。',
              'どろぼう が かばん を ぬすみました。',
              'どろぼう に かばん を ぬすまれませんでした。',
            ],
            ['ja-dorobou', 'ja-nusumimasu'],
            { id: 'ja.ex.4pa70z11wvm8c8' },
          ),
          question(
            'ja.ex.c0lfw4t9uny0mz',
            SAIFU,
            '¿Dónde le robaron la billetera a María?',
            'En una tienda de conveniencia cerca de la estación.',
            ['En el tren.', 'En el hotel.', 'En la calle, frente al banco.'],
            ['ja-nusumimasu', 'ja-saifu'],
            'A «どこ で ぬすまれました か？» María responde «えき の ちかく の コンビニ です».',
          ),
          question(
            'ja.ex.434a45m29n7e2z',
            SAIFU,
            '¿Qué había en la billetera?',
            'Efectivo y una tarjeta.',
            ['El pasaporte.', 'Efectivo y el pasaporte.', 'Solo una tarjeta.'],
            ['ja-saifu'],
            'María dice «げんきん と カード です» y aclara que el pasaporte está en el hotel.',
          ),
          ex.fillBlank(
            'すぐ ___ を よんで ください！',
            '¡Llama enseguida a la policía!',
            'けいさつ',
            ['どろぼう', 'さいふ', 'にもつ'],
            ['ja-keisatsu'],
            { id: 'ja.ex.y74ai11y8c15ko', skill: 'vocabulary' },
          ),
          ex.translateWrite(
            'Me robaron la billetera.',
            'さいふ を ぬすまれました。',
            ['ja-saifu', 'ja-nusumimasu'],
            {
              id: 'ja.ex.39nkchqs8aoeq4',
              acceptedAnswers: ['わたし は さいふ を ぬすまれました。', 'どろぼう に さいふ を ぬすまれました。'],
            },
          ),
          ex.shortAnswer(
            'どう しました か？',
            '¿Qué te pasó? (Responde: me robaron la billetera en la estación.)',
            'えき で さいふ を ぬすまれました。',
            ['さいふ を えき で ぬすまれました。', 'えき で さいふ を ぬすまれました よ。'],
            ['ja-saifu', 'ja-nusumimasu'],
            { id: 'ja.ex.bmtdqktzg8fwbj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'あし を ふまれました',
        objective: 'Contar que te pisaron o te rompieron algo, y distinguirlo de perder algo.',
        intro: {
          explanation:
            'La misma pasiva sirve para el cuerpo y las cosas: あし を ふまれました (me pisaron el pie), おとうと に とけい を こわされました (mi hermano me rompió el reloj). こわす → こわされる. なくします (perder algo) es activo: si nadie te lo quitó, さいふ を なくしました. じけん es un incidente, algo que pasó y que la policía investiga.',
          examples: [
            { target: 'でんしゃ で あし を ふまれました。', base: 'En el tren me pisaron el pie.' },
            { target: 'きのう かさ を なくしました。', base: 'Ayer perdí el paraguas.' },
          ],
        },
        takeaways: [
          'Puedes contar que te pisaron o te rompieron algo.',
          'Puedes distinguir entre perder algo (なくしました) y que te lo roben (ぬすまれました).',
        ],
        exercises: [
          ex.translationChoice(
            'なくします',
            'perder (algo)',
            ['robar', 'romper', 'buscar'],
            ['ja-nakushimasu'],
            { id: 'ja.ex.ex1vsk4mobxan9' },
          ),
          ex.translationChoice(
            'こわします',
            'romper',
            ['pisar', 'perder (algo)', 'arreglar'],
            ['ja-kowashimasu'],
            { id: 'ja.ex.o0h0124getpeop' },
          ),
          ex.matchPairs(
            [
              ['ふみます', 'pisar'],
              ['こわします', 'romper'],
              ['なくします', 'perder (algo)'],
              ['じけん', 'incidente'],
            ],
            ['ja-fumimasu', 'ja-kowashimasu', 'ja-nakushimasu', 'ja-jiken'],
            { id: 'ja.ex.4iv14y3prf1ehv' },
          ),
          ex.fillBlank(
            'でんしゃ の なか で あし を ___。',
            'En el tren me pisaron el pie.',
            'ふまれました',
            ['ふみました', 'ふんで', 'ふまない'],
            ['ja-fumimasu'],
            {
              id: 'ja.ex.f2qzpxp04b8aev',
              explanation: 'Me lo hicieron a mí: pasiva. ふむ → ふまない → ふまれる → ふまれました.',
            },
          ),
          ex.listenChoice(
            'おとうと に とけい を こわされました。',
            [
              'いもうと に とけい を こわされました。',
              'おとうと が とけい を なくしました。',
              'おとうと に ゲーム を こわされました。',
            ],
            ['ja-kowashimasu', 'ja-nakushimasu'],
            { id: 'ja.ex.skfa8n1c8mnypx' },
          ),
          ex.fillBlank(
            'さいふ を ___。 どこ に も ありません。',
            'Perdí la billetera. No está en ningún lado.',
            'なくしました',
            ['ふまれました', 'こわしました', 'ほめました'],
            ['ja-nakushimasu', 'ja-saifu'],
            { id: 'ja.ex.1vs31v1yfx3mrf', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'きのう えき の ちかく で ___ が ありました。 けいさつ が たくさん 来ました。',
            'Ayer hubo un incidente cerca de la estación. Vino mucha policía.',
            'じけん',
            ['さいふ', 'どろぼう', 'にもつ'],
            ['ja-jiken', 'ja-keisatsu'],
            { id: 'ja.ex.bjnksvbwjpri5t', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.ffadpg4odo5nzd',
            SAIFU,
            '¿Qué le pide el agente Yamada a María?',
            'Que llame enseguida a la compañía de la tarjeta.',
            ['Que vuelva a la tienda.', 'Que busque el pasaporte en el hotel.', 'Que llame a un amigo.'],
            ['ja-keisatsu'],
            'Yamada dice «カード の かいしゃ に も すぐ でんわ して ください».',
          ),
          ex.translateWrite(
            'En el tren me pisaron el pie.',
            'でんしゃ で あし を ふまれました。',
            ['ja-fumimasu'],
            { id: 'ja.ex.apgedf29i5t4bo', acceptedAnswers: ['でんしゃ の なか で あし を ふまれました。'] },
          ),
          ex.shortAnswer(
            'とけい は どう しました か？',
            '¿Qué le pasó a tu reloj? (Responde: mi hermano menor me lo rompió.)',
            'おとうと に こわされました。',
            ['おとうと に とけい を こわされました。', 'おとうと が こわしました。'],
            ['ja-kowashimasu'],
            { id: 'ja.ex.qo6qft7zyh7v2z' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あめ に ふられました',
        objective: 'Contar algo que te molestó con la pasiva de molestia y quejarte con ひどい y こまります.',
        intro: {
          explanation:
            'En japonés también se usa la pasiva con verbos sin objeto para decir que algo te afectó y te molestó: あめ に ふられました (me agarró la lluvia), いぬ に なかれて、 ねられませんでした (el perro lloró y no pude dormir). El español no tiene esta forma. Para quejarte: ひどい です (es terrible), こまりました (estaba en apuros, no sabía qué hacer) y めいわく です (es una molestia).',
          examples: [
            { target: 'かえる とき、 あめ に ふられました。', base: 'Al volver, me agarró la lluvia.' },
            { target: 'かさ が なくて、 こまりました。', base: 'No tenía paraguas y no sabía qué hacer.' },
          ],
        },
        takeaways: [
          'Puedes contar que algo te molestó con la pasiva de molestia.',
          'Puedes quejarte con ひどい, こまります y めいわく.',
        ],
        exercises: [
          ex.translationChoice(
            'ひどい',
            'terrible, cruel',
            ['amable', 'divertido', 'tranquilo'],
            ['ja-hidoi'],
            { id: 'ja.ex.q7610qfgja1y53' },
          ),
          ex.translationChoice(
            'めいわく',
            'molestia',
            ['ayuda', 'peligro', 'regalo'],
            ['ja-meiwaku'],
            { id: 'ja.ex.nwyi1s6s36tjzn' },
          ),
          ex.matchPairs(
            [
              ['こまります', 'estar en apuros'],
              ['ひどい', 'terrible, cruel'],
              ['めいわく', 'molestia'],
              ['ふみます', 'pisar'],
            ],
            ['ja-komarimasu', 'ja-hidoi', 'ja-meiwaku', 'ja-fumimasu'],
            { id: 'ja.ex.lvzmmaeaxwdj1h' },
          ),
          ex.fillBlank(
            'かえる とき、 あめ ___ ふられました。',
            'Al volver, me agarró la lluvia.',
            'に',
            ['を', 'で', 'へ'],
            ['ja-komarimasu'],
            {
              id: 'ja.ex.hwzs5mji1wkpcs',
              explanation:
                'Pasiva de molestia: lo que te afectó lleva に. あめ に ふられました (la lluvia «me cayó encima»).',
            },
          ),
          ex.listenChoice(
            'よる、 となり の いぬ に なかれて、 ねられませんでした。',
            [
              'よる、 となり の ねこ に なかれて、 ねられませんでした。',
              'よる、 となり の いぬ が ないて、 ねました。',
              'あさ、 となり の いぬ に なかれて、 おきました。',
            ],
            ['ja-meiwaku'],
            { id: 'ja.ex.3hyeubmn8s34kk' },
          ),
          ex.fillBlank(
            'かさ が なくて、 ___。',
            'No tenía paraguas y estaba en apuros.',
            'こまりました',
            ['ほめました', 'おこりました', 'こわしました'],
            ['ja-komarimasu'],
            { id: 'ja.ex.k77z09pmv15yqc', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.sa229k3t88cfp1',
            GEEMU,
            '¿Qué le pasó a Daisuke?',
            'Su hermano menor le rompió el videojuego.',
            [
              'Perdió el videojuego.',
              'Le robaron el videojuego.',
              'Su madre lo regañó.',
            ],
            ['ja-kowashimasu'],
            'Daisuke dice «おとうと に ゲーム を こわされた»: pasiva, el hermano se lo rompió. La madre regañó al hermano, no a él.',
          ),
          question(
            'ja.ex.d443cvbb8yr4a5',
            GEEMU,
            '¿Qué le propone Yui?',
            'Pedir uno nuevo de regalo de cumpleaños.',
            ['Comprar uno nuevo mañana.', 'Llamar a la policía.', 'Arreglarlo juntos.'],
            ['ja-komarimasu'],
            'Daisuke no tiene dinero (おかね が ない) y Yui propone «たんじょうび に もらえば？».',
          ),
          ex.translateWrite(
            'Me agarró la lluvia.',
            'あめ に ふられました。',
            ['ja-komarimasu'],
            { id: 'ja.ex.54pes8ve361qk1', acceptedAnswers: ['あめ に ふられました よ。'] },
          ),
          ex.shortAnswer(
            'きのう は どう でした か？',
            '¿Qué tal ayer? (Responde: fue terrible, me agarró la lluvia.)',
            'ひどかった です。 あめ に ふられました。',
            ['あめ に ふられました。 ひどかった です。', 'ひどかった です。 あめ に ふられて、 こまりました。'],
            ['ja-hidoi'],
            { id: 'ja.ex.7rl650fox7u2jr' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'ちゅうい して ください',
        objective: 'Entender un relato y un aviso sobre incidentes, y advertir a alguien con ちゅうい.',
        intro: {
          explanation:
            'ちゅうい es «cuidado, advertencia». X に ちゅうい して ください es «ten cuidado con X»: くるま に ちゅうい して ください. Se ve en carteles: どろぼう に ちゅうい！ En un relato de lo que te pasó se mezclan las tres pasivas: lo que te hicieron (しかられました), lo que te quitaron (さいふ を ぬすまれました) y lo que te molestó (あめ に ふられました).',
          examples: [
            { target: 'どろぼう に ちゅうい して ください。', base: 'Ten cuidado con los ladrones.' },
            {
              target: 'きのう は ひどい いちにち でした。',
              base: 'Ayer fue un día terrible.',
            },
          ],
        },
        takeaways: [
          'Puedes advertir a alguien con 〜に ちゅうい して ください.',
          'Puedes entender un relato de cosas que le pasaron a alguien.',
        ],
        exercises: [
          ex.translationChoice(
            'ちゅうい',
            'cuidado, advertencia',
            ['molestia', 'incidente', 'policía'],
            ['ja-chuui'],
            { id: 'ja.ex.xvtl6rih6n98m5' },
          ),
          question(
            'ja.ex.m7xirabyflimmg',
            AME,
            '¿Qué le pasó a Kenta en el tren?',
            'Le pisaron el pie.',
            ['Le robaron la billetera.', 'Se quedó dormido.', 'Perdió el paraguas.'],
            ['ja-fumimasu'],
            'Kenta escribe «でんしゃ の なか で あし を ふまれました».',
          ),
          question(
            'ja.ex.oa8yyn6ymik1ot',
            AME,
            '¿Por qué no pudo dormir Kenta?',
            'Porque el perro del vecino lloró toda la noche.',
            ['Porque tenía que trabajar.', 'Porque llovía mucho.', 'Porque su jefe lo llamó.'],
            ['ja-hidoi'],
            'Kenta escribe «となり の いぬ に ずっと なかれて、 ねられませんでした» (pasiva de molestia).',
          ),
          question(
            'ja.ex.ohneis21tmi29m',
            AME,
            '¿Qué cosa buena le pasó hoy?',
            'Su jefe le elogió los documentos de la reunión.',
            ['Su jefe no lo regañó.', 'Encontró su paraguas.', 'No llovió.'],
            ['ja-homemasu'],
            'La penúltima línea dice «きょう は 会議 の しりょう を じょうし に ほめられました».',
          ),
          ex.listenChoice(
            'どろぼう に ちゅうい して ください。',
            [
              'くるま に ちゅうい して ください。',
              'どろぼう に ちゅうい しました。',
              'どろぼう を よんで ください。',
            ],
            ['ja-chuui', 'ja-dorobou'],
            { id: 'ja.ex.lxajc2ej07w39b' },
          ),
          question(
            'ja.ex.3uwili0920m5s6',
            CHUUI,
            '¿De qué advierte el aviso?',
            'De robos de billeteras cerca de la estación.',
            ['De accidentes de tránsito.', 'De que el tren llega tarde.', 'De un perro peligroso.'],
            ['ja-chuui', 'ja-jiken'],
            'El aviso dice «さいふ を ぬすまれる じけん が ありました» y el título es «どろぼう に ちゅうい！».',
          ),
          question(
            'ja.ex.9vmxe7dggfw3hn',
            CHUUI,
            '¿Qué hay que hacer si pierdes la billetera?',
            'Avisarle al personal de la estación.',
            ['Llamar a la policía.', 'Dormir en el tren.', 'Volver a casa.'],
            ['ja-nakushimasu'],
            '«さいふ を なくした とき は、 えき の ひと に れんらく して ください». A la policía se la llama si ves a un ladrón.',
          ),
          ex.fillBlank(
            'よる、 大きい こえ で うたわないで ください。 となり の ひと に ___ です。',
            'No cantes fuerte de noche. Es una molestia para los vecinos.',
            'めいわく',
            ['ちゅうい', 'じけん', 'けいさつ'],
            ['ja-meiwaku'],
            { id: 'ja.ex.7ss22zt0udmnol', skill: 'vocabulary' },
          ),
          ex.translateWrite(
            'Ten cuidado con los autos.',
            'くるま に ちゅうい して ください。',
            ['ja-chuui'],
            { id: 'ja.ex.24ot65q0cykpdy', acceptedAnswers: ['くるま に ちゅうい して ね。'] },
          ),
          ex.shortAnswer(
            'どうして おこられました か？',
            '¿Por qué se enojaron contigo? (Responde: porque rompí la ventana.)',
            'まど を こわした から です。',
            ['まど を こわしました から。', 'まど を こわした ので。'],
            ['ja-kowashimasu', 'ja-okorimasu'],
            { id: 'ja.ex.u41ekvnvdjx2i9' },
          ),
        ],
      },
    ],
  },
};
