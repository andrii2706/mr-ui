import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormCheckboxControl } from '@angular/forms/signals';

let seq = 0;

/**
 * A tick with its words (the whole line is clickable): `[(checked)]` or [formField]; `switch` — an on / off
 * setting drawn as a switch (role="switch"); `hint` — a second line.
 *
 * ```html
 * <ui-checkbox [(checked)]="saved">Коди збережено в надійному місці</ui-checkbox>
 * <ui-checkbox [switch]="true" [(checked)]="emails" hint="Раз на день">Листи про нові задачі</ui-checkbox>
 * ```
 */
@Component({
  selector: 'ui-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <label
      class="flex cursor-pointer items-start gap-2.5 text-sm"
      [class.cursor-not-allowed]="disabled()"
    >
      <input
        type="checkbox"
        [class]="switch() ? 'app-switch mt-px' : 'checkbox mt-0.5'"
        [attr.role]="switch() ? 'switch' : null"
        [id]="inputId"
        [checked]="checked()"
        [indeterminate]="indeterminate()"
        [disabled]="disabled()"
        [attr.aria-describedby]="hint() ? inputId + '-hint' : null"
        (change)="checked.set($any($event.target).checked)"
        (blur)="touch.emit()"
      />
      <span class="min-w-0">
        <ng-content />
        @if (hint()) {
          <span [id]="inputId + '-hint'" class="block text-xs text-muted">{{ hint() }}</span>
        }
      </span>
    </label>
  `,
})
export class UiCheckboxComponent implements FormCheckboxControl {
  readonly checked = model(false);
  readonly disabled = input(false);
  readonly indeterminate = input(false);
  readonly switch = input(false);
  readonly hint = input('');
  readonly touch = output<void>();
  protected readonly inputId = `ui-checkbox-${++seq}`;
}
