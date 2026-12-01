import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  Renderer2,
  signal,
} from '@angular/core';

/**
 * A password field with «show / hide»: wrap the input —
 * `<ui-password-input>`<input class="input" type="password" … />`</ui-password-input>`.
 * Only the `type` of the projected input changes; the label (for/id) and the bindings stay as they are.
 */
@Component({
  selector: 'ui-password-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <ng-content />
    <button
      type="button"
      class="icon-btn absolute top-1/2 right-1.5 -translate-y-1/2"
      [attr.aria-label]="shown() ? 'Сховати пароль' : 'Показати пароль'"
      [attr.aria-pressed]="shown()"
      [title]="shown() ? 'Сховати пароль' : 'Показати пароль'"
      (mousedown)="$event.preventDefault()"
      (click)="shown.set(!shown())"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        @if (shown()) {
          <path
            d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.39-1.61M2 2l20 20"
          />
        } @else {
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"
          />
        }
      </svg>
    </button>
  `,
})
export class UiPasswordInputComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  protected readonly shown = signal(false);

  constructor() {
    effect(() => {
      const input = this.host.nativeElement.querySelector('input');
      if (!input) return;
      this.renderer.setAttribute(input, 'type', this.shown() ? 'text' : 'password');
      this.renderer.addClass(input, 'pr-11');
    });
  }
}
