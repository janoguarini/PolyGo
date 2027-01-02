/**
 * Un solo aviso automático a la vez (permiso de avisos, widget de racha, recompensa diaria): dos Modal
 * juntos se tapan y en iOS pueden trabar la pantalla. Quien no consigue el lugar espera a la próxima vez.
 *
 * El cuadro de reseñas además no va pegado a ninguno: 60 segundos antes o después. Entre los demás no hay
 * espera.
 */
export const REVIEW_DISTANCE_MS = 60_000;
const REVIEW = 'store-review';

let open: string | null = null;
/** La última vez que se abrió o se cerró alguno de los otros. */
let otherAt = -Infinity;
let reviewAt = -Infinity;

/** `always`: no se frena con nada (el aviso antes de un cobro). */
export function claimPrompt(id: string, { always = false } = {}): boolean {
  if (!always) {
    if (open !== null && open !== id) return false;
    if (Date.now() - reviewAt < REVIEW_DISTANCE_MS) return false;
  }
  open = id;
  otherAt = Date.now();
  return true;
}

export function releasePrompt(id: string): void {
  if (open !== id) return;
  open = null;
  otherAt = Date.now();
}

export function claimReview(): boolean {
  if (open !== null || Date.now() - otherAt < REVIEW_DISTANCE_MS) return false;
  open = REVIEW;
  return true;
}

/** `asked`: el cuadro se pidió, y los demás esperan desde ahora. */
export function releaseReview(asked: boolean): void {
  if (open === REVIEW) open = null;
  if (asked) reviewAt = Date.now();
}

/** Sólo pruebas: como recién abierta. */
export function __resetPromptGate(): void {
  open = null;
  otherAt = reviewAt = -Infinity;
}
