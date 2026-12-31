import { coursePart, trialMatchProblems } from '../trial-bank/checks';

// Uno de cuatro archivos iguales: así la prueba de todos los cursos corre en paralelo.
it.each(coursePart(1, 4))(
  '%s: 200 partidas de prueba sin quedarse sin contenido ni repetir una pregunta',
  (course) => expect(trialMatchProblems(course, 200)).toEqual([]),
  60_000,
);
