// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { applyTheme, DEFAULT_THEME, nextTheme, resolveTheme, THEME_ATTRIBUTE, THEME_KEY, themeIcon } from '../../src/lib/theme';

describe('theme', () => {
  it('keeps the original storage key, default and attribute', () => {
    expect(THEME_KEY).toBe('color-theme');
    expect(DEFAULT_THEME).toBe('dark');
    expect(THEME_ATTRIBUTE).toBe('data-color-theme');
  });

  it('falls back to dark for missing or unknown values', () => {
    expect(resolveTheme('less-dark-theme')).toBe('less-dark-theme');
    expect(resolveTheme(null)).toBe('dark');
    expect(resolveTheme('light')).toBe('dark');
  });

  it('toggles between dark and less-dark-theme', () => {
    expect(nextTheme('dark')).toBe('less-dark-theme');
    expect(nextTheme('less-dark-theme')).toBe('dark');
  });

  it('shows the moon in dark mode and the sun otherwise', () => {
    expect(themeIcon('dark')).toBe('moon');
    expect(themeIcon('less-dark-theme')).toBe('sun');
  });

  it('sets the attribute on the html element', () => {
    applyTheme('less-dark-theme');
    expect(document.documentElement.getAttribute('data-color-theme')).toBe('less-dark-theme');
  });
});
