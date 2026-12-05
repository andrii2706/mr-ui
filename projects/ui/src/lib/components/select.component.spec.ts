import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { SelectOption } from '../interfaces/select.interface';
import { UiFormFieldComponent } from './form-field.component';
import { UiSelectComponent } from './select.component';

const roles: SelectOption[] = [
  { value: 'lead', label: 'Керівник проєкту' },
  { value: 'member', label: 'Учасник' },
  { value: 'viewer', label: 'Спостерігач' },
];

@Component({
  imports: [UiSelectComponent, UiFormFieldComponent],
  template: `
    @if (labelled()) {
      <ui-form-field label="Роль">
        <ui-select [options]="roles" [searchable]="searchable()" [(value)]="role" />
      </ui-form-field>
    } @else {
      <ui-select [options]="roles" [searchable]="searchable()" [(value)]="role" />
    }
  `,
})
class HostComponent {
  readonly roles = roles;
  readonly role = signal('member');
  readonly searchable = signal(false);
  readonly labelled = signal(false);
}

function setup(opts: { searchable?: boolean; labelled?: boolean } = {}) {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.componentInstance.searchable.set(!!opts.searchable);
  fixture.componentInstance.labelled.set(!!opts.labelled);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const trigger = el.querySelector('button[role=combobox]') as HTMLButtonElement;
  const options = () => [...el.querySelectorAll<HTMLElement>('[role=option]')];
  const search = () => el.querySelector<HTMLInputElement>('[popover] input');
  const flush = () => new Promise<void>((r) => queueMicrotask(r));
  const isOpen = () => {
    fixture.detectChanges();
    return trigger.getAttribute('aria-expanded') === 'true' && options().length > 0;
  };
  return {
    fixture,
    trigger,
    options,
    search,
    isOpen,
    value: () => fixture.componentInstance.role(),
    async open() {
      trigger.click();
      fixture.detectChanges();
      await flush();
    },
    key(k: string) {
      (document.activeElement as HTMLElement).dispatchEvent(
        new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }),
      );
      fixture.detectChanges();
    },
  };
}

describe('UiSelectComponent — випадний список', () => {
  const matchMedia = window.matchMedia;
  const scrollIntoView = Element.prototype.scrollIntoView;
  beforeEach(() => {
    Element.prototype.scrollIntoView = () => {};
    // jsdom has no matchMedia: a desktop window (not the phone sheet)
    window.matchMedia = ((query: string) =>
      ({ matches: false, media: query }) as MediaQueryList) as typeof window.matchMedia;
  });
  afterEach(() => {
    window.matchMedia = matchMedia;
    Element.prototype.scrollIntoView = scrollIntoView;
    document.body.innerHTML = '';
  });

  it('вибір кліком закриває список і повертає фокус на поле', async () => {
    const t = setup();
    await t.open();
    expect(t.isOpen()).toBe(true);
    t.options()[2].click();
    expect(t.value()).toBe('viewer');
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.trigger);
  });

  it('вибір Enter закриває список', async () => {
    const t = setup();
    t.trigger.focus();
    t.key('Enter');
    await Promise.resolve();
    expect(t.isOpen()).toBe(true);
    t.key('ArrowDown');
    t.key('Enter');
    expect(t.value()).toBe('viewer');
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.trigger);
  });

  it('з пошуком: вибір кліком і Enter закриває список', async () => {
    const t = setup({ searchable: true });
    await t.open();
    // jsdom keeps a popover hidden (display: none), so the search box gets no focus here: events go to it directly
    const search = t.search()!;
    search.value = 'Спост';
    search.dispatchEvent(new Event('input'));
    t.fixture.detectChanges();
    expect(t.options().length).toBe(1);
    t.options()[0].click();
    expect(t.value()).toBe('viewer');
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.trigger);

    await t.open();
    for (const key of ['ArrowUp', 'Enter'])
      t.search()!.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      );
    expect(t.value()).toBe('member');
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.trigger);
  });

  it('у <label> (ui-form-field) клік по пункту не відкриває список знову', async () => {
    for (const searchable of [false, true]) {
      const t = setup({ labelled: true, searchable });
      await t.open();
      t.options()[0].click();
      expect(t.value()).toBe('lead');
      expect(t.isOpen()).toBe(false);
      expect(document.activeElement).toBe(t.trigger);
      document.body.innerHTML = '';
    }
  });

  it('у <label> клік по підпису відкриває й закриває список', async () => {
    const t = setup({ labelled: true });
    const text = t.fixture.nativeElement.querySelector('.label') as HTMLElement;
    text.click();
    expect(t.isOpen()).toBe(true);
    text.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    text.click();
    expect(t.isOpen()).toBe(false);
  });

  it('Esc закриває лише список і повертає фокус на поле', async () => {
    const t = setup();
    await t.open();
    const esc = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    t.trigger.dispatchEvent(esc);
    expect(esc.defaultPrevented).toBe(true);
    expect(t.isOpen()).toBe(false);
    expect(document.activeElement).toBe(t.trigger);
  });
});

const ranks: SelectOption[] = [
  { value: '2', label: 'солдат', group: 'Чинні звання' },
  { value: '3', label: 'старший солдат', group: 'Чинні звання' },
  { value: '101', label: 'рядовий', group: 'Старі звання' },
  { value: '99', label: 'Інше звання…', group: 'Старі звання' },
];

@Component({
  imports: [UiSelectComponent],
  template: `<ui-select
    ariaLabel="Звання"
    [options]="ranks"
    [searchable]="searchable()"
    [clearable]="true"
    [(value)]="rank"
  />`,
})
class GroupedHostComponent {
  readonly ranks = ranks;
  readonly rank = signal('3');
  readonly searchable = signal(false);
}

describe('UiSelectComponent — групи пунктів', () => {
  const matchMedia = window.matchMedia;
  const scrollIntoView = Element.prototype.scrollIntoView;
  beforeEach(() => {
    Element.prototype.scrollIntoView = () => {};
    window.matchMedia = ((query: string) =>
      ({ matches: false, media: query }) as MediaQueryList) as typeof window.matchMedia;
  });
  afterEach(() => {
    window.matchMedia = matchMedia;
    Element.prototype.scrollIntoView = scrollIntoView;
    document.body.innerHTML = '';
  });

  async function openGrouped(searchable = false) {
    const fixture = TestBed.createComponent(GroupedHostComponent);
    fixture.componentInstance.searchable.set(searchable);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const trigger = el.querySelector('button[role=combobox]') as HTMLButtonElement;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await new Promise<void>((r) => queueMicrotask(r));
    const key = (k: string, target: Element = trigger) => {
      target.dispatchEvent(
        new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }),
      );
      fixture.detectChanges();
    };
    return { fixture, el, trigger, key };
  }

  it('заголовок групи — перед першим пунктом групи, з role="group" і aria-labelledby, не пункт', async () => {
    const { el } = await openGrouped();
    const listbox = el.querySelector('[role=listbox]')!;
    const groups = [...listbox.querySelectorAll<HTMLElement>(':scope > [role=group]')];
    expect(groups.length).toBe(2);
    const [current, old] = groups;
    expect(
      document.getElementById(current!.getAttribute('aria-labelledby')!)?.textContent?.trim(),
    ).toBe('Чинні звання');
    expect(
      document.getElementById(old!.getAttribute('aria-labelledby')!)?.textContent?.trim(),
    ).toBe('Старі звання');
    expect([...old!.querySelectorAll('[role=option]')].map((o) => o.textContent?.trim())).toEqual([
      'рядовий',
      'Інше звання…',
    ]);
    // «—» has no group: it stays a direct option of the list, before the groups
    expect(listbox.firstElementChild?.getAttribute('role')).toBe('option');
    expect(el.querySelectorAll('[role=option]').length).toBe(5);
  });

  it('клавіатура переходить між групами, оминаючи заголовки', async () => {
    const t = await openGrouped();
    const active = () => t.el.querySelector('[data-active="true"]')?.textContent?.trim() ?? null;
    expect(active()).toBe('старший солдат');
    t.key('ArrowDown');
    expect(active()).toBe('рядовий');
    t.key('End');
    expect(active()).toBe('Інше звання…');
    t.key('ArrowUp');
    t.key('Enter');
    expect(t.fixture.componentInstance.rank()).toBe('101');
  });

  it('пошук ховає групи без збігів', async () => {
    const t = await openGrouped(true);
    const search = t.el.querySelector<HTMLInputElement>('[popover] input')!;
    search.value = 'рядов';
    search.dispatchEvent(new Event('input'));
    t.fixture.detectChanges();
    const groups = [...t.el.querySelectorAll('[role=group]')];
    expect(groups.length).toBe(1);
    expect(groups[0]!.textContent).toContain('Старі звання');
    expect([...t.el.querySelectorAll('[role=option]')].map((o) => o.textContent?.trim())).toEqual([
      'рядовий',
    ]);
    t.key('Enter', search);
    expect(t.fixture.componentInstance.rank()).toBe('101');
  });
});
