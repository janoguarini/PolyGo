import {
  activeTrialOf,
  offerTrialDays,
  trialDaysOf,
  trialEnding,
  trialNoticeAt,
  trialTimeline,
} from '../trial';

const intro = { price: 0, cycles: 1, periodUnit: 'DAY', periodNumberOfUnits: 7 };
const trial = { endsAt: '2027-01-04T15:00:00.000Z', willRenew: true, productId: 'm' };
const at = (iso: string) => Date.parse(iso);

describe('días gratis de la tienda', () => {
  it('iPhone: sólo si la tienda confirmó que le corresponde y el precio de entrada es 0', () => {
    expect(trialDaysOf({ introPrice: intro }, 'ios', true)).toBe(7);
    expect(
      trialDaysOf(
        { introPrice: { ...intro, periodUnit: 'WEEK', periodNumberOfUnits: 1 } },
        'ios',
        true,
      ),
    ).toBe(7);
    expect(trialDaysOf({ introPrice: intro }, 'ios', false)).toBeNull();
    expect(trialDaysOf({ introPrice: { ...intro, price: 0.99 } }, 'ios', true)).toBeNull();
    expect(trialDaysOf({ introPrice: null }, 'ios', true)).toBeNull();
  });

  it('Android: la fase gratis que entrega Google Play', () => {
    const option = (unit: string, value: number) => ({
      defaultOption: { freePhase: { billingPeriod: { unit, value } } },
    });
    expect(trialDaysOf(option('DAY', 7), 'android', false)).toBe(7);
    expect(trialDaysOf(option('WEEK', 1), 'android', false)).toBe(7);
    expect(trialDaysOf(option('UNKNOWN', 1), 'android', false)).toBeNull();
    expect(trialDaysOf({ defaultOption: { freePhase: null } }, 'android', true)).toBeNull();
    expect(trialDaysOf({ introPrice: intro }, 'android', true)).toBeNull();
  });

  it('sin prueba en ningún plan, no hay nada que prometer', () => {
    expect(offerTrialDays(null)).toBeNull();
    expect(offerTrialDays({ monthly: null, annual: null, removeAds: null })).toBeNull();
    expect(trialTimeline({ trialDays: null }, new Date())).toBeNull();
  });

  it('línea de tiempo: aviso a los 5 días y cobro a los 7', () => {
    const line = trialTimeline({ trialDays: 7 }, new Date(2026, 11, 28, 22))!;
    expect(line).toMatchObject({ days: 7, remindIn: 5 });
    expect(line.chargeOn).toEqual(new Date(2027, 0, 4));
    expect(trialTimeline({ trialDays: 2 }, new Date())?.remindIn).toBeNull();
  });
});

describe('prueba en curso', () => {
  const info = (periodType: string) => ({
    entitlements: {
      active: {
        polygo_pro: {
          periodType,
          expirationDate: trial.endsAt,
          willRenew: true,
          productIdentifier: 'm',
        },
      },
    },
  });
  it('sólo si el período es de prueba; pagada, no', () => {
    expect(activeTrialOf(info('TRIAL'), 'polygo_pro')).toEqual(trial);
    expect(activeTrialOf(info('NORMAL'), 'polygo_pro')).toBeNull();
    expect(activeTrialOf(info('INTRO'), 'polygo_pro')).toBeNull();
    expect(activeTrialOf({ entitlements: { active: {} } }, 'polygo_pro')).toBeNull();
  });

  it('avisa desde 2 días antes y hasta el cobro; si canceló, nunca', () => {
    expect(trialEnding(trial, at('2027-01-02T14:59:00Z'))).toBe(false);
    expect(trialEnding(trial, at('2027-01-02T15:00:00Z'))).toBe(true);
    expect(trialEnding(trial, at('2027-01-04T15:00:00Z'))).toBe(false);
    expect(trialEnding({ ...trial, willRenew: false }, at('2027-01-03T15:00:00Z'))).toBe(false);
  });

  it('la notificación cae de día y nunca si canceló o ya pasó', () => {
    const early = { ...trial, endsAt: new Date(2027, 0, 4, 3).toISOString() };
    const late = { ...trial, endsAt: new Date(2027, 0, 4, 23).toISOString() };
    const now = new Date(2026, 11, 28);
    expect(trialNoticeAt(early, now)).toEqual(new Date(2027, 0, 2, 10));
    expect(trialNoticeAt(late, now)).toEqual(new Date(2027, 0, 2, 19));
    expect(trialNoticeAt({ ...late, willRenew: false }, now)).toBeNull();
    expect(trialNoticeAt(late, new Date(2027, 0, 3))).toBeNull();
  });
});
