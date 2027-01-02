import { fireEvent, render, screen } from '@testing-library/react-native';

import type { BattleFinish, PlayerResult } from '@shared/protocol';

import { Text } from '@/design-system';
import { __setInterfaceLanguageForTests } from '@/i18n';

import { BattleResult } from '../components/BattleResult';
import { rankFrameAlreadyUnlocked } from '../components/RankFrameUnlock';
import { rankUpKind } from '../components/RankUpCelebration';
import { resultFoxSize } from '../components/ResultHero';

// Ofrecer los avisos después del festejo se prueba aparte (push/__tests__/retryAsk.test.tsx).
jest.mock('@/features/push/components/PushAskSheet', () => ({ RankUpAsk: () => null }));
// La reseña se prueba en storeReview y en rankUpShare.
jest.mock('@/features/storeReview/ReviewArea', () => ({
  ReviewArea: (p: { children: React.ReactNode }) => p.children,
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  selectionAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'light', Heavy: 'heavy' },
  NotificationFeedbackType: { Success: 'success', Error: 'error', Warning: 'warning' },
}));
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
// El aviso del marco de rango lee tu perfil y equipa con el servidor.
const mockProfile: { frame_id: string | null; avatar_id: string; target_language: string } = {
  frame_id: null,
  avatar_id: 'skin-classic',
  target_language: 'zh',
};
// Picos por idioma posicionado e historial de ELO (de ahí sale qué marcos ya desbloqueaste).
let mockPeaks: { language: string; peak: number }[] = [];
let mockReached: { language: string; battleId: string | null }[] = [];
const mockEquip = jest.fn();
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: mockProfile } }),
  useRankFrameEvidence: () => ({
    data: { peaks: mockPeaks, reached: mockReached },
    isPending: false,
  }),
}));
jest.mock('@/features/cosmetics/api', () => ({
  useEquipCosmetic: () => ({ mutate: mockEquip, isPending: false, isError: false }),
}));
// Con «reducir movimiento» (como el mock global): el rango nuevo se ve enseguida, sin partículas.
jest.mock('react-native-reanimated', () => {
  const { View, Text, ScrollView } = jest.requireActual('react-native');
  const animation = () => {
    const builder: Record<string, () => unknown> = {};
    for (const method of ['duration', 'delay', 'springify', 'damping', 'easing']) {
      builder[method] = () => builder;
    }
    return builder;
  };
  const Animated = { View, Text, ScrollView, createAnimatedComponent: (c: unknown) => c };
  return {
    __esModule: true,
    default: Animated,
    ...Animated,
    useSharedValue: (value: unknown) => ({ value }),
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => true,
    withTiming: (value: unknown) => value,
    withRepeat: (value: unknown) => value,
    withSpring: (value: unknown) => value,
    withSequence: (...values: unknown[]) => values[values.length - 1],
    withDelay: (_: number, value: unknown) => value,
    interpolate: (_value: number, _input: number[], output: number[]) => output[0],
    Easing: {
      out: (f: unknown) => f,
      in: (f: unknown) => f,
      inOut: (f: unknown) => f,
      cubic: () => 0,
      quad: () => 0,
      linear: () => 0,
    },
    FadeIn: animation(),
    FadeInDown: animation(),
    FadeInUp: animation(),
    FadeOut: animation(),
    FadeOutUp: animation(),
    ZoomIn: animation(),
  };
});

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockPeaks = [];
  mockReached = [];
});

describe('cuándo se celebra un ascenso', () => {
  it('subir de división (Bronce III → Bronce II), de rango (Bronce → Plata) o entrar al ranking', () => {
    expect(rankUpKind(182, 200, true, true)).toBe('division');
    expect(rankUpKind(390, 410, true, true)).toBe('tier');
    expect(rankUpKind(100, 116, false, true)).toBe('placed');
  });

  it('no se celebra si no subiste de escalón, bajaste, perdiste sin posicionar o no hubo ELO', () => {
    expect(rankUpKind(200, 215, true, true)).toBeNull();
    expect(rankUpKind(200, 182, true, false)).toBeNull();
    expect(rankUpKind(100, 100, false, false)).toBeNull();
    expect(rankUpKind(null, null, true, true)).toBeNull();
    expect(rankUpKind(182, null, true, true)).toBeNull();
  });
});

const line = (over: Partial<PlayerResult>): PlayerResult => ({
  slot: 1,
  username: 'ana',
  isBot: false,
  score: 11_554,
  correct: 38,
  answered: 40,
  outcome: 'win',
  forfeited: false,
  ratingBefore: 182,
  ratingAfter: 200,
  placedBefore: true,
  ...over,
});

const finish = (me: Partial<PlayerResult>, over: Partial<BattleFinish> = {}): BattleFinish => ({
  battleId: 'b1',
  mode: 'ranked',
  status: 'completed',
  yourSlot: 1,
  players: [
    line(me),
    line({
      slot: 2,
      username: 'Maximiliano Gil',
      isBot: true,
      score: 9_650,
      outcome: 'loss',
      ratingBefore: null,
      ratingAfter: null,
    }),
  ],
  achievementsUnlocked: [],
  rating: 'competitive',
  calibration: null,
  ...over,
});

describe('celebración en el resultado', () => {
  it('al subir de división muestra «¡ASCENDISTE!», el rango nuevo y de dónde venís; «¡Vamos!» la cierra', async () => {
    await render(<BattleResult result={finish({})} onPlayAgain={jest.fn()} onExit={jest.fn()} />);
    expect(screen.getByText('¡ASCENDISTE!')).toBeTruthy();
    // En la celebración y en la tarjeta de rango de abajo.
    expect(screen.getAllByText('Bronce II')).toHaveLength(2);
    expect(screen.getByText('Dejaste atrás Bronce III')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: '¡Vamos!' }));
    expect(screen.queryByText('¡ASCENDISTE!')).toBeNull();
    expect(screen.getAllByText('Bronce II')).toHaveLength(1);
    // Debajo sigue el resultado de siempre.
    expect(screen.getByLabelText(/^Ascendiste a /)).toBeTruthy();
  });

  it('al llegar a un rango nuevo dice «¡NUEVO RANGO!»', async () => {
    await render(
      <BattleResult
        result={finish({ ratingBefore: 390, ratingAfter: 410 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡NUEVO RANGO!')).toBeTruthy();
    expect(screen.getByText('Dejaste atrás Bronce I')).toBeTruthy();
  });

  it('rango nuevo: avisa el marco desbloqueado y «Ponérmelo» lo equipa ahí mismo', async () => {
    mockProfile.frame_id = null;
    mockEquip.mockReset();
    await render(
      <BattleResult
        result={finish({ ratingBefore: 390, ratingAfter: 410 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡Desbloqueaste el marco de Plata!')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Ponérmelo' }));
    expect(mockEquip).toHaveBeenCalledWith(
      { kind: 'frame', itemId: 'frame_rank' },
      expect.anything(),
    );
  });

  it('al entrar al ranking también avisa (Bronce); si ya lo tenías puesto, sólo que cambió', async () => {
    mockProfile.frame_id = null;
    const view = await render(
      <BattleResult
        result={finish({ ratingBefore: 100, ratingAfter: 116, placedBefore: false })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡Desbloqueaste el marco de Bronce!')).toBeTruthy();
    await view.unmount();
    mockProfile.frame_id = 'frame_rank';
    await render(
      <BattleResult
        result={finish({ ratingBefore: 390, ratingAfter: 410 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('Tu marco de rango ahora es de Plata')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Ponérmelo' })).toBeNull();
  });

  it('el marco que ya desbloqueaste en otro idioma no se vuelve a ofrecer', async () => {
    mockProfile.frame_id = null;
    // Bronce en francés (pico 300): entrar al ranking en chino no desbloquea nada nuevo.
    mockPeaks = [
      { language: 'fr', peak: 300 },
      { language: 'zh', peak: 116 },
    ];
    const view = await render(
      <BattleResult
        result={finish({ ratingBefore: 100, ratingAfter: 116, placedBefore: false })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡ENTRASTE AL RANKING!')).toBeTruthy();
    expect(screen.queryByText(/marco/)).toBeNull();
    await view.unmount();
    // Plata sí es nuevo: en francés sólo llegaste a Bronce.
    mockPeaks = [
      { language: 'fr', peak: 300 },
      { language: 'zh', peak: 410 },
    ];
    await render(
      <BattleResult
        result={finish({ ratingBefore: 390, ratingAfter: 410 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡Desbloqueaste el marco de Plata!')).toBeTruthy();
  });

  it('bajar y volver a subir en el mismo idioma festeja, pero el marco no se regala de nuevo', async () => {
    mockProfile.frame_id = null;
    // Llegaste a Plata (405) en otra partida, bajaste y ahora volvés: el pico es esta partida (420).
    mockPeaks = [{ language: 'zh', peak: 420 }];
    mockReached = [
      { language: 'zh', battleId: 'vieja' },
      { language: 'zh', battleId: 'b1' },
    ];
    await render(
      <BattleResult
        result={finish({ ratingBefore: 390, ratingAfter: 420 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
      />,
    );
    expect(screen.getByText('¡NUEVO RANGO!')).toBeTruthy();
    expect(screen.queryByText(/marco/)).toBeNull();
  });

  it('qué cuenta como "ya lo tenías"', () => {
    const ctx = { language: 'zh', rating: 410, battleId: 'b1', firstPlacement: false };
    const ev = (
      peaks: { language: string; peak: number }[],
      reached: { language: string; battleId: string | null }[] = [],
    ) => ({ peaks, reached });
    // Sólo esta partida te llevó a Plata: es nuevo.
    expect(
      rankFrameAlreadyUnlocked(
        ev([{ language: 'zh', peak: 410 }], [{ language: 'zh', battleId: 'b1' }]),
        ctx,
      ),
    ).toBe(false);
    // Un pico más alto en el mismo idioma, o Plata en otro idioma: ya lo tenías.
    expect(rankFrameAlreadyUnlocked(ev([{ language: 'zh', peak: 900 }]), ctx)).toBe(true);
    expect(rankFrameAlreadyUnlocked(ev([{ language: 'fr', peak: 410 }]), ctx)).toBe(true);
    expect(rankFrameAlreadyUnlocked(ev([{ language: 'fr', peak: 300 }]), ctx)).toBe(false);
    // Un idioma sin posicionar no cuenta, ni lo anterior a entrar al ranking en este idioma.
    expect(rankFrameAlreadyUnlocked(ev([], [{ language: 'it', battleId: 'x' }]), ctx)).toBe(false);
    expect(
      rankFrameAlreadyUnlocked(
        ev([{ language: 'zh', peak: 116 }], [{ language: 'zh', battleId: 'x' }]),
        {
          ...ctx,
          rating: 116,
          firstPlacement: true,
        },
      ),
    ).toBe(false);
  });

  it('subir de división no muestra el aviso del marco (el arte no cambia)', async () => {
    mockProfile.frame_id = null;
    await render(<BattleResult result={finish({})} onPlayAgain={jest.fn()} onExit={jest.fn()} />);
    expect(screen.queryByText(/marco/)).toBeNull();
  });

  it('sin subir de escalón, sin ELO o en un amistoso no hay celebración', async () => {
    const cases: BattleFinish[] = [
      finish({ ratingBefore: 200, ratingAfter: 215 }),
      finish({ ratingBefore: null, ratingAfter: null }, { rating: 'unrated' }),
      finish({}, { friendly: true }),
    ];
    for (const result of cases) {
      const view = await render(
        <BattleResult result={result} onPlayAgain={jest.fn()} onExit={jest.fn()} />,
      );
      expect(screen.queryByText('¡ASCENDISTE!')).toBeNull();
      expect(screen.queryByText('¡NUEVO RANGO!')).toBeNull();
      await view.unmount();
    }
  });
});

describe('XP en el resultado de la partida', () => {
  it('la recompensa (tarjeta de XP) se muestra en el resultado', async () => {
    await render(
      <BattleResult
        result={finish({ ratingBefore: 200, ratingAfter: 215 })}
        onPlayAgain={jest.fn()}
        onExit={jest.fn()}
        reward={<Text>+30 XP</Text>}
      />,
    );
    expect(screen.getByText('+30 XP')).toBeTruthy();
    // Va debajo del encabezado, antes del marcador de la partida.
    const tree = JSON.stringify(screen.toJSON());
    expect(tree.indexOf('+30 XP')).toBeLessThan(tree.indexOf('Maximiliano Gil'));
  });
});

describe('el rango siempre se ve sin scrollear', () => {
  it('el zorro usa sólo lo que sobra después de reservar el título, la división y la XP', () => {
    // iPhone 14/15/16 (852 pt menos zonas seguras ≈ 759): zorro mediano y todo a la vista, hasta los botones.
    expect(resultFoxSize(759, true, true)).toBe(215);
    // Sin errores no está «Analiza tus errores»: ese lugar es para el zorro.
    expect(resultFoxSize(759, true)).toBe(300);
    // Pantallas altas: tope de 300.
    expect(resultFoxSize(1_000, true)).toBe(300);
    // Android de 800 pt (≈ 748): zorro un poco más chico.
    expect(resultFoxSize(748, true, true)).toBe(204);
    // iPhone SE (≈ 647): chico, todavía visible.
    expect(resultFoxSize(647, true, true)).toBe(103);
    // Más chica todavía: no entra, se oculta y quedan el rango y la XP a la vista.
    expect(resultFoxSize(620, true, true)).toBe(0);
    // Sin ELO no hay tarjeta de división: el zorro puede ser más grande.
    expect(resultFoxSize(759, false)).toBe(300);
  });
});
