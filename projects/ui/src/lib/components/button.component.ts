import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { UiBusyDirective } from '../directives/busy.directive';
import type { UiButtonSize, UiButtonType, UiButtonVariant } from '../interfaces/button.interface';
import type { UiIconName } from '../interfaces/icon.interface';
import { uiButtonClasses } from '../utils/button.utils';
import { UiIconComponent } from './icon.component';

/**
 * The button of the platform: a real `<button>` inside (forms, Enter and Space, screen readers as usual), the look of
 * the theme by `variant` and `size`, a spinner while `busy`. (click) is listened to on `<ui-button>` itself.
 *
 * ```html
 * <ui-button variant="primary" type="submit" [busy]="saving()" [disabled]="saving()">Зберегти</ui-button>
 * <ui-button variant="ghost" size="sm" icon="plus" (click)="add()">Створити задачу</ui-button>
 * <ui-button variant="link-danger" (click)="remove()">Видалити</ui-button>
 * ```
 *
 * Layout classes (margins, flex-1, w-full) go on `<ui-button>`; classes of the button itself (text colour, alignment) —
 * in `buttonClass`.
 */
@Component({
  selector: 'ui-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiBusyDirective, UiIconComponent],
  host: {
    '[class]': "block() ? 'flex' : variant().startsWith('link') ? 'inline' : 'inline-flex'",
  },
  template: `
    <button
      [attr.type]="type()"
      [class]="classes()"
      [disabled]="disabled()"
      [uiBusy]="busy()"
      [uiBusySize]="size() === 'sm' ? 'xs' : 'sm'"
      [attr.id]="buttonId() || null"
      [attr.title]="title() || null"
      [attr.form]="form() || null"
      [attr.aria-label]="label() || null"
      [attr.aria-describedby]="describedBy() || null"
      [attr.aria-expanded]="expanded()"
      [attr.aria-controls]="controls() || null"
      [attr.aria-pressed]="pressed()"
      [attr.aria-haspopup]="haspopup()"
      [attr.aria-current]="current()"
      [attr.popovertarget]="popoverTarget() || null"
      [attr.aria-keyshortcuts]="keyshortcuts() || null"
    >
      @if (icon(); as i) {
        <ui-icon [name]="i" [size]="size() === 'sm' ? 15 : 17" [stroke]="2.25" />
      }
      <ng-content />
      @if (iconEnd(); as i) {
        <ui-icon [name]="i" [size]="size() === 'sm' ? 15 : 17" [stroke]="2.25" />
      }
    </button>
  `,
})
export class UiButtonComponent {
  readonly variant = input<UiButtonVariant>('secondary');
  readonly size = input<UiButtonSize>('md');
  readonly type = input<UiButtonType>('button');
  readonly disabled = input(false);
  /** At work: aria-busy at once, a spinner after 200 ms (the text and [disabled] stay the template's). */
  readonly busy = input(false);
  /** Across the whole width of its place. */
  readonly block = input(false);
  /** An icon before the words / after them. */
  readonly icon = input<UiIconName | null>(null);
  readonly iconEnd = input<UiIconName | null>(null);
  /** Extra classes of the `<button>` itself: `text-danger`, `justify-start`… */
  readonly buttonClass = input('');
  readonly buttonId = input('');
  readonly title = input('');
  /** The id of a form outside which the button submits. */
  readonly form = input('');
  /** aria-label — when the words alone do not say what happens. */
  readonly label = input('');
  readonly describedBy = input('');
  readonly expanded = input<boolean | null>(null);
  readonly controls = input('');
  readonly pressed = input<boolean | null>(null);
  readonly haspopup = input<'menu' | 'dialog' | 'listbox' | 'true' | null>(null);
  readonly current = input<'page' | 'step' | 'true' | null>(null);
  /** The id of a [popover] the button opens and closes. */
  readonly popoverTarget = input('');
  /** The key that does the same: «c» for «Створити». */
  readonly keyshortcuts = input('');

  /** `grow` — the button fills `<ui-button>` when the page stretches it (flex-1, w-full); otherwise its own width. */
  protected readonly classes = computed(() =>
    [
      uiButtonClasses(this.variant(), this.size(), this.block()),
      this.variant().startsWith('link') ? '' : 'grow',
      this.buttonClass(),
    ]
      .filter(Boolean)
      .join(' '),
  );
}
