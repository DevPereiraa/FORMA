import { en, type Dictionary } from './en';
import { es } from './es';
import { pt } from './pt';

export type Language = 'en' | 'es' | 'pt';
export type { Dictionary };

export const dictionaries: Record<Language, Dictionary> = { en, es, pt };
export const languages: { value: Language; short: string; label: string; locale: string }[] = [
  { value: 'en', short: 'EN', label: 'English', locale: 'en-US' },
  { value: 'es', short: 'ES', label: 'Español', locale: 'es-ES' },
  { value: 'pt', short: 'PT', label: 'Português', locale: 'pt-BR' },
];
