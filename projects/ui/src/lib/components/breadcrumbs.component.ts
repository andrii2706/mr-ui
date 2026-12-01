import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { UiBreadcrumb } from '../interfaces/nav.interface';

/** The way back: «Проєкти / Тестовий проєкт». The last item is the current page. */
@Component({
  selector: 'ui-breadcrumbs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  host: { class: 'block' },
  template: `
    <nav aria-label="Ви тут">
      <ol class="flex flex-wrap items-center gap-1 text-sm text-muted">
        @for (b of items(); track $index; let last = $last) {
          <li class="flex items-center gap-1">
            @if (b.link && !last) {
              <a
                [routerLink]="b.link"
                class="text-muted no-underline hover:text-ink hover:underline"
                >{{ b.label }}</a
              >
              <span aria-hidden="true">/</span>
            } @else {
              <span [attr.aria-current]="last ? 'page' : null">{{ b.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class UiBreadcrumbsComponent {
  readonly items = input.required<readonly UiBreadcrumb[]>();
}
