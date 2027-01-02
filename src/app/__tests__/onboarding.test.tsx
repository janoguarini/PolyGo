import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Alert, BackHandler } from 'react-native';

import { courseByCode } from '@shared/courses';
import { currentItem, replayPlacement } from '@shared/placement';

import { placementBankFor } from '@/features/placement/session';
import { __setInterfaceLanguageForTests, getInterfaceLanguage } from '@/i18n';

import OnboardingScreen, { onboardingCourses } from '../onboarding';

let mockPhone = 'es';
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageTag: mockPhone }] }));

const mockMutate = jest.fn();
const mockAvailable = jest.fn();
const mockSaveUi = jest.fn();

jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'light' },
  NotificationFeedbackType: { Success: 'success', Error: 'error', Warning: 'warning' },
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  speakDialogue: jest.fn(() => jest.fn()),
  spokenText: (text: string) => text,
  prefetchSpeech: jest.fn(),
  useSpeechLanguage: jest.fn(),
}));
jest.mock('@/features/profile/api', () => ({
  isUsernameAvailable: (name: string) => mockAvailable(name),
}));
jest.mock('@/features/courses/hooks', () => ({
  useChooseInterfaceLanguage: () => (lang: string) => mockSaveUi(lang),
}));
jest.mock('@/features/profile/hooks', () => ({
  useCompleteOnboarding: () => ({ mutate: mockMutate, isPending: false, isError: false }),
}));

const mockClaim = jest.fn();
const mockPending = jest.fn();
const mockSaveCode = jest.fn();
jest.mock('@/features/referrals/api', () => {
  const { useState } = jest.requireActual('react');
  return {
    readPendingReferral: () => mockPending(),
    savePendingInviteCode: (...args: unknown[]) => mockSaveCode(...args),
    referralErrorMessage: () => 'No encontramos ese código.',
    // Como useMutation: guarda el resultado o el error de mockClaim.
    useClaimReferral: () => {
      const [state, setState] = useState({});
      return {
        isSuccess: 'data' in state,
        isError: 'error' in state,
        isPending: false,
        ...state,
        reset: () => setState({}),
        mutate: (code: string) => {
          try {
            setState({ data: mockClaim(code) });
          } catch (error) {
            setState({ error });
          }
        },
      };
    },
  };
});

let mockKeyboard = false;
jest.mock('@/lib/useKeyboardVisible', () => ({ useKeyboardVisible: () => mockKeyboard }));

beforeEach(() => {
  mockKeyboard = false;
  mockClaim.mockReset();
  mockPending.mockReset().mockResolvedValue(null);
  mockSaveCode.mockReset().mockResolvedValue(undefined);
  mockMutate.mockReset();
  mockAvailable.mockReset().mockResolvedValue(true);
  mockSaveUi.mockReset().mockResolvedValue('saved');
  phoneIn('es', 'es');
});

/** Teléfono en `tag`, con la app abierta en `ui`. */
function phoneIn(tag: string, ui: Parameters<typeof __setInterfaceLanguageForTests>[0]) {
  mockPhone = tag;
  __setInterfaceLanguageForTests(ui);
}

const press = (label: string | RegExp) => fireEvent.press(screen.getByText(label));

/** Bienvenida → Italiano → nivel → nombre (con los textos en español). */
async function toUsernameStep() {
  await press('¡Empecemos! 🚀');
  await fireEvent.press(screen.getByLabelText('Italiano, A1–B1'));
  for (let i = 0; i < 2; i++) await press('Continuar');
}

describe('registro gamificado', () => {
  it('recorre los pasos con banderas, niveles con emoji y la tarjeta de jugador, y se registra', async () => {
    await render(<OnboardingScreen />);
    expect(screen.getByText('¡Hola! 👋')).toBeTruthy();
    await press('¡Empecemos! 🚀');

    // Cursos con bandera, agrupados por el idioma que hablás: el de la app arriba y abierto.
    expect(screen.getByText('¿Qué idioma quieres aprender?')).toBeTruthy();
    expect(screen.getByText('Idiomas para hablantes de español')).toBeTruthy();
    expect(screen.getByText('Idiomas para hablantes de inglés')).toBeTruthy();
    // La bandera de EE. UU. va en el curso de inglés y en la sección de quien habla inglés.
    expect(screen.getAllByText('🇺🇸')).toHaveLength(2);
    // La de Italia, en el curso de italiano y en la sección de quien habla italiano.
    expect(screen.getAllByText('🇮🇹')).toHaveLength(2);
    expect(screen.getByText('Idiomas para hablantes de portugués')).toBeTruthy();
    expect(screen.getByText('Idiomas para hablantes de italiano')).toBeTruthy();
    expect(screen.getByText('Idiomas para hablantes de francés')).toBeTruthy();
    // El español (para hablantes de inglés) queda dentro de su sección, cerrada.
    expect(screen.queryByLabelText('Español, A1–B1')).toBeNull();
    await fireEvent.press(screen.getByLabelText('Italiano, A1–B1'));
    expect(screen.getByLabelText('Italiano, A1–B1').props.accessibilityState).toMatchObject({
      selected: true,
    });
    await press('Continuar');

    // Niveles: los que no tienen contenido quedan bloqueados.
    expect(screen.getByText('🐣')).toBeTruthy();
    // Italiano llega hasta B1: el B2 queda «pronto».
    expect(screen.getByLabelText(/^B1, Me defiendo$/)).toBeTruthy();
    expect(screen.getByLabelText(/^B2, .*PRONTO/)).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('A2, Sé lo básico'));
    await press('Continuar');

    // Directo al nombre: ni objetivo diario ni look (2026-12-26). Tercer y último paso.
    expect(screen.getByText('3/3')).toBeTruthy();
    // Nombre con la tarjeta de jugador en vivo.
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'polyfan');
    expect(screen.getByText('polyfan')).toBeTruthy();
    expect(screen.getByText('Italiano')).toBeTruthy();
    await act(async () => {
      await press('¡Empezar a jugar! 🎮');
    });

    expect(mockAvailable).toHaveBeenCalledWith('polyfan');
    expect(mockMutate).toHaveBeenCalledWith(
      {
        username: 'polyfan',
        avatarId: 'skin-classic',
        targetLanguage: 'it',
        startLevel: 'A2',
        dailyGoalMinutes: 10,
      },
      expect.anything(),
    );
  });

  it('mientras escribís: tilde verde si está libre', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'libre_1');
    expect(await screen.findByText('✅ ¡libre_1 está disponible!')).toBeTruthy();
    expect(screen.getByLabelText('Nombre disponible')).toBeTruthy();
  });

  it('si ya existe, ofrece 3 parecidos libres y tocar uno lo deja elegido', async () => {
    // Ocupados: el pedido y cualquier variante con números; libres: el resto.
    mockAvailable.mockImplementation(async (n: string) => n !== 'juan' && !/\d/.test(n));
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'juan');
    expect(await screen.findByText('Ese nombre ya existe.')).toBeTruthy();
    expect(await screen.findByLabelText('Usar juan_pro')).toBeTruthy();
    expect(screen.getAllByLabelText(/^Usar /)).toHaveLength(3);
    expect(screen.queryByLabelText(/^Usar juan\d/)).toBeNull();

    await fireEvent.press(screen.getByLabelText('Usar juan_pro'));
    expect(await screen.findByText('✅ ¡juan_pro está disponible!')).toBeTruthy();
    expect(screen.queryByLabelText(/^Usar /)).toBeNull();
  });

  it('el dado pone otro nombre al azar, distinto cada vez y libre', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    const field = () => screen.getByLabelText('Nombre de jugador').props.value as string;
    const seen = new Set([field()]);
    for (let i = 0; i < 4; i++) {
      await fireEvent.press(screen.getByLabelText('Otro nombre al azar'));
      seen.add(field());
    }
    expect(seen.size).toBeGreaterThanOrEqual(4);
    expect(field()).toMatch(/^[A-Z][a-z]+[A-Z][a-z]+\d{3}$/);
    expect(await screen.findByText(`✅ ¡${field()} está disponible!`)).toBeTruthy();
  });

  it('con el teclado abierto queda sólo el campo, y no se pierde lo escrito', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    expect(screen.getByText('¿Cómo te van a ver tus rivales?')).toBeTruthy();
    mockKeyboard = true;
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'Ana Sol');
    expect(screen.queryByText('¿Cómo te van a ver tus rivales?')).toBeNull();
    expect(screen.getByLabelText('Nombre de jugador').props.value).toBe('Ana Sol');
    expect(screen.getByText('¡Empezar a jugar! 🎮')).toBeTruthy();
  });

  it('un nombre ocupado no registra y lo avisa', async () => {
    mockAvailable.mockResolvedValue(false);
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'ocupado');
    await act(async () => {
      await press('¡Empezar a jugar! 🎮');
    });
    expect(screen.getByText('Ese nombre ya está en uso.')).toBeTruthy();
    expect(mockMutate).not.toHaveBeenCalled();
  });
});

describe('¿Te invitó alguien? (opcional)', () => {
  const FIELD = 'Código de invitación (opcional)';
  const finish = () =>
    act(async () => {
      await press('¡Empezar a jugar! 🎮');
    });

  it('plegado: no estorba y sin código se registra igual', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    expect(screen.getByText('¿Te invitó alguien?')).toBeTruthy();
    expect(screen.queryByLabelText(FIELD)).toBeNull();
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'polyfan');
    await finish();
    expect(mockMutate).toHaveBeenCalled();
    expect(mockSaveCode).not.toHaveBeenCalled();
  });

  it('usar el código confirma quién invitó y que ya son amigos', async () => {
    mockClaim.mockReturnValue({ referrer_username: 'karina', status: 'pending', friends: true });
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await press('¿Te invitó alguien?');
    await fireEvent.changeText(screen.getByLabelText(FIELD), 'abc123');
    await press('Usar código');
    expect(mockClaim).toHaveBeenCalledWith('PG-ABC123');
    expect(
      screen.getByText('¡Listo! Te sumaste con la invitación de @karina. ¡Ya son amigos!'),
    ).toBeTruthy();
    await finish();
    expect(mockSaveCode).not.toHaveBeenCalled();
  });

  it('escrito sin tocar «Usar código»: se guarda antes de registrar', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await press('¿Te invitó alguien?');
    await fireEvent.changeText(screen.getByLabelText(FIELD), 'PG-ABC123');
    await finish();
    expect(mockSaveCode).toHaveBeenCalledWith('PG-ABC123', { kind: 'invite', source: 'manual' });
    expect(mockSaveCode.mock.invocationCallOrder[0]!).toBeLessThan(
      mockMutate.mock.invocationCallOrder[0]!,
    );
  });

  it('un código rechazado se avisa, no se guarda y no traba el registro', async () => {
    mockClaim.mockImplementation(() => {
      throw Object.assign(new Error('invalid_code'), { code: '22023' });
    });
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await press('¿Te invitó alguien?');
    await fireEvent.changeText(screen.getByLabelText(FIELD), 'PG-ZZZZZZ');
    await press('Usar código');
    expect(screen.getByText('No encontramos ese código.')).toBeTruthy();
    await finish();
    expect(mockSaveCode).not.toHaveBeenCalled();
    expect(mockMutate).toHaveBeenCalled();
  });

  it('si llegó por un enlace, el código ya aparece cargado', async () => {
    mockPending.mockResolvedValue({ code: 'PG-ABC123', kind: 'invite', source: 'link' });
    await render(<OnboardingScreen />);
    await toUsernameStep();
    expect(screen.getByLabelText(FIELD).props.value).toBe('PG-ABC123');
    await finish();
    // Sigue guardado como estaba: no se pisa de dónde vino.
    expect(mockSaveCode).not.toHaveBeenCalled();
    expect(mockMutate).toHaveBeenCalled();
  });

  it('con el teclado abierto: escondido al escribir el nombre, visible al escribir el código', async () => {
    await render(<OnboardingScreen />);
    await toUsernameStep();
    await press('¿Te invitó alguien?');
    await fireEvent(screen.getByLabelText(FIELD), 'focus');
    mockKeyboard = true;
    await fireEvent.changeText(screen.getByLabelText(FIELD), 'PG-ABC');
    expect(screen.getByLabelText(FIELD).props.value).toBe('PG-ABC');
    await fireEvent(screen.getByLabelText(FIELD), 'blur');
    expect(screen.queryByLabelText(FIELD)).toBeNull();
  });
});

describe('registro en otros idiomas de interfaz', () => {
  afterAll(() => __setInterfaceLanguageForTests('es'));

  it('no preelige idioma: sin elegir, no se puede seguir', async () => {
    await render(<OnboardingScreen />);
    await press('¡Empecemos! 🚀');
    await press('Continuar');
    // Sigue en el paso del idioma.
    expect(screen.getByText('¿Qué idioma quieres aprender?')).toBeTruthy();
  });

  it('la bienvenida no pregunta el idioma de la app: usa el del teléfono', async () => {
    // Quedó guardado el español de otra cuenta; el teléfono está en italiano.
    phoneIn('it-IT', 'es');
    await render(<OnboardingScreen />);
    expect(screen.getByText('Ciao! 👋')).toBeTruthy();
    expect(screen.getByText('Impara le lingue giocando con PolyGo')).toBeTruthy();
    expect(getInterfaceLanguage()).toBe('it');
    expect(screen.queryByText('Français')).toBeNull();
    expect(screen.queryByText('English')).toBeNull();
  });

  it.each([
    [
      'en',
      'Let’s go! 🚀',
      'Which language do you want to learn?',
      'Spanish, A1–B1',
      'For English speakers',
    ],
    [
      'pt-BR',
      'Vamos lá! 🚀',
      'Qual idioma você quer aprender?',
      'Inglês, A1–B2',
      'Para quem fala português',
    ],
    [
      'it',
      'Cominciamo! 🚀',
      'Quale lingua vuoi imparare?',
      'Inglese, A1–B2',
      'Per chi parla italiano',
    ],
    [
      'fr',
      'C’est parti ! 🚀',
      'Quelle langue veux-tu apprendre ?',
      'Anglais, A1–B2',
      'Pour les francophones',
    ],
  ] as const)('%s: todo el recorrido sale en ese idioma', async (ui, start, ask, tile, first) => {
    phoneIn(ui, ui);
    await render(<OnboardingScreen />);
    await press(start);
    expect(screen.getByText(ask)).toBeTruthy();
    // Arriba y abierta, la sección del idioma de la app, con su curso de inglés (A1–B2).
    expect(screen.getByText(first)).toBeTruthy();
    await fireEvent.press(screen.getByLabelText(tile));
    // Ningún texto de la pantalla queda en español.
    const texts = screen.toJSON() ? JSON.stringify(screen.toJSON()) : '';
    expect(texts).not.toMatch(/quieres|Continuar el|¿|¡|Elige|Empiezas/);
  });

  it('pt-BR: completa el registro y guarda el idioma de la app en el perfil', async () => {
    phoneIn('pt-BR', 'pt-BR');
    mockMutate.mockImplementation((_input, opts: { onSuccess: () => void }) => opts.onSuccess());
    await render(<OnboardingScreen />);
    await press('Vamos lá! 🚀');
    // El italiano (para hablantes de español) está en su sección, cerrada: se abre con un toque.
    await fireEvent.press(
      screen.getByRole('button', { name: 'Para quem fala espanhol, 7 cursos' }),
    );
    // El italiano también está en la sección de lusófonos (it-from-pt), arriba: el de abajo es it-from-es.
    await fireEvent.press(screen.getAllByLabelText('Italiano, A1–B1')[1]!);
    await press('Continuar');
    expect(screen.getByLabelText(/^B2, .*EM BREVE/)).toBeTruthy();
    await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText('Nome de jogador'), 'brasuca');
    expect(screen.getByText('JOGADOR')).toBeTruthy();
    await act(async () => {
      await press('Começar a jogar! 🎮');
    });
    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ username: 'brasuca', targetLanguage: 'it' }),
      expect.anything(),
    );
    expect(mockSaveUi).toHaveBeenCalledWith('pt-BR');
  });

  it('en inglés: los cursos para angloparlantes arriba y abiertos; los de español, cerrados y a un toque', async () => {
    phoneIn('en', 'en');
    await render(<OnboardingScreen />);
    await press('Let’s go! 🚀');
    const sections = screen.getAllByRole('button', { name: /^For .* speakers, / });
    expect(sections.map((x) => x.props.accessibilityLabel)).toEqual([
      'For English speakers, 7 courses',
      'For Spanish speakers, 7 courses',
      'For Portuguese speakers, 7 courses',
      'For Italian speakers, 7 courses',
      'For French speakers, 7 courses',
    ]);
    // Abierta, la sección de angloparlantes: el español y los cursos nuevos desde inglés.
    expect(screen.getByLabelText('Spanish, A1–B1')).toBeTruthy();
    expect(screen.getByLabelText('Italian, A1–B1')).toBeTruthy();
    expect(screen.getByLabelText('German, A1–B1')).toBeTruthy();
    // El inglés sólo se enseña desde otros idiomas: está en la sección de español, cerrada.
    expect(screen.queryByLabelText('English, A1–B2')).toBeNull();
    await fireEvent.press(sections[1]!);
    await fireEvent.press(screen.getByLabelText('English, A1–B2'));
    for (let i = 0; i < 2; i++) await press('Continue');
    await fireEvent.changeText(screen.getByLabelText('Player name'), 'yankee');
    expect(screen.getByText('English')).toBeTruthy();
  });

  it('los cursos del registro: agrupados por origen, primero el de la app y abierto', () => {
    const view = (ui: Parameters<typeof onboardingCourses>[0]) =>
      onboardingCourses(ui).map((s) => [s.source, s.expanded, s.courses.map((c) => c.course.code)]);
    expect(view('es')).toEqual([
      [
        'es',
        true,
        [
          'en-from-es',
          'fr-from-es',
          'it-from-es',
          'pt-from-es',
          'zh-from-es',
          'de-from-es',
          'ja-from-es',
        ],
      ],
      [
        'en',
        false,
        [
          'es-from-en',
          'fr-from-en',
          'pt-from-en',
          'it-from-en',
          'zh-from-en',
          'de-from-en',
          'ja-from-en',
        ],
      ],
      [
        'pt',
        false,
        [
          'en-from-pt',
          'es-from-pt',
          'fr-from-pt',
          'it-from-pt',
          'zh-from-pt',
          'de-from-pt',
          'ja-from-pt',
        ],
      ],
      [
        'it',
        false,
        [
          'en-from-it',
          'es-from-it',
          'fr-from-it',
          'pt-from-it',
          'zh-from-it',
          'de-from-it',
          'ja-from-it',
        ],
      ],
      [
        'fr',
        false,
        [
          'en-from-fr',
          'es-from-fr',
          'it-from-fr',
          'pt-from-fr',
          'zh-from-fr',
          'ja-from-fr',
          'de-from-fr',
        ],
      ],
    ]);
    expect(view('en').map(([s, e]) => [s, e])).toEqual([
      ['en', true],
      ['es', false],
      ['pt', false],
      ['it', false],
      ['fr', false],
    ]);
    // Portugués, italiano y francés: su sección arriba y abierta, con el inglés primero,
    // seguido de los cursos para cada uno.
    for (const [ui, source] of [
      ['pt-BR', 'pt'],
      ['it', 'it'],
      ['fr', 'fr'],
    ] as const) {
      const sections = view(ui);
      expect(sections[0]).toEqual([
        source,
        true,
        source === 'fr'
          ? [
              'en-from-fr',
              'es-from-fr',
              'it-from-fr',
              'pt-from-fr',
              'zh-from-fr',
              'ja-from-fr',
              'de-from-fr',
            ]
          : source === 'pt'
            ? [
                'en-from-pt',
                'es-from-pt',
                'fr-from-pt',
                'it-from-pt',
                'zh-from-pt',
                'de-from-pt',
                'ja-from-pt',
              ]
            : [
                'en-from-it',
                'es-from-it',
                'fr-from-it',
                'pt-from-it',
                'zh-from-it',
                'de-from-it',
                'ja-from-it',
              ],
      ]);
      expect(sections.slice(1).map(([s, e]) => [s, e])).toEqual(
        (['es', 'en', 'pt', 'it', 'fr'] as const)
          .filter((s) => s !== source)
          .map((s) => [s, false]),
      );
    }
  });

  it('pt-BR: el inglés para hablantes de portugués se registra con su curso', async () => {
    phoneIn('pt-BR', 'pt-BR');
    mockMutate.mockImplementation((_input, opts: { onSuccess: () => void }) => opts.onSuccess());
    await render(<OnboardingScreen />);
    await press('Vamos lá! 🚀');
    await fireEvent.press(screen.getByLabelText('Inglês, A1–B2'));
    for (let i = 0; i < 2; i++) await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText('Nome de jogador'), 'brasuca');
    await act(async () => {
      await press('Começar a jogar! 🎮');
    });
    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ targetLanguage: 'en', courseCode: 'en-from-pt' }),
      expect.anything(),
    );
  });

  it('pt-BR: el curso llega a B2, así que se puede empezar en B1 (y en B2)', async () => {
    phoneIn('pt-BR', 'pt-BR');
    mockMutate.mockImplementation((_input, opts: { onSuccess: () => void }) => opts.onSuccess());
    await render(<OnboardingScreen />);
    await press('Vamos lá! 🚀');
    await fireEvent.press(screen.getByLabelText('Inglês, A1–B2'));
    await press('Continuar');
    const b1 = screen.getByLabelText(/^B1, /);
    expect(b1.props.accessibilityState?.disabled).toBeFalsy();
    expect(screen.getByLabelText(/^B2, /).props.accessibilityState?.disabled).toBeFalsy();
    // C1 no lo publica ningún curso.
    expect(screen.getByLabelText(/^C1, /).props.accessibilityState?.disabled).toBe(true);
    await fireEvent.press(b1);
    await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText('Nome de jogador'), 'brasuca');
    await act(async () => {
      await press('Começar a jogar! 🎮');
    });
    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ courseCode: 'en-from-pt', startLevel: 'B1' }),
      expect.anything(),
    );
  });

  it('español: el inglés para hispanohablantes publica A1–B2, así que abre B1 y B2', async () => {
    phoneIn('es', 'es');
    mockMutate.mockImplementation((_input, opts: { onSuccess: () => void }) => opts.onSuccess());
    await render(<OnboardingScreen />);
    await press('¡Empecemos! 🚀');
    await fireEvent.press(screen.getByLabelText('Inglés, A1–B2'));
    await press('Continuar');
    expect(screen.getByLabelText(/^A2, /).props.accessibilityState?.disabled).toBeFalsy();
    expect(screen.getByLabelText(/^B1, /).props.accessibilityState?.disabled).toBeFalsy();
    const b2 = screen.getByLabelText(/^B2, /);
    expect(b2.props.accessibilityState?.disabled).toBeFalsy();
    // C1 no lo publica ningún curso.
    expect(screen.getByLabelText(/^C1, /).props.accessibilityState?.disabled).toBe(true);
    await fireEvent.press(b2);
    await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'hispano');
    await act(async () => {
      await press('¡Empezar a jugar! 🎮');
    });
    // Es el curso por defecto (sin courseCode): completeOnboarding lo manda por v2 por el nivel.
    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ targetLanguage: 'en', startLevel: 'B2' }),
      expect.anything(),
    );
    expect(mockMutate.mock.calls[0][0].courseCode).toBeUndefined();
  });

  it('español: un curso que publica hasta B1 (francés) abre B1 y mantiene B2 cerrado', async () => {
    phoneIn('es', 'es');
    await render(<OnboardingScreen />);
    await press('¡Empecemos! 🚀');
    await fireEvent.press(screen.getByLabelText('Francés, A1–B1'));
    await press('Continuar');
    expect(screen.getByLabelText(/^A2, /).props.accessibilityState?.disabled).toBeFalsy();
    expect(screen.getByLabelText(/^B1, /).props.accessibilityState?.disabled).toBeFalsy();
    expect(screen.getByLabelText(/^B2, /).props.accessibilityState?.disabled).toBe(true);
  });
});

describe('test de nivel en el registro', () => {
  const bank = placementBankFor(courseByCode('it-from-es')!)!;
  let given: boolean[] = [];

  beforeEach(() => {
    given = [];
  });

  /** Responde como un usuario la pregunta en pantalla (bien o mal) y sigue. */
  async function answer(correct: boolean) {
    const e = currentItem(replayPlacement(bank, given))!.exercise;
    const p = e.payload;
    if (p.type === 'order_words') {
      const target = e.answer.replace(/[.?!]$/, '').split(' ');
      for (const token of correct ? target : [...target].reverse()) {
        const free = screen
          .getAllByRole('button', { name: token })
          .filter((b) => !b.props.accessibilityState?.disabled)
          .at(-1);
        await fireEvent.press(free!);
      }
    } else if (p.type === 'short_answer') {
      await fireEvent.changeText(
        screen.getByPlaceholderText('Escribe aquí…'),
        correct ? e.answer : 'zzz qqq',
      );
    } else if ('options' in p) {
      const option = correct ? e.answer : p.options.find((x) => x !== e.answer)!;
      await fireEvent.press(screen.getByRole('radio', { name: option }));
    }
    await press('Comprobar');
    given = [...given, correct];
    await press(replayPlacement(bank, given).finished ? 'Ver mi resultado' : 'Siguiente');
  }

  async function openTest() {
    await render(<OnboardingScreen />);
    await press('¡Empecemos! 🚀');
    await fireEvent.press(screen.getByLabelText('Italiano, A1–B1'));
    await press('Continuar');
    await fireEvent.press(screen.getByLabelText(/^¿No sabes qué nivel tienes\?/));
  }

  /** Domina A1 y pierde la primera banda de A2: resultado A2. */
  async function reachA2() {
    await press('Empezar el desafío');
    for (const correct of [true, true, true, true, false, false]) await answer(correct);
    expect(screen.getByLabelText('Tu nivel estimado es A2, Básico')).toBeTruthy();
  }

  it('la opción aparece junto a los niveles, con su duración real', async () => {
    await render(<OnboardingScreen />);
    await press('¡Empecemos! 🚀');
    await fireEvent.press(screen.getByLabelText('Italiano, A1–B1'));
    await press('Continuar');
    expect(screen.getByText('¿No sabes qué nivel tienes?')).toBeTruthy();
    expect(screen.getByText(/Hasta 18 preguntas/)).toBeTruthy();
    expect(screen.getByLabelText('A1, Desde cero')).toBeTruthy();
    expect(screen.getByLabelText(/^C1, /)).toBeTruthy();
  });

  it('el nivel estimado queda puesto, sigue en el nombre y se registra con él', async () => {
    await openTest();
    expect(screen.queryByText(/otros cursos/)).toBeNull();
    await reachA2();
    await press('Continuar');
    expect(screen.getByText('¿Cómo te van a ver tus rivales?')).toBeTruthy();
    // Volver muestra el A2 elegido.
    await fireEvent.press(screen.getByLabelText('Paso anterior'));
    expect(screen.getByLabelText('A2, Sé lo básico').props.accessibilityState).toMatchObject({
      selected: true,
    });
    await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText('Nombre de jugador'), 'nivelado');
    await act(async () => {
      await press('¡Empezar a jugar! 🎮');
    });
    expect(mockMutate).toHaveBeenCalledWith(
      expect.objectContaining({ targetLanguage: 'it', startLevel: 'A2' }),
      expect.anything(),
    );
  });

  it('«Prefiero empezar desde A1» sigue el registro en A1', async () => {
    await openTest();
    await reachA2();
    await press('Prefiero empezar desde A1');
    await fireEvent.press(screen.getByLabelText('Paso anterior'));
    expect(screen.getByLabelText('A1, Desde cero').props.accessibilityState).toMatchObject({
      selected: true,
    });
  });

  it('el nivel del test no pasa a otro curso', async () => {
    await openTest();
    await reachA2();
    await press('Continuar');
    await fireEvent.press(screen.getByLabelText('Paso anterior'));
    await fireEvent.press(screen.getByLabelText('Paso anterior'));
    await fireEvent.press(screen.getByLabelText('Francés, A1–B1'));
    await press('Continuar');
    expect(screen.getByLabelText('A1, Desde cero').props.accessibilityState).toMatchObject({
      selected: true,
    });
  });

  it('salir vuelve a los niveles, y «atrás» de Android pide confirmación en vez de cerrar la app', async () => {
    const back = jest.spyOn(BackHandler, 'addEventListener');
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    await openTest();
    await press('Empezar el desafío');
    const handler = back.mock.calls
      .filter(([e]) => e === 'hardwareBackPress')
      .at(-1)![1] as () => boolean;
    let handled = false;
    await act(async () => {
      handled = handler();
    });
    expect(handled).toBe(true);
    expect(alert).toHaveBeenCalledWith('¿Salir del test?', expect.any(String), expect.any(Array));
    const buttons = alert.mock.calls[0]![2] as { text: string; onPress?: () => void }[];
    await act(async () => buttons.find((b) => b.text === 'Salir')!.onPress!());
    expect(screen.getByText('¿Cuánto sabes ya?')).toBeTruthy();
    expect(mockMutate).not.toHaveBeenCalled();
    back.mockRestore();
    alert.mockRestore();
  });
});
