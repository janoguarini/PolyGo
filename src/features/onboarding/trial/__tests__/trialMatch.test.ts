import { ARCADE, type ArcadeAnswer } from '@shared/arcade';
import { cosmeticById } from '@shared/cosmetics';
import { COURSES } from '@shared/courses';
import { rushLabel } from '@shared/wordRush';

import { currentChallenge } from '@/features/battle/arcade/arcadeState';
import { battleReducer, initialBattleState, type BattleState } from '@/features/battle/state';

import { BOT_LOOK, createTrialMatch, type TrialResult } from '../trialMatch';
import { trialWords } from '../words';

/** Azar repetible (mulberry32). */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const spanishToEnglish = { target: 'en', source: 'es' } as Parameters<typeof trialWords>[0];

function setup(seed: number, beginner = true) {
  const random = seeded(seed);
  const words = trialWords(spanishToEnglish, beginner);
  let state: BattleState = initialBattleState;
  const results: TrialResult[] = [];
  const match = createTrialMatch({
    words,
    beginner,
    languageCode: 'en',
    me: { username: 'ana', avatarId: 'skin-classic', rating: 0, gamesPlayed: 0 },
    pictures: true,
    random,
    emit: (action) => {
      state = battleReducer(state, action);
    },
    onFinish: (r) => results.push(r),
  });
  const pairs = (x: string, y: string) =>
    words.some(
      (w) =>
        (w.text === x && rushLabel(w.translationEs) === y) ||
        (w.text === y && rushLabel(w.translationEs) === x),
    );
  /** Responde lo que hay en pantalla, como una persona que sabe las palabras (o no). */
  const play = (right: boolean) => {
    const view = currentChallenge(state.arcade!)!;
    if (view.kind === 'picture') {
      const ok = view.options.findIndex((o) =>
        words.some((w) => w.text === o && w.picture === view.emoji),
      );
      return submit(view.index, {
        kind: 'picture',
        option: right ? ok : (ok + 1) % view.options.length,
      });
    }
    if (view.kind === 'connect') {
      const solved = state.arcade!.solved;
      const l = view.left.findIndex((_, i) => !solved.some(([x]) => x === i));
      const ok = view.right.findIndex((r) => pairs(view.left[l]!, r));
      const bad = view.right.findIndex((_, i) => i !== ok && !solved.some(([, y]) => y === i));
      return submit(view.index, { kind: 'connect', left: l, right: right || bad < 0 ? ok : bad });
    }
    if (view.kind !== 'swipe') throw new Error(`formato inesperado: ${view.kind}`);
    return submit(view.index, {
      kind: 'swipe',
      accept: pairs(view.prompt, view.candidate) === right,
    });
  };
  const submit = (index: number, answer: ArcadeAnswer) => {
    const pair: [number, number] | undefined =
      answer.kind === 'connect' ? [answer.left, answer.right] : undefined;
    const result = match.answer(index, answer);
    if (result) {
      state = battleReducer(state, {
        type: 'arcade_submit',
        challengeIndex: index,
        ...(pair ? { pair } : {}),
      });
      state = battleReducer(state, { type: 'arcade_result', result });
    }
    return result;
  };
  return { match, results, play, state: () => state };
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

describe('partida de prueba', () => {
  it('cuenta regresiva, 60 s de juego y resultado una sola vez', async () => {
    const t = setup(1);
    t.match.start();
    expect(t.state().phase).toBe('countdown');
    await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
    expect(t.state().phase).toBe('playing');
    await jest.advanceTimersByTimeAsync(ARCADE.durationMs - 1);
    expect(t.results).toHaveLength(0);
    await jest.advanceTimersByTimeAsync(10_000);
    expect(t.results).toHaveLength(1);
  });

  it.each([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])(
    'quien contesta aunque sea despacio y con errores, gana (azar %i)',
    async (seed) => {
      const t = setup(seed);
      t.match.start();
      await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
      for (let i = 0; i < 12; i++) {
        await jest.advanceTimersByTimeAsync(4_500);
        t.play(i % 2 === 0);
        const [me, bot] = t.state().scores;
        expect(bot!.score).toBeLessThanOrEqual(me!.score);
      }
      await jest.advanceTimersByTimeAsync(20_000);
      expect(t.results[0]!.score).toBeGreaterThan(0);
      expect(t.results[0]!.outcome).toBe('win');
    },
  );

  it('el bot también juega: suma cuando el jugador suma', async () => {
    const t = setup(3);
    t.match.start();
    await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
    for (let i = 0; i < 25; i++) {
      await jest.advanceTimersByTimeAsync(2_200);
      t.play(true);
    }
    await jest.advanceTimersByTimeAsync(20_000);
    expect(t.results[0]!.botScore).toBeGreaterThan(0);
    expect(t.results[0]!.botScore).toBeLessThan(t.results[0]!.score);
  });

  it('quien no toca nada, pierde (el bot no se queda en cero)', async () => {
    const t = setup(6);
    t.match.start();
    await jest.advanceTimersByTimeAsync(70_000);
    expect(t.results[0]!.outcome).toBe('loss');
    expect(t.results[0]!.botScore).toBeGreaterThan(0);
  });

  it('al saltarla no queda nada corriendo', async () => {
    const t = setup(4);
    t.match.start();
    await jest.advanceTimersByTimeAsync(10_000);
    t.match.stop();
    expect(jest.getTimerCount()).toBe(0);
    expect(t.results).toHaveLength(0);
  });

  it('una respuesta a un desafío que ya pasó no cuenta', async () => {
    const t = setup(5);
    t.match.start();
    expect(t.match.answer(0, { kind: 'swipe', accept: true })).toBeNull();
    await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
    expect(t.match.answer(1, { kind: 'swipe', accept: true })).toBeNull();
  });
});

it('el bot usa una skin y un fondo que están en la tienda', () => {
  for (const id of [BOT_LOOK.avatarId, BOT_LOOK.backgroundId]) {
    expect(cosmeticById(id)).toMatchObject({ rarity: 'common' });
    expect(cosmeticById(id)?.retired).toBeFalsy();
  }
});

describe('palabras de la partida de prueba', () => {
  it.each(COURSES.map((c) => [c.code, c] as const))(
    '%s: fáciles y completas; de cero, sólo cuatro y alcanzan para los tres juegos',
    (_, c) => {
      for (const beginner of [true, false]) {
        const words = trialWords(c, beginner);
        expect(words).toHaveLength(beginner ? 4 : 23);
        for (const w of words) {
          expect(w.text).toBeTruthy();
          expect(w.translationEs).toBeTruthy();
          expect(w.picture).toBeTruthy();
          expect(w.level).toBe('A1');
        }
        expect(new Set(words.map((w) => w.text)).size).toBe(words.length);
      }
      const seen = new Map<string, number>();
      let state: BattleState = initialBattleState;
      const match = createTrialMatch({
        words: trialWords(c, true),
        beginner: true,
        languageCode: c.target,
        me: { username: 'ana', avatarId: 'skin-classic', rating: 0, gamesPlayed: 0 },
        pictures: true,
        random: seeded(1),
        emit: (action) => {
          state = battleReducer(state, action);
          for (const v of Object.values(state.arcade?.challenges ?? {})) {
            seen.set(
              v.kind,
              v.kind === 'connect' ? v.left.length : 'options' in v ? v.options.length : 0,
            );
          }
        },
        onFinish: () => {},
      });
      match.start();
      jest.advanceTimersByTime(ARCADE.countdownMs + 1);
      // La primera siempre es «Imagen», con sólo dos opciones.
      expect(seen.get('picture')).toBe(2);
      match.stop();
    },
  );
});
