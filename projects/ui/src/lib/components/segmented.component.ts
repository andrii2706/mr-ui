import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
} from '@angular/core';
import type { UiSegmentOption } from '../interfaces/nav.interface';
import { uiRovingIndex } from '../utils/nav.utils';

/**
 * One of a few choices side by side (role="radiogroup"): a period, a scale, «Групувати». ← → Home End move the choice.
 * `stretch` — across the width, the choices equal (a form, a menu).
 *
 * ```html
 * <ui-segmented [options]="periods" [(value)]="days" label="Період" />
 * ```
 */
@Component({
  selector: 'ui-segmented',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': "stretch() ? 'flex w-full' : 'inline-flex max-w-full'" },
  template: `
    <div
      class="segmented"
      [class.w-full]="stretch()"
      [class.flex-nowrap]="stretch()"
      role="radiogroup"
      [attr.aria-label]="label()"
      (keydown)="onKeydown($event)"
    >
      @for (o of options(); track o.value) {
        <button
          type="button"
          role="radio"
          class="segmented-item"
          [class.flex-1]="stretch()"
          [class.justify-center]="stretch()"
          [class.text-xs]="size() === 'sm'"
          [class.px-2.5]="size() === 'sm'"
          [attr.aria-checked]="o.value === value()"
          [attr.tabindex]="o.value === value() ? 0 : -1"
          [disabled]="!!o.disabled"
          (click)="value.set(o.value)"
        >
          {{ o.label }}
        </button>
      }
    </div>
  `,
})
export class UiSegmentedComponent {
  readonly options = input.required<readonly UiSegmentOption[]>();
  readonly value = model('');
  readonly label = input.required<string>();
  readonly size = input<'sm' | 'md'>('md');
  readonly stretch = input(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly enabled = computed(() => this.options().map((o) => !o.disabled));

  protected onKeydown(event: KeyboardEvent) {
    const current = this.options().findIndex((o) => o.value === this.value());
    const next = uiRovingIndex(event.key, Math.max(current, 0), this.enabled());
    if (next === null) return;
    event.preventDefault();
    this.value.set(this.options()[next]!.value);
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
  }
}
