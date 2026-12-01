import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { uiInitials } from '../utils/person.utils';

/** The round initials of a person; without a name — a dashed «?» (nobody assigned). */
@Component({
  selector: 'ui-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold select-none',
    '[class]':
      "name() ? 'bg-brand-100 text-brand-700' : 'border border-dashed border-line-strong text-muted'",
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
    '[style.font-size.px]': 'name() ? size() * 0.4 : size() * 0.55',
    '[attr.title]': 'name() || emptyLabel()',
    role: 'img',
    '[attr.aria-label]': 'name() || emptyLabel()',
  },
  template: `{{ text() }}`,
})
export class UiAvatarComponent {
  readonly name = input<string | null | undefined>(null);
  readonly size = input(24);
  readonly emptyLabel = input('Не призначено');
  protected readonly text = computed(() => (this.name() ? uiInitials(this.name()) : '?'));
}
