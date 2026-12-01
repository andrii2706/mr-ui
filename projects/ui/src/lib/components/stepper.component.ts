import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * The steps of a longer way (a sign-in with a code, an import, a wizard): done — ticked, the current one — brand and
 * aria-current="step", the rest — quiet. Only shows where the person is; the steps themselves are the page's.
 *
 * ```html
 * <ui-stepper [steps]="['Файл', 'Перевірка', 'Імпорт']" [current]="1" />
 * ```
 */
@Component({
  selector: 'ui-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm" [attr.aria-label]="label()">
      @for (s of steps(); track $index; let i = $index; let last = $last) {
        <li class="flex items-center gap-2" [attr.aria-current]="i === current() ? 'step' : null">
          <span
            class="grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums"
            [class]="
              i < current()
                ? 'bg-ok text-white'
                : i === current()
                  ? 'bg-brand-600 text-on-brand'
                  : 'border border-line-strong text-muted'
            "
            aria-hidden="true"
          >
            @if (i < current()) {
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
            } @else {
              {{ i + 1 }}
            }
          </span>
          <span
            [class]="
              i === current() ? 'font-semibold text-ink' : i < current() ? 'text-ink' : 'text-muted'
            "
          >
            {{ s }}
            @if (i < current()) {
              <span class="sr-only">(виконано)</span>
            }
          </span>
          @if (!last) {
            <span class="mx-1 h-px w-6 bg-line-strong" aria-hidden="true"></span>
          }
        </li>
      }
    </ol>
  `,
})
export class UiStepperComponent {
  readonly steps = input.required<readonly string[]>();
  /** From 0; steps.length — all done. */
  readonly current = input(0);
  readonly label = input('Кроки');
}
