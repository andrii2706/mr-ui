import { uiButtonClasses } from './button.utils';

describe('uiButtonClasses', () => {
  it('кнопка теми за виглядом і розміром', () => {
    expect(uiButtonClasses('primary', 'md')).toBe('btn btn-primary');
    expect(uiButtonClasses('danger', 'sm')).toBe('btn btn-danger btn-sm');
    expect(uiButtonClasses('secondary', 'md', true)).toBe('btn btn-secondary w-full');
  });

  it('слова-посилання — без рамки кнопки', () => {
    expect(uiButtonClasses('link', 'sm')).toBe('link-btn');
    expect(uiButtonClasses('link-muted', 'md')).toBe('link-btn link-btn-muted');
    expect(uiButtonClasses('link-danger', 'md')).toBe('link-btn link-btn-danger');
  });
});
