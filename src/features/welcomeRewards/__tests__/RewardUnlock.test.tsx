import { fireEvent, render, screen } from '@testing-library/react-native';

import { cosmeticById } from '@shared/cosmetics';
import { WELCOME_REWARDS } from '@shared/welcomeRewards';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { RewardUnlock } from '../RewardUnlock';

jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success' },
}));
const mockEquip = jest.fn();
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { avatar_id: 'skin-classic', frame_id: null } } }),
}));
jest.mock('@/features/cosmetics/api', () => ({
  useEquipCosmetic: () => ({ mutate: mockEquip, isPending: false, isError: false }),
}));

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockEquip.mockReset();
});

// El marco legendario del día 7.
const frame = cosmeticById(WELCOME_REWARDS[6].item)!;

describe('desbloqueo del premio de bienvenida', () => {
  it('día 7: celebra el marco nuevo y «Equipar ahora» lo pone y cierra', async () => {
    const onClose = jest.fn();
    await render(<RewardUnlock item={frame} onClose={onClose} />);
    expect(screen.getByText('¡NUEVO MARCO DESBLOQUEADO!')).toBeTruthy();
    expect(screen.getByText(frame.name)).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Equipar ahora' }));
    expect(mockEquip).toHaveBeenCalledWith(
      { kind: 'frame', itemId: frame.id },
      expect.objectContaining({ onSuccess: onClose }),
    );
  });

  it('«Ahora no» cierra sin equipar', async () => {
    const onClose = jest.fn();
    await render(<RewardUnlock item={frame} onClose={onClose} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Ahora no' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(mockEquip).not.toHaveBeenCalled();
  });

  it('una skin dice «skin» y se equipa como skin', async () => {
    const skin = cosmeticById('skin-ninja')!;
    await render(<RewardUnlock item={skin} onClose={jest.fn()} />);
    expect(screen.getByText('¡NUEVA SKIN DESBLOQUEADA!')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Equipar ahora' }));
    expect(mockEquip).toHaveBeenCalledWith(
      { kind: 'skin', itemId: 'skin-ninja' },
      expect.anything(),
    );
  });
});
