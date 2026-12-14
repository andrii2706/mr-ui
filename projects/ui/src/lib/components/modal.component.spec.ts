import { TestBed } from '@angular/core/testing';
import { UiModalComponent } from './modal.component';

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
});
