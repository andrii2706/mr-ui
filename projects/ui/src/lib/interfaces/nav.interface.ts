/** A tab of `ui-tabs`: a view of the same page. */
export interface UiTab<T extends string = string> {
  id: T;
  label: string;
  /** A number after the label (rows in that view). */
  count?: number | null;
  disabled?: boolean;
}

/** One choice of `ui-segmented` (a period, a scale, the kind of a column). */
export interface UiSegmentOption<T extends string = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

/** A step of the way back in `ui-breadcrumbs`: the last one is the current page (no link). */
export interface UiBreadcrumb {
  label: string;
  link?: string | readonly unknown[];
}

/** The colour of a badge: the meaning, not a hue. */
export type UiBadgeTone = 'neutral' | 'brand' | 'ok' | 'info' | 'warning' | 'danger';
