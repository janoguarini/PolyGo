/**
 * Repaso diario: con el curso terminado, un círculo de lecciones por día y un cofre al completarlo.
 * Fuente única de los valores: la base los replica en public.daily_loop_config()
 * (20270512120000_daily_loop_chest) y una prueba compara los dos lados.
 *
 * El cofre se paga una vez por persona, curso y día, fuera del tope diario.
 */
export const DAILY_LOOP = { lessons: 5, polys: 20 } as const;
