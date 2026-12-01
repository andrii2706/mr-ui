/** Any field of Signal Forms (FieldTree) — the wrapper needs only touched() and errors(). */
export type UiFieldLike = () => {
  touched: () => boolean;
  errors: () => readonly { message?: string }[];
};
