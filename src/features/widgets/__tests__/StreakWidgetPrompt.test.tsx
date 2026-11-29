import { fireEvent, render, screen } from '@testing-library/react-native';

import {
  PROMPT_AFTER_LESSONS,
  StreakWidgetPromptView,
  shouldPromptStreakWidget,
} from '../StreakWidgetPrompt';

const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...args: unknown[]) => mockTrack(...args) }));

beforeEach(() => jest.clearAllMocks());

describe('cuándo aparece', () => {
  const base = { supported: true, lessonsCompleted: 3, alreadyShown: false, tourPending: false };

  it('desde la 3.ª lección, una sola vez, nunca sobre el tutorial', () => {
    expect(PROMPT_AFTER_LESSONS).toBe(3);
    expect(shouldPromptStreakWidget(base)).toBe(true);
    expect(shouldPromptStreakWidget({ ...base, lessonsCompleted: 2 })).toBe(false);
    expect(shouldPromptStreakWidget({ ...base, alreadyShown: true })).toBe(false);
    expect(shouldPromptStreakWidget({ ...base, tourPending: true })).toBe(false);
    expect(shouldPromptStreakWidget({ ...base, supported: false })).toBe(false);
  });

  it('mientras no se sabe si ya se mostró (cargando), no aparece', () => {
    expect(shouldPromptStreakWidget({ ...base, alreadyShown: undefined })).toBe(false);
  });
});

describe('la vista', () => {
  it('pide proteger la racha con el número real y el widget', async () => {
    await render(<StreakWidgetPromptView visible days={5} onClose={jest.fn()} />);
    expect(screen.getByText('¡Protege tus 5 días de racha!')).toBeTruthy();
    expect(screen.getByLabelText('5 días de racha')).toBeTruthy();
  });

  it('con 0 o 1 día: «que no se apague», y el widget muestra al menos 1', async () => {
    await render(<StreakWidgetPromptView visible days={0} onClose={jest.fn()} />);
    expect(screen.getByText('¡Que no se apague tu racha!')).toBeTruthy();
    expect(screen.getByLabelText('1 día de racha')).toBeTruthy();
  });

  it('«Agregar widget» muestra los 2 pasos y «¡Listo!» cierra', async () => {
    const onClose = jest.fn();
    await render(<StreakWidgetPromptView visible days={5} onClose={onClose} />);
    await fireEvent.press(screen.getByText('Agregar widget'));
    expect(mockTrack).toHaveBeenCalledWith('widget_prompt_add');
    expect(
      screen.getByText('Mantén presionada la pantalla de inicio y toca «Editar»'),
    ).toBeTruthy();
    expect(screen.queryByText('Ahora no')).toBeNull();
    await fireEvent.press(screen.getByText('¡Listo!'));
    expect(onClose).toHaveBeenCalled();
  });

  it('«Ahora no» cierra y lo registra', async () => {
    const onClose = jest.fn();
    await render(<StreakWidgetPromptView visible days={5} onClose={onClose} />);
    await fireEvent.press(screen.getByText('Ahora no'));
    expect(mockTrack).toHaveBeenCalledWith('widget_prompt_dismissed');
    expect(onClose).toHaveBeenCalled();
  });
});
