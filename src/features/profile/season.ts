/**
 * Número de una temporada de Ranked según su nombre en la base, que está en español («Temporada 1»), para
 * mostrarla en el idioma de la app. «Temporada Beta» era el nombre de la 1. null: otro nombre, va tal cual.
 */
export function seasonNumber(name: string): number | null {
  if (name === 'Temporada Beta') return 1;
  const n = /^Temporada (\d+)$/.exec(name)?.[1];
  return n ? Number(n) : null;
}

/** El día en que termina, igual para todos: las temporadas cierran a la medianoche de Buenos Aires. */
export function seasonEndDate(endsAt: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    timeZone: 'America/Argentina/Buenos_Aires',
  }).format(new Date(endsAt));
}
