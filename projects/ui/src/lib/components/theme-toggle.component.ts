import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { AnnouncerService } from '../services/announcer.service';
import { UiThemeService } from '../services/theme.service';

/**
 * The switch light ↔ dark of the top bar: says what it will do (WCAG 4.1.2 — the name is the action), the choice is
 * kept for the whole domain. «Як у системі» is chosen in «Доступність» (ui-theme-picker).
 *
 * ```html
 * <ui-theme-toggle />
 * ```
 */
@Component({
  selector: 'ui-theme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  template: `
    <button
      type="button"
      class="icon-btn size-9"
      [attr.aria-label]="label()"
      [attr.title]="label()"
      (click)="toggle()"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        @if (theme.dark()) {
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          />
        } @else {
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
        }
      </svg>
    </button>
  `,
})
export class UiThemeToggleComponent {
  protected readonly theme = inject(UiThemeService);
  private readonly announcer = inject(AnnouncerService);
  protected readonly label = computed(() =>
    this.theme.dark() ? 'Увімкнути світлу тему' : 'Увімкнути темну тему',
  );

  protected toggle() {
    this.theme.toggle();
    this.announcer.polite(this.theme.dark() ? 'Темна тема' : 'Світла тема');
  }
}
