import { chinesePrompt, neutralPrompt } from '../neutralPrompt';

describe('neutralPrompt', () => {
  it.each([
    ['Uní cada palabra con su significado', 'Une cada palabra con su significado'],
    ['Escuchá y elegí lo que oís', 'Escucha y elige lo que oyes'],
    ['Completá la frase', 'Completa la frase'],
    ['Escribí la palabra completa', 'Escribe la palabra completa'],
    ['Traducí al inglés', 'Traduce al inglés'],
    ['Ordená las palabras', 'Ordena las palabras'],
    ['Escuchá y respondé.', 'Escucha y responde.'],
    ['Leé el texto y respondé.', 'Lee el texto y responde.'],
    ['Respondé en pinyin', 'Responde en pinyin'],
    ['Escuchá y elegí el tono correcto', 'Escucha y elige el tono correcto'],
  ])('%s → %s', (voseo, tuteo) => {
    expect(neutralPrompt(voseo)).toBe(tuteo);
  });

  it('no toca lo que ya está en tuteo ni otros idiomas', () => {
    for (const s of [
      'Une cada palabra con su significado',
      'Ouça e escolha o que você ouve',
      'Listen and choose what you hear',
      'Escreva a palavra completa',
      '¿Qué muestra la imagen?',
      'Unión y oído',
    ]) {
      expect(neutralPrompt(s)).toBe(s);
    }
  });
});

describe('chinesePrompt', () => {
  it('«en pinyin» pasa a «en chino»: se responde eligiendo caracteres', () => {
    expect(chinesePrompt('Escribe en pinyin')).toBe('Escribe en chino');
    expect(chinesePrompt('Responde en pinyin')).toBe('Responde en chino');
    expect(chinesePrompt(neutralPrompt('Respondé en pinyin'))).toBe('Responde en chino');
    // Lo demás queda igual (los ejercicios de tonos hablan del pinyin a propósito).
    expect(chinesePrompt('Elige el pinyin correcto')).toBe('Elige el pinyin correcto');
  });
});
