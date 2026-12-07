import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U12 «Si y cuando» (docs/JA_A1_A2.md): condiciones y momentos con たら (pasado plano + ら:
 * «si…» y «cuando…, después…»), もし para la hipótesis, とき («cuando», el momento: こども の とき,
 * ひまな とき), antes y después con forma de diccionario + まえ に y forma た + あと で, y すぐ. Verbos de
 * horarios: つきます, でます, はじまります, おわります, まにあいます, ちこく します.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CHIKOKU = dialogue(
  'ja.stim.a2-u12-chikoku',
  'Kenta llama a Sakura: van a ir al cine.',
  [
    ['けんた', 'さくら さん、 すみません。 ちょっと ちこく します。'],
    ['さくら', 'だいじょうぶ です よ。 えいが は 7時 に はじまります。'],
    ['けんた', 'いま 6時 はん です ね。 6時 45分 に つく と おもいます。'],
    ['さくら', 'じゃあ、 まにあいます ね。 えき に ついたら、 れんらく して ください。'],
    ['けんた', 'はい、 ついたら すぐ れんらく します。'],
  ],
);

const SHIKEN = reading(
  'ja.stim.a2-u12-shiken',
  'notice',
  'Un aviso de la escuela para el día del examen.',
  [
    'しけん は 9時 に はじまります。',
    '8時 50分 まで に がっこう に 来て ください。',
    'ちこく したら、 しけん を うける こと が できません。',
    'けいたい は はいる まえ に けして ください。',
    'ペン を わすれないで ください。',
    'しけん が おわったら、 すぐ かえって も いい です。',
  ],
  { title: 'しけん の まえ に' },
);

const RYOKOU = dialogue(
  'ja.stim.a2-u12-ryokou',
  'María y Tanaka hacen planes para mañana.',
  [
    ['マリア', 'あした、 もし あめ が ふったら、 どう します か？'],
    ['田中', 'あめ が ふったら、 びじゅつかん に 行きましょう。'],
    ['マリア', 'いい です ね。 はれ の とき は？'],
    ['田中', 'てんき が いい とき は、 うみ に 行きましょう。 あさ 8時 に いえ を でます。'],
    ['マリア', 'はやい です ね！ でる まえ に、 れんらく します。'],
    ['田中', 'はい。 水 と ぼうし を わすれないで ください ね。'],
  ],
);

export const JA_A2_U12: JaUnitDef = {
  names: ['さくら', 'けんた', 'マリア', '田中'],
  support: [],
  readings: {
    田中: 'Tanaka',
    '6時': 'rokuji',
    '7時': 'shichiji',
    '8時': 'hachiji',
    '9時': 'kuji',
    '45分': 'yonjūgofun',
    '50分': 'gojuppun',
  },
  unit: {
    position: 12,
    title: 'Si y cuando',
    titleEn: 'あめが ふったら',
    description:
      'Decir qué pasa si… o cuando… con たら y とき, ordenar acciones con まえ に y あと で, y hablar de horarios: llegar, salir, empezar, terminar y llegar a tiempo.',
    emoji: '☔',
    objective:
      'Puedes decir qué harás si pasa algo, contar qué haces antes y después de otra cosa y avisar si llegas tarde o a tiempo.',
    grammar: {
      title: 'たら · とき · まえ に / あと で',
      explanation:
        'たら se forma con el pasado plano + ら (ふった → ふったら, 行った → 行ったら, あった → あったら) y significa «si…» o «cuando…, después…»: la segunda parte pasa después de la primera. もし al principio subraya que es una suposición: もし あめ が ふったら. とき es «cuando» en el sentido de «el momento en que»: va después de la forma plana, de un adjetivo -i, de un adjetivo -na con な o de un sustantivo con の (こども の とき, ひまな とき). Para «antes de…»: forma de diccionario + まえ に (でる まえ に); para «después de…»: forma た + あと で (食べた あと で). Con sustantivos: しごと の まえ に, しごと の あと で.',
      examples: [
        { target: 'あめ が ふったら、 いえ に います。', base: 'Si llueve, me quedo en casa.' },
        { target: 'ひまな とき、 えいが を 見ます。', base: 'Cuando tengo tiempo libre, veo películas.' },
        { target: 'ねる まえ に、 本 を よみます。', base: 'Antes de dormir, leo un libro.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U12). Sin revisión nativa: revisar la explicación de たら frente a とき, «まえ に» y «あと で» escritos separados (わかちがき), «しんぱい しないで ください» con しんぱい marcado como adjetivo -na, «ちこく します» / «ちこく したら», «8時 50分 まで に» en el aviso del examen y «はれ の とき は？» / «てんき が いい とき は» en el diálogo de planes.',
    },
    words: [
      w(
        'ja-toki',
        'とき',
        'toki',
        'cuando, momento',
        'ひまな とき、 まんが を よみます。',
        'Cuando tengo tiempo libre, leo manga.',
        [],
        { acceptedTranslations: ['cuando'] },
      ),
      w(
        'ja-ato',
        'あと',
        'ato',
        'después',
        'しごと の あと で、 ともだち に あいます。',
        'Después del trabajo me encuentro con un amigo.',
        [],
        { acceptedTranslations: ['luego'] },
      ),
      w(
        'ja-moshi',
        'もし',
        'moshi',
        'si (hipótesis)',
        'もし あめ が ふったら、 いえ に います。',
        'Si llueve, me quedo en casa.',
        [],
        { acceptedTranslations: ['si'] },
      ),
      w(
        'ja-jikan',
        'じかん',
        'jikan',
        'tiempo (horas)',
        'きょう は じかん が ありません。',
        'Hoy no tengo tiempo.',
        [],
        { emoji: '⏳', acceptedTranslations: ['tiempo'] },
      ),
      w(
        'ja-tsukimasu',
        'つきます',
        'tsukimasu',
        'llegar',
        'えき に ついたら、 れんらく します。',
        'Cuando llegue a la estación, te aviso.',
        ['verb-godan'],
      ),
      w(
        'ja-demasu',
        'でます',
        'demasu',
        'salir',
        '8時 に いえ を でます。',
        'Salgo de casa a las 8.',
        ['verb-ichidan'],
        { emoji: '🚪' },
      ),
      w(
        'ja-owarimasu',
        'おわります',
        'owarimasu',
        'terminar',
        'しごと は 6時 に おわります。',
        'El trabajo termina a las 6.',
        ['verb-godan'],
        { acceptedTranslations: ['acabar'] },
      ),
      w(
        'ja-hajimarimasu',
        'はじまります',
        'hajimarimasu',
        'empezar (algo empieza)',
        'えいが は 7時 に はじまります。',
        'La película empieza a las 7.',
        ['verb-godan'],
        { acceptedTranslations: ['comenzar'] },
      ),
      w(
        'ja-wasuremasu',
        'わすれます',
        'wasuremasu',
        'olvidar',
        'かさ を わすれないで ください。',
        'No te olvides del paraguas, por favor.',
        ['verb-ichidan'],
        { acceptedTranslations: ['olvidarse'] },
      ),
      w(
        'ja-oboemasu',
        'おぼえます',
        'oboemasu',
        'recordar, memorizar',
        '先生 の なまえ を おぼえました。',
        'Me aprendí el nombre del profesor.',
        ['verb-ichidan'],
        { acceptedTranslations: ['memorizar', 'aprenderse'] },
      ),
      w(
        'ja-shinpai',
        'しんぱい',
        'shinpai',
        'preocupación',
        'しんぱい しないで ください。',
        'No te preocupes.',
        ['na-adjective'],
        { acceptedTranslations: ['preocupado'] },
      ),
      w(
        'ja-chikoku',
        'ちこく',
        'chikoku',
        'llegada tarde',
        'あした は ちこく しないで ください。',
        'Mañana no llegues tarde, por favor.',
        [],
        { acceptedTranslations: ['retraso', 'tardanza'] },
      ),
      w(
        'ja-maniaimasu',
        'まにあいます',
        'maniaimasu',
        'llegar a tiempo',
        'はしって、 でんしゃ に まにあいました。',
        'Corrí y llegué a tiempo al tren.',
        ['verb-godan'],
        { acceptedTranslations: ['alcanzar'] },
      ),
      w('ja-sugu', 'すぐ', 'sugu', 'enseguida', 'すぐ 行きます！', '¡Voy enseguida!', [], {
        acceptedTranslations: ['en seguida', 'pronto', 'inmediatamente'],
      }),
      w(
        'ja-youi',
        'ようい',
        'yōi',
        'preparación',
        'りょこう の ようい を します。',
        'Preparo las cosas del viaje.',
        [],
        { acceptedTranslations: ['preparativos'] },
      ),
      w(
        'ja-renraku',
        'れんらく',
        'renraku',
        'contacto, aviso',
        'あと で れんらく します。',
        'Te aviso después.',
        [],
        { emoji: '📱', acceptedTranslations: ['aviso', 'contacto'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'もし あめ が ふったら',
        objective: 'Decir qué haces si pasa algo, con たら y もし.',
        intro: {
          explanation:
            'たら se forma con el pasado plano + ら: ふった → ふったら, あった → あったら, 行った → 行ったら. Significa «si…»: primero va la condición y después lo que pasa. もし al principio de la frase subraya que es una suposición (como «si por casualidad…»), pero la que hace la condición es たら. すぐ es «enseguida».',
          examples: [
            { target: 'もし あめ が ふったら、 いえ に います。', base: 'Si llueve, me quedo en casa.' },
            {
              target: 'じかん が あったら、 いっしょに 行きましょう。',
              base: 'Si tenemos tiempo, vamos juntos.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué haces si pasa algo con たら.',
          'Puedes marcar una suposición con もし.',
        ],
        exercises: [
          ex.translationChoice(
            'もし',
            'si (hipótesis)',
            ['cuando, momento', 'después', 'enseguida'],
            ['ja-moshi'],
            { id: 'ja.ex.j9v8uftzro4pif' },
          ),
          ex.translationChoice(
            'じかん',
            'tiempo (horas)',
            ['clima', 'día de la semana', 'preparación'],
            ['ja-jikan'],
            { id: 'ja.ex.i76m1h8nnzsame' },
          ),
          ex.listenChoice(
            'もし じかん が あったら、 れんらく して ください。',
            [
              'もし じかん が あったら、 でんわ して ください。',
              'もし じかん が あったら、 すぐ 来て ください。',
              'あした じかん が あったら、 れんらく します。',
            ],
            ['ja-moshi', 'ja-jikan', 'ja-renraku'],
            { id: 'ja.ex.amxbj1pylcjflv' },
          ),
          ex.fillBlank(
            'あめ が ___、 いえ で えいが を 見ます。',
            'Si llueve, veo una película en casa.',
            'ふったら',
            ['ふります', 'ふって', 'ふる'],
            ['ja-moshi'],
            {
              id: 'ja.ex.l4ll6gna6x13j9',
              explanation: 'たら = pasado plano (ふった) + ら: «si llueve».',
            },
          ),
          ex.fillBlank(
            'じかん が ___、 いっしょに 行きましょう。',
            'Si tenemos tiempo, vamos juntos.',
            'あったら',
            ['あります', 'あって', 'ある'],
            ['ja-jikan'],
            {
              id: 'ja.ex.bg6d459aok453h',
              explanation: 'あります → pasado plano あった → あったら (si hay, si tenemos).',
            },
          ),
          ex.matchPairs(
            [
              ['もし', 'si (hipótesis)'],
              ['じかん', 'tiempo (horas)'],
              ['すぐ', 'enseguida'],
              ['れんらく', 'contacto, aviso'],
            ],
            ['ja-moshi', 'ja-jikan', 'ja-sugu', 'ja-renraku'],
            { id: 'ja.ex.242zku629hfmtg' },
          ),
          ex.fillBlank(
            'はい、 わかりました。 ___ 行きます！',
            'Sí, entendido. ¡Voy enseguida!',
            'すぐ',
            ['もし', 'まだ', 'ゆっくり'],
            ['ja-sugu'],
            { id: 'ja.ex.fwtxt3glbfahzd', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'もし あめ が ふったら いえ に います',
            'Si llueve, me quedo en casa.',
            ['ja-moshi'],
            { id: 'ja.ex.wpxkqtfy8s547d' },
          ),
          ex.translateWrite(
            'Si tienes tiempo, avísame, por favor.',
            'じかん が あったら、 れんらく して ください。',
            ['ja-jikan', 'ja-renraku'],
            {
              id: 'ja.ex.dye2ho2mu6rucs',
              acceptedAnswers: ['もし じかん が あったら、 れんらく して ください。'],
            },
          ),
          ex.shortAnswer(
            'あした あめ が ふったら、 どう します か？',
            'Si mañana llueve, ¿qué haces? (Responde: si llueve, me quedo en casa.)',
            'あめ が ふったら、 いえ に います。',
            ['いえ に います。', 'もし あめ が ふったら、 いえ に います。'],
            ['ja-moshi'],
            { id: 'ja.ex.s5ylhppffqg69v' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ついたら、 れんらく します',
        objective: 'Decir qué haces cuando termina o llega algo.',
        intro: {
          explanation:
            'たら también sirve para algo que seguro va a pasar: «cuando…, (después)…». えき に ついたら、 れんらく します (cuando llegue a la estación, te aviso). La segunda parte pasa siempre después de la primera. はじまります es «empezar» cuando algo empieza solo (えいが が はじまります); はじめます es empezar algo uno mismo (べんきょう を はじめます).',
          examples: [
            { target: 'えき に ついたら、 れんらく します。', base: 'Cuando llegue a la estación, te aviso.' },
            {
              target: 'しごと が おわったら、 すぐ かえります。',
              base: 'Cuando termino el trabajo, vuelvo enseguida.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué haces cuando algo termina o llega, con たら.',
          'Puedes decir a qué hora empieza y termina algo.',
        ],
        exercises: [
          ex.translationChoice(
            'つきます',
            'llegar',
            ['salir', 'terminar', 'volver'],
            ['ja-tsukimasu'],
            { id: 'ja.ex.zae9t1j2f1qrl4' },
          ),
          ex.translationChoice(
            'おわります',
            'terminar',
            ['empezar (algo empieza)', 'llegar', 'olvidar'],
            ['ja-owarimasu'],
            { id: 'ja.ex.5pjg1ik8lomdg7' },
          ),
          ex.listenChoice(
            'えいが は 7時 に はじまります。',
            ['えいが は 7時 に おわります。', 'えいが は 9時 に はじまります。', 'しごと は 7時 に はじまります。'],
            ['ja-hajimarimasu', 'ja-owarimasu'],
            { id: 'ja.ex.gwfd6gcjbtphho' },
          ),
          ex.fillBlank(
            'えき に ___、 れんらく します。',
            'Cuando llegue a la estación, te aviso.',
            'ついたら',
            ['つきます', 'ついて', 'つく'],
            ['ja-tsukimasu', 'ja-renraku'],
            {
              id: 'ja.ex.yfwyqhxt70xuzn',
              explanation: 'つきます → pasado plano ついた → ついたら: «cuando llegue».',
            },
          ),
          ex.fillBlank(
            'しけん は 9時 に ___。',
            'El examen empieza a las 9.',
            'はじまります',
            ['はじめます', 'つきます', 'おわりました'],
            ['ja-hajimarimasu'],
            {
              id: 'ja.ex.00pmxgj9wduql7',
              explanation:
                'El examen empieza solo: はじまります (しけん が はじまります). はじめます es cuando alguien empieza algo (べんきょう を はじめます).',
            },
          ),
          ex.matchPairs(
            [
              ['つきます', 'llegar'],
              ['おわります', 'terminar'],
              ['はじまります', 'empezar (algo empieza)'],
              ['れんらく', 'contacto, aviso'],
            ],
            ['ja-tsukimasu', 'ja-owarimasu', 'ja-hajimarimasu', 'ja-renraku'],
            { id: 'ja.ex.jiwgi55smolqcx' },
          ),
          ex.orderWords(
            'しごと が おわったら すぐ かえります',
            'Cuando termino el trabajo, vuelvo enseguida.',
            ['ja-owarimasu', 'ja-sugu'],
            { id: 'ja.ex.wkmrdkcrypfs93' },
          ),
          ex.translateWrite(
            'Cuando llegue a casa, te aviso.',
            'いえ に ついたら、 れんらく します。',
            ['ja-tsukimasu', 'ja-renraku'],
            { id: 'ja.ex.x3njnzdjaetjyw' },
          ),
          ex.shortAnswer(
            'しごと は なんじ に おわります か？',
            '¿A qué hora termina tu trabajo? (Responde: termina a las 6.)',
            '6時 に おわります。',
            ['しごと は 6時 に おわります。', '6時 です。'],
            ['ja-owarimasu'],
            { id: 'ja.ex.ws3swm9u2i3fpj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'こども の とき',
        objective: 'Decir cuándo pasa algo con とき.',
        intro: {
          explanation:
            'とき es «cuando» en el sentido de «el momento en que»: va después de la forma plana (ひま が ある とき), de un adjetivo -i (いそがしい とき), de un adjetivo -na con な (ひまな とき) o de un sustantivo con の (こども の とき). Diferencia con たら: たら dice «si… / después de que…»; とき sólo marca el momento. «Cuando era niño» es siempre こども の とき, nunca con たら.',
          examples: [
            {
              target: 'こども の とき、 よく うみ で およぎました。',
              base: 'Cuando era niño, nadaba mucho en el mar.',
            },
            { target: 'ひまな とき、 まんが を よみます。', base: 'Cuando tengo tiempo libre, leo manga.' },
          ],
        },
        takeaways: [
          'Puedes decir cuándo haces algo con とき.',
          'Puedes pedir que no se olviden de algo y decir que no se preocupen.',
        ],
        exercises: [
          ex.translationChoice(
            'とき',
            'cuando, momento',
            ['después', 'si (hipótesis)', 'tiempo (horas)'],
            ['ja-toki'],
            { id: 'ja.ex.21brfg2dn9q2ci' },
          ),
          ex.translationChoice(
            'わすれます',
            'olvidar',
            ['recordar, memorizar', 'terminar', 'devolver'],
            ['ja-wasuremasu'],
            { id: 'ja.ex.xppdrj4d93h7mu' },
          ),
          ex.listenChoice(
            'こども の とき、 よく うみ で およぎました。',
            [
              'こども の とき、 よく やま に のぼりました。',
              'いま も よく うみ で およぎます。',
              'こども と よく うみ で およぎました。',
            ],
            ['ja-toki'],
            { id: 'ja.ex.axp260xb2zl8nu' },
          ),
          ex.fillBlank(
            'こども ___ とき、 日本 に いました。',
            'Cuando era niño, estaba en Japón.',
            'の',
            ['が', 'に', 'で'],
            ['ja-toki'],
            {
              id: 'ja.ex.1sk57zxn4dfctp',
              explanation: 'Sustantivo + の + とき: こども の とき. Con adjetivos -na se usa な: ひまな とき.',
            },
          ),
          ex.fillBlank(
            'かさ を ___ ください。',
            'No te olvides del paraguas, por favor.',
            'わすれないで',
            ['わすれて', 'おぼえないで', 'わすれます'],
            ['ja-wasuremasu'],
            {
              id: 'ja.ex.23pwqv34v74emx',
              explanation: 'Forma ない + で ください: «no…, por favor». わすれないで ください = no te olvides.',
            },
          ),
          ex.fillBlank(
            'しんぱい ___ ください。 だいじょうぶ です よ。',
            'No te preocupes. Todo está bien.',
            'しないで',
            ['して', 'します', 'しない'],
            ['ja-shinpai'],
            {
              id: 'ja.ex.oi4k0kgylmkvko',
              explanation: 'しんぱい します es «preocuparse»; しんぱい しないで ください, «no te preocupes».',
            },
          ),
          ex.matchPairs(
            [
              ['とき', 'cuando, momento'],
              ['しんぱい', 'preocupación'],
              ['わすれます', 'olvidar'],
              ['おぼえます', 'recordar, memorizar'],
            ],
            ['ja-toki', 'ja-shinpai', 'ja-wasuremasu', 'ja-oboemasu'],
            { id: 'ja.ex.16cpxq9e7osjn0' },
          ),
          ex.orderWords(
            'ひまな とき まんが を よみます',
            'Cuando tengo tiempo libre, leo manga.',
            ['ja-toki'],
            { id: 'ja.ex.q2f54wsykw53wx' },
          ),
          ex.translateWrite(
            'Me aprendí el nombre del profesor.',
            '先生 の なまえ を おぼえました。',
            ['ja-oboemasu'],
            { id: 'ja.ex.rxasnxyagrys2q' },
          ),
          ex.shortAnswer(
            'こども の とき、 よく サッカー を しました か？',
            'Cuando eras niño, ¿jugabas mucho al fútbol? (Responde que sí, que jugabas mucho.)',
            'はい、 よく しました。',
            ['はい、 よく サッカー を しました。', 'はい、 しました。'],
            ['ja-toki'],
            { id: 'ja.ex.4wfrmc0wqiylkz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'でる まえ に',
        objective: 'Ordenar acciones con まえ に y あと で.',
        intro: {
          explanation:
            '«Antes de…»: forma de diccionario + まえ に (でる まえ に, ねる まえ に), aunque la frase esté en pasado. «Después de…»: forma た + あと で (食べた あと で). Con sustantivos se usa の: しごと の まえ に, しごと の あと で. ようい es «preparación» (ようい を します: prepararse) y ちこく, «llegada tarde» (ちこく します: llegar tarde).',
          examples: [
            {
              target: 'いえ を でる まえ に、 でんき を けします。',
              base: 'Antes de salir de casa, apago la luz.',
            },
            {
              target: 'しごと の あと で、 ともだち に あいます。',
              base: 'Después del trabajo me encuentro con un amigo.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué haces antes de algo con まえ に.',
          'Puedes decir qué haces después de algo con あと で.',
        ],
        exercises: [
          ex.translationChoice(
            'あと',
            'después',
            ['antes', 'cuando, momento', 'enseguida'],
            ['ja-ato'],
            { id: 'ja.ex.l0srt6dhwgcjzm' },
          ),
          ex.listenChoice(
            'ねる まえ に、 本 を よみます。',
            [
              'ねた あと で、 本 を よみます。',
              'ねる まえ に、 でんわ を します。',
              'おきる まえ に、 本 を よみます。',
            ],
            ['ja-mae', 'ja-ato'],
            { id: 'ja.ex.nctgomp5x33qhe' },
          ),
          ex.fillBlank(
            'いえ を ___ まえ に、 でんき を けします。',
            'Antes de salir de casa, apago la luz.',
            'でる',
            ['でた', 'でて', 'でたら'],
            ['ja-demasu'],
            {
              id: 'ja.ex.0cqrvb3cnu3dyr',
              explanation: 'Antes de: forma de diccionario + まえ に (でる まえ に).',
            },
          ),
          ex.fillBlank(
            'ごはん を ___ あと で、 くすり を 飲みます。',
            'Después de comer, tomo el remedio.',
            '食べた',
            ['食べる', '食べて', '食べたら'],
            ['ja-ato'],
            {
              id: 'ja.ex.ahmlg5efvuo0y3',
              explanation: 'Después de: forma た + あと で (食べた あと で).',
            },
          ),
          ex.fillBlank(
            'りょこう の ___ を します。',
            'Preparo las cosas del viaje.',
            'ようい',
            ['ちこく', 'じかん', 'しんぱい'],
            ['ja-youi'],
            { id: 'ja.ex.uv0kfcp0d8bqhe', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['あと', 'después'],
              ['でます', 'salir'],
              ['ようい', 'preparación'],
              ['ちこく', 'llegada tarde'],
            ],
            ['ja-ato', 'ja-demasu', 'ja-youi', 'ja-chikoku'],
            { id: 'ja.ex.6zymwsq80uwkmd' },
          ),
          question(
            'ja.ex.a7rab0dj5qyke2',
            SHIKEN,
            'Según el aviso, ¿qué pasa si llegas tarde?',
            'No puedes rendir el examen.',
            [
              'Puedes entrar a las 9.',
              'Tienes que llamar a la escuela.',
              'Rindes el examen otro día.',
            ],
            ['ja-chikoku'],
            'El aviso dice «ちこく したら、 しけん を うける こと が できません».',
          ),
          question(
            'ja.ex.7z748mdxjx7kwm',
            SHIKEN,
            '¿Cuándo hay que apagar el celular?',
            'Antes de entrar.',
            ['Después del examen.', 'Cuando empieza el examen.', 'A las 8:50.'],
            ['ja-mae'],
            'El aviso dice «けいたい は はいる まえ に けして ください» (forma de diccionario + まえ に).',
          ),
          ex.translateWrite(
            'Antes de salir, me preparo.',
            'でる まえ に、 ようい を します。',
            ['ja-demasu', 'ja-youi'],
            {
              id: 'ja.ex.tevtg6hvo1o238',
              acceptedAnswers: ['いえ を でる まえ に、 ようい を します。'],
            },
          ),
          ex.shortAnswer(
            'しごと の あと で、 ともだち に あいます か？',
            '¿Te encuentras con amigos después del trabajo? (Responde que sí, que después del trabajo te encuentras con un amigo.)',
            'はい、 しごと の あと で ともだち に あいます。',
            ['はい、 あいます。', 'はい、 しごと の あと で、 ともだち に あいます。'],
            ['ja-ato'],
            { id: 'ja.ex.6rb1neqjy30qmh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'まにあいます！',
        objective: 'Avisar si llegas tarde o a tiempo y entender planes con たら y とき.',
        intro: {
          explanation:
            'まにあいます es «llegar a tiempo»: lo que no quieres perder lleva に (でんしゃ に まにあいました). ちこく します es «llegar tarde». En Japón la puntualidad es muy importante: si vas a llegar tarde, lo normal es avisar antes con れんらく します.',
          examples: [
            { target: 'いま でたら、 まにあいます。', base: 'Si sales ahora, llegas a tiempo.' },
            { target: 'すみません、 ちょっと ちこく します。', base: 'Disculpa, voy a llegar un poco tarde.' },
          ],
        },
        takeaways: [
          'Puedes avisar si llegas tarde o a tiempo.',
          'Puedes entender planes con たら, とき y まえ に.',
        ],
        exercises: [
          ex.translationChoice(
            'まにあいます',
            'llegar a tiempo',
            ['llegar tarde', 'llegar', 'salir'],
            ['ja-maniaimasu'],
            { id: 'ja.ex.owdcm1p3xyqjqt' },
          ),
          question(
            'ja.ex.6y8szi31mf173x',
            CHIKOKU,
            '¿A qué hora empieza la película?',
            'A las 7.',
            ['A las 6 y media.', 'A las 6:45.', 'A las 8.'],
            ['ja-hajimarimasu'],
            'Sakura dice «えいが は 7時 に はじまります»; Kenta cree que llega a las 6:45, así que llega a tiempo (まにあいます).',
          ),
          question(
            'ja.ex.n6h8nnm5r9g341',
            CHIKOKU,
            '¿Qué le pide Sakura a Kenta?',
            'Que le avise cuando llegue a la estación.',
            ['Que no llegue tarde.', 'Que compre las entradas.', 'Que la espere en el cine.'],
            ['ja-renraku', 'ja-tsukimasu'],
            'Sakura dice «えき に ついたら、 れんらく して ください».',
          ),
          ex.listenChoice(
            'いま でたら、 まにあいます よ。',
            ['いま でたら、 まにあいません よ。', 'いま ついたら、 まにあいます よ。', 'あと で でたら、 まにあいます よ。'],
            ['ja-maniaimasu', 'ja-demasu'],
            { id: 'ja.ex.iklqp789svv8dt' },
          ),
          question(
            'ja.ex.nhjcxfsiszfv89',
            RYOKOU,
            '¿Qué van a hacer si llueve?',
            'Ir a un museo de arte.',
            ['Ir al mar.', 'Quedarse en casa.', 'Ir a la biblioteca.'],
            ['ja-moshi'],
            'Tanaka dice «あめ が ふったら、 びじゅつかん に 行きましょう».',
          ),
          question(
            'ja.ex.zglb8z56b412vf',
            RYOKOU,
            '¿Qué le pide Tanaka a María?',
            'Que no se olvide del agua y del sombrero.',
            ['Que llegue a las 8 al mar.', 'Que lleve un paraguas.', 'Que le avise si llueve.'],
            ['ja-wasuremasu'],
            'Tanaka dice «水 と ぼうし を わすれないで ください ね».',
          ),
          ex.fillBlank(
            'すみません、 でんしゃ に ___。',
            'Lo siento, no llegué a tiempo al tren.',
            'まにあいませんでした',
            ['まにあいました', 'まにあいます', 'おわりました'],
            ['ja-maniaimasu'],
            { id: 'ja.ex.t9ua716svd5pr7' },
          ),
          ex.translateWrite('Lo siento, voy a llegar tarde.', 'すみません、 ちこく します。', ['ja-chikoku'], {
            id: 'ja.ex.e4ptoqus02mi5w',
            acceptedAnswers: ['すみません、 ちょっと ちこく します。'],
          }),
          ex.shortAnswer(
            '7時 の でんしゃ に まにあいます か？',
            '¿Llegas a tiempo al tren de las 7? (Responde que sí, que si sales ahora llegas a tiempo.)',
            'はい、 いま でたら まにあいます。',
            ['いま でたら まにあいます。', 'はい、 まにあいます。'],
            ['ja-maniaimasu'],
            { id: 'ja.ex.ck2ly3x9joc5xh' },
          ),
        ],
      },
    ],
  },
};
