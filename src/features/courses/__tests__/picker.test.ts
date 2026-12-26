import { courseByCode, type CourseDef } from '@shared/courses';
import type { LanguageStatus } from '@shared/languages';

import { INTERFACE_LANGUAGES } from '@/i18n';

import {
  SOURCE_FOR_INTERFACE,
  buildCoursePicker,
  initiallyOpen,
  levelRange,
  toggleSection,
  type PickerInput,
} from '../picker';

/** Inglés para hablantes de portugués, italiano y francés (publicados el 2026-11-27). */
const NEW = ['en-from-pt', 'en-from-it', 'en-from-fr'];

/** Desde español, además de los cinco de siempre: el alemán y el japonés (versión 1.0). */
const FROM_ES = [
  'en-from-es',
  'fr-from-es',
  'it-from-es',
  'pt-from-es',
  'zh-from-es',
  'de-from-es',
  'ja-from-es',
];
/** Desde inglés: el español y los cursos para angloparlantes (versión 1.0). */
const FROM_EN = [
  'es-from-en',
  'fr-from-en',
  'pt-from-en',
  'it-from-en',
  'zh-from-en',
  'de-from-en',
  'ja-from-en',
];
/** Cursos para francófonos (versión 1.0), después del inglés. */
const FOR_FR = ['es-from-fr', 'it-from-fr', 'pt-from-fr', 'zh-from-fr', 'ja-from-fr', 'de-from-fr'];
const FROM_FR = ['en-from-fr', ...FOR_FR];
/** Cursos para lusófonos (2026-12-26), después del inglés. */
const FOR_PT = ['es-from-pt', 'fr-from-pt', 'it-from-pt', 'zh-from-pt', 'de-from-pt', 'ja-from-pt'];
const FROM_PT = ['en-from-pt', ...FOR_PT];
/** Cursos para italohablantes (2026-12-26), después del inglés. */
const FOR_IT = ['es-from-it', 'fr-from-it', 'pt-from-it', 'zh-from-it', 'de-from-it', 'ja-from-it'];
const FROM_IT = ['en-from-it', ...FOR_IT];

function withStatus<T>(codes: string[], status: LanguageStatus, run: () => T): T {
  const courses = codes.map((c) => courseByCode(c) as CourseDef & { status?: LanguageStatus });
  const before = courses.map((c) => c.status);
  for (const c of courses) c.status = status;
  try {
    return run();
  } finally {
    courses.forEach((c, i) => (c.status = before[i]));
  }
}

const view = (input: PickerInput) =>
  buildCoursePicker(input).map((s) => ({
    source: s.source,
    expanded: s.expanded,
    codes: s.courses.map((c) => c.course.code),
  }));

describe('selector de cursos agrupado por idioma de origen', () => {
  it('cada idioma de interfaz corresponde a un origen', () => {
    expect(INTERFACE_LANGUAGES.map((ui) => SOURCE_FOR_INTERFACE[ui])).toEqual([
      'es',
      'en',
      'pt',
      'it',
      'fr',
    ]);
  });

  it('interfaz en español: primero (y abierta) la de hispanohablantes; las demás debajo, cerradas', () => {
    expect(view({ ui: 'es' })).toEqual([
      { source: 'es', expanded: true, codes: FROM_ES },
      { source: 'en', expanded: false, codes: FROM_EN },
      { source: 'pt', expanded: false, codes: FROM_PT },
      { source: 'it', expanded: false, codes: FROM_IT },
      { source: 'fr', expanded: false, codes: FROM_FR },
    ]);
  });

  it('interfaz en inglés: primero la de angloparlantes', () => {
    expect(view({ ui: 'en' }).map((s) => [s.source, s.expanded])).toEqual([
      ['en', true],
      ['es', false],
      ['pt', false],
      ['it', false],
      ['fr', false],
    ]);
  });

  it('cada interfaz pone su origen arriba y el resto en orden', () => {
    expect(view({ ui: 'pt-BR' }).map((s) => [s.source, s.expanded, s.codes])).toEqual([
      ['pt', true, FROM_PT],
      ['es', false, FROM_ES],
      ['en', false, FROM_EN],
      ['it', false, FROM_IT],
      ['fr', false, FROM_FR],
    ]);
    expect(view({ ui: 'it' }).map((s) => s.source)).toEqual(['it', 'es', 'en', 'pt', 'fr']);
    expect(view({ ui: 'fr' }).map((s) => s.source)).toEqual(['fr', 'es', 'en', 'pt', 'it']);
    // La sección de la interfaz es la primera y la que se abre (en francés, con el inglés primero).
    expect(view({ ui: 'fr' })[0]).toMatchObject({
      source: 'fr',
      expanded: true,
      codes: FROM_FR,
    });
    // También en italiano: es la primera y la que se abre.
    expect(view({ ui: 'it' })[0]).toMatchObject({
      source: 'it',
      expanded: true,
      codes: FROM_IT,
    });
    expect(view({ ui: 'es' }).map((s) => s.source)).toEqual(['es', 'en', 'pt', 'it', 'fr']);
    // Niveles por curso: el inglés para hablantes de portugués llega a B2.
    const pt = buildCoursePicker({ ui: 'pt-BR' })[0]!.courses[0]!;
    expect(levelRange(pt.levels)).toBe('A1–B2');
  });

  it('una sección sin cursos no aparece; si es la de la interfaz, se abre la primera que quede', () => {
    // Sin el inglés para pt / it / fr ni los cursos para francófonos, lusófonos e italohablantes, esas tres secciones quedan vacías.
    withStatus([...NEW, ...FOR_FR, ...FOR_PT, ...FOR_IT], 'hidden', () => {
      for (const ui of ['pt-BR', 'it', 'fr'] as const) {
        expect(view({ ui }).map((s) => [s.source, s.expanded])).toEqual([
          ['es', true],
          ['en', false],
        ]);
      }
    });
  });

  it('nunca muestra cursos ocultos ni «Próximamente»; los beta, sólo a testers', () => {
    withStatus(NEW, 'hidden', () => {
      for (const ui of INTERFACE_LANGUAGES) {
        for (const isTester of [false, true]) {
          const codes = view({ ui, isTester }).flatMap((s) => s.codes);
          for (const code of NEW) expect(codes).not.toContain(code);
        }
      }
    });
    withStatus(FROM_PT, 'soon', () =>
      expect(view({ ui: 'pt-BR', isTester: true }).map((s) => s.source)).not.toContain('pt'),
    );
    withStatus(FROM_PT, 'beta', () => {
      expect(view({ ui: 'pt-BR' }).map((s) => s.source)).not.toContain('pt');
      expect(view({ ui: 'pt-BR', isTester: true })[0]).toEqual({
        source: 'pt',
        expanded: true,
        codes: FROM_PT,
      });
    });
  });

  it('marca tus cursos y el activo', () => {
    const sections = buildCoursePicker({
      ui: 'es',
      mine: new Set(['it-from-es', 'es-from-en']),
      activeCode: 'en-from-es',
    });
    const flags = sections.flatMap((s) =>
      s.courses.map((c) => [c.course.code, c.mine, c.active] as const),
    );
    expect(flags).toEqual([
      ['en-from-es', true, true],
      ['fr-from-es', false, false],
      ['it-from-es', true, false],
      ['pt-from-es', false, false],
      ['zh-from-es', false, false],
      ['de-from-es', false, false],
      ['ja-from-es', false, false],
      ['es-from-en', true, false],
      ...FROM_EN.slice(1).map((code) => [code, false, false]),
      ...FROM_PT.map((code) => [code, false, false]),
      ...FROM_IT.map((code) => [code, false, false]),
      ...FROM_FR.map((code) => [code, false, false]),
    ]);
  });

  it('acordeón: sólo la primera abierta al empezar; se abren y cierran por separado', () => {
    const sections = buildCoursePicker({ ui: 'es' });
    let open = initiallyOpen(sections);
    expect([...open]).toEqual(['es']);
    open = toggleSection(open, 'en');
    expect([...open].sort()).toEqual(['en', 'es']);
    open = toggleSection(open, 'es');
    expect([...open]).toEqual(['en']);
    open = toggleSection(open, 'en');
    expect(open.size).toBe(0);
  });

  it('rango de niveles', () => {
    expect(levelRange(['A1', 'A2'])).toBe('A1–A2');
    expect(levelRange(['A1'])).toBe('A1');
    expect(levelRange([])).toBe('');
  });
});
