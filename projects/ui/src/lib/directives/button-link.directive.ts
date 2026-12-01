import { computed, Directive, input } from '@angular/core';
import type { UiButtonSize, UiButtonVariant } from '../interfaces/button.interface';
import { uiButtonClasses } from '../utils/button.utils';

/**
 * A link that looks like a button (it goes somewhere — routerLink, href — instead of doing something):
 *
 * ```html
 * <a uiButton="primary" routerLink="/billing">Перейти до оплати</a>
 * <a uiButton="link" size="sm" [href]="file">Завантажити</a>
 * ```
 */
@Directive({
  selector: 'a[uiButton]',
  host: { '[class]': 'classes()' },
})
export class UiButtonLinkDirective {
  readonly uiButton = input<UiButtonVariant | ''>('');
  readonly size = input<UiButtonSize>('md');
  protected readonly classes = computed(
    () => `${uiButtonClasses(this.uiButton() || 'secondary', this.size())} no-underline`,
  );
}
