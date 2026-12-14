import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * The frame of an application: from 768 px the side menu is fixed on the left and the content stands beside it;
 * below that the menu is part of the page (an app with a drawer hides it itself). The width of the menu is one
 * value, `navWidth` (or the CSS property `--ui-shell-nav-width`, 16rem by default; a rail sets it per breakpoint),
 * and the shell passes it on as `--ui-sidebar-width`: `ui-save-bar` and the app's own fixed bars leave it free.
 *
 * ```html
 * <ui-shell>
 *   <nav shell-nav aria-label="Розділи">…</nav>
 *   <main id="main">…</main>
 * </ui-shell>
 * ```
 */
@Component({
  selector: 'ui-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ui-shell', '[style.--ui-shell-nav-width]': 'navWidth()' },
  template: `
    <div class="ui-shell-nav"><ng-content select="[shell-nav]" /></div>
    <div class="ui-shell-main"><ng-content /></div>
  `,
})
export class UiShellComponent {
  /** The width of the side menu from 768 px: `16rem`, `240px`; null — the CSS property or 16rem. */
  readonly navWidth = input<string | null>(null);
}
