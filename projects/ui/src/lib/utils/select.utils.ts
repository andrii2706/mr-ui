import { SELECT_VIEWPORT_MARGIN } from '../constants/select.constants';
import type { SelectOption, SelectSection } from '../interfaces/select.interface';

export interface UiPanelPlace {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  /** Opens upwards: `top` is the bottom edge of the list. */
  up: boolean;
}

/**
 * Where the list of a field goes (fixed, in the coordinates of the window): under the field, or above it when
 * there is less room below than the list needs and more above; never past the edges of the window.
 */
export function uiPanelPlacement(
  field: Pick<DOMRect, 'top' | 'bottom' | 'left' | 'width'>,
  viewportWidth: number,
  viewportHeight: number,
  opts: { gap: number; maxHeight: number; minWidth?: number },
): UiPanelPlace {
  const m = SELECT_VIEWPORT_MARGIN;
  const width = Math.min(Math.max(field.width, opts.minWidth ?? 0), viewportWidth - 2 * m);
  const left = Math.max(m, Math.min(field.left, viewportWidth - m - width));
  const below = viewportHeight - field.bottom - opts.gap - m;
  const above = field.top - opts.gap - m;
  if (below >= Math.min(opts.maxHeight, 200) || below >= above) {
    return {
      top: field.bottom + opts.gap,
      left,
      width,
      maxHeight: Math.max(120, Math.min(opts.maxHeight, below)),
      up: false,
    };
  }
  return {
    top: field.top - opts.gap,
    left,
    width,
    maxHeight: Math.min(opts.maxHeight, above),
    up: true,
  };
}

/** The next item after `from` whose label starts with `letter` (round the end); -1 — none. */
export function uiTypeAheadIndex(
  list: readonly SelectOption[],
  letter: string,
  from: number,
): number {
  const l = letter.toLocaleLowerCase('uk');
  for (let step = 1; step <= list.length; step++) {
    const i = (Math.max(from, -1) + step) % list.length;
    if (list[i]!.label.toLocaleLowerCase('uk').startsWith(l)) return i;
  }
  return -1;
}

/**
 * Splits a list into runs of consecutive items of the same `group` (in the order of the list). A filtered list
 * has no empty groups: a group whose items were all filtered out simply has no run.
 */
export function uiSelectSections<T extends string>(
  list: readonly SelectOption<T>[],
): SelectSection<T>[] {
  const sections: {
    group: string | undefined;
    items: { option: SelectOption<T>; index: number }[];
  }[] = [];
  list.forEach((option, index) => {
    const group = option.group || undefined;
    const last = sections[sections.length - 1];
    if (last && last.group === group) last.items.push({ option, index });
    else sections.push({ group, items: [{ option, index }] });
  });
  return sections;
}
