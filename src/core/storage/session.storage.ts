import type { Session } from '../../features/auth/types';

/**
 * Persists the active session in memory for now.
 */
let sessionStore: Session | null = null;

/**
 * Saves the active session to storage.
 */
export function saveSession(session: Session): void {
  sessionStore = session;
}

/**
 * Loads the active session from storage.
 */
export function loadSession(): Session | null {
  return sessionStore;
}

/**
 * Clears any persisted session.
 */
export function clearSession(): void {
  sessionStore = null;
}
