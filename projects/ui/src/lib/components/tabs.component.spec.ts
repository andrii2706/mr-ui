import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiCheckboxComponent } from './checkbox.component';
import { UiSegmentedComponent } from './segmented.component';
import { UiStepperComponent } from './stepper.component';
import { UiTabsComponent } from './tabs.component';

@Component({
  imports: [UiTabsComponent, UiSegmentedComponent, UiStepperComponent, UiCheckboxComponent],
  template: `
    <ui-tabs [tabs]="tabs" [(value)]="tab" label="Рахунки" panelId="p" />
    <ui-segmented [options]="periods" [(value)]="days" label="Період" />
    <ui-stepper [steps]="['Файл', 'Перевірка', 'Імпорт']" [current]="1" />
    <ui-checkbox [(checked)]="saved" hint="Окремо від пароля">Коди збережено</ui-checkbox>
  `,
})
class Host {
  readonly tabs = [
    { id: 'open', label: 'Відкриті', count: 3 },
    { id: 'paid', label: 'Оплачені' },
    { id: 'off', label: 'Скасовані', disabled: true },
  ];
  readonly periods = [
    { value: '7', label: '7 днів' },
    { value: '14', label: '14 днів' },
    { value: '30', label: '30 днів' },
  ];
  readonly tab = signal('open');
  readonly days = signal('14');
  readonly saved = signal(false);
}

describe('таби, сегменти, кроки, прапорець', () => {
  function render() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement, host: fixture.componentInstance };
  }
  const key = (el: Element, k: string) =>
    el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

  it('таби: обрана — aria-selected і в порядку Tab, стрілки перескакують вимкнену', () => {
    const { el, host, fixture } = render();
    const tabs = [...el.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    expect(tabs[0]!.getAttribute('aria-selected')).toBe('true');
    expect(tabs[0]!.getAttribute('aria-controls')).toBe('p');
    expect(tabs[1]!.tabIndex).toBe(-1);
    key(tabs[0]!, 'ArrowRight');
    fixture.detectChanges();
    expect(host.tab()).toBe('paid');
    key(tabs[1]!, 'ArrowRight');
    expect(host.tab()).toBe('open');
  });

  it('сегменти: radiogroup, клік і стрілки змінюють вибір', () => {
    const { el, host, fixture } = render();
    const radios = [...el.querySelectorAll<HTMLButtonElement>('[role="radio"]')];
    expect(radios[1]!.getAttribute('aria-checked')).toBe('true');
    radios[2]!.click();
    expect(host.days()).toBe('30');
    fixture.detectChanges();
    key(radios[2]!, 'Home');
    expect(host.days()).toBe('7');
  });

  it('кроки: пройдені — «виконано», поточний — aria-current="step"', () => {
    const { el } = render();
    const steps = el.querySelectorAll('ui-stepper li');
    expect(steps[0]!.textContent).toContain('(виконано)');
    expect(steps[1]!.getAttribute('aria-current')).toBe('step');
  });

  it('прапорець: увесь рядок клікабельний, підказка прив’язана', () => {
    const { el, host } = render();
    const box = el.querySelector('ui-checkbox input') as HTMLInputElement;
    expect(box.getAttribute('aria-describedby')).toBe(box.id + '-hint');
    (el.querySelector('ui-checkbox label span') as HTMLElement).click();
    expect(host.saved()).toBe(true);
  });
});
