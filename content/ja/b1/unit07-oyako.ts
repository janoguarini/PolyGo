import type { JaUnitDef } from '../../ja-course';
import { JA_B1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés B1 U7 «Padres e hijos» (docs/JA_B1.md §3): la forma causativa (食べさせます, 行かせます,
 * させます, かよわせます) para «obligar» o «hacer que» (こども に やさい を 食べさせます) y para «dejar»
 * (こども を じゆうに あそばせます); pedir permiso con la causativa en て + ください (はやく かえらせて
 * ください) y contar que alguien nos dejó hacer algo con させて もらいます. Tema: crianza, じゅく y
 * ならいごと, reglas y promesas en casa.
 * Diferencia con el español: el español usa dos verbos («obligar», «dejar») y el japonés una sola
 * forma; el contexto decide. La persona que hace la acción lleva に (si hay objeto con を) o を (con
 * verbos sin objeto como あそびます o 行きます).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GEEMU = dialogue(
  'ja.stim.b1-u7-geemu',
  'Haruto le pide permiso a su madre para jugar videojuegos (estilo llano, en familia).',
  [
    ['はると', 'おかあさん、 ゲーム を しても いい？'],
    ['おかあさん', 'しゅくだい は？ もう おわった？'],
    ['はると', 'ううん、 まだ。 でも、 30分 だけ あそばせて。'],
    ['おかあさん', 'だめ。 しゅくだい が おわったら、 じゆうに あそんでも いい よ。'],
    ['はると', 'おとうさん は いつも あそばせて くれる よ。'],
    ['おかあさん', 'おとうさん は あまやかす から ね。 でも、 ルール は ルール。'],
    ['はると', 'わかった。 じゃあ、 しゅくだい が おわったら、 1じかん あそばせて ね。'],
    ['おかあさん', 'いい よ。 がんばって ね。'],
  ],
  JA_B1_RATE,
);

const JUKU = reading(
  'ja.stim.b1-u7-juku',
  'post',
  'Tanaka escribe en una red social sobre las actividades de su hijo.',
  [
    'むすこ は ちゅうがっこう に かよって います。',
    'げつようび と もくようび は じゅく に も かよって います。',
    'じゅく は よる 9時 まで です。',
    'すいようび は サッカー、 どようび は ピアノ の ならいごと が あります。',
    'でも、 むすこ は いつも つかれて います。',
    'わたし は あそぶ じかん も ひつよう だ と おもいます。',
  ],
  { from: '田中' },
);

const NETSU = dialogue(
  'ja.stim.b1-u7-netsu',
  'Sato le pide a su jefa, Yamada, salir temprano del trabajo.',
  [
    ['佐藤', '山田 さん、 すみません。 ちょっと いい です か？'],
    ['山田', 'はい、 どう しました か？'],
    ['佐藤', 'むすめ が がっこう で ねつ を だしました。'],
    ['佐藤', 'きょう は はやく かえらせて ください。'],
    ['山田', 'それ は しんぱい です ね。 いい です よ。'],
    ['山田', 'しりょう は あした で いい です から。'],
    ['佐藤', 'ありがとう ございます。 あした の 会議 の まえ に だします。'],
    ['山田', 'むすめ さん の せわ を して ください。 おだいじに。'],
  ],
  JA_B1_RATE,
);

const OYA = reading(
  'ja.stim.b1-u7-oya',
  'post',
  'Nakamura cuenta en su blog cómo lo criaron y cómo cría él a su hijo.',
  [
    'わたし の ちち は とても きびしい おや でした。',
    'ちち は わたし を まいにち じゅく に かよわせました。',
    'ゲーム も まんが も だめ でした。',
    'でも、 わたし は むすこ を じゆうに そだてたい と おもって います。',
    'むすこ に は すきな ならいごと を させて います。',
    'でも、 いえ の ルール が ひとつ あります。',
    '「やくそく は まもる こと」 です。',
    'あまやかす の は よく ない と おもいます から。',
  ],
  { from: '中村' },
);

export const JA_B1_U07: JaUnitDef = {
  names: ['はると', '田中', '佐藤', '山田', '中村'],
  support: [],
  readings: {
    田中: 'Tanaka',
    佐藤: 'Satō',
    山田: 'Yamada',
    中村: 'Nakamura',
    '9時': 'kuji',
    '30分': 'sanjuppun',
    '1じかん': 'ichijikan',
    '3にん': 'sannin',
    '10さい': 'jussai',
  },
  unit: {
    position: 7,
    title: 'Padres e hijos',
    titleEn: 'こどもに やさいを 食べさせます',
    description:
      'La forma causativa para decir lo que los padres hacen hacer o dejan hacer a sus hijos, pedir permiso con させて ください y contar lo que te dejaron hacer con させて もらいます: tarea, じゅく, actividades, reglas y promesas.',
    emoji: '👨‍👧',
    objective:
      'Puedes contar qué hacen hacer o dejan hacer los padres a sus hijos con la forma causativa, pedir permiso con させて ください y decir lo que te dejaron hacer con させて もらいました.',
    grammar: {
      title: 'Causativa: させます (obligar / dejar) · させて ください · させて もらいます',
      explanation:
        'La causativa dice que alguien hace que otro haga algo. Godan: raíz en -a + せます (行きます → 行かせます, よみます → よませます, かよいます → かよわせます, あそびます → あそばせます). Ichidan: raíz + させます (食べます → 食べさせます). Irregulares: します → させます, 来ます → 来させます (kosasemasu). Quien hace la acción lleva に si ya hay un objeto con を (こども に やさい を 食べさせます) y を con verbos sin objeto (こども を こうえん で あそばせます). Puede ser «obligar» o «dejar»: el contexto lo dice. Para pedir permiso con cortesía: causativa en て + ください (はやく かえらせて ください, «déjeme volver temprano»). Para contar que alguien te dejó hacer algo: させて もらいました (おや に りゅうがく させて もらいました).',
      examples: [
        { target: 'はは は わたし に やさい を 食べさせました。', base: 'Mi madre me hacía comer verduras.' },
        { target: 'なつやすみ は こども を じゆうに あそばせます。', base: 'En las vacaciones de verano dejo que los niños jueguen libremente.' },
        { target: 'すみません、 きょう は はやく かえらせて ください。', base: 'Disculpe, ¿me deja volver temprano hoy?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U7). Sin revisión nativa: revisar la elección de に / を con la causativa (むすこ を じゅく に かよわせます, むすめ に ピアノ を ならわせて います), «30分 だけ あそばせて» y «1じかん あそばせて ね» como pedido infantil en estilo llano, «おとうさん は あまやかす から ね» (¿más natural «あまい から»?), «むすめ が がっこう で ねつ を だしました» para «le dio fiebre en la escuela», «しりょう は あした で いい です から» de una jefa, «むすめ さん の せわ を して ください» (¿mejor «むすめ さん に ついて いて あげて ください»?), «「やくそく は まもる こと」» como regla de casa, la traducción de じゅく como «academia de apoyo» y si «てつだわせて ください» suena natural para ofrecer ayuda.',
    },
    words: [
      w(
        'ja-sodatemasu',
        'そだてます',
        'sodatemasu',
        'criar',
        'はは は 3にん の こども を ひとり で そだてました。',
        'Mi madre crió sola a tres hijos.',
        ['verb-ichidan'],
        { acceptedTranslations: ['educar', 'cultivar'] },
      ),
      w(
        'ja-oya',
        'おや',
        'oya',
        'padres',
        'おや は いつも こども の こと を しんぱい して います。',
        'Los padres siempre se preocupan por sus hijos.',
        [],
        { acceptedTranslations: ['padre o madre', 'los padres'] },
      ),
      w(
        'ja-musuko',
        'むすこ',
        'musuko',
        'hijo',
        'むすこ は 10さい です。',
        'Mi hijo tiene diez años.',
        [],
        { emoji: '👦' },
      ),
      w(
        'ja-musume',
        'むすめ',
        'musume',
        'hija',
        'むすめ に ピアノ を ならわせて います。',
        'Hago que mi hija aprenda piano.',
        [],
        { emoji: '👧' },
      ),
      w(
        'ja-jiyuu',
        'じゆう',
        'jiyū',
        'libre, libertad',
        'なつやすみ は こども を じゆうに あそばせます。',
        'En las vacaciones de verano dejo que los niños jueguen libremente.',
        ['na-adjective'],
        { acceptedTranslations: ['libertad', 'libre'] },
      ),
      w(
        'ja-kayoimasu',
        'かよいます',
        'kayoimasu',
        'ir regularmente',
        'むすこ は まいにち じゅく に かよって います。',
        'Mi hijo va todos los días a la academia.',
        ['verb-godan'],
        { acceptedTranslations: ['asistir', 'ir con regularidad'] },
      ),
      w(
        'ja-juku',
        'じゅく',
        'juku',
        'academia de apoyo',
        'じゅく は よる 9時 まで です。',
        'La academia es hasta las nueve de la noche.',
        [],
        { acceptedTranslations: ['academia', 'clases de apoyo'] },
      ),
      w(
        'ja-naraigoto',
        'ならいごと',
        'naraigoto',
        'actividad extraescolar',
        'むすめ の ならいごと は ピアノ と サッカー です。',
        'Las actividades extraescolares de mi hija son el piano y el fútbol.',
        [],
        { acceptedTranslations: ['clase extraescolar', 'actividad extracurricular'] },
      ),
      w(
        'ja-shukudai',
        'しゅくだい',
        'shukudai',
        'tarea (escolar)',
        'しゅくだい が おわったら、 ゲーム を しても いい よ。',
        'Cuando termines la tarea, puedes jugar videojuegos.',
        [],
        { emoji: '📝', acceptedTranslations: ['deberes', 'tarea'] },
      ),
      w(
        'ja-anshin',
        'あんしん',
        'anshin',
        'tranquilidad',
        'むすめ から れんらく が あった ので、 あんしん しました。',
        'Me quedé tranquilo porque mi hija se comunicó.',
        ['na-adjective'],
        { acceptedTranslations: ['tranquilo', 'alivio'] },
      ),
      w(
        'ja-kibishii',
        'きびしい',
        'kibishii',
        'estricto',
        'わたし の ちち は とても きびしかった です。',
        'Mi padre era muy estricto.',
        ['i-adjective'],
        { acceptedTranslations: ['severo', 'exigente'] },
      ),
      w(
        'ja-amayakashimasu',
        'あまやかします',
        'amayakashimasu',
        'consentir, malcriar',
        'おかあさん は おとうと を よく あまやかします。',
        'Mi madre consiente mucho a mi hermano menor.',
        ['verb-godan'],
        { acceptedTranslations: ['consentir', 'malcriar', 'mimar'] },
      ),
      w(
        'ja-sewa',
        'せわ',
        'sewa',
        'cuidado (de alguien)',
        'いぬ の せわ は むすこ が します。',
        'Del cuidado del perro se encarga mi hijo.',
        [],
        { acceptedTranslations: ['cuidado', 'atención'] },
      ),
      w(
        'ja-yurushimasu',
        'ゆるします',
        'yurushimasu',
        'permitir, perdonar',
        'ちち は わたし の りゅうがく を ゆるして くれました。',
        'Mi padre me permitió estudiar en el extranjero.',
        ['verb-godan'],
        { acceptedTranslations: ['permitir', 'perdonar'] },
      ),
      w(
        'ja-yakusoku',
        'やくそく',
        'yakusoku',
        'promesa',
        'こども と やくそく を しました。',
        'Hice una promesa con los niños.',
        [],
        { emoji: '🤝', acceptedTranslations: ['compromiso', 'cita'] },
      ),
      w(
        'ja-ruuru',
        'ルール',
        'rūru',
        'regla',
        'ルール は ルール です。',
        'Las reglas son las reglas.',
        [],
        { emoji: '📏', acceptedTranslations: ['norma'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '食べさせます — obligar',
        objective: 'Decir lo que los padres hacen hacer a sus hijos con la forma causativa.',
        intro: {
          explanation:
            'La forma causativa dice que alguien hace que otro haga algo. Godan: la raíz pasa a -a y se agrega せます (よみます → よませます, 行きます → 行かせます). Ichidan: raíz + させます (食べます → 食べさせます). します → させます. Quien hace la acción lleva に: おや は こども に しゅくだい を させます (los padres hacen que los niños hagan la tarea). Con verbos de movimiento sin objeto, lleva を: むすこ を コンビニ へ 行かせました.',
          examples: [
            { target: 'はは は わたし に やさい を 食べさせました。', base: 'Mi madre me hacía comer verduras.' },
            { target: 'おや は むすこ に しゅくだい を させます。', base: 'Los padres hacen que su hijo haga la tarea.' },
          ],
        },
        takeaways: [
          'Puedes formar la causativa: 食べさせます, よませます, 行かせます, させます.',
          'Puedes decir quién hace hacer qué a quién con に y を.',
        ],
        exercises: [
          ex.translationChoice('おや', 'padres', ['hijos', 'profesores', 'hermanos'], ['ja-oya'], {
            id: 'ja.ex.520cg1vs2paxfs',
          }),
          ex.matchPairs(
            [
              ['むすこ', 'hijo'],
              ['むすめ', 'hija'],
              ['おや', 'padres'],
              ['しゅくだい', 'tarea (escolar)'],
            ],
            ['ja-musuko', 'ja-musume', 'ja-oya', 'ja-shukudai'],
            { id: 'ja.ex.496l4fd59ockv0' },
          ),
          ex.listenChoice(
            'はは は むすこ に しゅくだい を させます。',
            [
              'はは は むすめ に しゅくだい を させます。',
              'ちち は むすこ に しゅくだい を させます。',
              'はは は むすこ と しゅくだい を します。',
            ],
            ['ja-musuko', 'ja-shukudai'],
            { id: 'ja.ex.m8k7df2ymln4jq' },
          ),
          ex.fillBlank(
            'おや は こども ___ やさい を 食べさせます。',
            'Los padres hacen que los niños coman verduras.',
            'に',
            ['を', 'で', 'から'],
            ['ja-oya'],
            {
              id: 'ja.ex.dbdnjico94m3oa',
              explanation:
                'Con la causativa, quien hace la acción lleva に cuando ya hay un objeto con を: こども に やさい を 食べさせます.',
            },
          ),
          ex.translationChoice('むすめ', 'hija', ['hijo', 'madre', 'hermana mayor'], ['ja-musume'], {
            id: 'ja.ex.82m7mtihoecfg5',
          }),
          ex.fillBlank(
            'わたし は むすめ に まいにち 本 を ___。',
            'Hago que mi hija lea un libro todos los días.',
            'よませます',
            ['よまれます', 'よめます', 'よみます'],
            ['ja-musume'],
            {
              id: 'ja.ex.1mgprvppajwwvq',
              explanation:
                'よみます es godan: la raíz pasa a -a (よま) y se agrega せます: よませます. よまれます es la pasiva y よめます, el potencial.',
            },
          ),
          ex.fillBlank(
            'わたし は むすこ を コンビニ へ ___。',
            'Mandé a mi hijo a la tienda de conveniencia.',
            '行かせました',
            ['行かれました', '行けました', '行きました'],
            ['ja-musuko'],
            {
              id: 'ja.ex.ggmaihf9wwrx49',
              explanation:
                '行きます → 行かせます (hacer ir, mandar). Con un verbo de movimiento sin objeto, la persona lleva を: むすこ を 行かせました.',
            },
          ),
          ex.orderWords(
            'おや は むすこ に しゅくだい を させました',
            'Los padres hicieron que su hijo hiciera la tarea.',
            ['ja-oya', 'ja-shukudai'],
            { id: 'ja.ex.okzuayogspw2n0' },
          ),
          ex.translateWrite(
            'Hago que mi hijo coma verduras.',
            'むすこ に やさい を 食べさせます。',
            ['ja-musuko'],
            {
              id: 'ja.ex.ev3dp1hdx5lq6a',
              acceptedAnswers: ['わたし は むすこ に やさい を 食べさせます。'],
            },
          ),
          ex.shortAnswer(
            'こども に なに を させます か？',
            '¿Qué les haces hacer a los niños? (Responde: les hago hacer la tarea.)',
            'しゅくだい を させます。',
            ['こども に しゅくだい を させます。'],
            ['ja-shukudai'],
            { id: 'ja.ex.uhrd7r8m63xyis' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'あそばせます — dejar',
        objective: 'Usar la causativa para «dejar hacer» y hablar de padres estrictos o que consienten.',
        intro: {
          explanation:
            'La misma forma también significa «dejar»: こども を じゆうに あそばせます (dejo que los niños jueguen libremente). El contexto dice si es obligar o dejar. Entre familia, la causativa en て sirve para pedir: あそばせて (déjame jugar). En negativo, させません es «no dejo hacer»: ゲーム を させません. Para hablar de los padres: きびしい (estricto), あまやかします (consentir), ゆるします (permitir, perdonar) y ルール (regla).',
          examples: [
            { target: 'なつやすみ は こども を じゆうに あそばせます。', base: 'En las vacaciones de verano dejo que los niños jueguen libremente.' },
            { target: 'ちち は きびしかった ので、 ゲーム を させませんでした。', base: 'Mi padre era estricto, así que no me dejaba jugar videojuegos.' },
          ],
        },
        takeaways: [
          'Puedes usar la causativa para «dejar hacer» (あそばせます) y su negativo (させません).',
          'Puedes describir a unos padres estrictos (きびしい) o que consienten (あまやかします).',
        ],
        exercises: [
          ex.translationChoice('きびしい', 'estricto', ['amable', 'divertido', 'ocupado'], ['ja-kibishii'], {
            id: 'ja.ex.e2b2runhndb0q1',
          }),
          ex.listenChoice(
            'おや は こども を じゆうに あそばせます。',
            [
              'おや は こども と じゆうに あそびます。',
              'おや は こども に やさい を 食べさせます。',
              '先生 は こども を じゆうに あそばせます。',
            ],
            ['ja-jiyuu'],
            { id: 'ja.ex.7vhv3ci4s5zhg5' },
          ),
          ex.fillBlank(
            'わたし の ちち は とても ___ です。 よる は ゲーム を させません。',
            'Mi padre es muy estricto. De noche no me deja jugar videojuegos.',
            'きびしい',
            ['やさしい', 'おもしろい', 'ひま'],
            ['ja-kibishii'],
            { id: 'ja.ex.ggu238v67hgkyn', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'なつやすみ は こども を ___ あそばせます。',
            'En vacaciones dejo que los niños jueguen libremente.',
            'じゆうに',
            ['じゆうな', 'じゆうで', 'じゆう'],
            ['ja-jiyuu'],
            {
              id: 'ja.ex.5ym0a54swkypht',
              explanation: 'じゆう es un adjetivo -na: delante de un verbo va con に (じゆうに あそびます, «jugar libremente»).',
            },
          ),
          ex.matchPairs(
            [
              ['じゆう', 'libre, libertad'],
              ['ゆるします', 'permitir, perdonar'],
              ['あまやかします', 'consentir, malcriar'],
              ['ルール', 'regla'],
            ],
            ['ja-jiyuu', 'ja-yurushimasu', 'ja-amayakashimasu', 'ja-ruuru'],
            { id: 'ja.ex.4af2467rt84llc' },
          ),
          ex.fillBlank(
            'ちち は わたし の りゅうがく を ___ くれました。',
            'Mi padre me permitió estudiar en el extranjero.',
            'ゆるして',
            ['ゆるされて', 'ゆるさせて', 'ゆるします'],
            ['ja-yurushimasu'],
            {
              id: 'ja.ex.lfxp38cxxi5x9w',
              explanation: 'て くれました dice que alguien hizo algo por ti: ゆるして くれました (me lo permitió).',
            },
          ),
          question(
            'ja.ex.puur825npioran',
            GEEMU,
            '¿Qué le pide Haruto a su madre?',
            'Que lo deje jugar videojuegos un rato.',
            ['Que lo ayude con la tarea.', 'Que lo lleve a la academia.', 'Que le compre un videojuego.'],
            ['ja-shukudai', 'ja-jiyuu'],
            'Haruto pregunta «ゲーム を しても いい？» y pide «30分 だけ あそばせて» (déjame jugar solo treinta minutos).',
          ),
          question(
            'ja.ex.48p71983vrb7z8',
            GEEMU,
            '¿Qué dice la madre del padre de Haruto?',
            'Que lo consiente, pero que las reglas son las reglas.',
            ['Que es muy estricto.', 'Que no lo deja jugar nunca.', 'Que está de acuerdo con ella.'],
            ['ja-amayakashimasu', 'ja-ruuru'],
            'La madre dice «おとうさん は あまやかす から ね。 でも、 ルール は ルール»: el padre lo consiente, pero la regla se cumple.',
          ),
          ex.translateWrite('Mi padre era muy estricto.', 'ちち は とても きびしかった です。', ['ja-kibishii'], {
            id: 'ja.ex.xfyrzf901daofv',
            acceptedAnswers: ['わたし の ちち は とても きびしかった です。', 'ちち は とても きびしかった。'],
          }),
          ex.shortAnswer(
            'こども に ゲーム を させます か？',
            '¿Dejas que los niños jueguen videojuegos? (Responde: sí, después de la tarea.)',
            'はい、 しゅくだい の あと で させます。',
            ['しゅくだい の あと で させます。', 'はい、 しゅくだい の あと なら させます。'],
            ['ja-shukudai'],
            { id: 'ja.ex.xsr1xjfontqtow' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'じゅく と ならいごと',
        objective: 'Hablar de la academia y las actividades de los hijos con かよいます y la causativa.',
        intro: {
          explanation:
            'かよいます es ir a un lugar con regularidad (la escuela, el trabajo, una academia): じゅく に かよって います. Es godan: かよわせます (hacer ir). En Japón muchos chicos van a la じゅく (academia de apoyo para exámenes) y tienen ならいごと (actividades extraescolares: piano, fútbol…). Para contar que los padres los mandan: むすこ を じゅく に かよわせて います; むすめ に ピアノ を ならわせて います.',
          examples: [
            { target: 'むすこ は まいにち じゅく に かよって います。', base: 'Mi hijo va todos los días a la academia.' },
            { target: 'むすめ に ピアノ を ならわせて います。', base: 'Hago que mi hija aprenda piano.' },
          ],
        },
        takeaways: [
          'Puedes decir a dónde va alguien con regularidad con かよいます.',
          'Puedes contar qué actividades hacen los hijos con ならわせます y かよわせます.',
        ],
        exercises: [
          ex.translationChoice(
            'じゅく',
            'academia de apoyo',
            ['escuela secundaria', 'biblioteca', 'hospital'],
            ['ja-juku'],
            { id: 'ja.ex.niq0cis35y6zrp' },
          ),
          ex.translationChoice(
            'ならいごと',
            'actividad extraescolar',
            ['tarea (escolar)', 'examen', 'vacaciones de verano'],
            ['ja-naraigoto'],
            { id: 'ja.ex.8txxcphljjstyn' },
          ),
          ex.listenChoice(
            'むすこ は まいにち じゅく に かよって います。',
            [
              'むすめ は まいにち じゅく に かよって います。',
              'むすこ は ときどき じゅく に かよって います。',
              'むすこ は まいにち がっこう に かよって います。',
            ],
            ['ja-kayoimasu', 'ja-juku'],
            { id: 'ja.ex.mad0q9civ0f13y' },
          ),
          ex.fillBlank(
            'むすめ に ピアノ を ___ います。',
            'Hago que mi hija aprenda piano.',
            'ならわせて',
            ['ならって', 'ならわれて', 'ならえて'],
            ['ja-naraigoto', 'ja-musume'],
            {
              id: 'ja.ex.a8sk0bjuxn52yp',
              explanation: 'ならいます → ならわせます (hacer aprender): la い de la raíz pasa a わ. ならわせて います = lo hago de forma habitual.',
            },
          ),
          ex.fillBlank(
            'むすこ ___ じゅく に かよわせて います。',
            'Mando a mi hijo a la academia.',
            'を',
            ['で', 'から', 'へ'],
            ['ja-kayoimasu', 'ja-juku'],
            {
              id: 'ja.ex.ybh16l3ce346gd',
              explanation:
                'かよいます no tiene objeto con を, así que en la causativa la persona lleva を: むすこ を じゅく に かよわせます.',
            },
          ),
          ex.matchPairs(
            [
              ['じゅく', 'academia de apoyo'],
              ['ならいごと', 'actividad extraescolar'],
              ['かよいます', 'ir regularmente'],
              ['しゅくだい', 'tarea (escolar)'],
            ],
            ['ja-juku', 'ja-naraigoto', 'ja-kayoimasu', 'ja-shukudai'],
            { id: 'ja.ex.b3rvv44f1xy9i5' },
          ),
          question(
            'ja.ex.15a24ml8ksdmnp',
            JUKU,
            '¿Qué días va el hijo de Tanaka a la academia?',
            'Los lunes y los jueves.',
            ['Todos los días.', 'Los miércoles y los sábados.', 'Solo los domingos.'],
            ['ja-juku', 'ja-kayoimasu'],
            'Tanaka escribe «げつようび と もくようび は じゅく に も かよって います».',
          ),
          question(
            'ja.ex.yejt0i9mh4btln',
            JUKU,
            '¿Qué opina Tanaka?',
            'Que su hijo también necesita tiempo para jugar.',
            [
              'Que su hijo tiene que ir más a la academia.',
              'Que el fútbol es más importante que el estudio.',
              'Que su hijo no está cansado.',
            ],
            ['ja-naraigoto'],
            'Dice que su hijo siempre está cansado (いつも つかれて います) y que cree que también hace falta tiempo para jugar (あそぶ じかん も ひつよう だ と おもいます).',
          ),
          ex.translateWrite('Mi hijo va a una academia de apoyo.', 'むすこ は じゅく に かよって います。', ['ja-kayoimasu', 'ja-juku'], {
            id: 'ja.ex.22dfk8xj1daywv',
            acceptedAnswers: ['むすこ は じゅく に 行って います。', 'むすこ が じゅく に かよって います。'],
          }),
          ex.shortAnswer(
            'こども の とき、 ならいごと は なん でした か？',
            'De niño, ¿qué actividad extraescolar hacías? (Responde: piano.)',
            'ピアノ でした。',
            ['ピアノ です。', 'ならいごと は ピアノ でした。', 'ピアノ を ならって いました。'],
            ['ja-naraigoto'],
            { id: 'ja.ex.q5tespllkymj6c' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'させて ください',
        objective: 'Pedir permiso con させて ください y contar lo que te dejaron hacer con させて もらいます.',
        intro: {
          explanation:
            'Para pedir permiso con cortesía (a un jefe, a un profesor), usa la causativa en て + ください: きょう は はやく かえらせて ください (déjeme volver temprano hoy). Quien habla es quien quiere hacer la acción. Para contar que alguien te dejó hacer algo y lo agradeces: させて もらいました: おや に りゅうがく させて もらいました. Vocabulario: やくそく (promesa), あんしん (tranquilidad: あんしん します), せわ (cuidado: せわ を します) y そだてます (criar).',
          examples: [
            { target: 'すみません、 きょう は はやく かえらせて ください。', base: 'Disculpe, ¿me deja volver temprano hoy?' },
            { target: 'おや に りゅうがく させて もらいました。', base: 'Mis padres me dejaron estudiar en el extranjero.' },
          ],
        },
        takeaways: [
          'Puedes pedir permiso con cortesía: かえらせて ください.',
          'Puedes contar lo que te dejaron hacer: させて もらいました.',
        ],
        exercises: [
          ex.translationChoice('やくそく', 'promesa', ['regla', 'tarea (escolar)', 'opinión'], ['ja-yakusoku'], {
            id: 'ja.ex.poktlkmbedue4i',
          }),
          ex.listenChoice(
            'むすめ の せわ が ある ので、 はやく かえらせて ください。',
            [
              'むすこ の せわ が ある ので、 はやく かえらせて ください。',
              'むすめ の せわ が ある ので、 はやく かえって ください。',
              'いぬ の せわ が ある ので、 はやく かえらせて ください。',
            ],
            ['ja-sewa'],
            { id: 'ja.ex.oizyu0qhuo1amv' },
          ),
          ex.fillBlank(
            'わたし に も ___ ください。',
            'Déjame ayudar a mí también.',
            'てつだわせて',
            ['てつだわれて', 'てつだえて', 'てつだいました'],
            ['ja-sewa'],
            {
              id: 'ja.ex.gnymloy5xfxxwr',
              explanation: 'てつだいます → てつだわせます; en て + ください pide permiso para hacerlo uno mismo: てつだわせて ください (déjame ayudar).',
            },
          ),
          ex.fillBlank(
            'おや に りゅうがく ___ もらいました。',
            'Mis padres me dejaron estudiar en el extranjero.',
            'させて',
            ['されて', 'できて', 'して'],
            ['ja-oya', 'ja-yurushimasu'],
            {
              id: 'ja.ex.pfe1tl95y81gow',
              explanation:
                'させて もらいました = me dejaron hacerlo (y lo agradezco). して もらいました sería «hicieron algo por mí».',
            },
          ),
          ex.matchPairs(
            [
              ['やくそく', 'promesa'],
              ['あんしん', 'tranquilidad'],
              ['せわ', 'cuidado (de alguien)'],
              ['そだてます', 'criar'],
            ],
            ['ja-yakusoku', 'ja-anshin', 'ja-sewa', 'ja-sodatemasu'],
            { id: 'ja.ex.lrkiyzonlecf4l' },
          ),
          ex.fillBlank(
            'むすめ から れんらく が あった ので、 ___ しました。',
            'Me quedé tranquila porque mi hija se comunicó.',
            'あんしん',
            ['じゆう', 'ルール', 'せわ'],
            ['ja-anshin'],
            { id: 'ja.ex.twerijvjr5mdoe', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.xbgubsixyand59',
            NETSU,
            '¿Por qué quiere Sato volver temprano?',
            'Porque a su hija le dio fiebre en la escuela.',
            ['Porque tiene una reunión.', 'Porque está resfriado.', 'Porque tiene que llevar a su hija a la academia.'],
            ['ja-sewa'],
            'Sato dice «むすめ が がっこう で ねつ を だしました» y pide «はやく かえらせて ください».',
          ),
          question(
            'ja.ex.lyjww9yl4qgdqn',
            NETSU,
            '¿Cuándo va a entregar Sato los documentos?',
            'Mañana, antes de la reunión.',
            ['Hoy, antes de irse.', 'Esta noche, desde su casa.', 'La semana que viene.'],
            ['ja-sewa'],
            'La jefa dice que los documentos pueden ser mañana, y Sato responde «あした の 会議 の まえ に だします».',
          ),
          ex.translateWrite(
            'Disculpe, ¿me deja volver temprano hoy?',
            'すみません、 きょう は はやく かえらせて ください。',
            ['ja-sewa'],
            {
              id: 'ja.ex.iark9esyr92plz',
              acceptedAnswers: ['きょう は はやく かえらせて ください。', 'すみません、 はやく かえらせて ください。'],
            },
          ),
          ex.shortAnswer(
            'こども の とき、 おや に なに を させて もらいました か？',
            'De niño, ¿qué te dejaron hacer tus padres? (Responde: me dejaron aprender piano.)',
            'ピアノ を ならわせて もらいました。',
            ['おや に ピアノ を ならわせて もらいました。'],
            ['ja-oya'],
            { id: 'ja.ex.r8gvtpay46xv4s' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'どんな おや？',
        objective: 'Entender y contar cómo crían los padres a sus hijos.',
        intro: {
          explanation:
            'Para hablar de la crianza se combinan la causativa y el vocabulario de la unidad: きびしい おや は こども に しゅくだい を させます; じゆうに そだてたい おや は すきな こと を させます. そだてます es criar (a un hijo, a una planta). Con やくそく: やくそく を します (prometer), やくそく を まもります (cumplir una promesa).',
          examples: [
            { target: 'わたし は むすこ を じゆうに そだてたい と おもって います。', base: 'Quiero criar a mi hijo con libertad.' },
            { target: 'やくそく を まもらない と、 ゲーム は させません。', base: 'Si no cumples la promesa, no te dejo jugar videojuegos.' },
          ],
        },
        takeaways: [
          'Puedes entender cómo cuenta alguien su crianza.',
          'Puedes hablar de reglas y promesas en casa.',
        ],
        exercises: [
          question(
            'ja.ex.2kkrczhr9wxxgp',
            OYA,
            '¿Cómo era el padre de Nakamura?',
            'Muy estricto: lo mandaba a la academia todos los días.',
            ['Lo consentía mucho.', 'Lo dejaba jugar videojuegos.', 'Le daba mucha libertad.'],
            ['ja-kibishii', 'ja-oya'],
            'Nakamura escribe «ちち は とても きびしい おや でした» y «まいにち じゅく に かよわせました».',
          ),
          question(
            'ja.ex.p4duiubbuz9m6u',
            OYA,
            '¿Cómo quiere criar Nakamura a su hijo?',
            'Con libertad: lo deja hacer las actividades que le gustan.',
            ['Igual que su padre.', 'Mandándolo a la academia todos los días.', 'Sin ninguna regla.'],
            ['ja-sodatemasu', 'ja-jiyuu'],
            'Escribe «むすこ を じゆうに そだてたい» y «すきな ならいごと を させて います».',
          ),
          question(
            'ja.ex.452dls4a591xea',
            OYA,
            '¿Cuál es la regla de la casa de Nakamura?',
            'Cumplir las promesas.',
            ['Hacer la tarea antes de jugar.', 'No leer manga.', 'Volver antes de las nueve.'],
            ['ja-ruuru', 'ja-yakusoku'],
            'La única regla es «「やくそく は まもる こと」»: hay que cumplir las promesas, porque consentir no es bueno.',
          ),
          ex.listenChoice(
            'やくそく を まもらない と、 ゲーム は させません。',
            [
              'やくそく を まもったら、 ゲーム を させます。',
              'ルール を まもらない と、 ゲーム は させません。',
              'やくそく を まもらない と、 まんが は よませません。',
            ],
            ['ja-yakusoku'],
            { id: 'ja.ex.06io8a5sob6t4b' },
          ),
          ex.fillBlank(
            'こども を ___ の は よく ない と おもいます。',
            'Creo que no es bueno consentir a los niños.',
            'あまやかす',
            ['あまやかします', 'あまやかして', 'あまやかせば'],
            ['ja-amayakashimasu'],
            {
              id: 'ja.ex.x31b1qrr3xud9n',
              explanation: 'Delante de の は va la forma de diccionario: あまやかす の は (consentir…).',
            },
          ),
          ex.fillBlank(
            'はは は 3にん の こども を ひとり で ___。',
            'Mi madre crió sola a tres hijos.',
            'そだてました',
            ['そだちました', 'そだてられました', 'そだてて'],
            ['ja-sodatemasu'],
            {
              id: 'ja.ex.cv7hjg1ptc9q1o',
              explanation:
                'そだてます (criar) lleva objeto con を: こども を そだてます. そだちます es «criarse, crecer» y no lleva を.',
            },
          ),
          ex.orderWords(
            'こども と やくそく を しました',
            'Hice una promesa con los niños.',
            ['ja-yakusoku'],
            { id: 'ja.ex.33ya88bsa1wzxv' },
          ),
          ex.translateWrite('Mis padres eran estrictos.', 'おや は きびしかった です。', ['ja-kibishii', 'ja-oya'], {
            id: 'ja.ex.32o6t7d8cat3je',
            acceptedAnswers: ['わたし の おや は きびしかった です。', 'おや は きびしかった。'],
          }),
          ex.shortAnswer(
            'いえ に どんな ルール が あります か？',
            '¿Qué reglas hay en tu casa? (Responde: de noche, nada de videojuegos.)',
            'よる は ゲーム が だめ です。',
            ['よる は ゲーム は だめ です。', 'よる、 ゲーム は だめ です。'],
            ['ja-ruuru'],
            { id: 'ja.ex.stcqkd5mqrhe5p' },
          ),
        ],
      },
    ],
  },
};
