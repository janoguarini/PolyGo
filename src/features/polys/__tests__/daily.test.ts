import { POLYS_DAILY, comboCandidates, comboDominates } from '@shared/polysDaily';

import { buildWeek } from '@/features/missions/weekChests';
import { missionStrings } from '@/features/missions/strings';
import type { StringsDef } from '@/i18n';

import { polysEarnedProps } from '../analytics';
import { isCapped, newlyCapped, type PolyDailyBuckets } from '../daily';
import { polysDailyStrings } from '../dailyStrings';

const day = (
  lessons: number,
  ranked: number,
  missions: number,
  date = '2027-01-20',
): PolyDailyBuckets => ({
  day: date,
  resets_at: 0,
  lessons: { earned: lessons, cap: 50 },
  ranked: { earned: ranked, cap: 50 },
  missions: { earned: missions, cap: 50 },
  total: { earned: lessons + ranked + missions, cap: 150 },
});

describe('newlyCapped', () => {
  it('avisa sólo lo que llegó al máximo entre dos lecturas del mismo día', () => {
    expect(newlyCapped(day(40, 48, 0), day(50, 50, 10))).toEqual(['lessons', 'ranked']);
    expect(newlyCapped(day(50, 10, 0), day(50, 16, 0))).toEqual([]);
  });

  it('sin lectura previa o con día nuevo no avisa (abrir la app ya en el tope no repite el aviso)', () => {
    expect(newlyCapped(undefined, day(50, 50, 50))).toEqual([]);
    expect(newlyCapped(day(10, 0, 0, '2027-01-19'), day(50, 0, 0))).toEqual([]);
    expect(newlyCapped(day(10, 0, 0), undefined)).toEqual([]);
  });

  it('isCapped', () => {
    expect(isCapped({ earned: 50, cap: 50 })).toBe(true);
    expect(isCapped({ earned: 49, cap: 50 })).toBe(false);
    expect(isCapped({ earned: 0, cap: 0 })).toBe(false);
  });
});

describe('misiones v2', () => {
  it('la combinada (3 lecciones + 3 Ranked) domina a cualquier par', () => {
    const all = POLYS_DAILY.missions.combo.find((c) => c.id === 'combo_3_3')!;
    for (const l of POLYS_DAILY.missions.learn) {
      for (const c of POLYS_DAILY.missions.compete) {
        expect(comboDominates(all, l) && comboDominates(all, c)).toBe(true);
        expect(comboCandidates(l, c).length).toBeGreaterThan(0);
      }
    }
  });

  it('el presupuesto de misiones se cubre exacto: 10 + 10 + 30 = 50', () => {
    const r = POLYS_DAILY.missions.rewards;
    expect(r.learn + r.compete + r.combo).toBe(POLYS_DAILY.caps.missions);
    expect(
      POLYS_DAILY.caps.lessons + POLYS_DAILY.caps.ranked + POLYS_DAILY.caps.missions,
    ).toBe(POLYS_DAILY.caps.total);
  });

  it('cada meta y cada ranura tienen texto en los 5 idiomas', () => {
    const def = missionStrings as unknown as StringsDef<{
      goal: (m: string, n: number) => string;
      slot: Record<string, string>;
    }>;
    const metrics = new Set(
      [
        ...POLYS_DAILY.missions.learn,
        ...POLYS_DAILY.missions.compete,
        ...POLYS_DAILY.missions.combo,
      ].flatMap((t) => t.goals.map((g) => g.metric)),
    );
    for (const lang of ['es', 'en', 'pt-BR', 'it', 'fr'] as const) {
      const t = def[lang];
      for (const m of metrics) {
        for (const n of [1, 3]) {
          const text = t.goal(m, n);
          expect(typeof text).toBe('string');
          expect(text.length).toBeGreaterThan(3);
        }
      }
      for (const slot of ['learn', 'compete', 'combo']) expect(t.slot[slot]).toBeTruthy();
      const d = (polysDailyStrings as unknown as StringsDef<{ buckets: Record<string, string> }>)[
        lang
      ];
      for (const b of ['lessons', 'ranked', 'missions']) expect(d.buckets[b]).toBeTruthy();
    }
    expect(def.es.goal('review', 2)).toBe('Haz 2 repasos');
    expect(def.es.goal('lessons', 3)).toBe('Completa 3 lecciones');
  });
});

describe('semana del cofre con la economía v2', () => {
  it('el protector semanal (marca con 0 Polys) cuenta como cobrado', () => {
    const week = buildWeek('2027-01-20', [{ reason: 'weekly', ref: '2027-03', amount: 0 }]);
    expect(week.weeklyBonus).toBe(0);
    expect(week.weeklyBonus !== null).toBe(true);
  });
});

describe('evento polys_earned', () => {
  it('suma por categoría, sin refs, y manda lo acumulado del día', () => {
    const props = polysEarnedProps(
      [
        { reason: 'lesson', ref: 'en-a1-u1-l1', amount: 10 },
        { reason: 'review', ref: 's1', amount: 5 },
        { reason: 'ranked_match', ref: 'b1', amount: 6 },
        { reason: 'mission', ref: '2027-01-20:combo:combo_2_2', amount: 30 },
        { reason: 'unit', ref: 'u1', amount: 20 },
      ],
      day(15, 6, 30),
    );
    expect(props).toEqual({
      lessons: 15,
      ranked: 6,
      missions: 30,
      outside: 20,
      amount: 71,
      day_lessons: 15,
      day_ranked: 6,
      day_missions: 30,
      day_total: 51,
    });
    expect(JSON.stringify(props)).not.toContain('en-a1');
  });
});
