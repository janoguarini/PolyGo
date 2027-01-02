import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { BattleFinish, PlayerResult } from '@shared/protocol';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { BattleResult } from '../components/BattleResult';

/** Qué se ofrece compartir después de cada partida, y nunca dos veces por el mismo resultado. */
const mockShare = jest.fn();
jest.mock('@/features/share/native', () => ({ canShareImages: true }));
jest.mock('@/features/share/events', () => ({ trackShare: jest.fn() }));
jest.mock('@/features/share/ShareAchievement', () => ({
  ShareAchievementView: (p: { achievement: unknown }) => {
    mockShare(p.achievement);
    return null;
  },
}));
/** El pedido de avisos al subir de rango: lo que recibió. */
let mockAsk: { active: boolean; onSkip: (skipped: true) => void } | null = null;
jest.mock('@/features/push/components/PushAskSheet', () => ({
  RankUpAsk: (p: typeof mockAsk) => {
    mockAsk = p;
    return null;
  },
}));
let mockMoment: string | null = null;
jest.mock('@/features/storeReview/ReviewArea', () => ({
  ReviewArea: (p: { moment: string | null; children: React.ReactNode }) => {
    mockMoment = p.moment;
    return p.children;
  },
}));
jest.mock('../components/RankFrameUnlock', () => ({ RankFrameUnlock: () => null }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

const line = (over: Partial<PlayerResult>): PlayerResult => ({
  slot: 1,
  username: 'ana',
  isBot: false,
  score: 100,
  correct: 5,
  answered: 6,
  outcome: 'win',
  forfeited: false,
  ratingBefore: 182,
  ratingAfter: 200,
  placedBefore: true,
  ...over,
});
const show = (me: Partial<PlayerResult>, over: Partial<BattleFinish> = {}, language = 'fr') =>
  render(
    <BattleResult
      result={{
        battleId: 'b1',
        mode: 'ranked',
        status: 'completed',
        yourSlot: 1,
        players: [line(me), line({ slot: 2, username: 'leo', outcome: 'loss' })],
        achievementsUnlocked: [],
        rating: 'competitive',
        calibration: null,
        ...over,
      }}
      language={language}
      onPlayAgain={jest.fn()}
      onExit={jest.fn()}
    />,
  );
const first = { ratingBefore: 0, ratingAfter: 40, placedBefore: false };

beforeEach(() => {
  jest.clearAllMocks();
  mockAsk = mockMoment = null;
  jest.useFakeTimers();
  __setInterfaceLanguageForTests('es');
});
afterEach(() => jest.useRealTimers());

describe('compartir después de una Ranked', () => {
  it('primera victoria (también en calibración): la historia, en el idioma de la partida', async () => {
    await show(first, { rating: 'calibration' });
    expect(screen.queryByText('Compartir victoria')).toBeNull();
    await fireEvent.press(screen.getByText('Compartir logro'));
    expect(mockShare).toHaveBeenCalledWith({ kind: 'win', language: 'fr' });
  });

  it('rango nuevo: el rango, en el idioma de la partida', async () => {
    await show({ ratingBefore: 390, ratingAfter: 410 });
    expect(screen.queryByText('Compartir victoria')).toBeNull();
    await fireEvent.press(screen.getByText('Compartir logro'));
    expect(mockShare).toHaveBeenCalledWith({ kind: 'rank', tier: 'silver', language: 'fr' });
  });

  it('una división no ofrece compartir nada', async () => {
    await show({});
    expect(screen.queryByText('Compartir logro')).toBeNull();
    expect(screen.queryByText('Compartir victoria')).toBeNull();
  });

  it('un amistoso, una práctica o una partida sin ELO no la ofrecen', async () => {
    for (const over of [
      { friendly: true },
      { mode: 'practice' as const },
      { rating: 'unrated' as const },
    ]) {
      const view = await show(first, over);
      expect(screen.queryByText('Compartir logro')).toBeNull();
      await view.unmount();
    }
  });
});

describe('la reseña al terminar una partida', () => {
  const same = { ratingBefore: 185, ratingAfter: 190 };
  const close = async () => {
    await act(async () => jest.advanceTimersByTime(3_000));
    await fireEvent.press(screen.getByText('¡Vamos!'));
  };

  it('ganó una Ranked con ELO, sí', async () => {
    await show(same);
    expect(mockMoment).toBe('ranked_win');
  });

  it('derrota, empate, amistosa, práctica y sin ELO, no', async () => {
    for (const [me, over] of [
      [{ ...same, outcome: 'loss' }, {}],
      [{ ...same, outcome: 'draw' }, {}],
      [same, { friendly: true }],
      [same, { mode: 'practice' }],
      [same, { rating: 'unrated' }],
      [same, { mode: 'bot_practice' }],
    ] as [Partial<PlayerResult>, Partial<BattleFinish>][]) {
      await show(me, over);
      expect(mockMoment).toBeNull();
      await screen.unmount();
    }
  });

  it.each([
    ['división', {}],
    ['rango', { ratingBefore: 390, ratingAfter: 410 }],
    ['entró al ranking', first],
  ])('subió (%s): después del festejo y sólo si no le toca el pedido de avisos', async (_, me) => {
    await show(me);
    expect(mockMoment).toBeNull();
    await close();
    expect(mockAsk?.active).toBe(true);
    expect(mockMoment).toBeNull();
    await act(async () => mockAsk!.onSkip(true));
    expect(mockMoment).toBe('rank_up');
  });

  it('si en el festejo tocó compartir, no', async () => {
    await show({ ratingBefore: 390, ratingAfter: 410 });
    await fireEvent.press(screen.getByText('Compartir logro'));
    await act(async () => mockAsk!.onSkip(true));
    expect(mockMoment).toBeNull();
  });
});
