/**
 * Arrow keys over a row of choices (tabs, a segmented switch): ← → (and ↑ ↓) to the next one that is enabled,
 * round the ends; Home / End — the first / the last. null — not a key of moving.
 */
export function uiRovingIndex(
  key: string,
  current: number,
  enabled: readonly boolean[],
): number | null {
  const count = enabled.length;
  if (!count || !enabled.some(Boolean)) return null;
  const step =
    key === 'ArrowRight' || key === 'ArrowDown'
      ? 1
      : key === 'ArrowLeft' || key === 'ArrowUp'
        ? -1
        : 0;
  if (key === 'Home') return enabled.indexOf(true);
  if (key === 'End') return enabled.lastIndexOf(true);
  if (!step) return null;
  let i = current;
  for (let n = 0; n < count; n++) {
    i = (i + step + count) % count;
    if (enabled[i]) return i;
  }
  return null;
}
