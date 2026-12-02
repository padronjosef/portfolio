import { afterEach, describe, expect, it, vi } from 'vitest';
import { btnShowLabel, debounce, filterByName, stackLinkText } from '../../src/lib/lists';

describe('btnShowLabel', () => {
  it('shows the total while collapsed and "Show Less" when expanded', () => {
    expect(btnShowLabel('View all', 51, true)).toBe('View all 51');
    expect(btnShowLabel('Ver todos', 8, true)).toBe('Ver todos 8');
    expect(btnShowLabel('Ver todos', 8, false)).toBe('Show Less');
  });
});

describe('filterByName', () => {
  it('matches a trimmed, case-insensitive substring', () => {
    expect(filterByName(['React.js', 'Redux', 'Sass ', 'Curso de React'], '  REACT ')).toEqual([0, 3]);
  });

  it('returns nothing when there is no match', () => {
    expect(filterByName(['Git', 'Sass'], 'zzz')).toEqual([]);
  });
});

describe('stackLinkText', () => {
  it('builds the same fake url as the original card', () => {
    expect(stackLinkText('Node.JS')).toBe('https://www.nodejs.com');
    expect(stackLinkText('Adobe XD')).toBe('https://www.adobexd.com');
  });
});

describe('debounce', () => {
  afterEach(() => vi.useRealTimers());

  it('only calls the function with the last value after the wait', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const debounced = debounce(fn, 300);
    debounced('a');
    debounced('ab');
    vi.advanceTimersByTime(299);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledOnce();
    expect(fn).toHaveBeenCalledWith('ab');
  });
});
