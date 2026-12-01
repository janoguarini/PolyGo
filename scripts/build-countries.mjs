// Genera shared/countries.generated.ts: todos los países ISO 3166-1 alfa-2 con su nombre en los idiomas de
// la interfaz (es, en, pt, it, fr), de Intl.DisplayNames (CLDR de Node). El español es neutro (CLDR «es»).
//   node scripts/build-countries.mjs
import { writeFileSync } from 'node:fs';

const CODES = `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW
BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM
FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE
JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP
MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA
RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR
TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW`
  .split(/\s+/)
  .filter(Boolean);
const LANGS = ['es', 'en', 'pt', 'it', 'fr'];

// ISO 3166-1 alfa-3 → alfa-2: la App Store informa el país de la cuenta en alfa-3 (SKStorefront).
const ALPHA3 = `AND:AD ARE:AE AFG:AF ATG:AG AIA:AI ALB:AL ARM:AM AGO:AO ATA:AQ ARG:AR ASM:AS AUT:AT AUS:AU ABW:AW
ALA:AX AZE:AZ BIH:BA BRB:BB BGD:BD BEL:BE BFA:BF BGR:BG BHR:BH BDI:BI BEN:BJ BLM:BL BMU:BM BRN:BN BOL:BO
BES:BQ BRA:BR BHS:BS BTN:BT BVT:BV BWA:BW BLR:BY BLZ:BZ CAN:CA CCK:CC COD:CD CAF:CF COG:CG CHE:CH CIV:CI
COK:CK CHL:CL CMR:CM CHN:CN COL:CO CRI:CR CUB:CU CPV:CV CUW:CW CXR:CX CYP:CY CZE:CZ DEU:DE DJI:DJ DNK:DK
DMA:DM DOM:DO DZA:DZ ECU:EC EST:EE EGY:EG ESH:EH ERI:ER ESP:ES ETH:ET FIN:FI FJI:FJ FLK:FK FSM:FM FRO:FO
FRA:FR GAB:GA GBR:GB GRD:GD GEO:GE GUF:GF GGY:GG GHA:GH GIB:GI GRL:GL GMB:GM GIN:GN GLP:GP GNQ:GQ GRC:GR
SGS:GS GTM:GT GUM:GU GNB:GW GUY:GY HKG:HK HMD:HM HND:HN HRV:HR HTI:HT HUN:HU IDN:ID IRL:IE ISR:IL IMN:IM
IND:IN IOT:IO IRQ:IQ IRN:IR ISL:IS ITA:IT JEY:JE JAM:JM JOR:JO JPN:JP KEN:KE KGZ:KG KHM:KH KIR:KI COM:KM
KNA:KN PRK:KP KOR:KR KWT:KW CYM:KY KAZ:KZ LAO:LA LBN:LB LCA:LC LIE:LI LKA:LK LBR:LR LSO:LS LTU:LT LUX:LU
LVA:LV LBY:LY MAR:MA MCO:MC MDA:MD MNE:ME MAF:MF MDG:MG MHL:MH MKD:MK MLI:ML MMR:MM MNG:MN MAC:MO MNP:MP
MTQ:MQ MRT:MR MSR:MS MLT:MT MUS:MU MDV:MV MWI:MW MEX:MX MYS:MY MOZ:MZ NAM:NA NCL:NC NER:NE NFK:NF NGA:NG
NIC:NI NLD:NL NOR:NO NPL:NP NRU:NR NIU:NU NZL:NZ OMN:OM PAN:PA PER:PE PYF:PF PNG:PG PHL:PH PAK:PK POL:PL
SPM:PM PCN:PN PRI:PR PSE:PS PRT:PT PLW:PW PRY:PY QAT:QA REU:RE ROU:RO SRB:RS RUS:RU RWA:RW SAU:SA SLB:SB
SYC:SC SDN:SD SWE:SE SGP:SG SHN:SH SVN:SI SJM:SJ SVK:SK SLE:SL SMR:SM SEN:SN SOM:SO SUR:SR SSD:SS STP:ST
SLV:SV SXM:SX SYR:SY SWZ:SZ TCA:TC TCD:TD ATF:TF TGO:TG THA:TH TJK:TJ TKL:TK TLS:TL TKM:TM TUN:TN TON:TO
TUR:TR TTO:TT TUV:TV TWN:TW TZA:TZ UKR:UA UGA:UG UMI:UM USA:US URY:UY UZB:UZ VAT:VA VCT:VC VEN:VE VGB:VG
VIR:VI VNM:VN VUT:VU WLF:WF WSM:WS XKX:XK YEM:YE MYT:YT ZAF:ZA ZMB:ZM ZWE:ZW`
  .split(/\s+/)
  .filter(Boolean)
  .map((p) => p.split(':'));
{
  const two = ALPHA3.map(([, a2]) => a2);
  const three = ALPHA3.map(([a3]) => a3);
  if (new Set(two).size !== two.length || new Set(three).size !== three.length) throw new Error('alfa-3 repetido');
  const missing = CODES.filter((c) => !two.includes(c));
  const extra = two.filter((c) => !CODES.includes(c));
  if (missing.length || extra.length) throw new Error(`alfa-3: faltan ${missing} sobran ${extra}`);
}

// Nombres de CLDR demasiado largos o técnicos para un selector («RAE de Hong Kong (China)»,
// «Congo - Kinshasa»): se usa el nombre corriente.
const OVERRIDES = {
  es: { HK: 'Hong Kong', MO: 'Macao', MM: 'Myanmar', PS: 'Palestina' },
  en: { HK: 'Hong Kong', MO: 'Macao', MM: 'Myanmar', PS: 'Palestine', CC: 'Cocos Islands',
        CD: 'DR Congo', CG: 'Republic of the Congo' },
  pt: { HK: 'Hong Kong', MO: 'Macau', MM: 'Mianmar', PS: 'Palestina', CC: 'Ilhas Cocos',
        CD: 'República Democrática do Congo', CG: 'República do Congo' },
  it: { HK: 'Hong Kong', MO: 'Macao', MM: 'Myanmar', PS: 'Palestina', CC: 'Isole Cocos',
        CD: 'Repubblica Democratica del Congo', CG: 'Repubblica del Congo' },
  fr: { MM: 'Myanmar', PS: 'Palestine', SX: 'Saint-Martin (Pays-Bas)' },
};

const names = {};
for (const lang of LANGS) {
  const dn = new Intl.DisplayNames([lang === 'pt' ? 'pt-BR' : lang], { type: 'region' });
  names[lang] = Object.fromEntries(CODES.map((c) => [c, OVERRIDES[lang][c] ?? dn.of(c)]));
  for (const c of CODES) if (!names[lang][c] || names[lang][c] === c) throw new Error(`${lang} ${c}`);
}
const order = Object.fromEntries(
  LANGS.map((lang) => [
    lang,
    [...CODES].sort((a, b) => names[lang][a].localeCompare(names[lang][b], lang, { sensitivity: 'base' })),
  ]),
);

const out = `// GENERADO por scripts/build-countries.mjs: no editar a mano.
// Todos los países ISO 3166-1 alfa-2 (+ XK Kosovo) con su nombre en cada idioma de la interfaz (CLDR).

export const COUNTRY_CODES = ${JSON.stringify(CODES)} as const;
export type CountryCode = (typeof COUNTRY_CODES)[number];
export type CountryLanguage = ${LANGS.map((l) => `'${l}'`).join(' | ')};

export const COUNTRY_NAMES: Record<CountryLanguage, Record<CountryCode, string>> = ${JSON.stringify(names, null, 2)};

/** ISO alfa-3 → alfa-2 (la App Store informa el país de la cuenta en alfa-3). */
export const ALPHA3_TO_ALPHA2: Record<string, CountryCode> = ${JSON.stringify(Object.fromEntries(ALPHA3))};

/** Códigos ordenados alfabéticamente por el nombre en cada idioma. */
export const COUNTRY_ORDER: Record<CountryLanguage, readonly CountryCode[]> = ${JSON.stringify(order)} as Record<CountryLanguage, readonly CountryCode[]>;
`;
writeFileSync(new URL('../shared/countries.generated.ts', import.meta.url), out);
console.log(`${CODES.length} países`);
