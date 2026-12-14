import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

/**
 * The bar of a long form: fixed to the bottom of the window, right of the side menu (`--ui-sidebar-width`, which
 * `ui-shell` sets), so it stays in sight however short the column it stands in. It keeps its own height free at
 * the end of the page, so the last field is never under it. The words (what is not saved yet) are read out when
 * they change; the buttons go in `<div save-bar-actions>`.
 *
 * ```html
 * <ui-save-bar>
 *   Зміни не збережено
 *   <div save-bar-actions>
 *     <ui-button (click)="reset()">Скасувати</ui-button>
 *     <ui-button variant="primary" type="submit">Зберегти</ui-button>
 *   </div>
 * </ui-save-bar>
 * ```
 */
@Component({
  selector: 'ui-save-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', '[style.height.px]': 'height()' },
  template: `
    <div #bar class="ui-save-bar" role="region" [attr.aria-label]="label()">
      <div class="ui-save-bar-inner">
        <div class="ui-save-bar-text" aria-live="polite"><ng-content /></div>
        <div class="ui-save-bar-actions"><ng-content select="[save-bar-actions]" /></div>
      </div>
    </div>
  `,
})
export class UiSaveBarComponent {
  /** The name of the bar for screen readers. */
  readonly label = input('Збереження змін');

  /** The room the bar takes at the end of the page (it wraps to two lines on a phone). */
  protected readonly height = signal(64);
  private readonly bar = viewChild.required<ElementRef<HTMLElement>>('bar');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const bar = this.bar().nativeElement;
      this.height.set(bar.offsetHeight);
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.height.set(bar.offsetHeight));
      observer.observe(bar);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
