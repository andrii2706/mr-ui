import { uiFormatPhone, uiJoinPhone, uiSplitPhone } from './phone.utils';

describe('телефон: код країни окремо, далі лише цифри', () => {
  it('розбирає збережене значення', () => {
    expect(uiSplitPhone('+380670000000')).toEqual({ code: '380', national: '670000000' });
    expect(uiSplitPhone('+48600000000')).toEqual({ code: '48', national: '600000000' });
    expect(uiSplitPhone('067 000 00 00')).toEqual({ code: '380', national: '670000000' });
    expect(uiSplitPhone('')).toEqual({ code: '380', national: '' });
  });

  it('збирає значення з набраних цифр', () => {
    expect(uiJoinPhone('380', '067 000-00-00')).toBe('+380670000000');
    expect(uiJoinPhone('380', '670000000')).toBe('+380670000000');
    expect(uiJoinPhone('48', '600 000 000')).toBe('+48600000000');
    expect(uiJoinPhone('380', '')).toBe('');
  });

  it('показує номер групами', () => {
    expect(uiFormatPhone('+380670000000')).toBe('+380 67 000 00 00');
    expect(uiFormatPhone('+48600000000')).toBe('+48 600 000 000');
    expect(uiFormatPhone('')).toBe('');
  });
});
