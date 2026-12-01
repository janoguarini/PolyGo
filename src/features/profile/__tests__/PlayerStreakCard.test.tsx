import { render, screen } from '@testing-library/react-native';

import { PlayerStreakCard } from '../components/PlayerStreakCard';

describe('PlayerStreakCard', () => {
  it('en racha: el número grande, «¡EN RACHA!» y su mejor racha', async () => {
    await render(<PlayerStreakCard current={12} best={20} />);
    expect(screen.getByText('12')).toBeTruthy();
    expect(screen.getByText('días seguidos')).toBeTruthy();
    expect(screen.getByText('¡EN RACHA!')).toBeTruthy();
    expect(screen.getByText('Mejor: 20 días')).toBeTruthy();
  });

  it('sin racha: la brasa apagada, y la mejor nunca es menor que la actual', async () => {
    await render(<PlayerStreakCard current={0} best={5} />);
    expect(screen.getByText('Sin racha activa')).toBeTruthy();
    expect(screen.queryByText('¡EN RACHA!')).toBeNull();
    await render(<PlayerStreakCard current={1} best={0} />);
    expect(screen.getByText('día seguido')).toBeTruthy();
    expect(screen.getByText('Mejor: 1 día')).toBeTruthy();
  });
});
