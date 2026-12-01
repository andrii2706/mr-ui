import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { UiIconName } from '../interfaces/icon.interface';
import { UiEmptyStateComponent } from './empty-state.component';
import { UiSkeletonListComponent } from './skeleton-list.component';

/**
 * A table on a card: scrolls sideways inside itself on a narrow screen (the page does not), skeleton rows while it
 * loads, an empty state instead of an empty table. The `<table class="table-base">` itself is projected.
 *
 * ```html
 * <ui-table [loading]="rows.isLoading()" [empty]="!rows.value()?.length" emptyTitle="Рахунків ще немає">
 *   <table class="table-base">…</table>
 * </ui-table>
 * ```
 */
@Component({
  selector: 'ui-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiEmptyStateComponent, UiSkeletonListComponent],
  host: { class: 'card block overflow-hidden' },
  template: `
    @if (loading()) {
      <div class="p-4">
        <ui-skeleton-list [rows]="skeletonRows()" [lines]="1" />
      </div>
    } @else if (empty()) {
      <ui-empty-state [icon]="emptyIcon()" [title]="emptyTitle()" [text]="emptyText()" />
    } @else {
      <div
        class="overflow-x-auto"
        [attr.tabindex]="scrollable() ? 0 : null"
        [attr.aria-label]="label() || null"
        [attr.role]="scrollable() ? 'region' : null"
      >
        <ng-content />
      </div>
    }
  `,
})
export class UiTableComponent {
  readonly loading = input(false);
  readonly empty = input(false);
  readonly emptyTitle = input('Тут поки порожньо');
  readonly emptyText = input('');
  readonly emptyIcon = input<UiIconName>('table');
  readonly skeletonRows = input(5);
  /** A wide table: the scroll area can be reached and scrolled from the keyboard (it is named by `label`). */
  readonly scrollable = input(false);
  readonly label = input('');
}
