import { renderHook } from '@testing-library/react-native';
import * as Speech from 'expo-speech';

import { __setNeuralIndex, hasNeuralClip, loadNeuralVoices } from '../neuralVoice';
import { setSpeechLanguage, speak, speakDialogue, useSpeechLanguage } from '../speech';

import { ttsKey } from '@shared/tts';

/**
 * speak() usa el audio neural si el texto lo tiene y, si no, la voz del teléfono como antes.
 */

const mockPlayer = {
  pause: jest.fn(),
  replace: jest.fn(),
  setPlaybackRate: jest.fn(),
  play: jest.fn(),
  addListener: jest.fn(() => ({ remove: jest.fn() })),
};
jest.mock('expo-audio', () => ({
  createAudioPlayer: jest.fn(() => mockPlayer),
  setAudioModeAsync: jest.fn(async () => undefined),
}));
jest.mock('expo-file-system', () => {
  class Directory {
    uri: string;
    constructor(...parts: unknown[]) {
      this.uri = parts.map(String).join('/');
    }
    create() {}
  }
  class File {
    uri: string;
    exists = true;
    size = 100;
    constructor(...parts: unknown[]) {
      this.uri = parts.map((p) => (p as { uri?: string }).uri ?? String(p)).join('/');
    }
    static downloadFileAsync = jest.fn();
  }
  return { Directory, File, Paths: { cache: { uri: 'cache' } } };
});
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => undefined),
  isSpeakingAsync: jest.fn(async () => false),
  getAvailableVoicesAsync: jest.fn(async () => []),
  VoiceQuality: { Enhanced: 'Enhanced', Default: 'Default' },
}));
jest.mock('@/lib/env', () => ({ env: { supabaseUrl: 'https://x.supabase.co' } }));

const flush = () => new Promise((r) => setTimeout(r, 0));

describe('voz neural', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // El índice primero: con él cargado, setSpeechLanguage no lo vuelve a bajar.
    __setNeuralIndex('en', { a: [ttsKey('I want a coffee')], b: [ttsKey('Me too')] });
    setSpeechLanguage('en');
  });

  it('con audio neural suena el MP3 y no la voz del teléfono', async () => {
    speak('I want a coffee');
    await flush();
    expect(mockPlayer.replace).toHaveBeenCalledWith({ uri: expect.stringContaining('.mp3') });
    expect(mockPlayer.setPlaybackRate).toHaveBeenCalledWith(1, 'high');
    expect(mockPlayer.play).toHaveBeenCalled();
    expect(Speech.speak).not.toHaveBeenCalled();
  });

  it('«lento» baja la velocidad del audio neural', async () => {
    speak('I want a coffee', { slow: true });
    await flush();
    expect(mockPlayer.setPlaybackRate).toHaveBeenCalledWith(0.7, 'high');
  });

  it('sin audio neural para ese texto usa la voz del teléfono', async () => {
    speak('Something new');
    await flush();
    await flush();
    expect(mockPlayer.play).not.toHaveBeenCalled();
    expect(Speech.speak).toHaveBeenCalled();
  });

  it('un diálogo usa las voces neurales sólo si están todas sus líneas', async () => {
    const onVoices = jest.fn();
    speakDialogue(
      [
        { text: 'I want a coffee', voice: 'a' },
        { text: 'Me too', voice: 'b' },
      ],
      0.9,
      { onVoices },
    );
    await flush();
    expect(onVoices).toHaveBeenCalledWith({ available: true, distinct: true });
    expect(mockPlayer.play).toHaveBeenCalled();
  });

  describe('un audio que no suena no deja la conversación trabada', () => {
    type Status = {
      playing?: boolean;
      currentTime?: number;
      didJustFinish?: boolean;
      error?: string;
    };
    const status = (s: Status) =>
      (mockPlayer.addListener.mock.calls as unknown as [string, (s: Status) => void][]).at(-1)![1](
        s,
      );
    const LINES = [
      { text: 'I want a coffee', voice: 'a' as const },
      { text: 'Me too', voice: 'b' as const },
    ];
    const start = async () => {
      const handlers = { onLine: jest.fn(), onDone: jest.fn(), onError: jest.fn() };
      const cancel = speakDialogue(LINES, 0.9, handlers);
      await jest.advanceTimersByTimeAsync(0);
      return { ...handlers, cancel };
    };
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('frenado: lo empuja una vez y, si no, sigue con la voz del teléfono desde ahí', async () => {
      const h = await start();
      status({ playing: true, currentTime: 0.1 });
      status({ playing: false, currentTime: 1, didJustFinish: true });
      await jest.advanceTimersByTimeAsync(0);
      expect(h.onLine.mock.calls).toEqual([[0], [1]]);
      const plays = mockPlayer.play.mock.calls.length;
      await jest.advanceTimersByTimeAsync(3_000);
      expect(mockPlayer.play.mock.calls.length).toBe(plays + 1);
      expect(Speech.speak).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(3_000);
      expect(Speech.speak).toHaveBeenCalledTimes(1);
      expect(jest.mocked(Speech.speak).mock.calls[0]![0]).toBe('Me too.');
      jest.mocked(Speech.speak).mock.calls[0]![1]!.onDone!();
      expect(h.onDone).toHaveBeenCalledTimes(1);
      expect(h.onError).not.toHaveBeenCalled();
    });

    it('mientras avanza no lo corta, por largo que sea', async () => {
      await start();
      for (let t = 1; t <= 10; t++) {
        status({ playing: true, currentTime: t });
        await jest.advanceTimersByTimeAsync(2_000);
      }
      expect(Speech.speak).not.toHaveBeenCalled();
    });

    it('archivo dañado: sigue enseguida', async () => {
      await start();
      status({ playing: false, currentTime: 0, error: 'Cannot Open' });
      await jest.advanceTimersByTimeAsync(0);
      expect(jest.mocked(Speech.speak).mock.calls[0]![0]).toBe('I want a coffee.');
    });

    it('detenido a mano: no vuelve a hablar', async () => {
      const h = await start();
      h.cancel();
      await jest.advanceTimersByTimeAsync(20_000);
      expect(Speech.speak).not.toHaveBeenCalled();
      expect(h.onError).not.toHaveBeenCalled();
    });
  });
});

describe('idioma de la voz por pantalla', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    __setNeuralIndex('it', { a: [ttsKey('ciao')], b: [] });
    __setNeuralIndex('de', { a: [ttsKey('hallo')], b: [] });
  });

  it('al salir de una pantalla en otro idioma, la voz vuelve al que había', async () => {
    setSpeechLanguage('it');
    const placement = await renderHook(() => useSpeechLanguage('de'));
    await placement.unmount();
    speak('ciao');
    await flush();
    expect(mockPlayer.play).toHaveBeenCalled();
    expect(Speech.speak).not.toHaveBeenCalled();
  });

  it('un amistoso en el idioma del perfil fija la voz aunque otra pantalla la cambió', async () => {
    setSpeechLanguage('de');
    // El amistoso de italiano (perfil en italiano): antes no cambiaba nada y el italiano iba a la
    // voz del teléfono en alemán/inglés.
    const battle = await renderHook(() => useSpeechLanguage('it'));
    speak('ciao');
    await flush();
    expect(mockPlayer.play).toHaveBeenCalled();
    expect(Speech.speak).not.toHaveBeenCalled();
    await battle.unmount();
  });
});

describe('índice de voces', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
    jest.restoreAllMocks();
  });

  it('si el índice no baja por la red, se reintenta después (no queda la voz del teléfono)', async () => {
    const manifest = {
      version: 1,
      language: 'fr',
      voices: { a: 'fr-a', b: 'fr-b' },
      keys: { a: [ttsKey('bonjour')], b: [] },
    };
    const fetchMock = jest
      .fn()
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValue({ ok: true, status: 200, text: async () => JSON.stringify(manifest) });
    global.fetch = fetchMock as unknown as typeof fetch;
    let now = 1_000_000;
    jest.spyOn(Date, 'now').mockImplementation(() => now);

    expect(await loadNeuralVoices('fr')).toBeNull();
    expect(hasNeuralClip('fr', 'a', 'bonjour')).toBe(false);
    // Enseguida no se vuelve a pedir (no se martilla la red)...
    expect(await loadNeuralVoices('fr')).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    // ...pero al rato sí, y queda cargado.
    now += 6_000;
    expect(await loadNeuralVoices('fr')).not.toBeNull();
    expect(hasNeuralClip('fr', 'a', 'bonjour')).toBe(true);
  });
});
