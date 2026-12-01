import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** The head of a page: a small line above, the title, a line under it; the actions of the page at the right. */
@Component({
  selector: 'ui-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'mb-6 flex flex-wrap items-end justify-between gap-4' },
  templateUrl: './page-header.component.html',
})
export class UiPageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly eyebrow = input<string>('');
}
