/**
 * Punto de entrada del detector de patrones del Coach: el clasificador, los paquetes de reglas de
 * cada curso (se registran al importarse) y el catálogo de textos. Importar siempre desde acá, así
 * nunca se clasifica un error sin las reglas de su curso.
 */
import './errorPatternsEnEs';

export {
  classifyError,
  summarizePatterns,
  type Classification,
  type ErrorInput,
  type ErrorTag,
  type IgnoreReason,
  type PatternSummary,
} from './errorPatterns';
export { describePattern, timesLabel, type PatternCopy } from './errorPatternCatalog';
