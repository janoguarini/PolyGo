import type { InterfaceLanguage } from '@/i18n';

/** Separador de miles. A mano: Intl no lo pone con cuatro cifras en español, portugués ni italiano. */
const SEPARATOR: Record<InterfaceLanguage, string> = {
  es: '.',
  en: ',',
  'pt-BR': '.',
  it: '.',
  fr: '\u00a0',
};

export const formatPolys = (n: number, language: InterfaceLanguage): string =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, SEPARATOR[language]);
