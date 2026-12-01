import type { UiThemeOption } from '../interfaces/theme.interface';

/** One key for the whole domain (the portal and every module live on one origin): one choice everywhere. */
export const THEME_STORAGE_KEY = 'mr-mode';
/** The same choice for the server: SSR puts data-mode on `<html>` before the first paint (no flash of light). */
export const THEME_COOKIE = 'mr_mode';
/** The attribute on `<html>` theme.css reacts to; none — the system decides (prefers-color-scheme). */
export const THEME_ATTRIBUTE = 'data-mode';
/** A year: a choice of look is not a secret and should not be asked again. */
export const THEME_COOKIE_DAYS = 365;

export const THEME_OPTIONS: readonly UiThemeOption[] = [
  { value: 'light', label: 'Світла' },
  { value: 'dark', label: 'Темна' },
  { value: 'system', label: 'Як у системі' },
];
