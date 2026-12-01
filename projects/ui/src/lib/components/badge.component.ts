import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { UiBadgeTone } from '../interfaces/nav.interface';

/** A short state: «активна», «не оплачено», «нове» — the colour says what it means (and the words say it too). */
@Component({
  selector: 'ui-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: `<ng-content />`,
})
export class UiBadgeComponent {
  readonly tone = input<UiBadgeTone>('neutral');
  protected readonly classes = computed(
    () =>
      'badge ' +
      {
        neutral: 'bg-sunken text-muted',
        brand: 'bg-brand-100 text-brand-700',
        ok: 'bg-ok/10 text-ok',
        info: 'bg-info/10 text-info',
        warning: 'bg-warning/10 text-warning',
        danger: 'bg-danger/10 text-danger',
      }[this.tone()],
  );
}
