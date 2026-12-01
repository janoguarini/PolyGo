import { render, screen } from '@testing-library/react-native';

import { ACHIEVEMENT_FAMILIES } from '@shared/achievements';

import { TrophyCase } from '../components/TrophyCase';

const [first, second] = ACHIEVEMENT_FAMILIES;

describe('TrophyCase (logros de otro jugador)', () => {
  it('contador de niveles, familias logradas y el mejor primero', async () => {
    await render(
      <TrophyCase
        families={[
          { family: first!, level: 1, maxLevel: first!.tiers.length },
          { family: second!, level: second!.tiers.length, maxLevel: second!.tiers.length },
        ]}
      />,
    );
    expect(screen.getByText('Vitrina de logros')).toBeTruthy();
    expect(screen.getByText(`2 de ${ACHIEVEMENT_FAMILIES.length} logros`)).toBeTruthy();
    expect(screen.getByText(String(1 + second!.tiers.length))).toBeTruthy();
    expect(screen.getByText('MEJOR')).toBeTruthy();
    // La familia completa va primero (con el halo que late y «MEJOR»).
    const labels = screen
      .getAllByLabelText(/nivel/i)
      .map((n) => n.props.accessibilityLabel as string)
      .filter((l) => !l.startsWith('Logros'));
    expect(labels[0]).toContain(String(second!.tiers.length));
  });

  it('sin logros: el aviso', async () => {
    await render(<TrophyCase families={[]} />);
    expect(screen.getByText('Todavía no desbloqueó logros.')).toBeTruthy();
  });
});
