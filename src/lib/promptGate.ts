/**
 * Un solo aviso automático a la vez (permiso de avisos, widget de racha): dos Modal juntos se tapan y
 * en iOS pueden trabar la pantalla. Quien no consigue el lugar espera a la próxima vez.
 */
let open: string | null = null;

export function claimPrompt(id: string): boolean {
  if (open !== null && open !== id) return false;
  open = id;
  return true;
}

export function releasePrompt(id: string): void {
  if (open === id) open = null;
}
