import { describe, expect, it } from 'vitest';
import { pickActive, SPY_OFFSET, spyRootMargin } from '../../src/lib/scrollspy';

describe('pickActive', () => {
  it('picks the first section in view', () => {
    expect(pickActive({ inView: [false, true, true, false], atBottom: false, scrolled: true })).toBe(1);
  });

  it('returns -1 when nothing is in view', () => {
    expect(pickActive({ inView: [false, false], atBottom: false, scrolled: true })).toBe(-1);
  });

  it('prefers the last section once the page is scrolled to the bottom', () => {
    expect(pickActive({ inView: [false, true, true], atBottom: true, scrolled: true })).toBe(2);
  });

  it('does not apply the bottom rule when the last section is not in view or the page is not scrolled', () => {
    expect(pickActive({ inView: [true, true, false], atBottom: true, scrolled: true })).toBe(0);
    expect(pickActive({ inView: [true, false, true], atBottom: true, scrolled: false })).toBe(0);
  });
});

describe('spyRootMargin', () => {
  it('moves the viewport by the react-scrollspy offset', () => {
    expect(SPY_OFFSET).toBe(-100);
    expect(spyRootMargin()).toBe('-100px 0px 100px 0px');
  });
});
