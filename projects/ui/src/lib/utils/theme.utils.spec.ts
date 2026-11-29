import { describe, expect, it } from 'vitest';
import {
  effectiveDark,
  parseThemeMode,
  themeAttribute,
  themeCookie,
  themeFromCookieHeader,
  toggledMode,
  withThemeAttribute,
} from './theme.utils';

describe('theme utils', () => {
  it('knows only light, dark and system', () => {
    expect(parseThemeMode('dark')).toBe('dark');
    expect(parseThemeMode('light')).toBe('light');
    expect(parseThemeMode('blue')).toBe('system');
    expect(parseThemeMode(null)).toBe('system');
  });

  it('leaves the attribute off for the system', () => {
    expect(themeAttribute('system')).toBeNull();
    expect(themeAttribute('dark')).toBe('dark');
  });

  it('toggles against what is seen', () => {
    expect(effectiveDark('system', true)).toBe(true);
    expect(toggledMode('system', true)).toBe('light');
    expect(toggledMode('system', false)).toBe('dark');
    expect(toggledMode('dark', false)).toBe('light');
  });

  it('writes and clears the cookie for the whole domain', () => {
    expect(themeCookie('dark', true)).toContain(
      'mr_mode=dark; Path=/; SameSite=Lax; Secure; Max-Age=',
    );
    expect(themeCookie('system', false)).toContain('Max-Age=0');
  });

  it('reads the cookie header of a request', () => {
    expect(themeFromCookieHeader('a=1; mr_mode=dark; b=2')).toBe('dark');
    expect(themeFromCookieHeader('mr_mode=evil')).toBe('system');
    expect(themeFromCookieHeader(undefined)).toBe('system');
  });

  it('puts data-mode on the html tag once', () => {
    const html = '<!doctype html><html lang="uk" data-theme="oblik"><head></head></html>';
    expect(withThemeAttribute(html, 'dark')).toContain(
      '<html lang="uk" data-theme="oblik" data-mode="dark">',
    );
    expect(withThemeAttribute(html, 'system')).toBe(html);
    expect(withThemeAttribute('<html data-mode="light">', 'dark')).toBe('<html data-mode="light">');
  });
});
