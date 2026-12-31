import { errorCode, errorMessage } from './state';
import type { AdReward, FullscreenAdHandle } from './types';

export type ShowResult =
  /** Se mostró y el usuario lo cerró. */
  | { outcome: 'closed'; earned: AdReward | null }
  /** No había anuncio cargado: no se bloquea la navegación esperando uno. */
  | { outcome: 'not_ready' }
  /** No se puede mostrar a este usuario ahora (excluido, sin consentimiento o SDK sin listo). */
  | { outcome: 'blocked' }
  | { outcome: 'error'; error: string };

/** Una carga fallida, para la analítica. */
export interface LoadFailure {
  /** Código corto del SDK, p. ej. googleMobileAds/no-fill. */
  code: string;
  /** Lo que dijo Google, sin direcciones ni números largos. */
  message: string | null;
  /** Qué intento de la ronda fue (1 = el primero). */
  attempt: number;
  /** Cuánto tardó en fallar. */
  loadMs: number;
}

export interface FullscreenSlotDeps {
  /** null si la plataforma no tiene unidad (web). */
  adUnitId: string | null;
  create: (adUnitId: string) => FullscreenAdHandle;
  /** Consulta la disponibilidad global (consentimiento + SDK + elegibilidad). */
  canServe: () => boolean;
  /** Avisa cada carga fallida. */
  onLoadError?: (failure: LoadFailure) => void;
  /** Esperas antes de cada reintento tras una carga fallida. Al terminarse, espera al próximo preload(). */
  retryDelaysMs?: readonly number[];
  /** Un anuncio cargado hace más que esto se descarta y se pide otro (los de Google vencen a la hora). */
  maxAgeMs?: number;
}

/** Lo que pasó con las cargas de este lugar desde que se abrió la app (panel de diagnóstico). */
export interface SlotDiagnostics {
  requests: number;
  loaded: number;
  failed: number;
  loading: boolean;
  ready: boolean;
  lastError: string | null;
  lastMessage: string | null;
  lastErrorAt: number | null;
  lastLoadedAt: number | null;
}

/** Hasta cuándo se espera que el anuncio se abra después de show(). */
export const OPEN_TIMEOUT_MS = 2_500;
/** Tope de un anuncio abierto (un video con recompensa dura 30 s; esto es sólo una red de seguridad). */
export const CLOSE_TIMEOUT_MS = 120_000;
/**
 * Cuánto se deja vivo un anuncio ya mostrado antes de destruirlo. El ingreso (PAID de AdMob, que el
 * adaptador de RevenueCat reporta) puede llegar después del cierre: destruirlo enseguida lo perdería.
 */
export const RETIRE_DELAY_MS = 30_000;

/** true si la promesa se resolvió antes de `ms` milisegundos. */
function settlesWithin(promise: Promise<unknown>, ms: number): Promise<boolean> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), ms);
    void promise.then(() => {
      clearTimeout(timer);
      resolve(true);
    });
  });
}

/**
 * Un «lugar» de anuncio a pantalla completa: mantiene a lo sumo un anuncio precargado, lo muestra
 * cuando se pide y precarga el siguiente al cerrarse. Después de un error de carga reintenta sólo lo
 * que diga `retryDelaysMs` (por defecto nada) y nunca en bucle: al agotarse, la próxima llamada a
 * preload() o show() empieza otra ronda. Mientras hay un reintento esperando, preload() no lo adelanta.
 */
export function createFullscreenSlot({
  adUnitId,
  create,
  canServe,
  onLoadError,
  retryDelaysMs = [],
  maxAgeMs = Infinity,
}: FullscreenSlotDeps) {
  let handle: FullscreenAdHandle | null = null;
  let unsubscribe: (() => void)[] = [];
  let loading = false;
  let showing = false;
  let lastError: string | null = null;
  let lastMessage: string | null = null;
  // Excluido mientras se mostraba: descartar al cerrarse.
  let discardPending = false;
  // Para el anuncio que se está mostrando.
  let earned: AdReward | null = null;
  let onClose: (() => void) | null = null;
  let onOpen: (() => void) | null = null;
  // Quienes esperan que termine la carga en curso (show con waitMs).
  let loadWaiters: ((ok: boolean) => void)[] = [];
  const stats = { requests: 0, loaded: 0, failed: 0 };
  let lastErrorAt: number | null = null;
  let lastLoadedAt: number | null = null;
  // Reintentos ya programados en esta ronda.
  let retries = 0;
  let retryTimer: ReturnType<typeof setTimeout> | null = null;
  // Rondas seguidas sin anuncio (una ronda = la carga con sus reintentos, o una espera agotada).
  let failedInARow = 0;
  let roundCounted = false;
  let loadStartedAt = 0;

  function roundFailed(): void {
    if (roundCounted) return;
    roundCounted = true;
    failedInARow += 1;
  }

  function resetRetries(): void {
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = null;
    retries = 0;
  }

  /** El próximo intento, si queda alguno en la ronda. */
  function scheduleRetry(): void {
    const delay = retryDelaysMs[retries];
    if (delay === undefined) {
      retries = 0;
      endRound();
      return;
    }
    retries += 1;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      // Pasó a Plus o se quedó sin consentimiento mientras esperaba.
      if (canServe()) preload();
      else {
        retries = 0;
        settleWaiters(false);
      }
    }, delay);
  }

  /**
   * No queda otro intento: quien estaba esperando el anuncio ya no lo espera más. Ese toque terminó sin
   * video y cuenta, aunque la misma carga ya haya agotado la espera de un toque anterior.
   */
  function endRound(): void {
    if (loadWaiters.length > 0) roundCounted = false;
    roundFailed();
    settleWaiters(false);
  }

  const expired = () =>
    Boolean(handle?.loaded) && lastLoadedAt !== null && Date.now() - lastLoadedAt >= maxAgeMs;

  function settleWaiters(ok: boolean): void {
    const waiters = loadWaiters;
    loadWaiters = [];
    for (const w of waiters) w(ok);
  }

  function loadFailed(error: unknown): void {
    loading = false;
    lastError = errorCode(error);
    lastMessage = errorMessage(error);
    lastErrorAt = Date.now();
    stats.failed += 1;
    try {
      onLoadError?.({
        code: lastError,
        message: lastMessage,
        attempt: retries + 1,
        loadMs: lastErrorAt - loadStartedAt,
      });
    } catch {
      // El diagnóstico nunca rompe el anuncio.
    }
    scheduleRetry();
  }

  function ensureHandle(): FullscreenAdHandle | null {
    if (handle || !adUnitId) return handle;
    try {
      handle = create(adUnitId);
    } catch (error) {
      loadFailed(error);
      return null;
    }
    const h = handle;
    unsubscribe = [
      h.onLoaded(() => {
        loading = false;
        lastError = null;
        lastMessage = null;
        lastLoadedAt = Date.now();
        stats.loaded += 1;
        failedInARow = 0;
        resetRetries();
        settleWaiters(true);
      }),
      h.onError((error) => {
        // Un error mientras se muestra termina la presentación (no es una carga fallida).
        if (showing) {
          lastError = errorCode(error);
          onClose?.();
          return;
        }
        loadFailed(error);
      }),
      h.onEarned((reward) => {
        if (showing) earned = reward;
      }),
      h.onOpened(() => onOpen?.()),
      h.onClosed(() => onClose?.()),
    ];
    return h;
  }

  function preload(): void {
    if (!canServe() || showing || retryTimer) return;
    if (expired()) destroyHandle();
    if (!loading) {
      loadStartedAt = Date.now();
      if (retries === 0) roundCounted = false;
    }
    const h = ensureHandle();
    if (!h || h.loaded || loading) return;
    loading = true;
    stats.requests += 1;
    try {
      h.load();
    } catch (error) {
      loadFailed(error);
    }
  }

  /**
   * Carga (si hace falta) y espera hasta `waitMs`: true si quedó un anuncio listo. Si la carga falla y
   * queda un reintento, lo espera también, siempre dentro de `waitMs`.
   */
  function waitUntilLoaded(waitMs: number): Promise<boolean> {
    preload();
    if (handle?.loaded) return Promise.resolve(true);
    if (!loading && !retryTimer) return Promise.resolve(false);
    return new Promise<boolean>((resolve) => {
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        loadWaiters = loadWaiters.filter((w) => w !== finish);
        resolve(ok);
      };
      const timer = setTimeout(() => {
        // Se esperó todo y no apareció: cuenta como una ronda fallida aunque siga cargando.
        roundCounted = false;
        roundFailed();
        finish(false);
      }, waitMs);
      loadWaiters.push(finish);
    });
  }

  /**
   * `waitMs`: si todavía no hay anuncio, lo pide y espera hasta ese tiempo (el usuario tocó el botón
   * y ve «Cargando el video…»). Sin `waitMs` no espera: devuelve not_ready enseguida.
   */
  async function show(options?: { waitMs?: number }): Promise<ShowResult> {
    if (!canServe()) return { outcome: 'blocked' };
    if (showing) return { outcome: 'not_ready' };
    const waitMs = options?.waitMs ?? 0;
    if (!handle?.loaded || expired()) {
      const ok = waitMs > 0 ? await waitUntilLoaded(waitMs) : (preload(), false);
      if (!ok || !canServe() || showing) return { outcome: 'not_ready' };
    }
    const h = handle;
    if (!h || !h.loaded) return { outcome: 'not_ready' };
    showing = true;
    earned = null;
    const closed = new Promise<void>((resolve) => {
      onClose = resolve;
    });
    const opened = new Promise<void>((resolve) => {
      onOpen = resolve;
    });
    try {
      await h.show();
      // Quien espera esto (p. ej. «Siguiente lección») queda frenado hasta que el anuncio se cierre:
      // si el SDK nunca llega a abrirlo (anuncio vencido, otra pantalla encima), nunca avisaría el
      // cierre y el botón quedaba muerto. Sin «abierto» a tiempo se sigue de largo.
      if (!(await settlesWithin(Promise.race([opened, closed]), OPEN_TIMEOUT_MS))) {
        lastError = 'not_opened';
        return { outcome: 'error', error: lastError };
      }
      // Tope por si nunca llega el «cerrado»: la app no puede quedar trabada detrás de un anuncio.
      await settlesWithin(closed, CLOSE_TIMEOUT_MS);
      return { outcome: 'closed', earned };
    } catch (error) {
      lastError = errorCode(error);
      return { outcome: 'error', error: lastError };
    } finally {
      showing = false;
      onClose = null;
      onOpen = null;
      earned = null;
      if (discardPending) {
        discardPending = false;
        destroyHandle();
      } else {
        // Un anuncio nuevo por cada vez que se muestra: así el próximo vuelve a decidir si va a
        // RevenueCat (la sesión pudo empezar después) y no hereda nada del anterior.
        retireHandle();
        preload();
      }
    }
  }

  /** Suelta el anuncio mostrado sin perder su ingreso: se destruye recién pasado RETIRE_DELAY_MS. */
  function retireHandle(): void {
    for (const off of unsubscribe) off();
    unsubscribe = [];
    const old = handle;
    handle = null;
    loading = false;
    if (old) {
      const timer: unknown = setTimeout(() => {
        try {
          old.destroy();
        } catch {
          // Nada que hacer: el anuncio igual deja de usarse.
        }
      }, RETIRE_DELAY_MS);
      // En Node (tests) que no frene la salida; en React Native es un número y no hace nada.
      (timer as { unref?: () => void } | null)?.unref?.();
    }
  }

  function destroyHandle(): void {
    for (const off of unsubscribe) off();
    unsubscribe = [];
    if (handle) {
      try {
        handle.destroy();
      } catch {
        // Nada que hacer: el anuncio igual deja de usarse.
      }
    }
    handle = null;
    loading = false;
    failedInARow = 0;
    resetRetries();
    settleWaiters(false);
  }

  /**
   * Usuario excluido (Plus / Ad-Free / sin consentimiento): se tira lo precargado. Si justo se está
   * mostrando uno, se termina de mostrar y se descarta al cerrarse.
   */
  function discard(): void {
    if (showing) {
      discardPending = true;
      return;
    }
    destroyHandle();
  }

  return {
    preload,
    show,
    discard,
    get isReady() {
      return Boolean(handle?.loaded) && canServe();
    },
    get lastError() {
      return lastError;
    },
    /** Rondas seguidas sin conseguir un anuncio; vuelve a 0 cuando uno carga. */
    get failedInARow() {
      return failedInARow;
    },
    diagnostics(): SlotDiagnostics {
      return {
        ...stats,
        loading,
        ready: Boolean(handle?.loaded),
        lastError,
        lastMessage,
        lastErrorAt,
        lastLoadedAt,
      };
    },
  };
}

export type FullscreenSlot = ReturnType<typeof createFullscreenSlot>;
