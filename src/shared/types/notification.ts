/**
 * Represents a notification in the Murabaha domain.
 */
export interface Notification {
  /** Unique notification identifier. */
  readonly id: string;
  /** Target role for the notification. */
  readonly recipientType: 'customer' | 'employee' | 'admin';
  /** Identifier of the targeted record. */
  readonly recipientId: string;
  /** Notification title. */
  readonly title: string;
  /** Notification body. */
  readonly body: string;
  /** Whether the notification has been read. */
  readonly isRead: boolean;
  /** Creation timestamp. */
  readonly createdAt: string;
}
