import type { AuthUser } from './auth-user';
import type { Session } from './session';

/**
 * Represents the current authentication state.
 */
export interface AuthState {
  /** Whether the user is authenticated. */
  readonly isAuthenticated: boolean;
  /** Current authenticated user if available. */
  readonly user: AuthUser | null;
  /** Current session if available. */
  readonly session: Session | null;
}
