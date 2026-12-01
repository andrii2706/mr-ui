import type { UiButtonSize, UiButtonVariant } from '../interfaces/button.interface';

/** The classes of the theme for a button of this look and size (`.btn …` or `.link-btn …`). */
export function uiButtonClasses(
  variant: UiButtonVariant,
  size: UiButtonSize,
  block = false,
): string {
  if (variant.startsWith('link')) {
    const tone =
      variant === 'link-muted'
        ? ' link-btn-muted'
        : variant === 'link-danger'
          ? ' link-btn-danger'
          : '';
    return `link-btn${tone}`;
  }
  return `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}${block ? ' w-full' : ''}`;
}
