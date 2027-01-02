/**
 * La reseña y las salidas de los resultados. El anuncio se espera antes de navegar: el cuadro tiene que
 * cancelarse al tocar el botón, no cuando la pantalla se va.
 */
let results: { cancel: () => void; asked: boolean } | null = null;

/** Hay unos resultados que pueden pedir la reseña. Devuelve cómo avisar que se pidió y cómo soltarlos. */
export function watchLeaving(cancel: () => void) {
  const mine = { cancel, asked: false };
  results = mine;
  return {
    asked: () => {
      mine.asked = true;
    },
    release: () => {
      if (results === mine) results = null;
    },
  };
}

/** Tocó un botón para salir. true: acá se pidió la reseña y en esta salida no va un anuncio. */
export function leaveResults(): boolean {
  results?.cancel();
  return results?.asked ?? false;
}
