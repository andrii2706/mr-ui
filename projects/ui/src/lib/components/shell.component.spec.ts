import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiSaveBarComponent } from './save-bar.component';
import { UiShellComponent } from './shell.component';

@Component({
  imports: [UiShellComponent, UiSaveBarComponent],
  template: `
    <ui-shell navWidth="240px">
      <nav shell-nav aria-label="Розділи">Меню</nav>
      <main>
        <form>
          <ui-save-bar>
            Зміни не збережено
            <div save-bar-actions><button type="submit">Зберегти</button></div>
          </ui-save-bar>
        </form>
      </main>
    </ui-shell>
  `,
})
class Host {}

function render() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('каркас застосунку', () => {
  it('меню — у своєму місці, сторінка — поруч, ширина меню — одна змінна', () => {
    const el = render();
    const shell = el.querySelector<HTMLElement>('ui-shell')!;
    expect(shell.classList).toContain('ui-shell');
    expect(shell.style.getPropertyValue('--ui-shell-nav-width')).toBe('240px');
    expect(el.querySelector('.ui-shell-nav nav')?.textContent).toBe('Меню');
    expect(el.querySelector('.ui-shell-main main')).not.toBeNull();
  });

  it('панель збереження: названа область, слова читаються вголос, кнопки праворуч', () => {
    const el = render();
    const bar = el.querySelector('.ui-save-bar')!;
    expect(bar.getAttribute('role')).toBe('region');
    expect(bar.getAttribute('aria-label')).toBe('Збереження змін');
    const text = bar.querySelector('.ui-save-bar-text')!;
    expect(text.getAttribute('aria-live')).toBe('polite');
    expect(text.textContent?.trim()).toBe('Зміни не збережено');
    expect(bar.querySelector('.ui-save-bar-actions button')?.textContent).toBe('Зберегти');
  });
});
