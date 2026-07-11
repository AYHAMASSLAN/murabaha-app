/**
 * Represents a customer in the Murabaha domain.
 */
export interface Customer {
  /** Unique customer identifier. */
  readonly id: string;
  /** Customer full name. */
  readonly fullName: string;
  /** Customer phone number. */
  readonly phone: string;
  /** Customer email address. */
  readonly email?: string;
  /** Customer avatar image URL. */
  readonly avatarUrl?: string;
  /** Customer account status. */
  readonly status: 'active' | 'blocked' | 'pending';
  /** Customer credit tier. */
  readonly creditTier: string;
  /** Credit limit for the customer. */
  readonly creditLimit: number;
  /** Guarantee level assigned to the customer. */
  readonly guaranteeLevel: string;
  /** Last login timestamp. */
  readonly lastLoginAt?: string;
  /** Creation timestamp. */
  readonly createdAt: string;
  /** Last update timestamp. */
  readonly updatedAt?: string;
}
