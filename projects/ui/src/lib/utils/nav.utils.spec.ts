import { uiRovingIndex } from './nav.utils';

describe('uiRovingIndex', () => {
  const all = [true, true, true];

  it('стрілки — до сусіднього, по колу', () => {
    expect(uiRovingIndex('ArrowRight', 0, all)).toBe(1);
    expect(uiRovingIndex('ArrowRight', 2, all)).toBe(0);
    expect(uiRovingIndex('ArrowLeft', 0, all)).toBe(2);
    expect(uiRovingIndex('ArrowDown', 1, all)).toBe(2);
  });

  it('вимкнені пропускаються; Home / End — крайні ввімкнені', () => {
    expect(uiRovingIndex('ArrowRight', 0, [true, false, true])).toBe(2);
    expect(uiRovingIndex('Home', 2, [false, true, true])).toBe(1);
    expect(uiRovingIndex('End', 0, [true, true, false])).toBe(1);
  });

  it('інша клавіша чи нічого ввімкненого — null', () => {
    expect(uiRovingIndex('Enter', 0, all)).toBeNull();
    expect(uiRovingIndex('ArrowRight', 0, [false, false])).toBeNull();
  });
});
