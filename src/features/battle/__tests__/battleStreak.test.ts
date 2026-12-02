import type { BattleFinish } from '@shared/protocol';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));

import { battleCountsForStreak } from '../battleStreak';

const finish = (mode: BattleFinish['mode'], answered: number): BattleFinish =>
  ({
    battleId: 'b',
    mode,
    status: 'completed',
    yourSlot: 1,
    players: [
      { slot: 1, answered },
      { slot: 2, answered: 5 },
    ],
    achievementsUnlocked: [],
  }) as unknown as BattleFinish;

describe('battleCountsForStreak', () => {
  it('Ranked y desafíos a amigos con respuestas cuentan', () => {
    expect(battleCountsForStreak(finish('ranked', 3))).toBe(true);
    expect(battleCountsForStreak(finish('friendly', 1))).toBe(true);
  });

  it('sin responder nada no cuenta', () => {
    expect(battleCountsForStreak(finish('ranked', 0))).toBe(false);
  });

  it('las prácticas no se guardan, no cuentan', () => {
    expect(battleCountsForStreak(finish('practice', 4))).toBe(false);
    expect(battleCountsForStreak(finish('bot_practice', 4))).toBe(false);
  });
});
