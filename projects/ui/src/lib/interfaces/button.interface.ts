/** The look of a button: the main action, a second one, a quiet one, a removal, or words that read as a link. */
export type UiButtonVariant =
  'primary' | 'secondary' | 'ghost' | 'danger' | 'link' | 'link-muted' | 'link-danger';

/** md — a form, a page; sm — a toolbar, a table row, a card. */
export type UiButtonSize = 'md' | 'sm';

export type UiButtonType = 'button' | 'submit' | 'reset';
