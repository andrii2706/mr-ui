import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { UiIconName } from '../interfaces/icon.interface';
import { UiIconComponent } from './icon.component';

/**
 * An empty list or a finished queue: what is (not) here and what to do — never a sad picture without a way out.
 * The buttons go inside.
 *
 * ```html
 * <ui-empty-state icon="users" title="Ще немає працівників" text="Додайте першого вручну або з файлу.">
 *   <a class="btn btn-primary" routerLink="new">Прийняти працівника</a>
 * </ui-empty-state>
 * ```
 */
@Component({
  selector: 'ui-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiIconComponent],
  host: { class: 'block' },
  template: `
    <div class="flex flex-col items-center gap-2.5 px-5 py-12 text-center">
      <span
        class="mb-1 grid size-14 place-items-center rounded-[calc(var(--radius-box)+2px)] bg-brand-100 text-brand-700"
      >
        <ui-icon [name]="icon()" [size]="26" />
      </span>
      <h3 class="text-base font-semibold text-ink">{{ title() }}</h3>
      @if (text()) {
        <p class="max-w-[26rem] text-sm text-muted">{{ text() }}</p>
      }
      <div class="mt-2 flex flex-wrap justify-center gap-2 empty:hidden"><ng-content /></div>
    </div>
  `,
})
export class UiEmptyStateComponent {
  readonly icon = input<UiIconName>('search');
  readonly title = input.required<string>();
  readonly text = input('');
}
