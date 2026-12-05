import { parseSmartLink } from '@shared/smartLinks';

import { captureSmartLink } from '@/features/referrals/smartLinks';

/**
 * Todo enlace que abre la app pasa por acá (Universal Links, App Links y polygo://), con la app
 * cerrada o abierta. Los enlaces inteligentes (shared/smartLinks.ts) guardan el código de invitación
 * de quien compartió y siguen a su pantalla:
 *   /jugar?c=CÓDIGO   → la partida (sala o desafío), como siempre;
 *   todo lo demás     → /enlace, que muestra el contenido o lleva al inicio.
 * Cualquier otra ruta (notificaciones, cliente de desarrollo, enlaces viejos) sigue igual.
 * Nunca lanza: un error acá cerraría la app.
 */
export async function redirectSystemPath({
  path,
}: {
  path: string;
  initial: boolean;
}): Promise<string> {
  try {
    const link = parseSmartLink(path);
    if (!link) return path;
    await captureSmartLink(link).catch(() => undefined);
    if (link.kind === 'challenge' && link.gameCode) return `/jugar?c=${link.gameCode}`;
    const params = [`kind=${link.kind}`];
    if (link.ref) params.push(`ref=${encodeURIComponent(link.ref)}`);
    return `/enlace?${params.join('&')}`;
  } catch {
    return path;
  }
}
