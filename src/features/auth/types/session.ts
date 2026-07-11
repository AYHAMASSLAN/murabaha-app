/**
 * Represents an authenticated session payload.
 */
export interface Session {
  /** Access token for the active session. */
  readonly accessToken: string;
  /** Refresh token for the active session. */
  readonly refreshToken: string;
  /** Expiration timestamp for the access token. */
  readonly expiresAt: string;
  /** Identifier of the authenticated user. */
  readonly userId: string;
}
