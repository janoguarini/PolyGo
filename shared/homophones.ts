/**
 * Palabras que suenan igual. Donde se escucha y se elige, una de estas no puede ser opción de la otra:
 * suena «meet», las opciones traen «carne» y quien eligió «carne» oyó bien.
 *
 * Un solo lugar para Ranked (shared/arcade.ts), el Coach (coachSession, coachPlan) y las lecciones
 * generadas (content/path.ts, que además compara la pronunciación de cada palabra). La prueba
 * content/__tests__/homophones.test.ts falla si dos palabras del contenido con la misma pronunciación no
 * están acá. Ante la duda se incluye: de más sólo descarta un distractor.
 */
const GROUPS: Readonly<Record<string, string>> = {
  en: `meet meat|buy by bye|see sea|two too to|four for|write right|know no|here hear|their there they're|
    son sun|one won|eight ate|our hour are|week weak|eye i|read red reed|wear where ware|whole hole|new knew|
    flour flower|wait weight|mail male|sale sail|tail tale|piece peace|plane plain|wood would|brake break|be bee|
    blue blew|aunt ant|dear deer|steak stake|cell sell|cent sent scent|board bored|road rode|rose rows|
    course coarse|hi high|pair pear|bear bare|hair hare|fair fare|heal heel he'll|stairs stares|
    weather whether|which witch|allowed aloud|past passed|guest guessed|missed mist|made maid|main mane|
    night knight|not knot|nose knows|pause paws|poor pour|principal principle|rain reign|root route|sweet suite|
    threw through|tide tied|toe tow|waist waste|war wore|way weigh|whose who's|your you're|its it's|
    cereal serial|check cheque|die dye|fur fir|hey hay|in inn|led lead|loan lone|morning mourning|none nun|
    or oar|pain pane|peak peek|pole poll|pray prey|profit prophet|ring wring|role roll|scene seen|seam seem|
    shoe shoo|sight site cite|sole soul|some sum|stationary stationery|steal steel|tea tee|team teem|
    vary very|wrap rap|wrote rote|council counsel|desert dessert|feat feet|find fined|great grate|
    heard herd|him hymn|medal meddle metal|been bean|beat beet|berry bury|birth berth|chord cord|flew flu|
    hall haul|higher hire|mussel muscle|pale pail|patience patients|raise rays|real reel|sauce source|
    sew so|soar sore|then than|time thyme|wine whine|we wee|we'll wheel|jeans genes|draft draught|
    complement compliment|bold bowled|cue queue|floor flaw|key quay|ceiling sealing|throne thrown|
    vein vain|side sighed|wail whale|affect effect|accept except|lie lye|lesson lessen|tire tyre`,
  es: `que qué|el él|tu tú|mi mí|si sí|te té|se sé|de dé|mas más|como cómo|cuando cuándo|donde dónde|
    quien quién|cual cuál|solo sólo|aun aún|hola ola|casa caza|cocer coser|tubo tuvo|vaca baca|haya halla|
    valla vaya|rayar rallar|cien sien|ciento siento|vez ves|voz vos|hecho echo|a ha ah|e he eh|o oh|hacia asia|
    bello vello|botar votar|barón varón|cima sima|abría habría|asta hasta|abrir habrir|hierba hierva|
    pozo poso|taza tasa|cerrar serrar|segar cegar|cesto sexto|ciervo siervo|revelar rebelar|calló cayó|
    pollo poyo|bienes vienes|grabar gravar|zumo sumo|maza masa|losa loza|desecho deshecho|errar herrar`,
  fr: `à a as|ou où|et est ai|ce se|ces ses c'est s'est sais sait|son sont|on ont|sa ça|la là|du dû|
    mer mère maire|père paire perd|vert verre vers ver|cent sans sang sent|dent dans dents d'en|temps tant tend|
    eau eaux haut au aux os oh|mot mots maux|peau pot|sot seau saut|beau beaux bot|toi toit|moi mois|
    foi fois foie|voix voit voie|soi soit soie|noix noie|doigt dois doit|roi rois|poids pois|fin faim|
    pain pin peint|vin vingt vain|main mains|bain bains|nom non|ton thon|don dont donc|pont ponds|
    compte conte comte|cour cours court|cou coup coût|tout tous toux|où houx|roue roux|boue bout|
    sel selle celle|cet cette sept set|quel quelle quels quelles|balle bal|cher chère chair|port porc pore|
    mur mûr|sur sûr|près prêt|très trait|mai mais mets met|lait laid les|quai qu'est|été étais était|
    en an|quand qu'en camp|champ chant|tante tente|signe cygne|date datte|encre ancre|faire fer|reine renne|
    cœur chœur|amande amende|auteur hauteur|hôtel autel|il ils île|elle elles aile ailes|si s'y six scie|
    ni nid n'y|lit lis lie|pris prix|mis mie|qui qu'il|plus plu|vu vue|nu nue|rue rues|dé des dès|
    clé clef|marché marcher|aller allé allée|jouer joué jouet|manger mangé|parler parlé|dîner dîné|
    déjeuner déjeuné|goûter goûté|entrée entrer entré|arrivée arriver arrivé|heure heures|fil fils|
    sale salle|pâte patte|tache tâche|mal malle mâle|pose pause|saint sain sein|ça sa|peu peux peut|
    deux d'eux|jeu jeux je|ail aïe|œuf œufs|leur leurs|air aire ère|voir voire|j'irai j'irais|
    un hein|vent vend|lent l'an|plan plant|rang rend|banc bans|grand grands|petit petits|chaud show|
    faut faux|trop trot|tôt taux|dos do|gros gras|numéro numéros|poli police polis|surprise surpris|noël noëls`,
  it: `anno hanno|a ha ah|o ho oh|ai hai ahi|e è eh|la là|si sì|da dà|ne né|se sé|li lì|te tè|di dì|lago l'ago|
    lungo l'ungo|d'oro doro|c'è ce|l'oro loro|luna l'una|letto l'etto|leva l'eva`,
  pt: `há a à ah|e é|o oh|mal mau|cela sela|cesta sexta|conserto concerto|acento assento|sem cem|
    sessão seção cessão|houve ouve|hora ora|trás traz|mas mais más|vês vez|nós noz|cozer coser|
    viagem viajem|passo paço|caçar cassar|voz vós|alto auto|calda cauda|soar suar|mel meu|sol sou|vou voo|
    bolsa bouça|cinto sinto|cento sento|cheque xeque|chá xá|acender ascender|cozinha cosinha|sexto cesto|
    comprimento cumprimento|por pôr|para pára|censo senso`,
  de: `meer mehr|seit seid|das dass|wal wahl|viel fiel|statt stadt|ist isst|wieder wider|lehre leere|
    rad rat|uhr ur|man mann|lied lid|saite seite|war wahr|bund bunt|tot tod|leib laib|sie sieh|ihr ihre|
    essen esse|ende ente|hängst hengst|nähme name|mal mahl|malen mahlen|waise weise|ware wahre|
    arm arme|fast fasst|hast hasst|küste küsste|lerche lärche|miene mine|moor mohr|mitte miete|
    rede räte|reh ree|ob opp|heute häute|wende wände|werden werten|bis biss|den denn|wen wenn|stil stiel`,
  zh: `他 她 它|的 得 地|在 再|做 坐 作|是 试 事 市|比 笔|尝 长 常|就 旧|完 玩|晚 碗|下 吓 夏|月 越|药 要|
    要是 钥匙|到 道|有 友|五 午|九 久|十 时 石|新 心|钱 前|书 输|话 画|张 章|座 做|以 已|公式 公事|
    会议 会意|权利 权力|报复 抱负|形式 形势|树 数 束|进 近|里 理 礼 李|油 游 由|带 戴 代`,
  ja: `え へ|かぜ 風邪|来ます 着ます きます|に 二|さん 三|は わ|を お|ご 五|いち 一|し 四|はな 花 鼻|
    はし 橋 箸|あめ 雨 飴|かみ 紙 髪 神|いま 今 居間|あつい 暑い 熱い 厚い|はやい 早い 速い|
    き 木 気|ひ 日 火|かう 買う 飼う|きる 切る 着る|みる 見る 診る|きく 聞く 聴く 菊|せき 席 咳|はち ハチ 八|くも クモ 雲|さい サイ|雇う 野党`,
};

const clean = (s: string) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,;:!?¿¡…。，、？！]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Palabra → los grupos en los que está. */
const index = new Map(
  Object.entries(GROUPS).map(([language, text]) => {
    const words = new Map<string, Set<number>>();
    text.split('|').forEach((group, i) => {
      for (const w of group.trim().split(/\s+/)) {
        const key = clean(w);
        words.set(key, (words.get(key) ?? new Set()).add(i));
      }
    });
    return [language, words] as const;
  }),
);

/** ¿Suenan igual? Palabra por palabra: «la mer» y «la mère», sí; «la mer» y «le maire», no. */
export function soundsAlike(language: string, a: string, b: string): boolean {
  const x = clean(a);
  const y = clean(b);
  if (x === y) return true;
  const words = index.get(language);
  const left = x.split(' ');
  const right = y.split(' ');
  if (!words || left.length !== right.length) return false;
  return left.every((w, i) => {
    const other = right[i]!;
    if (w === other) return true;
    const groups = words.get(w);
    const theirs = words.get(other);
    return Boolean(groups && theirs && [...groups].some((g) => theirs.has(g)));
  });
}
