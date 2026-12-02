import type { ErrorInput } from '../../errorPatterns';

/** Error de italiano para hispanohablantes. */
const it = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'it', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const pairs = (value: { left: string; right: string }[]) => ({ kind: 'pairs', value }) as const;

/**
 * Errores REALES de producción (2026-12-02, curso de italiano, primer intento, anonimizados: sólo el
 * ejercicio y la respuesta). Cada uno con lo que el Coach tiene que reconocer; lo dudoso se descarta.
 */
export const REAL_IT_ERRORS: {
  name: string;
  input: ErrorInput;
  expect: string[] | { ignored: string };
}[] = [
  {
    name: 'è dormito → ho dormito',
    input: it({
      type: 'fill_blank',
      stimulus: 'Sabato ___ dormito fino alle dieci.',
      expected: 'ho',
      options: ['ho', 'sono', 'hai', 'è'],
      response: option('è'),
    }),
    expect: ['it.aux_choice'],
  },
  {
    name: 'parlato con mia sorella (sin «ho» ni «ieri»)',
    input: it({
      type: 'translate_write',
      stimulus: 'Ayer hablé con mi hermana.',
      expected: 'Ieri ho parlato con mia sorella.',
      accepted: ['Ho parlato con mia sorella ieri.'],
      response: text('parlato con mia sorella'),
    }),
    expect: ['it.aux_missing', 'missing_word'],
  },
  {
    name: 'arriverechi → arrivederci',
    input: it({
      type: 'translate_write',
      stimulus: 'Adiós',
      expected: 'arrivederci',
      accepted: ['ciao'],
      response: text('arriverechi'),
    }),
    expect: ['it.spelling_c'],
  },
  {
    name: '«arrivederchi» para «Hasta pronto»: confunde arrivederci con a presto',
    input: it({
      type: 'translate_write',
      stimulus: 'Hasta pronto',
      expected: 'a presto',
      response: text('arrivederchi'),
    }),
    expect: ['confusion'],
  },
  {
    name: 'buongornp → buongiorno (tipeo)',
    input: it({
      type: 'translate_write',
      stimulus: 'Buenos días',
      expected: 'buongiorno',
      accepted: ['buon giorno'],
      response: text('buongornp'),
    }),
    expect: ['spelling'],
  },
  {
    name: 'buenabotte → buonanotte (el «ue» del español)',
    input: it({
      type: 'translate_write',
      stimulus: 'Te vas a dormir: «¡Buenas noches, mamá!»',
      expected: 'Buonanotte, mamma!',
      accepted: ['Buona notte, mamma!'],
      response: text('buenabotte mamma'),
    }),
    expect: ['it.spanish_leak'],
  },
  {
    name: '«prego» para «hasta pronto»',
    input: it({
      type: 'translate_write',
      stimulus: 'hasta pronto',
      expected: 'a presto',
      response: text('prego '),
    }),
    expect: ['confusion'],
  },
  {
    name: '«ns»: no es una respuesta',
    input: it({
      type: 'translate_write',
      stimulus: 'mucho gusto',
      expected: 'piacere',
      response: text('ns'),
    }),
    expect: { ignored: 'off_target' },
  },
  {
    name: '«come te ch»: cortada a mitad de palabra',
    input: it({
      type: 'translate_write',
      stimulus: '¿Cómo te llamas?',
      expected: 'Come ti chiami?',
      response: text('come te ch'),
    }),
    expect: { ignored: 'not_an_answer' },
  },
  {
    name: 'molto bene, y vos → e tu',
    input: it({
      type: 'translate_write',
      stimulus: 'Muy bien, ¿y tú?',
      expected: 'Molto bene, e tu?',
      response: text('molto bene, y vos '),
    }),
    expect: ['it.spanish_leak', 'it.spanish_leak'],
  },
  {
    name: '«ho letto» leído como presente',
    input: it({
      type: 'translation_choice',
      stimulus: 'ho letto',
      expected: 'leí',
      options: ['leí', 'yo leo', 'yo escribí', 'yo elegí'],
      response: option('yo leo'),
    }),
    expect: ['it.passato'],
  },
  {
    name: 'la spesa → el gasto',
    input: it({
      type: 'translation_choice',
      stimulus: 'la spesa',
      expected: 'las compras (de comida)',
      options: ['las compras (de comida)', 'el gasto', 'la cuenta', 'el precio'],
      response: option('el gasto'),
    }),
    expect: ['vocab_meaning'],
  },
  {
    name: 'arribederchi → arrivederci (chi y b/v)',
    input: it({
      type: 'translate_write',
      stimulus: 'Adiós',
      expected: 'arrivederci',
      accepted: ['ciao'],
      response: text('arribederchi'),
    }),
    expect: ['it.spelling_c', 'it.spelling_bv'],
  },
  {
    name: 'buonasera → buenos días',
    input: it({
      type: 'translation_choice',
      stimulus: 'buonasera',
      expected: 'buenas tardes (al saludar)',
      options: ['buenas tardes (al saludar)', 'buenos días', 'hasta pronto', 'adiós'],
      response: option('buenos días'),
    }),
    expect: ['vocab_meaning'],
  },
  {
    name: 'imagen del amanecer: buonasera por buongiorno',
    input: it({
      type: 'image_choice',
      stimulus: null,
      expected: 'buongiorno',
      options: ['buongiorno', 'buonanotte', 'buonasera', 'arrivederci'],
      response: option('buonasera'),
    }),
    expect: ['confusion'],
  },
  {
    name: '«bonacera» para «Buenos días»: escribió buonasera',
    input: it({
      type: 'translate_write',
      stimulus: 'Buenos días',
      expected: 'buongiorno',
      accepted: ['buon giorno'],
      response: text('bonacera '),
    }),
    expect: ['confusion'],
  },
  {
    name: '«bonchotmo»: otra cosa',
    input: it({
      type: 'translate_write',
      stimulus: 'Te vas a dormir: «¡Buenas noches, mamá!»',
      expected: 'Buonanotte, mamma!',
      accepted: ['Buona notte, mamma!'],
      response: text('bonchotmo'),
    }),
    expect: { ignored: 'off_target' },
  },
  {
    name: 'parejas: prego y piacere intercambiados',
    input: it({
      type: 'match_pairs',
      stimulus: null,
      expected: '',
      pairs: [
        { left: 'piacere', right: 'mucho gusto' },
        { left: 'prego', right: 'de nada' },
        { left: 'buonasera', right: 'buenas tardes (al saludar)' },
        { left: 'arrivederci', right: 'adiós' },
      ],
      response: pairs([
        { left: 'buonasera', right: 'buenas tardes (al saludar)' },
        { left: 'arrivederci', right: 'adiós' },
        { left: 'prego', right: 'mucho gusto' },
        { left: 'piacere', right: 'de nada' },
      ]),
    }),
    expect: ['confusion'],
  },
  {
    name: '«a presto» para «De nada»',
    input: it({
      type: 'translate_write',
      stimulus: 'De nada',
      expected: 'prego',
      response: text('a presto'),
    }),
    expect: ['confusion'],
  },
  {
    name: 'Anna è una amico (otra palabra)',
    input: it({
      type: 'fill_blank',
      stimulus: 'Anna è una ___.',
      expected: 'studentessa',
      options: ['studentessa', 'studente', 'amico', 'lui'],
      response: option('amico'),
    }),
    expect: ['confusion'],
  },
  {
    name: 'lei → él',
    input: it({
      type: 'translation_choice',
      stimulus: 'lei',
      expected: 'ella',
      options: ['ella', 'él', 'amiga', 'eres'],
      response: option('él'),
    }),
    expect: ['it.lui_lei'],
  },
  {
    name: 'escuchar: «tu sei» por «lui è»',
    input: it({
      type: 'listen_choice',
      stimulus: 'lui è',
      expected: 'lui è',
      options: ['lui è', 'lei è', 'tu sei', 'io sono'],
      response: option('tu sei'),
    }),
    expect: ['sound_alike'],
  },
  {
    name: 'parejas: sei y sono intercambiados',
    input: it({
      type: 'match_pairs',
      stimulus: null,
      expected: '',
      pairs: [
        { left: 'sono', right: 'soy' },
        { left: 'sei', right: 'eres' },
        { left: 'è', right: 'es' },
        { left: 'lei', right: 'ella' },
      ],
      response: pairs([
        { left: 'sei', right: 'soy' },
        { left: 'è', right: 'es' },
        { left: 'sono', right: 'eres' },
        { left: 'lei', right: 'ella' },
      ]),
    }),
    expect: ['it.verb_person'],
  },
  {
    name: 'tu sono anna → tu sei',
    input: it({
      type: 'translate_write',
      stimulus: '¿Tú eres Anna?',
      expected: 'Tu sei Anna?',
      accepted: ['Sei Anna?'],
      response: text('tu sono anna'),
    }),
    expect: ['it.verb_person'],
  },
  {
    name: 'la spesa → la cuenta',
    input: it({
      type: 'translation_choice',
      stimulus: 'la spesa',
      expected: 'las compras (de comida)',
      options: ['las compras (de comida)', 'el gasto', 'la cuenta', 'el precio'],
      response: option('la cuenta'),
    }),
    expect: ['vocab_meaning'],
  },
  {
    name: '«il trem» para «Tomé el tren»: le falta media frase',
    input: it({
      type: 'translate_write',
      stimulus: 'Tomé el tren.',
      expected: 'Ho preso il treno.',
      response: text('il trem'),
    }),
    expect: { ignored: 'off_target' },
  },
  {
    name: 'ho faccio → ho fatto',
    input: it({
      type: 'fill_blank',
      stimulus: 'Ho ___ la spesa al supermercato.',
      expected: 'fatto',
      options: ['fatto', 'faccio', 'preso', 'visto'],
      response: option('faccio'),
    }),
    expect: ['it.participle'],
  },
  {
    name: 'hanno → tenemos',
    input: it({
      type: 'translation_choice',
      stimulus: 'hanno',
      expected: 'tienen',
      options: ['tienen', 'tenemos', 'tiene', 'tienes'],
      response: option('tenemos'),
    }),
    expect: ['it.verb_person'],
  },
  {
    name: 'I miei amici ha parlato → hanno',
    input: it({
      type: 'fill_blank',
      stimulus: 'I miei amici ___ parlato tutto il giorno.',
      expected: 'hanno',
      options: ['hanno', 'abbiamo', 'ha', 'sono'],
      response: option('ha'),
    }),
    expect: ['it.verb_person'],
  },
];
