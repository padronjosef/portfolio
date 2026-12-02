import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LANG, dictionaries, isLang, LANG_KEY, menuSections, otherLang, resolveLang } from '../../src/i18n';

/** Recursive key shape, with arrays reduced to the shape of their items. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return [...new Set(value.map((item) => JSON.stringify(shape(item))))].sort();
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('language resolution', () => {
  it('keeps the original storage key and default', () => {
    expect(LANG_KEY).toBe('lang');
    expect(DEFAULT_LANG).toBe('en');
  });

  it('uses a stored language only when it is supported', () => {
    expect(resolveLang('es')).toBe('es');
    expect(resolveLang('en')).toBe('en');
    expect(resolveLang(null)).toBe('en');
    expect(resolveLang('fr')).toBe('en');
    expect(isLang('ES')).toBe(false);
  });

  it('toggles between English and Spanish', () => {
    expect(otherLang('en')).toBe('es');
    expect(otherLang('es')).toBe('en');
  });
});

describe('dictionaries', () => {
  it('have the same shape in English and Spanish', () => {
    expect(shape(dictionaries.es)).toEqual(shape(dictionaries.en));
  });

  it('list the same amount of items in both languages', () => {
    const { en, es } = dictionaries;
    expect(es.header.sections).toHaveLength(en.header.sections.length);
    expect(es.about.jobs).toHaveLength(en.about.jobs.length);
    expect(es.blog.articles).toHaveLength(en.blog.articles.length);
    expect(es.studies.certificates).toHaveLength(en.studies.certificates.length);
  });

  it('spy the menu sections without the empty placeholder', () => {
    expect(menuSections(dictionaries.en)).toEqual(['Main', 'About', 'Stack', 'Portfolio', 'Blog', 'Studies', 'Contact']);
    expect(menuSections(dictionaries.es)).toEqual(['Main', 'Acerca', 'Stack', 'Portafolio', 'Blog', 'Estudios', 'Contacto']);
  });

  it('point every local asset at a file in public/', () => {
    const assets = Object.values(dictionaries).flatMap(strings).filter((s) => s.startsWith('/assets/'));
    expect(assets.length).toBeGreaterThan(100);
    const missing = [...new Set(assets)].filter((asset) => !existsSync(join('public', asset)));
    expect(missing).toEqual([]);
  });
});
