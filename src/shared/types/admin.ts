/**
 * Represents an admin user in the Murabaha domain.
 */
export interface Admin {
  /** Unique admin identifier. */
  readonly id: string;
  /** Admin display name. */
  readonly name: string;
  /** Admin phone number. */
  readonly phone: string;
}
