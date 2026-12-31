import { verdictForText } from '@shared/answers';
import { ARCADE, type ArcadeAnswer } from '@shared/arcade';
import { cosmeticById } from '@shared/cosmetics';
import { COURSES } from '@shared/courses';
import { rushLabel, type RushWord } from '@shared/wordRush';

import { currentChallenge } from '@/features/battle/arcade/arcadeState';
import { battleReducer, initialBattleState, type BattleState } from '@/features/battle/state';

import { BOT_LOOK, createTrialMatch, type TrialResult } from '../trialMatch';
import { seeded } from '../../../../../content/trial-bank/checks';
import { trialContent } from '../content';

const course = (code: string) => COURSES.find((c) => c.code === code)!;

function setup(seed: number, code = 'en-from-es', pictures = true) {
  const random = seeded(seed);
  const { target } = course(code);
  const content = trialContent(course(code));
  const label = (w: RushWord) => rushLabel(w.support?.[code] ?? w.translationEs);
  const prefetched: string[] = [];
  const kinds: string[] = [];
  let state: BattleState = initialBattleState;
  const results: TrialResult[] = [];
  const match = createTrialMatch({
    content,
    languageCode: target,
    me: { username: 'ana', avatarId: 'skin-classic', rating: 0, gamesPlayed: 0 },
    pictures,
    prefetch: (text) => prefetched.push(text),
    random,
    emit: (action) => {
      state = battleReducer(state, action);
    },
    onFinish: (r) => results.push(r),
  });
  const pairs = (x: string, y: string) => content.words.some((w) => w.text === x && label(w) === y);
  /** Responde lo que hay en pantalla, como una persona que sabe las palabras (o no). */
  const play = (right: boolean) => {
    const view = currentChallenge(state.arcade!)!;
    kinds.push(view.kind);
    if (view.kind === 'audio') {
      const ok = view.options.findIndex((o) => pairs(view.prompt, o));
      return submit(view.index, {
        kind: 'audio',
        option: right ? ok : (ok + 1) % view.options.length,
      });
    }
    if (view.kind === 'sentence') {
      const s = content.sentences.find(
        (x) =>
          (x.support?.[code] ?? x.translation) === view.translation &&
          [...x.tokens].sort().join() === [...view.tokens].sort().join(),
      )!;
      const free = view.tokens.map((_, i) => i);
      const order = s.tokens.map(
        (t) =>
          free.splice(
            free.findIndex((i) => view.tokens[i] === t),
            1,
          )[0]!,
      );
      const built = (o: number[]) => o.map((i) => view.tokens[i]).join(' ');
      const wrong = order
        .map((_, i) => [...order.slice(i), ...order.slice(0, i)])
        .find((o) => !verdictForText(built(o), [s.answer, ...s.acceptedAnswers], false).correct)!;
      return submit(view.index, { kind: 'sentence', order: right ? order : wrong });
    }
    if (view.kind === 'picture') {
      const ok = view.options.findIndex((o) =>
        content.words.some((w) => w.text === o && w.picture === view.emoji),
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
  return { match, results, play, prefetched, kinds, state: () => state };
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

describe('como una Ranked de Bronce III', () => {
  const begin = async (t: ReturnType<typeof setup>) => {
    t.match.start();
    await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
  };

  it.each(['en-from-es', 'zh-from-pt', 'fr-from-it', 'de-from-en', 'ja-from-fr'])(
    '%s: empieza con una imagen y usa todos los ejercicios, con sus traducciones',
    async (code) => {
      const kinds = new Set<string>();
      for (const seed of [1, 2, 3]) {
        const t = setup(seed, code);
        await begin(t);
        for (let i = 0; i < 40; i++) {
          await jest.advanceTimersByTimeAsync(1_300);
          expect(t.play(true)).toMatchObject({ correct: true });
        }
        expect(t.kinds[0]).toBe('picture');
        for (const k of t.kinds) kinds.add(k);
        await jest.advanceTimersByTimeAsync(20_000);
        const r = t.results[0]!;
        const by = Object.values(r.byKind);
        expect(by.reduce((n, k) => n + k.answered, 0)).toBe(r.answered);
        expect(by.reduce((n, k) => n + k.correct, 0)).toBe(r.correct);
      }
      const sentence = /^(de|ja)/.test(code) ? [] : ['sentence'];
      expect([...kinds].sort()).toEqual(
        ['audio', 'connect', 'picture', 'swipe', ...sentence].sort(),
      );
    },
  );

  it('cuatro opciones y tableros de cuatro parejas', async () => {
    const t = setup(2);
    await begin(t);
    for (let i = 0; i < 30; i++) {
      const view = currentChallenge(t.state().arcade!)!;
      if ('options' in view) expect(view.options).toHaveLength(4);
      if (view.kind === 'connect') expect(view.left).toHaveLength(4);
      await jest.advanceTimersByTimeAsync(1_300);
      t.play(true);
    }
  });

  it('una frase mal ordenada pasa a la siguiente; nunca queda trabado contestando todo mal', async () => {
    let sentences = 0;
    for (const seed of [1, 2, 3, 4]) {
      const t = setup(seed);
      await begin(t);
      for (let i = 0; i < 40; i++) {
        await jest.advanceTimersByTimeAsync(1_300);
        const before = currentChallenge(t.state().arcade!)!;
        const result = t.play(false)!;
        if (before.kind === 'sentence') {
          sentences++;
          expect(result).toMatchObject({ correct: false, done: true, points: 0 });
          expect(currentChallenge(t.state().arcade!)!.index).toBe(before.index + 1);
        }
        // En el tablero, errar deja seguir probando: para avanzar, la pareja correcta.
        if (before.kind === 'connect') for (let n = 0; n < 4; n++) t.play(true);
      }
      await jest.advanceTimersByTimeAsync(20_000);
      expect(t.results).toHaveLength(1);
    }
    expect(sentences).toBeGreaterThan(4);
  });

  it('un teléfono que no muestra las imágenes juega los otros cuatro, y arranca con uno corto', async () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const t = setup(seed, 'en-from-es', false);
      await begin(t);
      for (let i = 0; i < 20; i++) {
        await jest.advanceTimersByTimeAsync(1_300);
        t.play(true);
      }
      expect(['swipe', 'audio']).toContain(t.kinds[0]);
      expect(t.kinds).not.toContain('picture');
    }
  });

  it('pide los audios de los primeros desafíos en la cuenta regresiva', async () => {
    let asked = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const t = setup(seed);
      t.match.start();
      const early = [...t.prefetched];
      asked += early.length;
      await jest.advanceTimersByTimeAsync(ARCADE.countdownMs);
      for (let i = 0; i < 4;) {
        const view = currentChallenge(t.state().arcade!)!;
        if (view.kind === 'audio') expect(early).toContain(view.prompt);
        await jest.advanceTimersByTimeAsync(1_300);
        t.play(true);
        i = currentChallenge(t.state().arcade!)!.index;
      }
      t.match.stop();
    }
    expect(asked).toBeGreaterThan(3);
  });
});
