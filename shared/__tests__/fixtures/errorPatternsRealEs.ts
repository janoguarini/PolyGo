import type { ErrorInput } from '../../errorPatterns';

/** Error de español para angloparlantes. */
const es = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'es', source: 'en', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;

/**
 * Errores REALES de producción (2026-12-02, curso de español, primer intento, anonimizados: sólo el
 * ejercicio y la respuesta). Había uno solo; el resto de las reglas sale de casos típicos.
 */
export const REAL_ES_ERRORS: {
  name: string;
  input: ErrorInput;
  expect: string[] | { ignored: string };
}[] = [
  {
    name: '«si, gracias» para «Yes, please.»',
    input: es({
      type: 'translate_write',
      stimulus: 'Yes, please.',
      expected: 'Sí, por favor.',
      response: text('si, gracias'),
    }),
    expect: ['confusion'],
  },
];
