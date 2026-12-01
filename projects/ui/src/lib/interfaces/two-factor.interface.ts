/** Setting up the authenticator app: the key, its link and the QR grid drawn by the server (no outside service). */
export interface UiTwoFactorSetup {
  secret: string;
  otpauthUrl: string;
  /** The modules row by row: «1» — dark. */
  qr: { size: number; cells: string };
}
