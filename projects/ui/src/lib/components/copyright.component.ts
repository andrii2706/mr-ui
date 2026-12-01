import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UI_COPYRIGHT_TEXT } from '../constants/apps.constants';

/** «© ТОВ «ПАВ ІТ», 2026» — the vendor of the platform, the same in every application. */
@Component({
  selector: 'ui-copyright',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block text-xs text-muted print:hidden' },
  template: `<p>{{ text() }}</p>`,
})
export class UiCopyrightComponent {
  readonly text = input(UI_COPYRIGHT_TEXT);
}
