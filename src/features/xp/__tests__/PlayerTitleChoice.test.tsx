import { render, screen } from '@testing-library/react-native';

import { PlayerTitle } from '../PlayerTitle';

const xp = (level: number) => ({ total: 0, level, into: 0, need: 100, remaining: 100 }) as never;

describe('PlayerTitle con el título elegido (perfil de otro jugador)', () => {
  it('muestra el título que eligió si su nivel lo tiene desbloqueado', async () => {
    // Nivel 8 (el suyo sería Principiante) y eligió Novato: se ve Novato.
    await render(<PlayerTitle xp={xp(8)} choice="Novato" />);
    expect(screen.getByText('Novato')).toBeTruthy();
  });

  it('uno que no le corresponde (o sin elegir): el de su nivel', async () => {
    await render(<PlayerTitle xp={xp(8)} choice="Gran Maestro" />);
    expect(screen.getByText('Principiante')).toBeTruthy();
    await render(<PlayerTitle xp={xp(1)} choice={null} />);
    expect(screen.getByText('Novato')).toBeTruthy();
  });
});
