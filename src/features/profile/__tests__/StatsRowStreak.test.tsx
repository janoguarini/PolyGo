import { render, screen } from '@testing-library/react-native';

import { StatsRow } from '../components/ProfileSections';

describe('StatsRow', () => {
  it('con racha: cuarta columna 🔥 en la misma franja', async () => {
    await render(<StatsRow rating={{ games_played: 10, wins: 7 }} streak={12} />);
    expect(screen.getByLabelText('Racha: 12')).toBeTruthy();
    expect(screen.getByLabelText('Victorias: 7')).toBeTruthy();
  });

  it('sin racha (perfil propio): sólo las tres de siempre', async () => {
    await render(<StatsRow rating={{ games_played: 10, wins: 7 }} />);
    expect(screen.queryByLabelText(/^Racha/)).toBeNull();
  });
});
