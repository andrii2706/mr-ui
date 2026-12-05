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
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import {
  SELECT_PANEL_GAP,
  SELECT_PANEL_MAX_HEIGHT,
  SELECT_SEARCH_FROM,
} from '../constants/select.constants';
import type { FormValueControl } from '@angular/forms/signals';
import type { SelectOption, SelectSize } from '../interfaces/select.interface';
import { uiInitials } from '../utils/person.utils';
import {
  uiPanelPlacement,
  uiSelectSections,
  uiTypeAheadIndex,
  type UiPanelPlace,
} from '../utils/select.utils';

let seq = 0;

/**
 * The drop-down list of the application instead of the native `<select>`: a white panel under the field, the chosen
 * item with a tick, the item under the mouse in the colour of the app; an item may carry the initials of a person,
 * the square of an issue type, a dot or a sign, and a second line; items with a `group` go under its heading. From 9 items — a search box. Keyboard: ↑ ↓ Enter
 * Esc, letters jump to an item. The panel lives in the top layer (popover), so a modal window or a scrolled column
 * does not cut it; no room below — it opens upwards; on a phone it comes up from the bottom.
 */
@Component({
  selector: 'ui-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  host: { class: 'relative block' },
  templateUrl: './select.component.html',
})
export class UiSelectComponent implements FormValueControl<string> {
  private readonly document = inject(DOCUMENT);

  readonly value = model('');
  readonly options = input<readonly SelectOption[]>([]);
  readonly placeholder = input('Оберіть…');
  /** The id of the button — for `<label for>`. */
  readonly inputId = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  /** The heading of the panel on a phone; by default — the aria-label. */
  readonly title = input<string | undefined>(undefined);
  /** A search box in the list; by default — from 9 items. */
  readonly searchable = input<boolean | undefined>(undefined);
  readonly size = input<SelectSize>('md');
  readonly disabled = input(false);
  /** Seen, not changed. */
  readonly readonly = input(false);
  readonly invalid = input(false);
  /** Bound by [formField]: the error shows once the field was left; alone — at once. */
  readonly touched = input(true);
  /** A first item «—» that empties the choice. */
  readonly clearable = input(false);
  /** The panel at least as wide as this (a narrow «sm» field with long items). */
  readonly minPanelWidth = input(0);
  /** A pick by the user (not a change of `value` from outside). */
  readonly picked = output<string>();
  /** The list was left (for [formField]: the field is touched). */
  readonly touch = output<void>();
  /** The items with «—» first when the choice may be emptied. */
  private readonly items = computed<readonly SelectOption[]>(() =>
    this.clearable() ? [{ value: '', label: '—' }, ...this.options()] : this.options(),
  );
  protected readonly showInvalid = computed(() => this.invalid() && this.touched());

  protected readonly listId = `app-select-${++seq}`;
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('search');

  protected readonly open = signal(false);
  protected readonly sheet = signal(false);
  protected readonly query = signal('');
  protected readonly active = signal(0);
  protected readonly place = signal<UiPanelPlace | null>(null);
  protected readonly initials = uiInitials;

  protected readonly selected = computed(
    () => this.items().find((o) => o.value === this.value() && o.value !== '') ?? null,
  );
  protected readonly showSearch = computed(
    () => this.searchable() ?? this.options().length >= SELECT_SEARCH_FROM,
  );
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.items();
    return q
      ? all.filter((o) => o.label.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q))
      : all;
  });
  /**
   * The filtered list in runs of one group: a group is drawn under its heading (not an option — the keyboard moves
   * over `filtered` and never lands on it); a group with nothing left after the search is not drawn.
   */
  protected readonly sections = computed(() => uiSelectSections(this.filtered()));

  focus(options?: FocusOptions) {
    this.button().nativeElement.focus(options);
  }

  protected toggle() {
    if (this.open()) this.close(true);
    else this.show();
  }

  private show() {
    if (this.disabled() || this.readonly() || this.open()) return;
    const view = this.document.defaultView;
    if (!view) return;
    const rect = this.button().nativeElement.getBoundingClientRect();
    const sheet = view.matchMedia('(max-width: 639px)').matches;
    this.sheet.set(sheet);
    this.place.set(
      sheet
        ? null
        : uiPanelPlacement(rect, view.innerWidth, view.innerHeight, {
            gap: SELECT_PANEL_GAP,
            maxHeight: SELECT_PANEL_MAX_HEIGHT,
            minWidth: this.minPanelWidth(),
          }),
    );
    this.query.set('');
    this.active.set(
      Math.max(
        0,
        this.items().findIndex((o) => o.value === this.value()),
      ),
    );
    this.open.set(true);
    const panel = this.panel().nativeElement;
    panel.showPopover?.();
    view.addEventListener('scroll', this.onScroll, true);
    view.addEventListener('resize', this.onResize);
    this.document.addEventListener('pointerdown', this.onPointerDown, true);
    queueMicrotask(() => {
      this.searchInput()?.nativeElement.focus();
      this.scrollActive();
    });
  }

  close(refocus = false) {
    if (!this.open()) return;
    this.open.set(false);
    const panel = this.panel().nativeElement;
    if (panel.matches(':popover-open')) panel.hidePopover?.();
    const view = this.document.defaultView;
    view?.removeEventListener('scroll', this.onScroll, true);
    view?.removeEventListener('resize', this.onResize);
    this.document.removeEventListener('pointerdown', this.onPointerDown, true);
    this.touch.emit();
    if (refocus) this.focus();
  }

  protected pick(value: string) {
    const changed = value !== this.value();
    this.value.set(value);
    this.close(true);
    if (changed) this.picked.emit(value);
  }

  protected onKeydown(event: KeyboardEvent) {
    const list = this.filtered();
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open()) return this.show();
        this.active.update((i) => Math.min(i + 1, list.length - 1));
        this.scrollActive();
        return;
      case 'ArrowUp':
        event.preventDefault();
        if (!this.open()) return this.show();
        this.active.update((i) => Math.max(i - 1, 0));
        this.scrollActive();
        return;
      case 'Home':
      case 'End':
        if (!this.open()) return;
        event.preventDefault();
        this.active.set(event.key === 'Home' ? 0 : list.length - 1);
        this.scrollActive();
        return;
      case 'Enter':
      case ' ':
        if (event.key === ' ' && this.showSearch() && this.open()) return;
        event.preventDefault();
        if (!this.open()) return this.show();
        if (list[this.active()]) this.pick(list[this.active()]!.value);
        return;
      case 'Escape':
        if (this.open()) {
          // only the list closes, not the modal window around it
          event.preventDefault();
          event.stopPropagation();
          this.close(true);
        }
        return;
      case 'Tab':
        this.close();
        return;
    }
    // letters: to the next item that starts with them (no search box — it takes the letters itself)
    if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !this.showSearch()
    ) {
      const index = uiTypeAheadIndex(
        list,
        event.key,
        this.open() ? this.active() : list.findIndex((o) => o.value === this.value()),
      );
      if (index < 0) return;
      event.preventDefault();
      if (this.open()) {
        this.active.set(index);
        this.scrollActive();
      } else {
        this.pick(list[index]!.value);
      }
    }
  }

  protected onQuery(value: string) {
    this.query.set(value);
    this.active.set(0);
  }

  private scrollActive() {
    queueMicrotask(() =>
      this.panel()
        .nativeElement.querySelector('[data-active="true"]')
        ?.scrollIntoView({ block: 'nearest' }),
    );
  }

  /** A scroll of the page or of a column moves the field away — the list closes; its own scroll — not. */
  private readonly onScroll = (event: Event) => {
    if (!this.panel().nativeElement.contains(event.target as Node)) this.close();
  };

  private readonly onResize = () => this.close();

  /**
   * The panel is a DOM child of the field: inside a `<label>` (ui-form-field) the browser forwards a click in it to the
   * trigger, which would open the list again right after a pick. Only the search box's own label keeps its click.
   */
  protected onPanelClick(event: MouseEvent) {
    const panel = this.panel().nativeElement;
    const label = (event.target as Element).closest('label');
    if (!label || !panel.contains(label)) event.preventDefault();
    // on a phone the panel covers the screen: a tap on the dim around the sheet closes it (on click, not on
    // pointerdown — else the rest of the tap lands on the page under the sheet and takes the focus)
    if (event.target === panel) this.close(true);
  }

  private readonly onPointerDown = (event: PointerEvent) => {
    const target = event.target as Node;
    const panel = this.panel().nativeElement;
    const button = this.button().nativeElement;
    if (panel.contains(target) || button.contains(target)) return;
    // a label of the field forwards its click to the trigger, and the toggle closes the list
    if ([...(button.labels ?? [])].some((l) => l.contains(target))) return;
    this.close();
  };
}
