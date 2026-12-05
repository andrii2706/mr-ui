/** A coloured square with a mark (the type of an issue, an epic). */
export interface SelectSquare {
  color: string;
  /** The path of the white mark, viewBox 0 0 24 24. */
  path: string;
}

/** An item of a drop-down list (ui-select). */
export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  /** The second line (a position, what a role gives). */
  hint?: string;
  /** The round initials of this person before the label. */
  person?: string;
  /** A coloured square with a mark before the label. */
  square?: SelectSquare;
  /** A small coloured dot (a project, a status). */
  dot?: string;
  /** A sign before the label (↑ = ↓ of a priority) and its colour. */
  mark?: string;
  markColor?: string;
  /** «Не призначено»: a dashed circle instead of the initials. */
  empty?: boolean;
  /**
   * The heading of the group this item belongs to: consecutive items with the same `group` are shown under one
   * heading that cannot be chosen. Items without it are shown without a heading.
   */
  group?: string;
}

/** A run of consecutive items of one group in a list (the heading is undefined for items without a group). */
export interface SelectSection<T extends string = string> {
  group: string | undefined;
  /** The items with their place in the flat list (the keyboard moves over the flat list). */
  items: readonly { option: SelectOption<T>; index: number }[];
}

export type SelectSize = 'sm' | 'md';
