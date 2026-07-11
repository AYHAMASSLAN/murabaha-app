/**
 * Generic persistence helper types used by future repository implementations.
 */
export type DatabaseRowInsertUpdate<T> = Partial<T> & {
  /** Optional identifier for an upserted row. */
  readonly id?: string;
};
