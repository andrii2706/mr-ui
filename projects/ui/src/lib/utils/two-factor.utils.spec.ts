import {
  uiGroupedSecret,
  uiIsCodeLike,
  uiNormalizeCode,
  uiQrPath,
  uiRecoveryCodesText,
} from './two-factor.utils';

describe('two-factor utils', () => {
  it('draws the dark cells only, shifted by the quiet zone', () => {
    expect(uiQrPath({ size: 2, cells: '1001' }, 4)).toBe('M4 4h1v1h-1zM5 5h1v1h-1z');
    expect(uiQrPath({ size: 1, cells: '0' })).toBe('');
  });

  it('normalizes what people type', () => {
    expect(uiNormalizeCode(' 123 456 ')).toBe('123456');
    expect(uiNormalizeCode('k7qm9xda')).toBe('K7QM-9XDA');
    expect(uiNormalizeCode('k7qm-9xda')).toBe('K7QM-9XDA');
    expect(uiIsCodeLike('123 456')).toBe(true);
    expect(uiIsCodeLike('k7qm 9xda')).toBe(true);
    expect(uiIsCodeLike('12345')).toBe(false);
    expect(uiIsCodeLike('K7QM-9XD0')).toBe(false);
  });

  it('a text file with numbered codes', () => {
    const text = uiRecoveryCodesText(
      ['AAAA-BBBB', 'CCCC-DDDD'],
      'hr@example.com',
      'Військовий облік',
    );
    expect(text).toContain('hr@example.com');
    expect(text).toContain(' 1. AAAA-BBBB');
    expect(text).toContain(' 2. CCCC-DDDD');
  });

  it('ключ групами по чотири; назва системи у файлі кодів', () => {
    expect(uiGroupedSecret('5PXNRPCWDYV2')).toBe('5PXN RPCW DYV2');
    expect(uiRecoveryCodesText(['AAAA-BBBB'], 'a@example.com')).toContain('Облік персоналу');
  });
});
