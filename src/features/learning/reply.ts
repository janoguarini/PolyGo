/**
 * «Contéstale al zorro» (short_answer). El contenido trae en un mismo texto lo que dice el zorro y lo que
 * te toca contestar: «¿Tu hermano es alto? (Responde que no, que es bajo.)» en la traducción, o una pista
 * pegada a la pregunta, «Anything else? (una taza de café)». En pantalla van por separado.
 */
export interface Reply {
  /** Lo que dice el zorro. */
  line: string;
  /** Su traducción; vacía si el contenido sólo trae la consigna. */
  meaning: string;
  /** Lo que tienes que contestar. `kind`: una consigna entera o una pista suelta. */
  task: { kind: 'task' | 'hint'; text: string } | null;
}

/** El último paréntesis del texto; puede llevar otro adentro: «(Réponds que tu es resté(e) chez toi.)». */
const TRAILING_PAREN = /^([\s\S]*?)\s*[(（]((?:[^()（）]|[(（][^()（）]*[)）])+)[)）][.。]?\s*$/;

/** Verbos con que el contenido da la consigna, en los cinco idiomas de la app. */
const ORDER_VERBS = [
  'Responde|Di|Aconseja|Aconséjale|Reacciona|Pregunta|Pídele|Cuenta|Usa',
  'Answer|Say|Reply|Respond|Tell|React|Ask|Give|Use|Advise',
  'Responda|Diga|Dê|Aconselhe|Reaja|Pergunte|Peça|Conte|Use',
  "Rispondi|Di[’']|Dai|Consiglia|Reagisci|Chiedi|Racconta|Usa",
  'Réponds|Dis|Donne|Conseille|Réagis|Demande|Raconte|Utilise',
].join('|');
/** Consigna sin paréntesis: desde la oración que empieza con uno de esos verbos hasta el final. */
const ORDER = new RegExp(
  `(?:^|[.?!…。？！»"”]\\s+)((?:${ORDER_VERBS})(?:[\\s:-]|(?<=[’']))[^?？]*)$`,
);
/** «Escribe el número en letras», «Mira la habitación…»: un ejercicio de escribir, no una charla. */
const NOT_A_CHAT = /^(?:Escribe|Mira|Write|Look|Escreva|Olhe|Scrivi|Guarda|Écris|Regarde)(?=[\s:])/;

/** «(reescreva começando com Should you…)»: reescribir, tampoco una charla. */
const REWRITE = /^(?:reescri|reescre|rewrite|riscrivi|réécris)/i;

const capital = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

/** Separa lo que dice el zorro de lo que tienes que contestarle; null si no es una charla. */
export function splitReply({
  question,
  translation,
}: {
  question: string;
  translation: string;
}): Reply | null {
  const cue = question.match(TRAILING_PAREN);
  // Una escena hecha sólo de emojis entre paréntesis es la pregunta, no una pista.
  const line = cue?.[1] ? cue[1] : question;
  const hint = cue?.[1] ? cue[2]!.trim() : '';
  if (NOT_A_CHAT.test(translation) || REWRITE.test(hint) || !/\p{L}/u.test(line)) return null;

  const { meaning, task } = splitTranslation(question, translation);
  return {
    line,
    meaning,
    task: task ? { kind: 'task', text: capital(task) } : hint ? { kind: 'hint', text: hint } : null,
  };
}

function splitTranslation(question: string, translation: string) {
  // El zorro pregunta y la «traducción» no: es toda consigna.
  if (/[?？]\s*$/.test(question) && !/[?？]/.test(translation)) {
    return { meaning: '', task: translation.trim() };
  }
  const paren = translation.match(TRAILING_PAREN);
  const before = paren ? paren[1]! : translation;
  const order = before.match(ORDER);
  if (order) {
    const start = before.length - order[1]!.length;
    return { meaning: before.slice(0, start).trim(), task: translation.slice(start).trim() };
  }
  return { meaning: before.trim(), task: paren?.[2]!.trim() ?? '' };
}

const plain = (s: string) =>
  s
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/** ¿Escribiste lo mismo que dijo el zorro? */
export const isEcho = (typed: string, line: string): boolean =>
  plain(typed) !== '' && plain(typed) === plain(line);
