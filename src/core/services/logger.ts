/**
 * Logger contract for application-level diagnostics.
 */
export interface Logger {
  /**
   * Writes an informational message.
   */
  info(message: string): void;
  /**
   * Writes a warning message.
   */
  warn(message: string): void;
  /**
   * Writes an error message.
   */
  error(message: string): void;
}
