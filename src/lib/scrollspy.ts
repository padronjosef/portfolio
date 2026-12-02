/**
 * Menu highlighting that reproduces react-scrollspy 3.4.3 with `offset={-100}`:
 * the active item is the first section (in menu order) whose box, moved up by
 * 100px, overlaps the viewport. When the page is scrolled to the bottom and the
 * last section is visible but not first, the last section wins instead.
 */
export const SPY_OFFSET = -100;

export interface SpyState {
  /** Per section: does it overlap the (offset) viewport? */
  inView: boolean[];
  atBottom: boolean;
  scrolled: boolean;
}

/** Index of the active section, or -1 when none is in view. */
export function pickActive({ inView, atBottom, scrolled }: SpyState): number {
  const first = inView.indexOf(true);
  const last = inView.length - 1;
  if (atBottom && scrolled && last >= 0 && last !== first && inView[last]) return last;
  return first;
}

/** rootMargin that makes an IntersectionObserver match react-scrollspy's offset. */
export function spyRootMargin(offset: number = SPY_OFFSET): string {
  // Moving the element by `offset` equals moving the viewport by `-offset`.
  return `${offset}px 0px ${-offset}px 0px`;
}

export interface ScrollspyOptions {
  ids: string[];
  items: HTMLElement[];
  activeClass: string;
}

/** Observes the sections and toggles `activeClass` on the matching menu item. Returns a cleanup. */
export function initScrollspy({ ids, items, activeClass }: ScrollspyOptions): () => void {
  const sections = ids.map((id) => document.getElementById(id));
  const inView = sections.map(() => false);

  const update = () => {
    const doc = document.documentElement;
    const active = pickActive({
      inView,
      atBottom: doc.scrollTop + window.innerHeight >= doc.scrollHeight,
      scrolled: doc.scrollTop > 0,
    });
    items.forEach((item, i) => item.classList.toggle(activeClass, i === active));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const index = sections.indexOf(entry.target as HTMLElement);
        if (index >= 0) inView[index] = entry.isIntersecting;
      }
      update();
    },
    { rootMargin: spyRootMargin() },
  );
  sections.forEach((section) => section && observer.observe(section));
  // The bottom rule depends on scroll position, not only on intersections.
  window.addEventListener('scroll', update, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', update);
  };
}
