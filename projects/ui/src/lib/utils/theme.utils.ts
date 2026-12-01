import { THEME_COOKIE, THEME_COOKIE_DAYS } from '../constants/theme.constants';
import type { UiThemeMode } from '../interfaces/theme.interface';

/** Anything stored or sent — only the three known values; the rest is «as the system». */
export function parseThemeMode(value: unknown): UiThemeMode {
  return value === 'light' || value === 'dark' ? value : 'system';
}

/** The value of the attribute data-mode: none for «as the system» (the media query decides). */
export function themeAttribute(mode: UiThemeMode): 'light' | 'dark' | null {
  return mode === 'system' ? null : mode;
}

/** The look in effect now: the choice, or the system when there is none. */
export function effectiveDark(mode: UiThemeMode, systemDark: boolean): boolean {
  return mode === 'system' ? systemDark : mode === 'dark';
}

/** The switch in the top bar: the opposite of what is seen now (always an explicit choice). */
export function toggledMode(mode: UiThemeMode, systemDark: boolean): UiThemeMode {
  return effectiveDark(mode, systemDark) ? 'light' : 'dark';
}

/** The cookie for the server (SSR): for the whole domain, a year; «as the system» — removed. */
export function themeCookie(mode: UiThemeMode, secure: boolean): string {
  const base = `${THEME_COOKIE}=${mode === 'system' ? '' : mode}; Path=/; SameSite=Lax${secure ? '; Secure' : ''}`;
  return mode === 'system'
    ? `${base}; Max-Age=0`
    : `${base}; Max-Age=${THEME_COOKIE_DAYS * 86_400}`;
}

/** The choice from a Cookie header (server.ts of an application): what to put on `<html>`. */
export function themeFromCookieHeader(header: string | undefined | null): UiThemeMode {
  const match = /(?:^|;\s*)mr_mode=(light|dark)(?:;|$)/.exec(header ?? '');
  return parseThemeMode(match?.[1]);
}

/**
 * The page of the server with the choice applied: data-mode on the `<html>` tag (the first one only), nothing else.
 * Used by server.ts of every application right before it sends the HTML.
 */
export function withThemeAttribute(html: string, mode: UiThemeMode): string {
  const value = themeAttribute(mode);
  if (!value) return html;
  return html.replace(/<html\b([^>]*)>/i, (tag, attrs: string) =>
    /\sdata-mode=/.test(attrs) ? tag : `<html${attrs} data-mode="${value}">`,
  );
}
