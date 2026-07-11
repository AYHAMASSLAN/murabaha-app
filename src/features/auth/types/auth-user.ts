/**
 * Represents an authenticated user in the application.
 */
export interface AuthUser {
  /** Unique user identifier. */
  readonly id: string;

  /** User email address. */
  readonly email?: string | null;

  /** User phone number. */
  readonly phone?: string | null;

  /** Optional display name. */
  readonly name?: string | null;
}
