import { en } from './en';
import { es } from './es';
import type { Dictionary } from './types';

export type { Dictionary } from './types';

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** localStorage key and default value, same as the original React context. */
export const LANG_KEY = 'lang';
export const DEFAULT_LANG: Lang = 'en';

export const dictionaries: Record<Lang, Dictionary> = { en, es };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** Stored value when valid, otherwise the default language. */
export function resolveLang(stored: string | null | undefined): Lang {
  return isLang(stored) ? stored : DEFAULT_LANG;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en';
}

/** Ids of the spied sections in menu order (the original skips the empty placeholder). */
export function menuSections(dict: Dictionary): string[] {
  return dict.header.sections.filter(Boolean);
}
