import type { ErrorInput } from '../../errorPatterns';

/** Error de francés para hispanohablantes. */
const fr = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'fr', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;

/**
 * Errores REALES de producción (2026-12-02, curso de francés, primer intento, anonimizados: sólo el
 * ejercicio y la respuesta). Todos de la unidad de saludos.
 */
export const REAL_FR_ERRORS: {
  name: string;
  input: ErrorInput;
  expect: string[] | { ignored: string };
}[] = [
  {
    name: '«Bonsoir» por «Salut»',
    input: fr({
      type: 'fill_blank',
      stimulus: '___, Hugo!',
      expected: 'Salut',
      options: ['Salut', 'Monsieur', 'Madame', 'Bonsoir'],
      response: option('Bonsoir'),
    }),
    expect: ['confusion'],
  },
  {
    name: '«bonjour monseneur» para «Adiós, señor»',
    input: fr({
      type: 'translate_write',
      stimulus: 'Adiós, señor.',
      expected: 'Au revoir, monsieur.',
      response: text('bonjour monseneur'),
    }),
    expect: ['confusion'],
  },
  {
    name: '«bom dia bonasera»: otro idioma',
    input: fr({
      type: 'translate_write',
      stimulus: 'Buenos días, señora.',
      expected: 'Bonjour, madame.',
      response: text('bom dia bonasera'),
    }),
    expect: { ignored: 'off_target' },
  },
  {
    name: '«salut monsier» para «Adiós, señor»',
    input: fr({
      type: 'translate_write',
      stimulus: 'Adiós, señor.',
      expected: 'Au revoir, monsieur.',
      response: text('salut monsier'),
    }),
    expect: ['confusion'],
  },
  {
    name: '«de foir» para «De rien»: no recordaba la expresión',
    input: fr({
      type: 'short_answer',
      stimulus: 'Merci beaucoup!',
      expected: 'De rien.',
      accepted: ['De rien!'],
      response: text('de foir'),
    }),
    expect: { ignored: 'off_target' },
  },
];
