import {
  COACH_EVIDENCE,
  coachSessionPlan,
  diagnose,
  errorJourney,
  sessionMix,
  parseCoachUnits,
  pickCoachReview,
} from '../coach';
import {
  buildFocusPlan,
  parseFocusRequest,
  type FocusCandidate,
  type TopicUnit,
} from '../focusReview';
import { COACH } from '../plus';

const unit = (id: string): TopicUnit => ({ id, level: 'A1', title: `Unidad ${id}`, emoji: '📘' });

let n = 0;
const word = (unitId: string, seen: number, wrong: number, stage = 2): FocusCandidate => ({
  word: { id: `w${++n}`, unit_id: unitId },
  stage,
  seenCount: seen,
  incorrectCount: wrong,
  nextReviewAt: null,
  items: [
    {
      item_id: `i${n}`,
      dimension: 'vocabulary',
      rung: 'recognition',
      option_count: 4,
      last_presented_at: null,
    },
  ],
});

describe('diagnóstico del Coach', () => {
  it('con poca evidencia no afirma nada (mensaje neutral)', () => {
    const d = diagnose([unit('u1')], [word('u1', 5, 4), word('u1', 5, 4)]);
    expect(d).toEqual({
      status: 'insufficient_data',
      studied: 2,
      needed: COACH_EVIDENCE.minStudiedWords,
    });
  });

  it('detecta las unidades débiles con números reales y propone la sesión (errores + refuerzo)', () => {
    const entries = [
      // u1: muchos errores.
      word('u1', 6, 3),
      word('u1', 5, 2),
      word('u1', 4, 2),
      // u2: perfecta.
      word('u2', 6, 0, 4),
      word('u2', 6, 0, 4),
      word('u2', 6, 0, 4),
      // u3: un error aislado (no alcanza para llamarla débil).
      word('u3', 6, 1),
      word('u3', 6, 0),
      word('u3', 6, 0),
    ];
    const d = diagnose([unit('u1'), unit('u2'), unit('u3')], entries);
    expect(d.status).toBe('ok');
    if (d.status !== 'ok') return;
    expect(d.weak.map((a) => a.unit.id)).toEqual(['u1']);
    expect(d.weak[0]).toMatchObject({ studied: 3, seen: 15, mistakes: 7, struggling: 3 });
    expect(d.strong.map((a) => a.unit.id)).toContain('u2');
    // Sólo las de u1 (las 3 tienen errores; el plan después suma unidades si no llega al mínimo).
    expect(d.exercises).toBe(3);
    expect(d.exercises).toBeLessThanOrEqual(COACH.sessionSize);
    expect(d.minutes.low).toBeGreaterThanOrEqual(1);
  });

  it('sin errores repetidos: «vas bien», sin inventar debilidades', () => {
    const entries = Array.from({ length: 9 }, (_, i) => word(`u${i % 3}`, 5, 0, 3));
    const d = diagnose([unit('u0'), unit('u1'), unit('u2')], entries);
    expect(d.status).toBe('all_good');
  });

  it('nunca más de 3 áreas', () => {
    const units = ['a', 'b', 'c', 'd', 'e'].map(unit);
    const entries = units.flatMap((u) => [word(u.id, 4, 3), word(u.id, 4, 3), word(u.id, 4, 3)]);
    const d = diagnose(units, entries);
    expect(d.status === 'ok' && d.weak.length).toBe(COACH.maxAreas);
  });
});

describe('selección de la sesión', () => {
  it('primero los errores de las unidades pedidas (por turnos) y después el refuerzo', () => {
    const entries = [
      word('a', 4, 3),
      word('a', 4, 2),
      word('a', 4, 1),
      word('b', 4, 3),
      word('b', 4, 0, 4), // sin errores: refuerzo de una unidad pedida
      word('c', 4, 3), // otra unidad: nunca entra (la base lo rechazaría)
    ];
    const picked = pickCoachReview(entries, ['a', 'b']);
    expect(picked.map((e) => e.word.unit_id)).toEqual(['a', 'b', 'a', 'a', 'b']);
    expect(picked.slice(0, 4).every((e) => e.incorrectCount > 0)).toBe(true);
    expect(pickCoachReview(entries, ['a', 'b'], 2)).toHaveLength(2);
  });

  it('con un solo error, la sesión igual llega al mínimo con palabras flojas', () => {
    const entries = [
      word('a', 4, 2),
      ...Array.from({ length: 14 }, (_, i) => word(i < 7 ? 'a' : 'b', 3, 0, i % 4)),
    ];
    // La unidad sola tiene 8 palabras: el refuerzo empieza por las más flojas (etapa más baja).
    const picked = pickCoachReview(entries, ['a']);
    expect(picked).toHaveLength(8);
    expect(picked[0]!.incorrectCount).toBe(2);
    expect(picked[1]!.stage).toBe(0);
    // El plan suma la otra unidad estudiada para llegar al mínimo de la sesión.
    const plan = coachSessionPlan(diagnose([unit('a'), unit('b')], entries), entries);
    expect(plan?.unitIds).toEqual(['a', 'b']);
    expect(plan!.exercises).toBe(COACH.sessionSize);
    expect(plan!.exercises).toBeGreaterThanOrEqual(COACH.minSession);
  });

  it('el plan del servidor marca los ítems con el motivo coach y respeta el tope', () => {
    const entries = Array.from({ length: 12 }, () => word('a', 4, 2));
    const plan = buildFocusPlan(
      { now: new Date().toISOString(), words: entries, seed: 's' },
      { kind: 'coach', unit_ids: ['a'] },
    );
    expect(plan.capacity).toBe(COACH.sessionSize);
    expect(plan.items).toHaveLength(COACH.sessionSize);
    expect(plan.items.every((i) => i.reason === 'coach')).toBe(true);
  });
});

describe('pedido de Coach', () => {
  it('valida las unidades', () => {
    expect(parseCoachUnits(['a1-u01', 'a1-u02'])).toEqual(['a1-u01', 'a1-u02']);
    expect(parseCoachUnits([])).toBeNull();
    expect(parseCoachUnits(['a', 'b', 'c', 'd'])).toBeNull();
    expect(parseCoachUnits(['a', 'a'])).toBeNull();
    expect(parseCoachUnits(['a b'])).toBeNull();
    expect(parseCoachUnits('a')).toBeNull();
    expect(parseFocusRequest({ kind: 'coach', unit_ids: ['a1-u01'] })).toEqual({
      kind: 'coach',
      unit_ids: ['a1-u01'],
    });
    expect(parseFocusRequest({ kind: 'coach' })).toBeNull();
  });
});

describe('sesión propuesta', () => {
  it('con áreas débiles: foco en esas unidades', () => {
    const units = [unit('x'), unit('y')];
    const entries = [
      word('x', 4, 3),
      word('x', 4, 3),
      word('x', 4, 3),
      word('y', 4, 0, 4),
      word('y', 4, 0, 4),
      word('y', 4, 0, 4),
      word('y', 4, 0, 4),
      word('y', 4, 0, 4),
    ];
    const plan = coachSessionPlan(diagnose(units, entries), entries);
    // x sola no llega a 10: se suma y. Las 3 de x con errores y las 5 de y de refuerzo (8).
    expect(plan).toMatchObject({ kind: 'focus', unitIds: ['x', 'y'], exercises: 8 });
  });

  it('sin áreas débiles pero con errores sueltos: mantenimiento con esas unidades', () => {
    const units = [unit('p'), unit('q')];
    const entries = [
      word('p', 6, 1),
      ...Array.from({ length: 4 }, () => word('p', 6, 0, 4)),
      ...Array.from({ length: 4 }, () => word('q', 6, 0, 4)),
    ];
    const d = diagnose(units, entries);
    expect(d.status).toBe('all_good');
    expect(coachSessionPlan(d, entries)).toMatchObject({
      kind: 'maintenance',
      unitIds: ['p', 'q'],
      exercises: 9,
    });
  });

  it('sin errores: nada que entrenar', () => {
    const units = [unit('r')];
    const entries = Array.from({ length: 9 }, () => word('r', 5, 0, 4));
    expect(coachSessionPlan(diagnose(units, entries), entries)).toBeNull();
  });
});

describe('recorrido de tus errores', () => {
  const NOW = Date.parse('2026-12-01T12:00:00Z');
  const at = (days: number) => new Date(NOW + days * 86_400_000).toISOString();
  const e = (id: string, stage: number, wrong: number, next: string | null, seen = 4) => ({
    word: { id, unit_id: 'u' },
    stage,
    seenCount: seen,
    incorrectCount: wrong,
    nextReviewAt: next,
  });

  it('separa por eliminar, en control y eliminados (con el estado real del repaso espaciado)', () => {
    const j = errorJourney(
      [
        e('a', 0, 3, at(0)),
        e('b', 0, 1, at(0)),
        e('c', 1, 2, at(1)),
        e('d', 2, 1, at(-1)), // control vencido
        e('f', 3, 2, at(21)),
        e('g', 2, 0, at(3)), // nunca la fallaste: no es un error
        e('h', 0, 2, at(0), 0), // sin vistas: no cuenta
      ],
      NOW,
    );
    expect(j.toFix.map((x) => x.word.id)).toEqual(['a', 'b']);
    expect(j.inCheck.map((x) => x.word.id)).toEqual(['d', 'c']);
    expect(j.eliminated.map((x) => x.word.id)).toEqual(['f']);
    expect(j.total).toBe(5);
    expect(j.checksDue).toBe(1);
    expect(j.nextCheck).toEqual({ days: 1, count: 1 });
  });

  it('cuenta la mezcla de la sesión: errores, controles y refuerzo', () => {
    expect(
      sessionMix([e('a', 0, 2, null), e('b', 1, 1, null), e('c', 2, 0, null), e('d', 0, 0, null)]),
    ).toEqual({ errors: 1, checks: 1, boost: 2 });
  });
});
