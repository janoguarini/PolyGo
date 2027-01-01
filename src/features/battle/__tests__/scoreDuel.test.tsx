import { render, screen } from '@testing-library/react-native';

import type { PlayerResult } from '@shared/protocol';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { duelShare, ScoreDuel } from '../components/ScoreDuel';

const player = (over: Partial<PlayerResult>) =>
  ({ score: 0, correct: 0, answered: 0, username: '', ...over }) as PlayerResult;

it('la parte verde sale de los puntos y nunca tapa el puntaje del otro', () => {
  expect(duelShare(0, 0)).toBe(0.5);
  expect(duelShare(600, 400)).toBeCloseTo(0.6);
  expect(duelShare(400, 600)).toBeCloseTo(0.4);
  expect(duelShare(900, 0)).toBeCloseTo(0.68);
  expect(duelShare(0, 900)).toBeCloseTo(0.32);
});

it('una fila con los dos puntajes; los aciertos, para el lector de pantalla', async () => {
  __setInterfaceLanguageForTests('es');
  await render(
    <ScoreDuel
      me={player({ score: 11552, correct: 33, answered: 33 })}
      opponent={player({ score: 11026, correct: 36, answered: 40, username: 'Delfina Correa' })}
    />,
  );
  expect(screen.getByText('11552')).toBeTruthy();
  expect(screen.getByText('11026')).toBeTruthy();
  expect(screen.getByText('Delfina Correa')).toBeTruthy();
  expect(screen.getByLabelText(/33.*Delfina Correa.*36/)).toBeTruthy();
});
