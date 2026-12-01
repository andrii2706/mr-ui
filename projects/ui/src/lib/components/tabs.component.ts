import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
} from '@angular/core';
import type { UiTab } from '../interfaces/nav.interface';
import { uiRovingIndex } from '../utils/nav.utils';

let seq = 0;

/**
 * Views of one page (role="tablist"): the chosen one in `value`; ← → Home End move between the tabs. The content of
 * the chosen view goes in an element with `id` = `panelId` and role="tabpanel" (the tabs point at it).
 *
 * ```html
 * <ui-tabs [tabs]="tabs" [(value)]="tab" label="Рахунки" panelId="invoices-panel" />
 * <div id="invoices-panel" role="tabpanel">…</div>
 * ```
 */
@Component({
  selector: 'ui-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block max-w-full overflow-x-auto' },
  template: `
    <div class="segmented" role="tablist" [attr.aria-label]="label()" (keydown)="onKeydown($event)">
      @for (t of tabs(); track t.id) {
        <button
          type="button"
          role="tab"
          class="segmented-item"
          [id]="tabId(t.id)"
          [attr.aria-selected]="t.id === value()"
          [attr.aria-controls]="panelId() || null"
          [attr.tabindex]="t.id === value() ? 0 : -1"
          [disabled]="!!t.disabled"
          (click)="value.set(t.id)"
        >
          {{ t.label }}
          @if (t.count !== undefined && t.count !== null) {
            <span class="text-xs tabular-nums opacity-70">{{ t.count }}</span>
          }
        </button>
      }
    </div>
  `,
})
export class UiTabsComponent {
  readonly tabs = input.required<readonly UiTab[]>();
  readonly value = model('');
  /** What the views are of: «Рахунки», «Звіти». */
  readonly label = input.required<string>();
  readonly panelId = input('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly prefix = `ui-tabs-${++seq}`;
  protected readonly enabled = computed(() => this.tabs().map((t) => !t.disabled));

  /** The id of a tab — for aria-labelledby of its panel. */
  tabId(id: string): string {
    return `${this.prefix}-${id}`;
  }

  protected onKeydown(event: KeyboardEvent) {
    const current = this.tabs().findIndex((t) => t.id === this.value());
    const next = uiRovingIndex(event.key, Math.max(current, 0), this.enabled());
    if (next === null) return;
    event.preventDefault();
    this.value.set(this.tabs()[next]!.id);
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }
}
