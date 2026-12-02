/** Pure helpers behind the "View all" lists, the certificate search and the stack card. */

/** Same breakpoint as the original `window.innerWidth > 768`. */
export const DESKTOP_QUERY = '(min-width: 769px)';
export const BLOG_INITIAL_DESKTOP = 3;
export const STUDIES_INITIAL_DESKTOP = 14;
export const STUDIES_INITIAL_MOBILE = 9;
export const SEARCH_DEBOUNCE_MS = 300;

/** Label of the BtnShow helper: "View all N" while collapsed, "Show Less" when expanded (untranslated, as in the original). */
export function btnShowLabel(viewMore: string, value: number, collapsed: boolean): string {
  return collapsed ? `${viewMore} ${value}` : 'Show Less';
}

/** Indexes of the certificates whose name contains the trimmed, case-insensitive query. */
export function filterByName(names: string[], query: string): number[] {
  const needle = query.trim().toLocaleLowerCase();
  return names.flatMap((name, index) => (name.trim().toLocaleLowerCase().includes(needle) ? [index] : []));
}

/** Text of the link under the selected technology, e.g. "Node.JS" becomes "https://www.nodejs.com". */
export function stackLinkText(name: string): string {
  return `https://www.${name.replaceAll(/\W/g, '').toLowerCase()}.com`;
}

export function debounce<A extends unknown[]>(fn: (...args: A) => void, wait: number): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: A) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
