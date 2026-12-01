import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { UiButtonType } from '../interfaces/button.interface';
import type { UiIconName } from '../interfaces/icon.interface';
import { UiIconComponent } from './icon.component';

/**
 * A square button with an icon only (close, edit, delete, «⋯»): `label` is what a screen reader says and the tooltip.
 * Without `icon` — the projected content (−, +, a custom sign).
 *
 * ```html
 * <ui-icon-button icon="close" label="Закрити" (click)="close()" />
 * ```
 */
@Component({
  selector: 'ui-icon-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiIconComponent],
  host: { class: 'inline-flex shrink-0' },
  template: `
    <button
      [attr.type]="type()"
      [class]="classes()"
      [disabled]="disabled()"
      [attr.aria-label]="label()"
      [attr.title]="label()"
      [attr.aria-expanded]="expanded()"
      [attr.aria-controls]="controls() || null"
      [attr.aria-pressed]="pressed()"
      [attr.aria-haspopup]="haspopup()"
      [attr.popovertarget]="popoverTarget() || null"
    >
      @if (icon(); as i) {
        <ui-icon [name]="i" [size]="size() === 'sm' ? 16 : 18" />
      } @else {
        <ng-content />
      }
    </button>
  `,
})
export class UiIconButtonComponent {
  readonly label = input.required<string>();
  readonly icon = input<UiIconName | null>(null);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  /** danger — turns red under the pointer (a removal). */
  readonly tone = input<'muted' | 'danger'>('muted');
  readonly type = input<UiButtonType>('button');
  readonly disabled = input(false);
  readonly buttonClass = input('');
  readonly expanded = input<boolean | null>(null);
  readonly controls = input('');
  readonly pressed = input<boolean | null>(null);
  readonly haspopup = input<'menu' | 'dialog' | 'listbox' | 'true' | null>(null);
  readonly popoverTarget = input('');

  protected readonly classes = computed(() =>
    [
      'icon-btn',
      { sm: 'size-7', md: '', lg: 'size-9' }[this.size()],
      this.tone() === 'danger' ? 'hover:text-danger' : '',
      this.buttonClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );
}
