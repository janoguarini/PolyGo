import { fireEvent, render, screen } from '@testing-library/react-native';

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
jest.mock('@/features/coach/plan/HitCard', () => ({ HitCard: () => null }));
jest.mock('@/features/push/components/PushAskSheet', () => ({ RankUpAsk: () => null }));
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

  it('una división no ofrece la historia: queda «Compartir victoria»', async () => {
    await show({});
    expect(screen.queryByText('Compartir logro')).toBeNull();
    expect(screen.getByText('Compartir victoria')).toBeTruthy();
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
