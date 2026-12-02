/**
 * Client behavior of the portfolio, replacing the React context and components:
 * language and theme switching, burger menu, scrollspy, tabs, "View all" lists,
 * certificate search and AOS animations.
 */
import AOS from 'aos';
import { LANG_KEY, menuSections, dictionaries, otherLang, resolveLang, type Lang } from '../i18n';
import { initScrollspy } from '../lib/scrollspy';
import { readStorage, writeStorage } from '../lib/storage';
import { applyTheme, nextTheme, resolveTheme, THEME_KEY, themeIcon, type Theme } from '../lib/theme';
import { btnShowLabel, debounce, DESKTOP_QUERY, filterByName, SEARCH_DEBOUNCE_MS, stackLinkText } from '../lib/lists';

interface State {
  lang: Lang;
  theme: Theme;
  isDesktop: boolean;
  showHeader: boolean;
  job: number;
  tech: number;
  panel: string;
  blogExpanded: boolean;
  studiesExpanded: boolean;
  search: string;
}

const root = document.getElementById('theme');
const desktopQuery = window.matchMedia(DESKTOP_QUERY);

const state: State = {
  lang: resolveLang(readStorage(LANG_KEY)),
  theme: resolveTheme(readStorage(THEME_KEY)),
  isDesktop: desktopQuery.matches,
  showHeader: false,
  job: 0,
  tech: 0,
  panel: 'code',
  blogExpanded: false,
  studiesExpanded: false,
  search: '',
};

let stopScrollspy: () => void = () => {};

const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = root ?? document) =>
  scope.querySelector<T & Element>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = root ?? document) =>
  Array.from(scope.querySelectorAll<T & Element>(selector));

/** Same fade as the original: drop the visible class and add it back 300ms later. */
function fadeIn(): void {
  if (!root) return;
  root.classList.remove('theme--animation');
  setTimeout(() => root.classList.add('theme--animation'), 300);
}

function setVisible(element: Element | null, visible: boolean): void {
  element?.classList.toggle('is-hidden', !visible);
}

function setFlag(element: Element | null, name: string, on: boolean): void {
  if (!element) return;
  if (on) element.setAttribute(name, '');
  else element.removeAttribute(name);
}

/** Scrolls to the section top unless already there (the original goToTop). */
function goToTop(section: HTMLElement | null): void {
  if (section && window.scrollY !== section.offsetTop) window.scrollTo(0, section.offsetTop);
}

/** Syncs the rendered markup with the state. Safe to call after every change. */
function render(): void {
  $('[data-header]')?.classList.toggle('header--toogle', state.showHeader);
  $('[data-burger]')?.classList.toggle('hamburger--is-active', state.showHeader);

  const icon = $<HTMLImageElement>('[data-theme-toggle]');
  if (icon) {
    const name = themeIcon(state.theme);
    icon.src = icon.dataset[`${name}Src`] ?? icon.src;
    icon.alt = icon.dataset[`${name}Alt`] ?? icon.alt;
  }

  $$<HTMLInputElement>('.experience__input').forEach((input, i) => (input.checked = i === state.job));
  $$('[data-company]').forEach((company, i) => setVisible(company, i === state.job));

  renderTech();

  $$<HTMLInputElement>('.switch__input').forEach((input) => (input.checked = input.value === state.panel));
  $$('[data-panel]').forEach((panel) => setVisible(panel, panel.dataset.panel === state.panel));

  renderBlog();
  renderStudies();
}

function renderTech(): void {
  const source = $$<HTMLImageElement>('[data-tech]')[state.tech];
  if (!source) return;
  const name = source.alt;
  const title = $('[data-tech-field="name"]');
  const img = $<HTMLImageElement>('[data-tech-field="img"]');
  const details = $('[data-tech-field="p"]');
  const link = $<HTMLAnchorElement>('[data-tech-field="link"]');
  if (title) title.textContent = name;
  if (img) {
    img.src = source.getAttribute('src') ?? '';
    img.alt = name;
  }
  if (details) details.textContent = source.dataset.techP ?? '';
  if (link) {
    link.href = source.dataset.techLink ?? '';
    link.textContent = stackLinkText(name);
  }
}

function renderBlog(): void {
  setFlag($('[data-list="blog"]'), 'data-expanded', state.blogExpanded);
  const button = $<HTMLButtonElement>('[data-btn-show="blog"]');
  if (button) button.textContent = label(button, !state.blogExpanded);
}

function renderStudies(): void {
  const list = $('[data-list="studies"]');
  const search = $<HTMLInputElement>('[data-search]');
  const button = $<HTMLButtonElement>('[data-btn-show="studies"]');
  const items = $$('[data-list="studies"] > .tooltip');
  const filtering = state.search.trim().length > 0;

  if (search && search.value !== state.search) search.value = state.search;
  setFlag(list, 'data-expanded', state.studiesExpanded);
  setFlag(list, 'data-filtering', filtering);

  const names = items.map((item) => item.querySelector('img')?.alt ?? '');
  const matches = new Set(filtering ? filterByName(names, state.search) : names.map((_, i) => i));
  items.forEach((item, i) => setVisible(item, matches.has(i)));

  setVisible(button, !filtering);
  if (button) button.textContent = label(button, !state.studiesExpanded);
  setVisible($('[data-not-found]'), filtering && matches.size === 0);
}

function label(button: HTMLElement, collapsed: boolean): string {
  return btnShowLabel(button.dataset.viewMore ?? '', Number(button.dataset.value), collapsed);
}

function startScrollspy(): void {
  stopScrollspy();
  stopScrollspy = initScrollspy({
    ids: menuSections(dictionaries[state.lang]),
    items: $$('[data-spy]'),
    activeClass: 'menu__item--active',
  });
}

function setLanguage(lang: Lang): void {
  const template = document.getElementById(`tpl-${lang}`);
  if (!root || !(template instanceof HTMLTemplateElement)) return;
  state.lang = lang;
  writeStorage(LANG_KEY, lang);
  document.documentElement.lang = lang;
  root.replaceChildren(template.content.cloneNode(true));
  render();
  startScrollspy();
  AOS.refreshHard();
  fadeIn();
}

function toggleTheme(): void {
  state.theme = nextTheme(state.theme);
  writeStorage(THEME_KEY, state.theme);
  applyTheme(state.theme);
  render();
  fadeIn();
}

function toggleHeader(): void {
  if (state.isDesktop) return;
  state.showHeader = !state.showHeader;
  render();
}

function onClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;

  // Resolve everything from the original target first: a language swap replaces the markup.
  const inHeader = target.closest('[data-header]') !== null;
  const inBurger = target.closest('[data-burger]') !== null;
  const job = target.closest<HTMLElement>('[data-job]');
  const tech = target.closest<HTMLElement>('[data-tech]');
  const panel = target.closest<HTMLElement>('[data-panel-target]');
  const showMore = target.closest<HTMLElement>('[data-btn-show]');

  if (target.closest('[data-lang-toggle]')) setLanguage(otherLang(state.lang));
  if (target.closest('[data-theme-toggle]')) toggleTheme();
  if (inHeader || inBurger) toggleHeader();

  if (job) {
    state.job = Number(job.dataset.job);
    render();
  }
  if (tech) {
    state.tech = Number(tech.dataset.tech);
    renderTech();
  }
  if (panel) {
    goToTop($('[data-portfolio]'));
    state.panel = panel.dataset.panelTarget ?? state.panel;
    render();
    AOS.refresh();
  }
  if (showMore?.dataset.btnShow === 'blog') {
    goToTop($('[data-blog]'));
    state.blogExpanded = !state.blogExpanded;
    renderBlog();
    AOS.refresh();
  }
  if (showMore?.dataset.btnShow === 'studies') {
    goToTop($('[data-studies]'));
    state.studiesExpanded = !state.studiesExpanded;
    renderStudies();
    AOS.refresh();
  }
}

const onSearch = debounce((value: string) => {
  state.search = value;
  renderStudies();
  AOS.refresh();
}, SEARCH_DEBOUNCE_MS);

function init(): void {
  if (!root) return;
  // Persist the effective values, like the original context did on mount.
  writeStorage(LANG_KEY, state.lang);
  writeStorage(THEME_KEY, state.theme);
  applyTheme(state.theme);

  document.addEventListener('click', onClick);
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.matches('[data-search]')) onSearch(target.value);
  });
  desktopQuery.addEventListener('change', (event) => {
    // The original resets the lists only when the desktop/mobile layout really changes;
    // Chrome may fire `change` without a flip (e.g. during a screenshot resize).
    if (event.matches === state.isDesktop) return;
    state.isDesktop = event.matches;
    state.blogExpanded = false;
    state.studiesExpanded = false;
    render();
  });

  render();
  startScrollspy();
  AOS.init();
  root.scrollIntoView();
}

init();
