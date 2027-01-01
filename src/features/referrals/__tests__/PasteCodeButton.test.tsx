import { fireEvent, render, screen } from '@testing-library/react-native';

import { findInviteCode, inviteLink, parseInviteCode } from '@shared/referrals';

import { PasteCodeButton, canPasteCode } from '../PasteCodeButton';

const mockGetString = jest.fn();
jest.mock('expo', () => {
  const expo = jest.requireActual<typeof import('expo')>('expo');
  return {
    ...expo,
    requireOptionalNativeModule: (name: string) =>
      name === 'ExpoClipboard' ? {} : expo.requireOptionalNativeModule(name),
  };
});
jest.mock('expo-clipboard', () => ({
  isPasteButtonAvailable: false,
  getStringAsync: () => mockGetString(),
}));

it('encuentra el código solo, en el enlace o en el mensaje entero; no en un texto cualquiera', () => {
  expect(findInviteCode(' pg-abc123 ')).toBe('PG-ABC123');
  expect(findInviteCode('abc123')).toBe('PG-ABC123');
  expect(findInviteCode(`¡Súmate conmigo! 🚀\n${inviteLink('PG-ABC123')}`)).toBe('PG-ABC123');
  expect(findInviteCode('https://polygoidiomas.com/jugar/?c=QWERTY&ref=PG-ABC123')).toBe(
    'PG-ABC123',
  );
  expect(findInviteCode('https://polygoidiomas.com/jugar/?c=QWERTY')).toBeNull();
  expect(findInviteCode('hola amigos')).toBeNull();
  expect(findInviteCode('')).toBeNull();
  // Pegado a mano en el campo, el enlace también sirve.
  expect(parseInviteCode(inviteLink('PG-ABC123'))).toBe('PG-ABC123');
});

it('pega el código; si lo copiado no trae uno, lo dice', async () => {
  const onCode = jest.fn();
  expect(canPasteCode).toBe(true);
  await render(<PasteCodeButton onCode={onCode} />);
  mockGetString.mockResolvedValue('hola amigos');
  await fireEvent.press(screen.getByText('Pegar código'));
  await screen.findByText('No encontramos un código en lo que copiaste.');
  expect(onCode).not.toHaveBeenCalled();
  mockGetString.mockResolvedValue('PG-ABC123');
  await fireEvent.press(screen.getByText('Pegar código'));
  expect(onCode).toHaveBeenCalledWith('PG-ABC123');
});
