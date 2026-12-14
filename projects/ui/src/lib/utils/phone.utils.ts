import { UI_DEFAULT_PHONE_CODE, UI_PHONE_COUNTRIES } from '../constants/phone.constants';
import type { PhoneParts } from '../interfaces/phone.interface';

/**
 * Codes from the longest: «+380…» must not be taken for «+38…» of another country.
 * Sorted on first use, so importing the package runs nothing at all.
 */
let codes: readonly string[] | null = null;
function phoneCodes(): readonly string[] {
  return (codes ??= UI_PHONE_COUNTRIES.map((c) => c.code).sort((a, b) => b.length - a.length));
}

/** «+380671234567» → { code: '380', national: '671234567' }; an unknown code keeps all digits. */
export function uiSplitPhone(value: string | null | undefined): PhoneParts {
  const normalized = uiNormalizePhone(value ?? '');
  if (!normalized.startsWith('+'))
    return { code: UI_DEFAULT_PHONE_CODE, national: normalized.replace(/\D/g, '') };
  const digits = normalized.slice(1);
  const code = phoneCodes().find((c) => digits.startsWith(c));
  return code ? { code, national: digits.slice(code.length) } : { code: '', national: digits };
}

/**
 * The national digits typed by the user → the stored value `+<code><digits>`.
 * A Ukrainian number typed with the leading 0 (067…) loses it; empty → ''.
 */
export function uiJoinPhone(code: string, typed: string): string {
  let national = typed.replace(/\D/g, '');
  if (!national) return '';
  if (code === UI_DEFAULT_PHONE_CODE && national.startsWith('0')) national = national.slice(1);
  if (code && national.startsWith(code) && national.length > 10)
    national = national.slice(code.length);
  return `+${code}${national}`;
}

/** «+380671234567» → «+380 67 123 45 67» for reading; other countries — code and digits in groups of 3. */
export function uiFormatPhone(value: string | null | undefined): string {
  if (!value) return '';
  const { code, national } = uiSplitPhone(value);
  if (!code) return value;
  if (code === UI_DEFAULT_PHONE_CODE && national.length === 9) {
    return `+380 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5, 7)} ${national.slice(7)}`;
  }
  return `+${code} ${national.replace(/(\d{3})(?=\d)/g, '$1 ')}`;
}

/** What a person typed → «+380671234567»: a Ukrainian number with the leading 0 gets +38; not a phone — as typed. */
export function uiNormalizePhone(value: string): string {
  const v = value.trim();
  if (!v) return '';
  const digits = v.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(v) || digits.length < 7) return v;
  if (v.startsWith('+')) return `+${digits}`;
  if (digits.length === 10 && digits.startsWith('0')) return `+38${digits}`;
  return `+${digits}`;
}
