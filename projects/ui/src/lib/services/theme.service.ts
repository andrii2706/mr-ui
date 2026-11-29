import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '../constants/theme.constants';
import type { UiThemeMode } from '../interfaces/theme.interface';
import {
  effectiveDark,
  parseThemeMode,
  themeAttribute,
  themeCookie,
  toggledMode,
} from '../utils/theme.utils';

/**
 * Світла чи темна: a person's choice for the whole domain (the portal and every module) — localStorage for the
 * browser, the cookie mr_mode for the server (SSR draws the right look at once). «Як у системі» leaves the
 * attribute off and the media query of theme.css decides. Another tab or module changes it through «storage».
 */
@Injectable({ providedIn: 'root' })
export class UiThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly media = this.browser
    ? (this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)') ?? null)
    : null;
  private readonly state = signal<UiThemeMode>(this.initial());
  private readonly systemDark = signal(!!this.media?.matches);

  /** the choice: system, light, dark */
  readonly mode = this.state.asReadonly();
  /** what is seen now */
  readonly dark = computed(() => effectiveDark(this.state(), this.systemDark()));

  constructor() {
    this.apply(this.state());
    if (!this.browser) return;
    this.media?.addEventListener?.('change', (e) => this.systemDark.set(e.matches));
    this.document.defaultView?.addEventListener('storage', (event) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next = parseThemeMode(event.newValue);
      this.state.set(next);
      this.apply(next);
    });
  }

  set(mode: UiThemeMode) {
    this.state.set(mode);
    this.apply(mode);
    this.write(mode);
  }

  /** The button of the top bar: the opposite of what is seen. */
  toggle() {
    this.set(toggledMode(this.state(), this.systemDark()));
  }

  private initial(): UiThemeMode {
    if (this.browser) {
      try {
        const stored = this.document.defaultView?.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored) return parseThemeMode(stored);
      } catch {
        /* private mode — fall back to what the server drew */
      }
    }
    // the server (or the first paint) put it on <html> from the cookie
    return parseThemeMode(this.document.documentElement?.getAttribute(THEME_ATTRIBUTE));
  }

  private apply(mode: UiThemeMode) {
    const root = this.document.documentElement;
    if (!root) return;
    const value = themeAttribute(mode);
    if (value) root.setAttribute(THEME_ATTRIBUTE, value);
    else root.removeAttribute(THEME_ATTRIBUTE);
  }

  private write(mode: UiThemeMode) {
    if (!this.browser) return;
    try {
      if (mode === 'system') this.document.defaultView?.localStorage.removeItem(THEME_STORAGE_KEY);
      else this.document.defaultView?.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      /* private mode: the choice lives until the page is closed */
    }
    const secure = this.document.location?.protocol === 'https:';
    this.document.cookie = themeCookie(mode, secure);
  }
}
