import { fireEvent, render, screen } from '@testing-library/react-native';

import type { MatchHistoryEntry } from '../api';
import { MatchHistoryItem } from '../components/MatchHistoryItem';
import { RatingChart } from '../components/RatingChart';

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

function match(overrides: Partial<MatchHistoryEntry>): MatchHistoryEntry {
  return {
    battleId: 'b1',
    endedAt: '2026-10-29T12:00:00Z',
    isRanked: true,
    result: 'win',
    forfeited: false,
    score: 900,
    correctAnswers: 8,
    totalAnswers: 10,
    ratingDelta: 24,
    ratingAfter: 1024,
    opponent: { id: 'u2', username: 'bob', avatarId: 'flame', isBot: false },
    opponentScore: 600,
    ...overrides,
  };
}

describe('MatchHistoryItem', () => {
  it('nombra el resultado con texto, el marcador y el cambio de ELO', async () => {
    await render(<MatchHistoryItem match={match({})} />);
    expect(screen.getByText('Victoria')).toBeTruthy();
    expect(screen.getByText('bob')).toBeTruthy();
    expect(screen.getByText('900–600 · +24')).toBeTruthy();
  });

  it('un rival de práctica se muestra sin distintivo BOT y no abre ningún perfil', async () => {
    await render(
      <MatchHistoryItem
        match={match({
          opponent: { id: null, username: 'Fede Martínez', avatarId: 'crown', isBot: true },
        })}
      />,
    );
    expect(screen.getByText('Fede Martínez')).toBeTruthy();
    expect(screen.queryByLabelText('Bot')).toBeNull();
    expect(screen.queryByText('BOT')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByLabelText('Victoria contra Fede Martínez, 900 a 600, +24 ELO')).toBeTruthy();
  });

  it('en el perfil, una línea: rival, resultado y ELO', async () => {
    await render(<MatchHistoryItem match={match({})} compact />);
    expect(screen.getByText('bob')).toBeTruthy();
    expect(screen.getByText('Victoria +24')).toBeTruthy();
    expect(screen.queryByText('900–600 · +24')).toBeNull();
  });

  it('anonimiza al rival que borró su cuenta', async () => {
    await render(
      <MatchHistoryItem match={match({ result: 'loss', ratingDelta: -18, opponent: null })} />,
    );
    expect(screen.getByText('Jugador eliminado')).toBeTruthy();
    expect(screen.getByText('Derrota')).toBeTruthy();
    expect(screen.getByText('900–600 · −18')).toBeTruthy();
  });
});

describe('RatingChart', () => {
  it('resume la serie, no repite el ELO actual y, al tocarla, muestra cada partida', async () => {
    await render(
      <RatingChart
        series={[
          { rating: 1000, delta: 0, reason: 'initial', at: '2026-10-20T12:00:00Z' },
          { rating: 1024, delta: 24, reason: 'battle', at: '2026-10-21T12:00:00Z' },
          { rating: 1010, delta: -14, reason: 'battle', at: '2026-10-22T12:00:00Z' },
        ]}
      />,
    );
    const chart = screen.getByLabelText('Evolución del ELO en 2 partidas: de 1000 a 1010, +10.');
    expect(screen.queryByText(/1010/)).toBeNull();
    await fireEvent(chart, 'layout', { nativeEvent: { layout: { width: 300 } } });
    await fireEvent(chart, 'responderGrant', { nativeEvent: { locationX: 150 } });
    expect(screen.getByText(/^1024 · \+24/)).toBeTruthy();
    await fireEvent(chart, 'responderRelease', {});
    expect(screen.queryByText(/1024/)).toBeNull();
  });
});
