import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MenuAction } from '../interfaces/menu.interface';
import { UiMenuComponent } from './menu.component';

function setup(actions: MenuAction[], inputs: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(UiMenuComponent);
  fixture.componentRef.setInput('actions', actions);
  fixture.componentRef.setInput('label', 'Дії: Олена Вигадана');
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const trigger = el.querySelector('button[aria-haspopup="menu"]') as HTMLButtonElement;
  const items = () => [...el.querySelectorAll<HTMLElement>('[role="menuitem"]')];
  const flush = () => new Promise<void>((r) => queueMicrotask(r));
  return {
    fixture,
    el,
    trigger,
    items,
    async open() {
      trigger.click();
      fixture.detectChanges();
      await flush();
    },
    async key(k: string) {
      (document.activeElement as HTMLElement).dispatchEvent(
        new KeyboardEvent('keydown', { key: k, bubbles: true }),
      );
      fixture.detectChanges();
      await flush();
    },
  };
}

describe('меню «⋯» рядка таблиці', () => {
  it('закрите — лише кнопка з назвою для екранних читачів', () => {
    const { trigger, items } = setup([{ label: 'Редагувати' }]);
    expect(trigger.getAttribute('aria-label')).toBe('Дії: Олена Вигадана');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(items()).toEqual([]);
  });

  it('пункт виконує дію й закриває меню', async () => {
    const run = vi.fn();
    const { open, items, fixture, trigger } = setup([{ label: 'Скинути пароль', run }]);
    await open();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    items()[0].click();
    fixture.detectChanges();
    expect(run).toHaveBeenCalledOnce();
    expect(items()).toEqual([]);
  });

  it('недоступний пункт видно з причиною, але він нічого не робить', async () => {
    const run = vi.fn();
    const { open, items } = setup([
      {
        label: 'Видалити юрособу',
        danger: true,
        disabled: true,
        hint: 'Спершу переведіть працівників',
        run,
      },
    ]);
    await open();
    expect(items()[0].getAttribute('aria-disabled')).toBe('true');
    expect(items()[0].textContent).toContain('Спершу переведіть працівників');
    items()[0].click();
    expect(run).not.toHaveBeenCalled();
  });

  it('небезпечна дія — остання, за роздільником', async () => {
    const { open, items, el } = setup([
      { label: 'Заблокувати', danger: true },
      { label: 'Редагувати' },
    ]);
    await open();
    expect(items().map((i) => i.textContent?.trim())).toEqual(['Редагувати', 'Заблокувати']);
    expect(el.querySelector('[role="separator"]')).not.toBeNull();
  });

  it('клавіатура: фокус на першому пункті, ↓ ↑ по колу, Esc повертає на кнопку', async () => {
    const { open, items, key, trigger, el } = setup([
      { label: 'Редагувати' },
      { label: 'Недоступно', disabled: true },
      { label: 'Скинути пароль' },
    ]);
    document.body.appendChild(el);
    await open();
    expect(document.activeElement).toBe(items()[0]);
    await key('ArrowDown');
    expect(document.activeElement).toBe(items()[2]); // the disabled one is skipped
    await key('ArrowDown');
    expect(document.activeElement).toBe(items()[0]);
    await key('ArrowUp');
    expect(document.activeElement).toBe(items()[2]);
    await key('Escape');
    expect(items()).toEqual([]);
    expect(document.activeElement).toBe(trigger);
    el.remove();
  });

  it('клік поза меню закриває його', async () => {
    const { open, items, fixture } = setup([{ label: 'Редагувати' }]);
    await open();
    document.body.click();
    fixture.detectChanges();
    expect(items()).toEqual([]);
  });
  it('кнопка зі словами: видимі слова — її назва, без «⋯»', () => {
    const { trigger } = setup([{ label: 'Наказ про прийняття' }], {
      text: 'Сформувати документ',
      icon: 'file',
      variant: 'primary',
    });
    expect(trigger.textContent?.trim()).toBe('Сформувати документ');
    expect(trigger.getAttribute('aria-label')).toBeNull();
    expect(trigger.getAttribute('title')).toBeNull();
    expect(trigger.classList).toContain('btn-primary');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
  });

  it('групи: заголовок над пунктами, стрілки його оминають', async () => {
    const { open, items, key, el } = setup([
      { label: 'Наказ про прийняття', group: 'При прийнятті' },
      { label: 'Заява на відпустку', group: 'Під час роботи' },
    ]);
    document.body.appendChild(el);
    await open();
    const groups = [...el.querySelectorAll<HTMLElement>('[role="group"]')];
    expect(groups.length).toBe(2);
    const heading = el.querySelector(`#${groups[0].getAttribute('aria-labelledby')}`);
    expect(heading?.textContent?.trim()).toBe('При прийнятті');
    expect(el.querySelectorAll('[role="separator"]').length).toBe(1);
    expect(document.activeElement).toBe(items()[0]);
    await key('ArrowDown');
    expect(document.activeElement).toBe(items()[1]);
    expect(items().length).toBe(2); // the headers are not items
    el.remove();
  });

  it('підменю: клік відкриває його на місці списку, «назад» повертає', async () => {
    const run = vi.fn();
    const { open, items, fixture, el } = setup([
      { label: 'Відкрити картку' },
      {
        label: 'Сформувати документ',
        children: [{ label: 'Наказ про відпустку', run }, { label: 'Довідка з місця роботи' }],
      },
    ]);
    await open();
    const parent = items()[1];
    expect(parent.getAttribute('aria-haspopup')).toBe('menu');
    parent.click();
    fixture.detectChanges();
    expect(items().map((i) => i.textContent?.trim())).toEqual([
      'Назад: Сформувати документ',
      'Наказ про відпустку',
      'Довідка з місця роботи',
    ]);
    expect(el.querySelector('[role="menu"]')?.getAttribute('aria-label')).toBe(
      'Сформувати документ',
    );
    items()[0].click();
    fixture.detectChanges();
    expect(items().map((i) => i.textContent?.trim())).toEqual([
      'Відкрити картку',
      'Сформувати документ',
    ]);
    items()[1].click();
    fixture.detectChanges();
    items()[1].click();
    fixture.detectChanges();
    expect(run).toHaveBeenCalledOnce();
    expect(items()).toEqual([]);
  });

  it('підменю з клавіатури: → відкриває, фокус на першому, ← повертає на свій пункт', async () => {
    const { open, items, key, el } = setup([
      { label: 'Відкрити картку' },
      { label: 'Сформувати документ', children: [{ label: 'Наказ про відпустку' }] },
    ]);
    document.body.appendChild(el);
    await open();
    await key('ArrowDown');
    await key('ArrowRight');
    expect(document.activeElement?.textContent?.trim()).toBe('Наказ про відпустку');
    await key('ArrowLeft');
    expect(document.activeElement?.textContent?.trim()).toBe('Сформувати документ');
    expect(items().length).toBe(2);
    el.remove();
  });

  it('клік, що відкриває підменю, не закриває меню', async () => {
    const { open, items, fixture, el } = setup([
      { label: 'Сформувати документ', children: [{ label: 'Наказ про відпустку' }] },
    ]);
    document.body.appendChild(el);
    await open();
    const parent = items()[0];
    // as zone.js does between two listeners: the submenu is drawn, the clicked item is gone from the page
    // before the click bubbles up to the document
    parent.addEventListener('click', () => fixture.detectChanges());
    parent.click();
    expect(parent.isConnected).toBe(false);
    fixture.detectChanges();
    expect(items().map((i) => i.textContent?.trim())).toContain('Наказ про відпустку');
    el.remove();
  });

  it('посилання несе параметри й фрагмент — його можна відкрити в новій вкладці', async () => {
    const { open, items } = setup([
      {
        label: 'Оформити відпустку',
        link: ['/employees', 7],
        queryParams: { tab: 'vacations' },
        fragment: 'new',
      },
    ]);
    await open();
    expect(items()[0].tagName).toBe('A');
    expect(items()[0].getAttribute('href')).toBe('/employees/7?tab=vacations#new');
  });
});
