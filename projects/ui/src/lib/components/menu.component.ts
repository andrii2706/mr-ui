import {
  ChangeDetectionStrategy,
  Component,
  computed,
  afterNextRender,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import type { UiIconName } from '../interfaces/icon.interface';
import type { MenuAction, MenuPosition, MenuTriggerVariant } from '../interfaces/menu.interface';
import { uiMenuPosition, uiMenuSections } from '../utils/menu.utils';
import { UiIconComponent } from './icon.component';

/** Only one row menu is open at a time (a table cell may stop the click that would close the other). */
let openMenu: UiMenuComponent | null = null;

/**
 * A menu of actions, pages and files of one record: the «⋯» of a table row, or a labelled button
 * («Сформувати документ ▾») with `text`. Items may stand in groups under headers (`group`) and open a submenu
 * (`children`), which takes the place of the list.
 * Keyboard: Enter / Space / ↓ open it, ↑ ↓ Home End move (headers are skipped), → opens a submenu, ← comes back,
 * Esc closes, Tab leaves.
 * The menu is fixed to the window, so a table that scrolls sideways does not cut it off; it follows its button.
 *
 * ```html
 * <ui-menu [actions]="documents" text="Сформувати документ" icon="file" />
 * ```
 */
@Component({
  selector: 'ui-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, UiIconComponent],
  host: {
    class: 'inline-block',
    '(document:click)': 'onDocumentClick($event)',
    '(window:resize)': 'place()',
  },
  templateUrl: './menu.component.html',
})
export class UiMenuComponent {
  readonly actions = input.required<readonly MenuAction[]>();
  /** For screen readers and the tooltip of the «⋯» button: «Дії: Олена Вигадана». */
  readonly label = input('Дії');
  /** Words on the button instead of the «⋯» icon: «Сформувати документ» (it is then the button's name). */
  readonly text = input('');
  /** With `text`: an icon before the words. */
  readonly icon = input<UiIconName | null>(null);
  /** With `text`: the look of the button. */
  readonly variant = input<MenuTriggerVariant>('secondary');
  /** With `text`: the small button. */
  readonly small = input(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  protected readonly open = signal(false);
  protected readonly position = signal<MenuPosition>({ right: 0, top: 0, bottom: null });
  /** The submenus opened, the deepest last. */
  protected readonly path = signal<readonly MenuAction[]>([]);
  protected readonly parent = computed(() => this.path().at(-1) ?? null);
  protected readonly sections = computed(() =>
    uiMenuSections(this.parent()?.children ?? this.actions()),
  );
  protected readonly triggerClass = computed(() =>
    this.text()
      ? `btn btn-${this.variant()} cursor-pointer${this.small() ? ' btn-sm' : ''}`
      : 'icon-btn cursor-pointer',
  );
  protected readonly menuId = `ui-menu-${Math.random().toString(36).slice(2, 9)}`;

  /** The page or the table scrolled: the menu follows its button, and closes once the button is out of sight. */
  private readonly onScroll = (event: Event) => {
    if (!this.panel()?.nativeElement.contains(event.target as Node)) this.place();
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => this.close());
  }

  protected toggle() {
    if (this.open()) this.close(true);
    else this.show();
  }

  private show(focus: 'first' | 'last' = 'first') {
    if (!this.actions().length) return;
    openMenu?.close();
    openMenu = this;
    this.path.set([]);
    this.open.set(true);
    this.place();
    document.addEventListener('scroll', this.onScroll, true);
    this.focusAfterRender(focus === 'first' ? 0 : -1);
  }

  protected place() {
    if (!this.open()) return;
    const rect = this.trigger().nativeElement.getBoundingClientRect();
    if (
      rect.bottom < 0 ||
      rect.top > window.innerHeight ||
      rect.right < 0 ||
      rect.left > window.innerWidth
    )
      return this.close();
    this.position.set(
      uiMenuPosition(rect, { width: window.innerWidth, height: window.innerHeight }),
    );
  }

  close(refocus = false) {
    if (!this.open()) return;
    this.open.set(false);
    this.path.set([]);
    if (openMenu === this) openMenu = null;
    document.removeEventListener('scroll', this.onScroll, true);
    if (refocus) this.trigger().nativeElement.focus({ preventScroll: true });
  }

  protected select(action: MenuAction) {
    if (action.disabled) return;
    if (action.children?.length) return this.enter(action);
    // a page or a file: the link does the work; an action — after the menu is closed (it may ask to confirm)
    this.close(!action.link && !action.href);
    action.run?.();
  }

  /** Opens a submenu in place of the list; the focus goes to its first item. */
  protected enter(action: MenuAction) {
    if (action.disabled || !action.children?.length) return;
    this.path.update((path) => [...path, action]);
    this.focusAfterRender(1); // 0 is «назад»
  }

  /** Back to the list the submenu was opened from, the focus on the item that opened it. */
  protected back() {
    const left = this.parent();
    if (!left) return;
    this.path.update((path) => path.slice(0, -1));
    afterNextRender(
      () => {
        const items = this.enabledItems();
        (items.find((el) => el.dataset['submenu'] === left.label) ?? items[0])?.focus({
          preventScroll: true,
        });
      },
      { injector: this.injector },
    );
  }

  protected onTriggerKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.open()) this.show(event.key === 'ArrowUp' ? 'last' : 'first');
    }
  }

  protected onMenuKeydown(event: KeyboardEvent) {
    const items = this.enabledItems();
    const focused = document.activeElement as HTMLElement;
    const current = items.indexOf(focused);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusItem(current < 0 ? 0 : (current + 1) % items.length);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusItem(current <= 0 ? items.length - 1 : current - 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusItem(0);
        break;
      case 'End':
        event.preventDefault();
        this.focusItem(items.length - 1);
        break;
      case 'ArrowRight': {
        const label = focused?.dataset['submenu'];
        const action = this.sections()
          .flatMap((s) => s.items)
          .find((a) => a.children?.length && a.label === label);
        if (action) {
          event.preventDefault();
          this.enter(action);
        }
        break;
      }
      case 'ArrowLeft':
        if (this.parent()) {
          event.preventDefault();
          this.back();
        }
        break;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        this.close(true);
        break;
      case 'Tab':
        this.close();
        break;
    }
  }

  protected onDocumentClick(event: MouseEvent) {
    // the path, not the target: a click that opens a submenu removes its own item before the event gets here
    if (this.open() && !event.composedPath().includes(this.host.nativeElement)) this.close();
  }

  private enabledItems(): HTMLElement[] {
    const panel = this.panel()?.nativeElement;
    return panel
      ? [...panel.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])')]
      : [];
  }

  /** -1 — the last one; past the end — the first one. */
  private focusItem(index: number) {
    const items = this.enabledItems();
    // without scrolling: the menu stands inside a table that scrolls sideways, and its scroll would close it
    (items.at(index) ?? items[0])?.focus({ preventScroll: true });
  }

  private focusAfterRender(index: number) {
    afterNextRender(() => this.focusItem(index), { injector: this.injector });
  }
}
