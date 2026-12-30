/** Lo que hay que olvidar al cerrar sesión o entrar con otra cuenta, sin que la sesión conozca a cada uno. */
const listeners = new Set<() => void>();

export function onAccountChange(forget: () => void) {
  listeners.add(forget);
}

export function accountChanged() {
  listeners.forEach((forget) => forget());
}
