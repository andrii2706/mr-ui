import type { Params } from '@angular/router';
import type { UiIconName } from './icon.interface';

/**
 * One item of a `ui-menu`: an action, a page of the app, a file or a submenu.
 * Items the user may not use are simply left out; a `danger` item goes last, after a divider.
 */
export interface MenuAction {
  label: string;
  icon?: UiIconName;
  /** Destructive (block, delete, cancel) — red, separated from the rest (or last in its group). */
  danger?: boolean;
  disabled?: boolean;
  /** A second line: why the item is disabled or what exactly it does. */
  hint?: string;
  /**
   * The title of the item's group: «При прийнятті», «Звільнення». Items of one group stand together under a small
   * header, groups are divided by a line; they keep the order in which each group first appears.
   */
  group?: string;
  /** A page of the app (routerLink). */
  link?: string | readonly unknown[];
  /** With `link`: `?tab=vacations`. */
  queryParams?: Params | null;
  /** With `link`: `#section`. */
  fragment?: string;
  /** A file to download. */
  href?: string;
  run?: () => unknown;
  /**
   * A submenu: the item opens these in place of the list (→ or a click opens it, ← or «назад» comes back), on a
   * phone and on a wide screen alike.
   */
  children?: readonly MenuAction[];
}

/** A run of items under one header (or without one) — what `uiMenuSections` gives the menu to draw. */
export interface MenuSection {
  /** The header; none for the items without a group. */
  group?: string;
  items: MenuAction[];
}

/** Where the open menu stands (position: fixed — a table that scrolls sideways does not cut it off). */
export interface MenuPosition {
  /** The right edge of the menu by the right edge of its button (null — aligned by `left`). */
  right: number | null;
  /** Only when there is no room to the left of the button: the menu goes by its left edge. */
  left?: number;
  top: number | null;
  bottom: number | null;
}

/** The look of the button that opens a `ui-menu` with words (`text`); without words it is the «⋯» icon. */
export type MenuTriggerVariant = 'primary' | 'secondary' | 'ghost';
