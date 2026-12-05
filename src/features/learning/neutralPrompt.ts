/**
 * Enunciados con voseo que todavía guarda el contenido publicado («Uní cada palabra…», «Escuchá y
 * elegí…»). La app es en español neutro (docs/NEUTRAL_SPANISH.md): se muestran con tuteo. Sólo cambia
 * lo que se ve; el contenido y las correcciones no se tocan. Cuando se aplique la migración de contenido
 * en español neutro, esto deja de tener efecto (no encuentra nada que cambiar).
 */
const VOSEO: Record<string, string> = {
  escuchá: 'escucha',
  elegí: 'elige',
  oís: 'oyes',
  completá: 'completa',
  uní: 'une',
  escribí: 'escribe',
  traducí: 'traduce',
  ordená: 'ordena',
  respondé: 'responde',
  leé: 'lee',
  mirá: 'mira',
  tocá: 'toca',
  decí: 'di',
};

const WORD = new RegExp(`(^|[^\\p{L}])(${Object.keys(VOSEO).join('|')})(?=$|[^\\p{L}])`, 'giu');

export function neutralPrompt(text: string): string {
  return text.replace(WORD, (_m, before: string, word: string) => {
    const tuteo = VOSEO[word.toLowerCase()]!;
    const cased =
      word[0] === word[0]!.toUpperCase() ? tuteo[0]!.toUpperCase() + tuteo.slice(1) : tuteo;
    return before + cased;
  });
}

/**
 * Chino: el contenido publicado dice «Escribe en pinyin» / «Responde en pinyin». Desde la barra de
 * caracteres (pinyinIme.ts) se responde en chino: se escribe el pinyin y se eligen los caracteres.
 * Sólo cambia lo que se ve (las apps viejas, sin la barra, siguen mostrando «en pinyin»).
 */
export function chinesePrompt(text: string): string {
  return text.replace(/\b(escribe|responde|escribí|respondé)\s+en\s+pinyin\b/giu, '$1 en chino');
}
