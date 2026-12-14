/**
 * Diálogos en los enunciados. El contenido los escribe en una línea con rayas
 * («Do you have the ___? — Yes, here it is.», «— I love you. — I love you ___.»); en pantalla se
 * leen mejor como dos turnos:
 *
 *   A: Do you have the ___?
 *   B: Yes, here it is.
 *
 * Sólo cuenta como cambio de turno una raya (— o –) con espacios, al principio o después de un final
 * de frase (. ? ! … » "): «I love it — really» no es un diálogo. El guion común (-) nunca.
 *
 * Si el contenido ya trae los turnos rotulados en una línea («A：谢谢！B：___。», «A: Thanks! B: ___.»),
 * cada rótulo (A:, B:…) que sigue a un final de frase (también 。！？ del chino y el japonés) va en su
 * propia línea. Sólo si el texto empieza con «A:»: «Plan B: …» no es un diálogo.
 */

const DASH = /^[—–]$/;
const SENTENCE_END = /[.?!…»"”)]$/;

/** Rótulo de turno: letra mayúscula y dos puntos (ASCII o de ancho completo). */
const LABELED_START = /^\s*A\s*[:：]/;
const LABEL_BREAK = /([.?!…»"”)。！？])\s*(?=[A-D]\s*[:：])/g;

export function formatDialogue(text: string): string {
  if (LABELED_START.test(text)) {
    const labeled = text.trim().replace(LABEL_BREAK, '$1\n');
    if (labeled.includes('\n')) return labeled;
  }
  const tokens = text.trim().split(/\s+/);
  if (tokens.length === 0) return text;
  const turns: string[][] = [[]];
  tokens.forEach((token, i) => {
    if (DASH.test(token)) {
      const current = turns[turns.length - 1]!;
      const prev = tokens[i - 1];
      if (i === 0) return; // raya inicial: abre el primer turno
      if (prev && SENTENCE_END.test(prev) && current.length > 0) {
        turns.push([]);
        return;
      }
    }
    turns[turns.length - 1]!.push(token);
  });
  const lines = turns.filter((t) => t.length > 0);
  if (lines.length < 2) return text;
  return lines.map((t, i) => `${i % 2 === 0 ? 'A' : 'B'}: ${t.join(' ')}`).join('\n');
}
