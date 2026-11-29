import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChildren,
} from '@angular/core';
import { THEME_OPTIONS } from '../constants/theme.constants';
import type { UiThemeMode } from '../interfaces/theme.interface';
import { AnnouncerService } from '../services/announcer.service';
import { UiThemeService } from '../services/theme.service';

/**
 * «Оформлення»: світла, темна чи як у системі — a radio group (APG: arrows move and choose, one Tab stop).
 * Part of «Доступність»; can stand on a settings page alone.
 */
@Component({
  selector: 'ui-theme-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex flex-wrap items-start gap-4">
      <div class="min-w-0 flex-1">
        <p id="ui-theme-title" class="font-medium">Оформлення</p>
        <p class="mt-0.5 text-sm text-muted">Однаково в порталі й усіх модулях.</p>
      </div>
      <div role="radiogroup" aria-labelledby="ui-theme-title" class="join" (keydown)="key($event)">
        @for (o of options; track o.value) {
          <button
            #option
            type="button"
            role="radio"
            class="btn btn-sm join-item"
            [class.btn-primary]="o.value === theme.mode()"
            [class.btn-secondary]="o.value !== theme.mode()"
            [attr.aria-checked]="o.value === theme.mode()"
            [tabIndex]="o.value === theme.mode() ? 0 : -1"
            (click)="choose(o.value)"
          >
            {{ o.label }}
          </button>
        }
      </div>
    </div>
  `,
})
export class UiThemePickerComponent {
  protected readonly theme = inject(UiThemeService);
  private readonly announcer = inject(AnnouncerService);
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('option');
  protected readonly options = THEME_OPTIONS;

  protected choose(value: UiThemeMode) {
    this.theme.set(value);
    this.announcer.polite(
      `Оформлення: ${this.options.find((o) => o.value === value)?.label.toLowerCase()}`,
    );
  }

  protected key(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const at = this.options.findIndex((o) => o.value === this.theme.mode());
    const next = (at + step + this.options.length) % this.options.length;
    this.choose(this.options[next].value);
    this.buttons()[next]?.nativeElement.focus();
  }
}
