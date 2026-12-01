import { describe, expect, it } from 'vitest';
import type { SelectOption } from '../interfaces/select.interface';
import { uiPanelPlacement, uiTypeAheadIndex } from './select.utils';

const opts = { gap: 6, maxHeight: 320 };

describe('uiPanelPlacement', () => {
  it('opens under the field when there is room', () => {
    const p = uiPanelPlacement({ top: 100, bottom: 138, left: 40, width: 240 }, 1280, 800, opts);
    expect(p).toEqual({ top: 144, left: 40, width: 240, maxHeight: 320, up: false });
  });

  it('opens upwards near the bottom of the window', () => {
    const p = uiPanelPlacement({ top: 700, bottom: 738, left: 40, width: 240 }, 1280, 800, opts);
    expect(p.up).toBe(true);
    expect(p.top).toBe(694);
    expect(p.maxHeight).toBe(320);
  });

  it('keeps a narrow field’s list inside the window and at least minWidth wide', () => {
    const p = uiPanelPlacement({ top: 100, bottom: 132, left: 1200, width: 90 }, 1280, 800, {
      ...opts,
      minWidth: 200,
    });
    expect(p.width).toBe(200);
    expect(p.left).toBe(1280 - 8 - 200);
  });
});

describe('uiTypeAheadIndex', () => {
  const list: SelectOption[] = [
    { value: 'task', label: 'Задача' },
    { value: 'story', label: 'Історія' },
    { value: 'bug', label: 'Помилка' },
    { value: 'epic', label: 'Епік' },
    { value: 'z2', label: 'Зміна' },
  ];

  it('finds the next item by its first letter, round the end', () => {
    expect(uiTypeAheadIndex(list, 'з', 0)).toBe(4);
    expect(uiTypeAheadIndex(list, 'З', 4)).toBe(0);
    expect(uiTypeAheadIndex(list, 'п', -1)).toBe(2);
  });

  it('gives -1 when no item starts with the letter', () => {
    expect(uiTypeAheadIndex(list, 'щ', 0)).toBe(-1);
  });
});
