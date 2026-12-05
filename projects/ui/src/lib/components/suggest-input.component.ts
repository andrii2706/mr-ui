import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { FormValueControl } from '@angular/forms/signals';
import type { SelectOption } from '../interfaces/select.interface';
import { uiSelectSections } from '../utils/select.utils';

let nextId = 0;

/**
 * A text field with suggestions from a directory: pick one from the list (by any word of the name or the hint)
 * or type your own text — the value is the text either way. Arrows, Enter and Escape work as in a combobox.
 * Suggestions with a `group` go under its heading.
 */
@Component({
  selector: 'ui-suggest-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: {
    class: 'relative block',
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <ng-template #row let-o let-i="index">
      <li
        [id]="listId + '-' + i"
        role="option"
        class="cursor-pointer px-3 py-1.5"
        [class.bg-sunken]="i === active()"
        [attr.aria-selected]="i === active()"
        (mousedown)="$event.preventDefault()"
        (mouseenter)="active.set(i)"
        (click)="$event.preventDefault(); pick(o)"
      >
        <span class="block">{{ o.label }}</span>
        @if (o.hint) {
          <span class="block text-xs text-muted">{{ o.hint }}</span>
        }
      </li>
    </ng-template>
    <input
      #field
      class="input"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      [attr.aria-expanded]="open() && matches().length > 0"
      [attr.aria-controls]="listId"
      [attr.aria-activedescendant]="open() && active() >= 0 ? listId + '-' + active() : null"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-label]="ariaLabel() ?? null"
      [placeholder]="placeholder()"
      [value]="value()"
      [disabled]="disabled()"
      [readOnly]="readonly()"
      (input)="onInput($event)"
      (focus)="onFocus()"
      (blur)="touch.emit()"
      (keydown)="onKeydown($event)"
    />
    @if (open() && matches().length) {
      <ul
        [id]="listId"
        role="listbox"
        class="absolute z-30 mt-1 max-h-72 w-full overflow-y-auto rounded-lg border border-line bg-surface py-1 text-sm shadow-lg"
      >
        @for (s of sections(); track $index; let g = $index) {
          @if (s.group) {
            <li role="group" class="block" [attr.aria-labelledby]="listId + '-group-' + g">
              <div
                [id]="listId + '-group-' + g"
                role="presentation"
                class="px-3 pt-2 pb-1 text-xs font-semibold text-muted"
                (mousedown)="$event.preventDefault()"
                [class.border-t]="g > 0"
                [class.border-line]="g > 0"
              >
                {{ s.group }}
              </div>
              <ul role="none">
                @for (it of s.items; track it.option.value) {
                  <ng-container
                    *ngTemplateOutlet="row; context: { $implicit: it.option, index: it.index }"
                  />
                }
              </ul>
            </li>
          } @else {
            @for (it of s.items; track it.option.value) {
              <ng-container
                *ngTemplateOutlet="row; context: { $implicit: it.option, index: it.index }"
              />
            }
          }
        }
      </ul>
    }
  `,
})
export class UiSuggestInputComponent implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly invalid = input(false);
  readonly touch = output<void>();
  /** Suggestions: the label is put into the field; the hint (e.g. the town) helps to find it. */
  readonly options = input<readonly SelectOption[]>([]);
  readonly placeholder = input('');
  readonly ariaLabel = input<string | undefined>(undefined);
  /** How many suggestions are shown at most. */
  readonly limit = input(30);

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly listId = `suggest-${++nextId}`;
  protected readonly open = signal(false);
  protected readonly active = signal(-1);
  /** Every word typed must be in the name or the hint: «шевч льв» → «Шевченківський … (м. Львів)». */
  protected readonly matches = computed(() => {
    const words = this.value().toLowerCase().split(/\s+/).filter(Boolean);
    const list = words.length
      ? this.options().filter((o) => {
          const text = `${o.label} ${o.hint ?? ''}`.toLowerCase();
          return words.every((w) => text.includes(w));
        })
      : this.options();
    // the exact value is already in the field — nothing to suggest
    if (list.length === 1 && list[0].label === this.value()) return [];
    return list.slice(0, this.limit());
  });
  /** The suggestions in runs of one group, each under its heading (not an option: arrows never land on it). */
  protected readonly sections = computed(() => uiSelectSections(this.matches()));

  focus(options?: FocusOptions) {
    this.field().nativeElement.focus(options);
  }

  protected onInput(event: Event) {
    const text = (event.target as HTMLInputElement).value;
    // no new text (e.g. the phone keyboard commits its word after a pick) — not typing
    if (text === this.value()) return;
    this.value.set(text);
    this.open.set(true);
    this.active.set(-1);
  }

  protected onFocus() {
    if (!this.readonly() && !this.disabled()) this.open.set(true);
  }

  protected onKeydown(event: KeyboardEvent) {
    const n = this.matches().length;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!n) return;
      event.preventDefault();
      this.open.set(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.active.update((i) => (i + step + n) % n);
    } else if (event.key === 'Enter' && this.open() && this.active() >= 0 && this.active() < n) {
      event.preventDefault();
      this.pick(this.matches()[this.active()]);
    } else if (event.key === 'Escape' && this.open()) {
      event.stopPropagation();
      this.open.set(false);
    } else if (event.key === 'Tab') {
      this.open.set(false);
    }
  }

  /**
   * The click on an option is cancelled: inside a `<label>` (ui-form-field) its activation would focus
   * the input again, and the focus opens the list right after the pick.
   */
  protected pick(o: SelectOption) {
    this.value.set(o.label);
    // the field shows the pick at once, not on the next render, so a late input event cannot bring back the typed text
    this.field().nativeElement.value = o.label;
    this.open.set(false);
    this.active.set(-1);
    this.touch.emit();
  }

  protected onDocumentClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }
}
