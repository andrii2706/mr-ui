/** How the platform looks: as the system says, or a person's choice. */
export type UiThemeMode = 'system' | 'light' | 'dark';

/** One choice of the switch «Оформлення». */
export interface UiThemeOption {
  value: UiThemeMode;
  label: string;
}
