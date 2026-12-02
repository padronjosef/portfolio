export const THEMES = ['dark', 'less-dark-theme'] as const;
export type Theme = (typeof THEMES)[number];

/** localStorage key, default value and html attribute, same as the original React context. */
export const THEME_KEY = 'color-theme';
export const DEFAULT_THEME: Theme = 'dark';
export const THEME_ATTRIBUTE = 'data-color-theme';

export function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

export function resolveTheme(stored: string | null | undefined): Theme {
  return isTheme(stored) ? stored : DEFAULT_THEME;
}

export function nextTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'less-dark-theme' : 'dark';
}

/** The moon icon is shown for the dark theme and the sun for the light one. */
export function themeIcon(theme: Theme): 'moon' | 'sun' {
  return theme === 'dark' ? 'moon' : 'sun';
}

export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  root.setAttribute(THEME_ATTRIBUTE, theme);
}
