import { TestBed } from '@angular/core/testing';
import { UiCheckboxComponent } from './checkbox.component';

function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(UiCheckboxComponent);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  return { fixture, input: el.querySelector('input')!, label: el.querySelector('label')! };
}

describe('прапорець', () => {
  it('квадрат теми, 8 px до слів', () => {
    const { input, label } = render({});
    expect(input.className).toBe('checkbox');
    expect(label.classList).toContain('gap-2');
  });

  it('частково обраний — indeterminate у нативного поля (читач екрана чує «частково»)', () => {
    const { input } = render({ indeterminate: true });
    expect(input.indeterminate).toBe(true);
  });

  it('вимкнений: слова блідніші, поле disabled', () => {
    const { input, label } = render({ disabled: true });
    expect(input.disabled).toBe(true);
    expect(label.querySelector('span')!.classList).toContain('opacity-50');
  });

  it('перемикач лишається перемикачем', () => {
    const { input } = render({ switch: true });
    expect(input.getAttribute('role')).toBe('switch');
    expect(input.classList).toContain('app-switch');
  });
});
