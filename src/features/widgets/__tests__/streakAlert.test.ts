import type { StringsDef } from '@/i18n';

import {
  STREAK_ALERT_FOXES,
  STREAK_ALERT_MESSAGES,
  alertWindow,
  buildStreakAlertTimeline,
  foxOfDay,
  liveActivityPlan,
  messageOfDay,
  streakAlertSyncKey,
  type StreakAlertTexts,
} from '../streakAlert';
import { streakAlertStrings } from '../streakAlertStrings';

const texts: StreakAlertTexts = {
  messages: ['m0', 'm1', 'm2', 'm3', 'm4'],
  calmDone: 'hecho',
  calmPending: 'pendiente',
  calmStart: 'empieza',
  expired: 'mañana',
  days: (n) => `${n} días`,
};

/** Hora local del teléfono (los tests corren con la zona de la máquina: todo es relativo a ella). */
const at = (y: number, m: number, d: number, h: number, min = 0) => new Date(y, m - 1, d, h, min);
const summary = (active_today: boolean, streak_days: number, streak_freezes = 0) => ({
  active_today,
  streak_days,
  streak_freezes,
  freeze_pending: 0,
});

describe('ventana de alerta', () => {
  it('termina en la medianoche local real y empieza 2 h antes', () => {
    const w = alertWindow(at(2027, 1, 20, 15, 30));
    expect(new Date(w.deadline)).toEqual(at(2027, 1, 21, 0));
    expect(w.deadline - w.from).toBe(2 * 3_600_000);
    expect(new Date(w.from)).toEqual(at(2027, 1, 20, 22));
  });
});

describe('rotación', () => {
  it('una ilustración distinta por día, en orden, estable todo el día', () => {
    const seq = ['2027-01-20', '2027-01-21', '2027-01-22', '2027-01-23', '2027-01-24'].map(foxOfDay);
    const n = STREAK_ALERT_FOXES.length;
    expect(n).toBe(4);
    expect(new Set(seq.slice(0, 4))).toEqual(
      new Set(['sad-hourglass', 'sad-please', 'sad-panic', 'sad-raincloud']),
    );
    const start = STREAK_ALERT_FOXES.indexOf(seq[0]!);
    expect(seq).toEqual(seq.map((_, k) => STREAK_ALERT_FOXES[(start + k) % n]));
    expect(foxOfDay('2027-01-20')).toBe(foxOfDay('2027-01-20'));
  });

  it('el mensaje cambia día a día y recorre los 5', () => {
    const days = Array.from({ length: 5 }, (_, k) => `2027-02-0${k + 1}`).map(messageOfDay);
    expect(new Set(days).size).toBe(STREAK_ALERT_MESSAGES);
    expect(messageOfDay('2027-02-01')).not.toBe(messageOfDay('2027-02-02'));
  });
});

describe('línea de tiempo del widget de bloqueo', () => {
  it('día pendiente con racha: discreto ahora y alerta a las 22 h, con el cronómetro hasta medianoche', () => {
    const t = buildStreakAlertTimeline({ summary: summary(false, 12), now: at(2027, 1, 20, 15), texts, days: 1 });
    expect(t.map((e) => [e.date.getTime(), e.props.mode])).toEqual([
      [at(2027, 1, 20, 15).getTime(), 'calm'],
      [at(2027, 1, 20, 22).getTime(), 'alert'],
    ]);
    const alert = t[1]!.props;
    expect(alert.days).toBe(12);
    expect(alert.deadline).toBe(at(2027, 1, 21, 0).getTime());
    expect(alert.from).toBe(at(2027, 1, 20, 22).getTime());
    expect(texts.messages).toContain(alert.message);
    expect(t[0]!.props.calm).toBe('pendiente');
  });

  it('ya dentro de las 2 h: alerta desde ahora', () => {
    const t = buildStreakAlertTimeline({ summary: summary(false, 3), now: at(2027, 1, 20, 22, 45), texts, days: 1 });
    expect(t.map((e) => e.props.mode)).toEqual(['alert']);
  });

  it('lección hecha: discreto, sin alerta ese día', () => {
    const t = buildStreakAlertTimeline({ summary: summary(true, 12), now: at(2027, 1, 20, 22, 30), texts, days: 1 });
    expect(t.map((e) => e.props.mode)).toEqual(['calm']);
    expect(t[0]!.props.calm).toBe('hecho');
  });

  it('sin racha no hay nada que salvar: nunca alerta', () => {
    const t = buildStreakAlertTimeline({ summary: summary(false, 0), now: at(2027, 1, 20, 23), texts, days: 2 });
    expect(t.every((e) => e.props.mode === 'calm')).toBe(true);
    expect(t[0]!.props.calm).toBe('empieza');
  });

  it('programa los días siguientes sin abrir la app: medianoche discreta y alerta a las 22 h', () => {
    const t = buildStreakAlertTimeline({ summary: summary(true, 12), now: at(2027, 1, 20, 18), texts, days: 2 });
    expect(t.map((e) => [e.date.getTime(), e.props.mode, e.props.days])).toEqual([
      [at(2027, 1, 20, 18).getTime(), 'calm', 12],
      // Mañana sin actividad nueva: la racha sigue (hoy se hizo) y queda pendiente.
      [at(2027, 1, 21, 0).getTime(), 'calm', 12],
      [at(2027, 1, 21, 22).getTime(), 'alert', 12],
    ]);
  });
});

describe('Live Activity', () => {
  const image = Object.fromEntries(STREAK_ALERT_FOXES.map((fox) => [fox, `file://${fox}.png`]));

  it('se muestra sólo en las últimas 2 h, con racha y el día pendiente', () => {
    expect(liveActivityPlan(summary(false, 5), at(2027, 1, 20, 21, 59), texts, image).action).toBe('end');
    const plan = liveActivityPlan(summary(false, 5), at(2027, 1, 20, 22, 30), texts, image);
    expect(plan.action).toBe('show');
    if (plan.action === 'show') {
      expect(plan.props.days).toBe(5);
      expect(plan.props.deadline).toBe(at(2027, 1, 21, 0).getTime());
      expect(plan.props.image).toBe(`file://${foxOfDay('2027-01-20')}.png`);
    }
  });

  it('un protector que cubre el día no deja decir que la racha se corta', () => {
    const night = at(2027, 1, 20, 23);
    const s = (freezes: number, freeze_pending: number) => ({ ...summary(false, 5, freezes), freeze_pending });
    expect(liveActivityPlan(s(1, 0), night, texts, image).action).toBe('end');
    expect(liveActivityPlan(s(2, 1), night, texts, image).action).toBe('end');
    // El que tiene se gastó en ayer.
    expect(liveActivityPlan(s(1, 1), night, texts, image).action).toBe('show');
    const widget = buildStreakAlertTimeline({ summary: s(1, 0), now: night, texts, days: 1 });
    expect(widget.map((e) => e.props.mode)).toEqual(['calm']);
  });

  it('se cierra al completar la lección o sin racha', () => {
    expect(liveActivityPlan(summary(true, 5), at(2027, 1, 20, 23), texts, image).action).toBe('end');
    expect(liveActivityPlan(summary(false, 0), at(2027, 1, 20, 23), texts, image).action).toBe('end');
  });
});

describe('sincronización', () => {
  it('la clave cambia con lo que se ve y no con la hora del mismo día', () => {
    const base = { summary: summary(false, 5), texts };
    const a = streakAlertSyncKey({ ...base, now: at(2027, 1, 20, 10) }, 'es');
    expect(streakAlertSyncKey({ ...base, now: at(2027, 1, 20, 23) }, 'es')).toBe(a);
    expect(streakAlertSyncKey({ ...base, summary: summary(true, 5), now: at(2027, 1, 20, 10) }, 'es')).not.toBe(a);
    expect(streakAlertSyncKey({ ...base, now: at(2027, 1, 21, 10) }, 'es')).not.toBe(a);
  });
});

describe('textos', () => {
  it('5 mensajes y textos discretos en los 5 idiomas', () => {
    const def = streakAlertStrings as unknown as StringsDef<StreakAlertTexts>;
    for (const lang of ['es', 'en', 'pt-BR', 'it', 'fr'] as const) {
      expect(def[lang].messages).toHaveLength(STREAK_ALERT_MESSAGES);
      for (const k of ['calmDone', 'calmPending', 'calmStart', 'expired'] as const) {
        expect(def[lang][k].length).toBeGreaterThan(3);
      }
      expect(def[lang].days(1)).not.toBe(def[lang].days(2));
    }
    expect(def.es.messages).toContain('¡Tu zorro te necesita!');
  });
});
