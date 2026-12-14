import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { UiNavItemComponent } from './nav-item.component';

@Component({ template: '' })
class Page {}

@Component({
  imports: [UiNavItemComponent],
  template: `
    <ui-nav-item link="/staff">Працівники</ui-nav-item>
    <ui-nav-item link="/staff" variant="bar">Працівники</ui-nav-item>
  `,
})
class Nav {}

describe('пункт бокового меню', () => {
  it('поточна сторінка: soft — підсвічена плашка, bar — смужка кольору модуля ліворуч', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'staff', component: Page }])],
    });
    const fixture = TestBed.createComponent(Nav);
    await TestBed.inject(Router).navigateByUrl('/staff');
    fixture.detectChanges();
    await fixture.whenStable();
    const [soft, bar] = [...(fixture.nativeElement as HTMLElement).querySelectorAll('a')];
    expect(soft.getAttribute('aria-current')).toBe('page');
    expect(soft.classList).toContain('!bg-brand-100');
    expect(bar.getAttribute('aria-current')).toBe('page');
    expect(bar.classList).toContain('!bg-sunken');
    expect(bar.classList).toContain('shadow-[inset_3px_0_0_var(--color-brand-600)]');
    expect(bar.classList).not.toContain('!bg-brand-100');
  });
});
