/**
 * Cofres de estrellas. Fuente única de los valores: la base los replica en public.star_chest_config()
 * (20270505120000_star_chests) y una prueba compara los dos lados.
 *
 * Un cofre a las 10 estrellas, a las 25, a las 50 y después cada 50. Cuentan las estrellas de todos los
 * idiomas. Se paga una sola vez por persona y cofre, fuera del tope diario.
 */
export const STAR_CHESTS = {
  first: [
    { stars: 10, polys: 20 },
    { stars: 25, polys: 30 },
    { stars: 50, polys: 50 },
  ],
  /** Después del último de `first`, uno cada tantas estrellas. */
  every: { stars: 50, polys: 50 },
} as const;

export interface StarChest {
  /** Las estrellas que pide: también es su número. */
  stars: number;
  polys: number;
}

const LAST = STAR_CHESTS.first[STAR_CHESTS.first.length - 1]!.stars;

/** El cofre número `index` (desde 0). */
export function starChestAt(index: number): StarChest {
  const { first, every } = STAR_CHESTS;
  const chest = first[index];
  if (chest) return chest;
  return { stars: LAST + (index - first.length + 1) * every.stars, polys: every.polys };
}

/** Cuántos cofres se alcanzan con ese total. */
export function starChestsReached(total: number): number {
  let n = 0;
  while (starChestAt(n).stars <= total) n++;
  return n;
}

/** Los Polys de ese cofre; null si ese número no es un cofre. */
export function starChestPolys(stars: number): number | null {
  const chest = starChestAt(Math.max(0, starChestsReached(stars) - 1));
  return chest.stars === stars ? chest.polys : null;
}

/** El próximo cofre con ese total, y desde cuántas estrellas se cuenta la barra. */
export function nextStarChest(total: number): StarChest & { from: number } {
  const n = starChestsReached(total);
  return { ...starChestAt(n), from: n === 0 ? 0 : starChestAt(n - 1).stars };
}
