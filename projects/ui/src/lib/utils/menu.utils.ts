import { MENU_GAP_PX, MENU_MIN_ROOM_BELOW_PX, MENU_WIDTH_PX } from '../constants/menu.constants';
import type { MenuAction, MenuPosition, MenuSection } from '../interfaces/menu.interface';

/**
 * The menu is aligned to the right edge of its button (to its left edge when there is no room for it to the left,
 * as with a labelled button at the left of a page); it opens downwards, or upwards when the button is close to the
 * bottom of the window and there is more room above.
 */
export function uiMenuPosition(
  button: Pick<DOMRect, 'top' | 'bottom' | 'right'> & Partial<Pick<DOMRect, 'left'>>,
  viewport: { width: number; height: number },
): MenuPosition {
  const below = viewport.height - button.bottom;
  const upwards = below < MENU_MIN_ROOM_BELOW_PX && button.top > below;
  const vertical = upwards
    ? { top: null, bottom: viewport.height - button.top + MENU_GAP_PX }
    : { top: button.bottom + MENU_GAP_PX, bottom: null };
  if (button.left !== undefined && button.right < MENU_WIDTH_PX + MENU_GAP_PX)
    return {
      right: null,
      left: Math.max(
        Math.min(button.left, viewport.width - MENU_WIDTH_PX - MENU_GAP_PX),
        MENU_GAP_PX,
      ),
      ...vertical,
    };
  return { right: Math.max(viewport.width - button.right, MENU_GAP_PX), ...vertical };
}

/** The ordinary items first, the destructive ones last (the divider goes between them). */
export function uiOrderedActions(actions: readonly MenuAction[]): MenuAction[] {
  return [...actions.filter((a) => !a.danger), ...actions.filter((a) => a.danger)];
}

/**
 * The items in the runs the menu draws, a divider between two runs:
 * - items with a `group` stand together under its header, the groups in the order each first appears, the
 *   destructive ones last in their group;
 * - the items without a group come where the first of them stands; their destructive ones form the last run.
 */
export function uiMenuSections(actions: readonly MenuAction[]): MenuSection[] {
  const sections: MenuSection[] = [];
  const byGroup = new Map<string | undefined, MenuSection>();
  for (const action of actions) {
    if (action.danger && !action.group) continue;
    const group = action.group || undefined;
    let section = byGroup.get(group);
    if (!section) {
      section = group ? { group, items: [] } : { items: [] };
      byGroup.set(group, section);
      sections.push(section);
    }
    section.items.push(action);
  }
  for (const section of sections) section.items = uiOrderedActions(section.items);
  const danger = actions.filter((a) => a.danger && !a.group);
  if (danger.length) sections.push({ items: danger });
  return sections;
}
