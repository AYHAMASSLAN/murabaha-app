/**
 * Contract for basic storage operations.
 */
export interface StorageAdapter {
  /**
   * Retrieves a stored value by key.
   */
  get<T>(key: string): T | null;
  /**
   * Stores a value under the provided key.
   */
  set<T>(key: string, value: T): void;
  /**
   * Removes a value from storage by key.
   */
  remove(key: string): void;
  /**
   * Clears all stored values.
   */
  clear(): void;
}
