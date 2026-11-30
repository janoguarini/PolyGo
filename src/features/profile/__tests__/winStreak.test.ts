import { currentWinStreak } from '../components/CompetitiveHistory';

// La lista llega de la partida más nueva a la más vieja.
describe('currentWinStreak', () => {
  it('cuenta las victorias seguidas desde la última partida', () => {
    expect(
      currentWinStreak([
        { result: 'win' },
        { result: 'win' },
        { result: 'loss' },
        { result: 'win' },
      ]),
    ).toBe(2);
  });
  it('es 0 si la última no fue victoria o no hay partidas', () => {
    expect(currentWinStreak([{ result: 'draw' }, { result: 'win' }])).toBe(0);
    expect(currentWinStreak([{ result: null }])).toBe(0);
    expect(currentWinStreak([])).toBe(0);
  });
});
