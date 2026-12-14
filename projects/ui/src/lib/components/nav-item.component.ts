import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { UiIconName } from '../interfaces/icon.interface';
import type { UiNavItemVariant } from '../interfaces/nav.interface';
import { UiIconComponent } from './icon.component';

/**
 * An item of the side menu of an application: icon, words, a hint or a badge at the right; the current page is
 * marked (aria-current="page").
 *
 * ```html
 * <nav aria-label="Розділи">
 *   <ui-nav-item link="/board" icon="board" hint="TES">Дошка</ui-nav-item>
 *   <ui-nav-item link="/workload" icon="calendar" badge="нове">Завантаження</ui-nav-item>
 * </nav>
 * ```
 *
 * `variant="bar"` — the look of the strict side menus (oblik, kadry): the current page on a quiet background with
 * a bar of the module colour on the left.
 */
@Component({
  selector: 'ui-nav-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, UiIconComponent],
  host: { class: 'block' },
  template: `
    <a
      [routerLink]="link()"
      [routerLinkActive]="activeClass()"
      [routerLinkActiveOptions]="{ exact: exact() }"
      ariaCurrentWhenActive="page"
      class="flex cursor-pointer items-center gap-2.5 rounded-[11px] px-3 py-2 text-sm font-medium whitespace-nowrap text-muted no-underline hover:bg-sunken hover:text-ink"
    >
      @if (icon(); as i) {
        <ui-icon [name]="i" [size]="17" />
      }
      <span class="min-w-0 flex-1 truncate"><ng-content /></span>
      @if (badge()) {
        <span class="badge hidden bg-brand-100 text-[11px] font-normal text-brand-900 md:inline">{{
          badge()
        }}</span>
      } @else if (hint()) {
        <span class="hidden truncate text-[11px] font-normal text-muted md:inline">{{
          hint()
        }}</span>
      }
      @if (dot()) {
        <span
          class="hidden size-2 rounded-full md:inline-block"
          [class]="dot() === 'danger' ? 'bg-danger' : 'bg-warning'"
          aria-hidden="true"
        ></span>
        <span class="sr-only">— потребує уваги</span>
      }
    </a>
  `,
})
export class UiNavItemComponent {
  readonly link = input.required<string | readonly unknown[]>();
  readonly icon = input<UiIconName | null>(null);
  /** Only this exact path is current (the start page). */
  readonly exact = input(false);
  /** A word at the right: «нове». */
  readonly badge = input('');
  /** A quiet word at the right: the key of the project, «керівник». */
  readonly hint = input('');
  /** Something waits there (an invoice to pay): a dot in this colour; null / false — nothing. */
  readonly dot = input<boolean | 'warning' | 'danger' | null>(null);
  /** The look of the current page: `soft` (Аврора) or `bar` (the strict style of oblik and kadry). */
  readonly variant = input<UiNavItemVariant>('soft');

  protected readonly activeClass = computed(() =>
    this.variant() === 'bar'
      ? '!bg-sunken font-semibold !text-ink shadow-[inset_3px_0_0_var(--color-brand-600)]'
      : '!bg-brand-100 !text-brand-700 font-semibold',
  );
}
