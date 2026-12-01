/** «Олена Вигадана» → «ОВ»: the round initials of a person (two words at most). */
export function uiInitials(fullName: string | null | undefined): string {
  return (fullName ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}
