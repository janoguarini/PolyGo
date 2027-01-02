import {
  addAsk,
  addCardSeen,
  canAskReview,
  cardVisible,
  closeCard,
  DAY_MS,
  EMPTY_HISTORY,
} from '../rules';

const NOW = new Date(2027, 5, 1, 12).getTime();
const ago = (days: number) => NOW - days * DAY_MS;
const asked = (...days: number[]) => ({ ...EMPTY_HISTORY, asks: days.map(ago) });

describe('el cuadro nativo', () => {
  it('el primero, siempre; después, el día 29 no y el 30 sí', () => {
    expect(canAskReview(EMPTY_HISTORY, NOW)).toBe(true);
    expect(canAskReview(asked(29), NOW)).toBe(false);
    expect(canAskReview(asked(30), NOW)).toBe(true);
  });

  it('el cuarto en 365 días no; cuando el primero cumple 365, sí', () => {
    expect(canAskReview(asked(300, 200), NOW)).toBe(true);
    expect(canAskReview(asked(364, 200, 100), NOW)).toBe(false);
    expect(canAskReview(asked(365, 200, 100), NOW)).toBe(true);
  });

  it('haber ido a la tienda cuenta para los 30 días, no para los 3 del año', () => {
    expect(canAskReview({ ...EMPTY_HISTORY, storeAt: ago(29) }, NOW)).toBe(false);
    expect(canAskReview({ ...asked(200, 100), storeAt: ago(30) }, NOW)).toBe(true);
  });

  it('dice cuál es en el año', () => {
    expect(addAsk(EMPTY_HISTORY, NOW).times).toBe(1);
    expect(addAsk(asked(400, 200, 100), NOW).times).toBe(3);
  });
});

describe('la tarjeta', () => {
  it('cerrada: vuelve a los 30 días', () => {
    const at = (days: number) => cardVisible(closeCard(EMPTY_HISTORY, ago(days)), NOW);
    expect([at(0), at(29), at(30)]).toEqual([false, false, true]);
  });

  it('vista en 3 días distintos sin tocarla: se va, y a los 30 vuelve por otros 3', () => {
    let h = EMPTY_HISTORY;
    for (const day of [5, 3, 1]) {
      expect(cardVisible(h, ago(day))).toBe(true);
      h = addCardSeen(h, ago(day))!;
      expect(addCardSeen(h, ago(day) + 60_000)).toBeNull(); // el mismo día no suma
    }
    expect(cardVisible(h, ago(1) + 60_000)).toBe(true); // el tercer día se sigue viendo
    expect(cardVisible(h, NOW)).toBe(false);
    expect(cardVisible(h, ago(1) + 30 * DAY_MS)).toBe(true);
    h = addCardSeen(h, ago(1) + 30 * DAY_MS)!;
    expect(h.cardSeen).toHaveLength(1);
  });

  it('fue a la tienda: nunca más', () => {
    expect(cardVisible({ ...EMPTY_HISTORY, storeAt: ago(900) }, NOW)).toBe(false);
  });
});
