import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * A filter pill that is on or off («Лише мої», «Проблеми», a kind of a list): `pressed` shows the choice to the eye
 * and to a screen reader (aria-pressed). (click) is listened to on `<ui-chip>`.
 *
 * ```html
 * <ui-chip [pressed]="mine()" (click)="mine.set(!mine())">Лише мої</ui-chip>
 * ```
 */
@Component({
  selector: 'ui-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  template: `
    <button
      type="button"
      class="chip"
      [class.min-h-0]="size() === 'sm'"
      [class.h-7]="size() === 'sm'"
      [class.text-xs]="size() === 'sm'"
      [attr.aria-pressed]="pressed()"
      [disabled]="disabled()"
    >
      <ng-content />
    </button>
  `,
})
export class UiChipComponent {
  /** null — a plain pill without a state (a suggestion to take). */
  readonly pressed = input<boolean | null>(false);
  readonly disabled = input(false);
  readonly size = input<'sm' | 'md'>('md');
}
