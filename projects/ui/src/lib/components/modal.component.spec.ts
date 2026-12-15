import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UiModalComponent } from './modal.component';

@Component({
  imports: [UiModalComponent],
  template: `
    <ui-modal heading="Видалити запис?" icon="trash">
      <p modal-lead>Запис зникне з картки.</p>
      <p>Вміст</p>
    </ui-modal>
  `,
})
class WithLeadHost {}

describe('вікно', () => {
  it('вміст має свої класи поверх відступів за замовчуванням', () => {
    const fixture = TestBed.createComponent(UiModalComponent);
    fixture.componentRef.setInput('heading', 'Сформувати документ');
    fixture.componentRef.setInput('icon', 'info');
    fixture.componentRef.setInput('bodyClass', 'py-0');
    fixture.detectChanges();
    const body = (fixture.nativeElement as HTMLElement).querySelector('.app-modal-body')!;
    expect([...body.classList]).toEqual(
      expect.arrayContaining(['app-modal-body', 'px-5', 'sm:px-6', 'sm:pl-[82px]', 'py-0']),
    );
  });

  it('знак, заголовок і «закрити» — в одному рядку, вирівняні по центру', () => {
    const fixture = TestBed.createComponent(UiModalComponent);
    fixture.componentRef.setInput('heading', 'Сформувати документ');
    fixture.componentRef.setInput('icon', 'info');
    fixture.detectChanges();
    const h2 = (fixture.nativeElement as HTMLElement).querySelector('h2')!;
    const row = h2.parentElement!;
    expect(row.classList).toContain('items-center');
    expect(row.querySelector('button[aria-label="Закрити"]')).not.toBeNull();
    expect(row.querySelector('span[aria-hidden="true"] svg')).not.toBeNull();
  });

  it('підзаголовок — під рядком заголовка, у колонці заголовка', () => {
    const fixture = TestBed.createComponent(WithLeadHost);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const lead = el.querySelector('[modal-lead]')!;
    const row = el.querySelector('h2')!.parentElement!;
    expect(row.contains(lead)).toBe(false);
    expect(lead.parentElement!.classList).toContain('pl-[58px]');
    expect(el.querySelector('.app-modal-body')!.contains(lead)).toBe(false);
  });
});
