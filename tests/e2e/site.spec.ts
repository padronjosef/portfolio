import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test as base, expect } from '@playwright/test';

/** Fails any test whose page logs a console error/warning, throws, or loads a remote GitHub asset. */
const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') problems.push(`console.${message.type()}: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
      page.on('request', (request) => {
        if (request.url().includes('raw.githubusercontent.com')) problems.push(`remote asset: ${request.url()}`);
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

test('renders English and the dark theme by default', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero__span')).toHaveText('Hello, my name is');
  await expect(page.locator('html')).toHaveAttribute('data-color-theme', 'dark');
  await expect(page.locator('.header__theme')).toHaveAttribute('src', '/assets/moon.webp');
  expect(await page.evaluate(() => [localStorage.getItem('lang'), localStorage.getItem('color-theme')])).toEqual(['en', 'dark']);
});

test('switches to Spanish and keeps it after a reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.langBtn__filter').click();
  await expect(page.locator('.hero__span')).toHaveText('Hola, mi nombre es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#Acerca')).toBeAttached();

  await page.reload();
  await expect(page.locator('.hero__span')).toHaveText('Hola, mi nombre es');
  await expect(page.locator('.langBtn__icon')).toHaveAttribute('src', '/assets/spanish.png');
  expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('es');

  await page.locator('.langBtn__filter').click();
  await expect(page.locator('.hero__span')).toHaveText('Hello, my name is');
});

test('toggles the theme and keeps it after a reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('.header__theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-color-theme', 'less-dark-theme');
  await expect(page.locator('.header__theme')).toHaveAttribute('src', '/assets/sun.webp');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-color-theme', 'less-dark-theme');
  await expect(page.locator('.header__theme')).toHaveAttribute('src', '/assets/sun.webp');
  expect(await page.evaluate(() => localStorage.getItem('color-theme'))).toBe('less-dark-theme');
});

test('highlights the menu item of the section in view', async ({ page }) => {
  await page.goto('/');
  for (const section of ['Blog', 'Stack', 'Portfolio']) {
    await page.locator('.menu__link', { hasText: section }).click();
    await expect(page.locator('.menu__item--active')).toHaveText(section);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('.menu__item--active')).toHaveText('Contact');
});

test('keeps the interactive sections working', async ({ page }) => {
  await page.goto('/');
  await page.locator('.experience__label', { hasText: 'Platzi' }).click();
  await expect(page.locator('.company:visible .company__name')).toHaveText('Platzi');

  await page.locator('.stack-left__img[alt="Sass"]').click();
  await expect(page.locator('.stack-right__title')).toHaveText('Sass');
  await expect(page.locator('.stack-right__link')).toHaveText('https://www.sass.com');

  await page.locator('.switch__label', { hasText: 'UI' }).click();
  await expect(page.locator('[data-panel="ui"]')).toBeVisible();
  await expect(page.locator('[data-panel="code"]')).toBeHidden();

  await expect(page.locator('.blog .article:visible')).toHaveCount(3);
  await page.locator('.blog .btn').click();
  await expect(page.locator('.blog .article:visible')).toHaveCount(8);
  await expect(page.locator('.blog .btn')).toHaveText('Show Less');

  await expect(page.locator('.courses .tooltip:visible')).toHaveCount(14);
  await page.locator('.studies__search').fill('zzzz');
  await expect(page.locator('.notFound')).toBeVisible();
  await expect(page.locator('.studies .btn')).toBeHidden();
  await page.locator('.studies__search').fill('');
  await expect(page.locator('.courses .tooltip:visible')).toHaveCount(14);
});

test('opens and closes the mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.blog .article:visible')).toHaveCount(7);
  await page.locator('#hamburger').click();
  await expect(page.locator('#header')).toHaveClass(/header--toogle/);
  await page.locator('.menu__link', { hasText: 'Stack' }).click();
  await expect(page.locator('#header')).not.toHaveClass(/header--toogle/);
});

test('loads the whole page without console errors or remote assets', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 400) await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForLoadState('networkidle');
  const broken = await page.evaluate(() =>
    [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src),
  );
  expect(broken).toEqual([]);
});

test('ships no raw.githubusercontent.com URL in dist/', () => {
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((entry) => {
      const path = join(dir, entry);
      return statSync(path).isDirectory() ? files(path) : [path];
    });
  const offenders = files('dist')
    .filter((file) => /\.(html|js|css|svg|json|xml)$/.test(file))
    .filter((file) => readFileSync(file, 'utf8').includes('raw.githubusercontent.com'));
  expect(offenders).toEqual([]);
});
