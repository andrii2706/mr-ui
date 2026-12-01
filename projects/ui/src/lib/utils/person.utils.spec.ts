import { uiInitials } from './person.utils';

describe('uiInitials', () => {
  it('дві перші літери імені й прізвища, великі', () => {
    expect(uiInitials('Олена Вигадана')).toBe('ОВ');
    expect(uiInitials('  тарас  ')).toBe('Т');
    expect(uiInitials('Іван Петрович Сидоренко')).toBe('ІП');
    expect(uiInitials(null)).toBe('');
  });
});
