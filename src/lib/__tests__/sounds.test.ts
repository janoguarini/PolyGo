import { playSound, RANKED_VOLUME, setSoundEffectsEnabled } from '../sounds';

const mockPlay = jest.fn();
const mockPlayer: { play: jest.Mock; seekTo: () => Promise<void>; volume?: number } = {
  play: mockPlay,
  seekTo: () => Promise.resolve(),
};
jest.mock('expo-audio', () => ({
  createAudioPlayer: () => mockPlayer,
  setAudioModeAsync: () => Promise.resolve(),
}));

const flush = () => new Promise((r) => setTimeout(r, 0));

it('los efectos se pueden apagar y volver a prender', async () => {
  playSound('correct');
  await flush();
  expect(mockPlay).toHaveBeenCalledTimes(1);

  setSoundEffectsEnabled(false);
  playSound('incorrect');
  await flush();
  expect(mockPlay).toHaveBeenCalledTimes(1);

  setSoundEffectsEnabled(true);
  playSound('complete');
  await flush();
  expect(mockPlay).toHaveBeenCalledTimes(2);
});

it('el volumen se fija en cada llamada (Ranked más bajo)', async () => {
  playSound('streak1', { volume: RANKED_VOLUME });
  await flush();
  expect(mockPlayer.volume).toBe(RANKED_VOLUME);
  playSound('streak1');
  await flush();
  expect(mockPlayer.volume).toBe(1);
});
