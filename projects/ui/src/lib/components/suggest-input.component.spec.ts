import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { SelectOption } from '../interfaces/select.interface';
import { UiSuggestInputComponent } from './suggest-input.component';

// Same name in two towns: after a pick the value still matches two options, so a reopened list would be visible.
const TCK: SelectOption[] = [
  { value: 'k', label: 'Шевченківський РТЦК та СП', hint: 'м. Київ' },
  { value: 'l', label: 'Шевченківський РТЦК та СП', hint: 'м. Львів' },
  { value: 'g', label: 'Галицький РТЦК та СП', hint: 'м. Львів' },
];

/** Inside a <label>, as ui-form-field renders it. */
@Component({
  imports: [UiSuggestInputComponent],
  template: `
    <label>
      <span>Ким виданий</span>
      <ui-suggest-input [options]="options" [(value)]="value" ariaLabel="Ким виданий" />
    </label>
  `,
})
class HostComponent {
  readonly options = TCK;
  readonly value = signal('');
}

function setup() {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const field = el.querySelector('input') as HTMLInputElement;
  const render = () => fixture.detectChanges();
  const options = () => [...el.querySelectorAll<HTMLElement>('[role=option]')];
  const texts = () =>
    options().map((o) =>
      [...o.querySelectorAll('span')].map((s) => s.textContent?.trim()).join(' '),
    );
  const type = (text: string) => {
    field.value = text;
    field.dispatchEvent(new Event('input'));
    render();
  };
  const key = (k: string) => {
    field.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    render();
  };
  const expectClosed = () => {
    expect(options()).toEqual([]);
    expect(el.querySelector('[role=listbox]')).toBeNull();
    expect(field.getAttribute('aria-expanded')).toBe('false');
    expect(field.getAttribute('aria-activedescendant')).toBeNull();
  };
  return { fixture, el, field, render, options, texts, type, key, expectClosed };
}

describe('UiSuggestInputComponent — підказки під час набору', () => {
  it('набір відкриває список, збіг — за кожним словом назви або підказки', () => {
    const t = setup();
    t.field.focus();
    t.type('шевч льв');
    expect(t.texts()).toEqual(['Шевченківський РТЦК та СП м. Львів']);
    expect(t.field.getAttribute('aria-expanded')).toBe('true');
  });

  it('вибір кліком закриває список; <label> навколо поля не повертає фокус і не відкриває знову', () => {
    const t = setup();
    t.field.focus();
    t.type('шевч льв');
    // the input lost focus while the list stayed open (iOS «Готово», scrollbar of the list)
    t.field.blur();
    let forwarded = 0;
    t.field.addEventListener('click', () => forwarded++);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    t.options()[0].dispatchEvent(click);
    t.render();
    // a cancelled click skips the label's activation, which would click and focus the input
    expect(click.defaultPrevented).toBe(true);
    expect(forwarded).toBe(0);
    expect(t.fixture.componentInstance.value()).toBe('Шевченківський РТЦК та СП');
    expect(t.field.value).toBe('Шевченківський РТЦК та СП');
    t.expectClosed();
  });

  it('вибір стрілкою й Enter закриває список', () => {
    const t = setup();
    t.field.focus();
    t.type('галиц');
    t.key('ArrowDown');
    expect(t.field.getAttribute('aria-activedescendant')).toBe(t.options()[0].id);
    t.key('Enter');
    expect(t.fixture.componentInstance.value()).toBe('Галицький РТЦК та СП');
    t.expectClosed();
  });

  it('значення, підставлене вибором, не відкриває список знову', async () => {
    const t = setup();
    t.field.focus();
    t.type('шевч льв');
    t.options()[0].click();
    t.render();
    await t.fixture.whenStable();
    t.expectClosed();
    // the keyboard commits its composing word: an input event without a change of the text
    t.field.dispatchEvent(new Event('input'));
    t.render();
    t.expectClosed();
  });

  it('подія input одразу після вибору, ще до рендеру, не повертає набраний текст', () => {
    const t = setup();
    t.field.focus();
    t.type('шевч льв');
    t.options()[0].click();
    // no render yet: the field must already show the pick
    expect(t.field.value).toBe('Шевченківський РТЦК та СП');
    t.field.dispatchEvent(new Event('input'));
    t.render();
    expect(t.fixture.componentInstance.value()).toBe('Шевченківський РТЦК та СП');
    t.expectClosed();
  });

  it('після вибору список відкривається знову набором або стрілкою', () => {
    const t = setup();
    t.field.focus();
    t.type('шевч льв');
    t.options()[0].click();
    t.render();
    t.expectClosed();
    t.key('ArrowDown');
    expect(t.options().length).toBe(2);
    t.key('Escape');
    t.expectClosed();
    t.type('Галицький');
    expect(t.texts()).toEqual(['Галицький РТЦК та СП м. Львів']);
    expect(t.field.getAttribute('aria-expanded')).toBe('true');
  });
});

@Component({
  imports: [UiSuggestInputComponent],
  template: `<ui-suggest-input [options]="options" [(value)]="value" ariaLabel="Посада" />`,
})
class GroupedHostComponent {
  readonly options: SelectOption[] = [
    { value: 'a', label: 'Інженер', group: 'Часті' },
    { value: 'b', label: 'Бухгалтер', group: 'Часті' },
    { value: 'c', label: 'Інженер-програміст', group: 'Інші' },
  ];
  readonly value = signal('');
}

describe('UiSuggestInputComponent — групи підказок', () => {
  it('заголовки груп не є підказками; стрілки їх оминають; група без збігів не показується', () => {
    const fixture = TestBed.createComponent(GroupedHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const field = el.querySelector('input') as HTMLInputElement;
    const key = (k: string) => {
      field.dispatchEvent(
        new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }),
      );
      fixture.detectChanges();
    };
    field.focus();
    fixture.detectChanges();
    const groups = () => [...el.querySelectorAll<HTMLElement>('[role=group]')];
    expect(
      groups().map((g) =>
        document.getElementById(g.getAttribute('aria-labelledby')!)?.textContent?.trim(),
      ),
    ).toEqual(['Часті', 'Інші']);
    expect(el.querySelectorAll('[role=option]').length).toBe(3);
    key('ArrowDown');
    key('ArrowDown');
    key('ArrowDown');
    expect(field.getAttribute('aria-activedescendant')).toBe(
      el.querySelectorAll('[role=option]')[2]!.id,
    );
    key('Enter');
    expect(fixture.componentInstance.value()).toBe('Інженер-програміст');

    field.value = 'бух';
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(groups().length).toBe(1);
    expect(groups()[0]!.textContent).toContain('Часті');
  });
});
