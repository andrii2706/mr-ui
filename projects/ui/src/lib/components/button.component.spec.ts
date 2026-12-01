import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiButtonComponent } from './button.component';
import { UiChipComponent } from './chip.component';
import { UiIconButtonComponent } from './icon-button.component';

@Component({
  imports: [UiButtonComponent, UiChipComponent, UiIconButtonComponent],
  template: `
    <form (submit)="$event.preventDefault(); submitted.set(submitted() + 1)">
      <ui-button
        variant="primary"
        type="submit"
        [disabled]="off()"
        (click)="clicks.set(clicks() + 1)"
      >
        Зберегти
      </ui-button>
    </form>
    <ui-button variant="link-danger" size="sm">Видалити</ui-button>
    <ui-chip [pressed]="on()" (click)="on.set(!on())">Лише мої</ui-chip>
    <ui-icon-button icon="x" label="Закрити" tone="danger" />
  `,
})
class Host {
  readonly off = signal(false);
  readonly on = signal(false);
  readonly clicks = signal(0);
  readonly submitted = signal(0);
}

describe('кнопки бібліотеки', () => {
  function render() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement, host: fixture.componentInstance };
  }

  it('справжня <button> з класами теми; клік і відправка форми — як у рідної', () => {
    const { el, host } = render();
    const save = el.querySelector('ui-button button') as HTMLButtonElement;
    expect(save.className).toContain('btn btn-primary');
    expect(save.type).toBe('submit');
    save.click();
    expect(host.clicks()).toBe(1);
    expect(host.submitted()).toBe(1);
  });

  it('вимкнена кнопка не натискається', () => {
    const { el, host, fixture } = render();
    host.off.set(true);
    fixture.detectChanges();
    const save = el.querySelector('ui-button button') as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    save.click();
    expect(host.submitted()).toBe(0);
  });

  it('слова-посилання, фільтр з aria-pressed, кнопка-іконка з назвою', () => {
    const { el, host, fixture } = render();
    expect(el.querySelectorAll('ui-button button')[1]!.className).toBe('link-btn link-btn-danger');
    const chip = el.querySelector('ui-chip button') as HTMLButtonElement;
    expect(chip.getAttribute('aria-pressed')).toBe('false');
    chip.click();
    fixture.detectChanges();
    expect(host.on()).toBe(true);
    expect(chip.getAttribute('aria-pressed')).toBe('true');
    const icon = el.querySelector('ui-icon-button button') as HTMLButtonElement;
    expect(icon.getAttribute('aria-label')).toBe('Закрити');
    expect(icon.className).toContain('icon-btn');
    expect(icon.className).toContain('hover:text-danger');
  });
});
